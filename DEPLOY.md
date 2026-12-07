# 部署到 GitHub Pages

本项目是纯静态网站（`index.html` + `css/` + `js/` + `assets/`，零依赖零构建），
且使用 `#/p3` 这类 **hash 路由**，因此部署到 GitHub Pages **不需要任何额外服务器配置**。

> 关键：`index.html` 必须在**仓库根目录**，`css/ js/ assets/` 与它同级；根目录已放 `.nojekyll`
> （阻止 GitHub 的 Jekyll 处理，避免某些文件被忽略）。

---

## 方式一：网页上传（最简单，无需 Git）

1. 登录 GitHub，点右上「+」→ **New repository**。
2. 仓库名随意（例如 `persona-archive`），可见性选 **Public**（免费 Pages 需要公开仓库），
   不要勾选 "Add a README"（避免和本地文件冲突）。创建。
3. 在空仓库页点 **uploading an existing file**（或 Add file → Upload files）。
4. 把本项目里的**所有文件与文件夹**（`index.html`、`css/`、`js/`、`assets/`、`README.md`、
   `.nojekyll`、`.gitignore`）一起拖进去，Commit。
   - 注意保留目录结构：`css/`、`js/`、`assets/` 要作为文件夹上传，不要摊平。
5. 仓库 **Settings → Pages**：
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，目录选 **/ (root)**，Save。
6. 等 1–2 分钟，页面顶部会显示网址：
   `https://你的用户名.github.io/persona-archive/`
7. 以后更新：再次 Upload files 覆盖即可，Pages 会自动重建。

---

## 方式二：命令行 Git（可长期维护、方便更新）

在本项目目录（`E:\网页\persona-archive 2`）打开命令行：

```bash
git init
git add .
git commit -m "init: persona archive"
git branch -M main
git remote add origin https://github.com/你的用户名/persona-archive.git
git push -u origin main
```

然后到仓库 **Settings → Pages → Deploy from a branch → main → / (root) → Save**。
几分钟后访问 `https://你的用户名.github.io/persona-archive/`。

以后改完只需：

```bash
git add .
git commit -m "update"
git push
```

---

## 常见问题

- **打开是 404 / 白屏？**
  - 确认 `index.html` 在仓库**根目录**（不是套在一层子文件夹里）。若是子文件夹，
    网址要带上该文件夹名，或把内容移到根。
  - 确认 `css/ js/ assets/` 的相对路径没变。
  - 首次部署后等 1–2 分钟；到 **Actions** 标签页看构建是否成功。
- **名字想用 `用户名.github.io` 直接访问？**
  把仓库命名为 `你的用户名.github.io`，网址就是 `https://你的用户名.github.io/`。
- **页面里 `#/p3`、`#/p4` 能直接访问吗？**
  能。hash 路由不需要服务器重写规则。
- **图片/字体加载不出来的问题？**
  本项目的图片都在 `assets/` 内、用相对路径，正常上传即可；不依赖外部 CDN。
- **想用自定义域名？**
  先按上面部署出 `github.io` 网址，再到 Settings → Pages → Custom domain 填你的域名，
  并按提示在域名商处加一条 CNAME 解析。

---

## 本地预览（部署前先看效果）

在本目录命令行任选其一：

```bash
python -m http.server 8000
# 或
npx serve .
```

浏览器打开 `http://localhost:8000/`。
