# 中国股票群英会专属软件

这是一个基于 React + Vite 构建的现代化 Web 应用。

## 技术栈

- **React 18** - 用户界面框架
- **Vite** - 快速的前端构建工具
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Lucide React** - 现代化的图标库

## 本地开发

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动。

### 构建生产版本

```bash
npm run build
```

构建输出将在 `dist` 目录中。

### 预览生产构建

```bash
npm run preview
```

## Vercel 部署指南

本项目已配置好所有必要的 Vercel 部署文件。

### 方式一：通过 Vercel Dashboard 部署（推荐）

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "Add New..." -> "Project"
3. 导入你的 GitHub 仓库 `DingAllen/stock-hero-club`
4. Vercel 会自动检测到这是一个 Vite 项目
5. 确认以下配置：
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. 点击 "Deploy" 按钮
7. 等待部署完成，Vercel 会提供一个 URL

### 方式二：通过 Vercel CLI 部署

1. 安装 Vercel CLI：

```bash
npm install -g vercel
```

2. 在项目根目录运行：

```bash
vercel
```

3. 按照提示登录并配置项目

4. 部署到生产环境：

```bash
vercel --prod
```

### 配置说明

项目包含以下配置文件：

- **vercel.json** - Vercel 部署配置
  - 配置了构建命令和输出目录
  - 配置了 SPA 路由重写规则
  
- **.gitignore** - Git 忽略文件配置
  - 忽略 `node_modules`、`dist` 等不需要版本控制的文件

### 环境变量（如需要）

如果你的应用需要环境变量：

1. 在 Vercel Dashboard 的项目设置中添加环境变量
2. 或在本地创建 `.env.local` 文件（不会被提交到 Git）

```env
VITE_API_URL=你的API地址
```

### 自动部署

当你推送代码到 GitHub 仓库时，Vercel 会自动：

- **主分支推送** - 自动部署到生产环境
- **其他分支推送** - 创建预览部署

### 自定义域名

1. 在 Vercel Dashboard 的项目设置中
2. 进入 "Domains" 标签
3. 添加你的自定义域名
4. 按照提示配置 DNS 记录

## 项目结构

```
stock-hero-club/
├── src/
│   ├── App.jsx          # 主应用组件
│   ├── main.jsx         # 应用入口
│   └── index.css        # 全局样式
├── index.html           # HTML 模板
├── vite.config.js       # Vite 配置
├── tailwind.config.js   # Tailwind CSS 配置
├── postcss.config.js    # PostCSS 配置
├── vercel.json          # Vercel 部署配置
├── .gitignore           # Git 忽略文件
└── package.json         # 项目依赖和脚本
```

## 故障排查

### 部署失败

1. 检查构建日志中的错误信息
2. 确保所有依赖都在 `package.json` 中正确声明
3. 在本地运行 `npm run build` 确保可以成功构建

### 页面 404 错误

确保 `vercel.json` 中的重写规则正确配置，这样可以支持 SPA 路由。

### 样式未加载

确保 Tailwind CSS 配置正确，并且构建过程包含了所有必要的样式。

## 许可证

私有项目

## 联系方式

如有问题，请联系项目维护者。
