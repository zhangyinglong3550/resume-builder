# Resume Builder - Markdown 简历生成器

使用 Markdown 语法编写简历，实时预览并导出为精美 PDF。

## 功能特性

- **Markdown 编写** — 使用简洁的 Markdown 语法编写简历，学习成本极低
- **实时预览** — 分屏模式，左边编辑右边预览，所见即所得
- **三种模板** — 极简、现代、优雅三种风格，一键切换
- **PDF 导出** — 一键导出高清 PDF，打印友好
- **本地存储** — 内容自动保存到浏览器，不会丢失
- **暗色模式** — 编辑器支持亮色/暗色主题
- **预填示例** — 首次使用预填完整简历示例
- **Docker 部署** — 一行命令启动

## 技术栈

- React 18 + TypeScript + Vite
- Tailwind CSS
- react-markdown
- html2canvas + jsPDF（PDF 导出）

## 快速开始

```bash
# Docker 部署
git clone https://github.com/YOUR_USERNAME/resume-builder.git
cd resume-builder
docker compose up -d
open http://localhost:3002

# 本地开发
npm install
npm run dev
```

## Markdown 简历模板

```markdown
# 姓名

**职位** | 📧 email@example.com | 📱 138-0000-0000

---

## 技能

- **前端**: React, TypeScript, Vue.js
- **后端**: Node.js, Python

---

## 工作经历

### 职位 · 公司名 (2020/01 - 至今)

- 主要成就或职责描述
- 量化指标更佳

---

## 教育

**学位** · 学校名 (2016/09 - 2020/06)
```

## License

MIT
