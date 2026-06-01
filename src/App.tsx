import { useState, useRef, useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import { Download, FileText, Eye, Columns, Moon, Sun, Copy, Check } from 'lucide-react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import toast from 'react-hot-toast'

const SAMPLE_MD = `# 张三

**高级前端工程师** | 📧 zhangsan@example.com | 📱 138-0000-0000 | 🔗 github.com/zhangsan

---

## 技能

- **语言**: JavaScript, TypeScript, Python, HTML, CSS
- **前端**: React, Vue.js, Next.js, Tailwind CSS, Redux, Zustand
- **后端**: Node.js, Express, FastAPI, PostgreSQL, Redis
- **工具**: Git, Docker, Webpack, Vite, GitHub Actions

---

## 工作经历

### 高级前端工程师 · ABC科技 (2022/03 - 至今)

- 主导公司核心产品前端架构重建，从 Vue2 迁移到 React 18 + TypeScript，性能提升 40%
- 搭建组件库（50+ 组件），覆盖 3 个产品线，减少重复开发 60%
- 引入微前端架构，解决多团队协作冲突问题
- 指导 3 名初级工程师，建立代码评审流程

### 前端工程师 · XYZ网络 (2019/07 - 2022/02)

- 负责用户端 Web 应用开发，月活 200 万+
- 实现视频播放器组件，支持直播和点播
- 优化首屏加载时间从 5s 降至 1.2s

---

## 项目

### 开源组件库 · github.com/zhangsan/ui-lib (2023)

基于 React + Tailwind CSS 的通用 UI 组件库，GitHub 1.2k Stars

### 个人博客 · blog.zhangsan.dev

使用 Next.js + MDX 搭建，月访问量 5000+

---

## 教育

**计算机科学 学士** · XX大学 (2015/09 - 2019/06)

---

## 语言

- 中文（母语）
- 英语（流利，IELTS 7.0）
`

type Template = 'minimal' | 'modern' | 'elegant'

const templateStyles: Record<Template, string> = {
  minimal: 'font-sans text-gray-900 bg-white max-w-[800px] mx-auto p-8',
  modern: 'font-sans text-gray-800 bg-gradient-to-br from-blue-50 to-white max-w-[800px] mx-auto p-8 rounded-lg shadow-lg',
  elegant: 'font-sans text-gray-800 bg-[#fdf6e3] max-w-[800px] mx-auto p-8 border-t-4 border-amber-500',
}

export default function App() {
  const [markdown, setMarkdown] = useState(() => localStorage.getItem('resume-md') || SAMPLE_MD)
  const [template, setTemplate] = useState<Template>(() => (localStorage.getItem('resume-template') as Template) || 'minimal')
  const [splitView, setSplitView] = useState(true)
  const [dark, setDark] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)

  const handleChange = useCallback((value: string) => {
    setMarkdown(value)
    localStorage.setItem('resume-md', value)
  }, [])

  const handleTemplate = (t: Template) => {
    setTemplate(t)
    localStorage.setItem('resume-template', t)
  }

  const exportPDF = async () => {
    if (!previewRef.current) return
    setExporting(true)
    try {
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true, backgroundColor: '#ffffff' })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const imgWidth = 210
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      let position = 0

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= 297
      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= 297
      }
      pdf.save('resume.pdf')
      toast.success('PDF 已导出')
    } catch (e) {
      toast.error('导出失败，请重试')
    } finally {
      setExporting(false)
    }
  }

  const copyMD = () => {
    navigator.clipboard.writeText(markdown)
    toast.success('已复制到剪贴板')
  }

  return (
    <div className={`min-h-screen ${dark ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* 顶部工具栏 */}
      <header className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b dark:border-gray-700 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />Resume Builder
            </h1>
            <div className="flex rounded-lg border dark:border-gray-600 overflow-hidden">
              {(['minimal', 'modern', 'elegant'] as Template[]).map((t) => (
                <button key={t} onClick={() => handleTemplate(t)}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${
                    template === t ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50'
                  }`}>
                  {t === 'minimal' ? '极简' : t === 'modern' ? '现代' : '优雅'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setSplitView(!splitView)}
              className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500" title="切换视图">
              {splitView ? <Columns className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button onClick={() => setDark(!dark)}
              className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={copyMD}
              className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500" title="复制 Markdown">
              <Copy className="w-4 h-4" />
            </button>
            <button onClick={exportPDF} disabled={exporting}
              className="flex items-center gap-1 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium disabled:opacity-50">
              <Download className="w-4 h-4" />{exporting ? '导出中...' : '导出 PDF'}
            </button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <div className={`max-w-7xl mx-auto ${splitView ? 'grid grid-cols-1 lg:grid-cols-2 gap-0' : ''}`}>
        {/* Markdown 编辑器 */}
        {(splitView || !splitView) && (
          <div className={`${!splitView ? 'hidden' : ''} border-r dark:border-gray-700`}>
            <div className="p-2 bg-gray-100 dark:bg-gray-800 border-b dark:border-gray-700">
              <span className="text-xs font-medium text-gray-500 uppercase">Markdown 编辑</span>
            </div>
            <textarea
              value={markdown}
              onChange={(e) => handleChange(e.target.value)}
              className={`w-full p-6 font-mono text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 resize-none focus:outline-none focus:ring-0`}
              style={{ height: 'calc(100vh - 57px)', minHeight: 500 }}
              placeholder="输入 Markdown 简历..."
              spellCheck={false}
            />
          </div>
        )}

        {/* 预览 */}
        <div className={!splitView ? 'max-w-[850px] mx-auto' : ''}>
          <div className="p-2 bg-gray-100 dark:bg-gray-800 border-b dark:border-gray-700 flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500 uppercase">实时预览</span>
            <span className="text-xs text-gray-400">{template === 'minimal' ? '极简' : template === 'modern' ? '现代' : '优雅'}模板</span>
          </div>
          <div className="overflow-y-auto bg-gray-200 dark:bg-gray-700 p-4 md:p-8" style={{ height: 'calc(100vh - 57px)', minHeight: 500 }}>
            <div ref={previewRef} className={`resume-preview ${templateStyles[template]} shadow-lg print:shadow-none`}>
              <ReactMarkdown
                components={{
                  h1: ({ children }) => <h1 className="text-3xl font-bold mb-1 text-gray-900 dark:text-gray-100">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-lg font-semibold mt-6 mb-2 text-gray-800 dark:text-gray-200 border-b pb-1">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-base font-semibold mt-4 mb-1 text-gray-700 dark:text-gray-300">{children}</h3>,
                  p: ({ children }) => <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 mb-2">{children}</p>,
                  strong: ({ children }) => <strong className="font-semibold text-gray-900 dark:text-gray-100">{children}</strong>,
                  ul: ({ children }) => <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-400 space-y-1 mb-2">{children}</ul>,
                  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                  hr: () => <hr className="my-4 border-gray-200 dark:border-gray-600" />,
                  code: ({ children }) => <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs font-mono">{children}</code>,
                }}
              >
                {markdown}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
