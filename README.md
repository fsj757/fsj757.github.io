# 听雨轩 · 古风个人博客

线上地址：<https://fsj757.github.io/>  
GitHub 仓库：<https://github.com/fsj757/fsj757.github.io>

一个纯静态的中文古风博客，宣纸底色、水墨山川、朱砂印章，支持日间 / 夜读两种配色。无需构建工具，直接部署在 GitHub Pages。

## 页面

- `index.html` — 首页（卷首语、近期文章、摘句、关于）
- `posts.html` — 文集总览（按年份归档）
- `posts/*.html` — 六篇完整文章
- `about.html` — 关于页
- `404.html` — 404 页
- `feed.xml` / `sitemap.xml` — 订阅与搜索引擎索引
- `assets/css/style.css` — 全站样式
- `assets/js/` — 主题切换、导航、滚动动效、阅读进度
- `assets/img/*.svg` — 手绘水墨插画（全部为内联矢量，无外部依赖）

## 本地预览

```bash
python -m http.server 8080
```

然后访问 <http://localhost:8080>。

## 改成你自己的

1. **站点名 / 笔名**：全局搜索 `听雨轩`、`云隐客` 并替换。建议同时修改 `<title>`、meta description 和页脚。
2. **文章**：复制 `posts/ting-yu.html` 作为模板，改标题、日期、正文和上下篇链接；再在 `posts.html` 与首页添加入口。
3. **关于页**：编辑 `about.html` 中的自述、坐标、行迹。
4. **插画**：`assets/img/*.svg` 可直接用文本编辑器改颜色或替换成自己的图片。
5. **GitHub 链接**：把各页页脚与关于页中的 `https://github.com/` 换成你的主页。
6. **订阅与索引**：修改 `feed.xml`、`sitemap.xml` 中的域名与文章地址。

## 部署到 GitHub Pages

1. 新建仓库。若仓库名为 `<你的用户名>.github.io`，站点地址就是 `https://<你的用户名>.github.io/`。
2. 将本目录全部文件推到仓库的 `main` 分支。
3. 打开仓库 **Settings → Pages**，Source 选择 **Deploy from a branch**，Branch 选 `main` / `(root)`，保存。
4. 等待约一分钟，访问站点地址。

`.nojekyll` 已包含，GitHub Pages 不会再用 Jekyll 处理这些文件。

## 许可

文字与插画为示例内容，可自行替换。代码可自由使用。
