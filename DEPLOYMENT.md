# GFW 绕过工具知识库 - 部署指南

## 🚀 部署到 Vercel（推荐）

### 快速部署

1. **推送代码到 GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/gfw-bestpractice.git
git push -u origin main
```

2. **导入到 Vercel**

- 访问 [Vercel](https://vercel.com/)
- 点击 "New Project"
- 导入你的 GitHub 仓库
- Vercel 会自动检测 VitePress 项目
- 点击 "Deploy"

3. **配置自定义域名**（可选）

- 在 Vercel 项目设置中
- 进入 "Domains"
- 添加你的自定义域名
- 按照提示配置 DNS

### 环境变量（如需要）

如果需要配置环境变量，在 Vercel 项目设置中添加：

```
# 例如
VITE_API_URL=https://api.example.com
```

---

## 📦 手动构建

### 本地构建

```bash
# 安装依赖
pnpm install

# 构建
pnpm run build

# 预览构建结果
pnpm run preview
```

构建产物在 `.vitepress/dist` 目录。

---

## 🌐 其他部署平台

### GitHub Pages

1. **配置 base 路径**

编辑 `.vitepress/config.mts`:
```ts
export default defineConfig({
  base: '/your-repo-name/', // 仓库名
  // ...
})
```

2. **创建 GitHub Actions**

创建 `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install

      - name: Build
        run: pnpm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: .vitepress/dist
```

3. **启用 GitHub Pages**

- 仓库 Settings → Pages
- Source: Deploy from a branch
- Branch: gh-pages
- 保存

### Netlify

1. **连接仓库**

- 访问 [Netlify](https://www.netlify.com/)
- 点击 "Add new site" → "Import an existing project"
- 选择你的 Git 仓库

2. **构建设置**

```
Build command: pnpm run build
Publish directory: .vitepress/dist
```

3. **部署**

点击 "Deploy site"

### Cloudflare Pages

1. **连接仓库**

- 访问 [Cloudflare Pages](https://pages.cloudflare.com/)
- 创建新项目
- 连接 GitHub 仓库

2. **构建配置**

```
Framework preset: None
Build command: pnpm run build
Build output directory: .vitepress/dist
```

3. **环境变量**

```
NODE_VERSION: 18
```

---

## 🔧 构建优化

### 1. 性能优化

在 `.vitepress/config.mts` 中：

```ts
export default defineConfig({
  // ...
  vite: {
    build: {
      minify: 'terser',
      chunkSizeWarningLimit: 1000
    }
  }
})
```

### 2. SEO 优化

确保每个页面都有合适的 meta 标签：

```ts
export default defineConfig({
  head: [
    ['meta', { name: 'keywords', content: 'GFW, VPN, 翻墙, Xray, Trojan' }],
    ['meta', { property: 'og:title', content: 'GFW 绕过工具知识库' }],
    // ...
  ]
})
```

### 3. 图片优化

- 使用 WebP 格式
- 添加 lazy loading
- 压缩大图

---

## 🎯 部署检查清单

部署前确保：

- ✅ 所有文档链接正确
- ✅ 图片资源存在
- ✅ 没有硬编码的绝对路径
- ✅ base 路径配置正确（如果不在根目录）
- ✅ 所有依赖都在 package.json 中
- ✅ 构建成功无错误

---

## 🔒 自定义域名配置

### 1. 添加域名到 Vercel

```
example.com
www.example.com
```

### 2. 配置 DNS 记录

在你的域名DNS管理中添加：

**A 记录**:
```
Type: A
Name: @
Value: 76.76.21.21
```

**CNAME 记录**:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 3. 启用 HTTPS

Vercel 会自动为你的域名配置 SSL 证书（Let's Encrypt）。

---

## 📊 部署后验证

访问以下页面确保正常：

- ✅ 首页: `/`
- ✅ 工具列表: `/tools/`
- ✅ 工具详情: `/tools/xray/`
- ✅ 对比分析: `/comparisons/complete-comparison`
- ✅ 推荐方案: `/recommendations/`
- ✅ 可视化: `/visualizations/`
- ✅ 时间线: `/timeline/`
- ✅ 快速入门: `/guide/getting-started`

---

## 🆘 常见问题

### 404 错误

如果某些页面 404，检查：
1. 文件路径是否正确
2. 是否启用了 cleanUrls

### 样式丢失

检查：
1. base 路径配置
2. 静态资源路径

### 构建失败

检查：
1. Node 版本（推荐 18+）
2. 依赖是否完整安装
3. 构建日志中的错误信息

---

## 📝 更新流程

每次更新内容后：

```bash
git add .
git commit -m "Update content"
git push
```

Vercel 会自动检测到更新并重新部署。

---

恭喜！你的网站已经准备好部署了 🎉
