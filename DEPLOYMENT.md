# Vercel 快速部署指南

## 前提条件

- GitHub 账户
- Vercel 账户（可以用 GitHub 账户登录）

## 部署步骤

### 1. 登录 Vercel

访问 [https://vercel.com](https://vercel.com)，使用 GitHub 账户登录。

### 2. 导入项目

1. 点击 "Add New..." 按钮
2. 选择 "Project"
3. 找到并选择 `DingAllen/stock-hero-club` 仓库
4. 点击 "Import"

### 3. 配置项目

Vercel 会自动检测项目配置，确认以下设置正确：

- **Framework Preset**: Vite
- **Root Directory**: ./
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

这些配置已经在 `vercel.json` 中预设好了。

### 4. 部署

点击 "Deploy" 按钮，Vercel 会：
1. 安装依赖
2. 运行构建
3. 部署到 CDN

### 5. 完成

部署完成后，Vercel 会提供：
- 生产环境 URL（例如：`your-project.vercel.app`）
- 部署状态和日志
- 自动 HTTPS 证书

## 后续更新

每次推送代码到 GitHub 仓库时，Vercel 会自动：
- 检测代码变化
- 重新构建
- 部署最新版本

## 自定义域名（可选）

1. 在 Vercel 项目设置中
2. 进入 "Domains" 标签
3. 添加你的域名
4. 按照指引配置 DNS

## 环境变量（如需要）

如果应用需要环境变量：
1. 在项目设置中找到 "Environment Variables"
2. 添加变量名和值
3. 选择应用环境（Production/Preview/Development）
4. 重新部署

## 故障排查

### 构建失败
- 查看部署日志中的错误信息
- 在本地运行 `npm run build` 测试

### 页面显示 404
- 检查 `vercel.json` 中的 rewrites 配置
- 确保输出目录设置为 `dist`

### 依赖问题
- 确保 `package.json` 中包含所有必要的依赖
- 提交 `package-lock.json` 以锁定版本

## 支持

如有问题，可以查看：
- [Vercel 文档](https://vercel.com/docs)
- [Vite 文档](https://vitejs.dev/)
