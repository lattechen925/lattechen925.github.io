# lattechen925.github.io

Latte Chen 的小项目导航：<https://lattechen925.github.io/>

## 技术

纯静态站，没有框架、没有构建步骤、没有运行时依赖：

- **HTML**：所有项目、文案和语义结构直接写在 `index.html`，禁用 JavaScript 也能导航。
- **CSS**：`styles.css` 中的自定义属性做颜色与间距 token；响应式断点在 1080 / 880 / 700 / 470px。
- **JavaScript**：`app.js` 只有一小段原生代码——鼠标经过项目、或用 Tab 聚焦时，右侧的「正在近看」预览跟着切换。
- **字体**：Smiley Sans（标题）、Noto Sans SC（正文）、IBM Plex Mono（小标签）都裁成页面用字的 WOFF 子集自托管，不走 Google Fonts。许可在 `assets/fonts/`。
- **发布**：GitHub Pages，从本仓库 `main` 根目录发布（`.nojekyll`）。

## 当前项目

| 项目 | 地址 |
| --- | --- |
| X 图片查看器 | <https://lattechen925.github.io/image-viewer-for-x/> |
| AI 新闻监控 | <https://lattechen925.github.io/ai-news-monitor/> |
| jarpeek | <https://jarpeek.vercel.app/> |

只收录当前可直接访问的线上项目；仓库里没有公开入口或已失效的 homepage 没有放进来。

## 加一个项目

1. 在 `assets/previews/` 放 16:10 的 `*-1200.webp` 和 `*-480.webp` 预览图。
2. 在 `index.html` 的 `.project-list` 复制一条 `.project-row` 链接，写 `data-project`、`data-index`、`href`。
3. 在 `.peek-slides` 复制对应的 `.peek-slide`，让 `data-project` 和上面一致；第一条 `.peek-slide` 以外初始不要加 `is-active`。
4. 在 `styles.css` 给新 `data-project` 加两行 `--accent` / `--accent-soft` 颜色。
5. 更新 JSON-LD 里的 `hasPart`，并把下面项目与预览的序号依次改好（`data-index` 和 `.row-num`）。

## 本地预览

```sh
python3 -m http.server 4180 --bind 127.0.0.1
# http://127.0.0.1:4180/
```

## 目录

- `assets/previews/`：三个项目的 16:10 页面截图（1200px / 480px WebP）
- `assets/latte-avatar.jpg`：GitHub 头像（页首与页脚用）
- `assets/avatar-64.png` / `apple-touch-icon.png`：favicon 与触摸图标
- `assets/fonts/`：WOFF 字体子集与 OFL 许可
- `assets/og-home.png`：1200×630 的分享封面
- `x-image-reader/`：旧地址的跳转页；`404.html` 也会把 `/x-image-reader/*` 的旧链接转到新地址

## 已验证

2026-12-18：三个项目链接均返回 200；320–1440px 无横向溢出；悬停与键盘聚焦都会切换预览；axe 检查 0 个违规（颜色对比、ARIA、目标尺寸）。
