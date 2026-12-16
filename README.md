# 曹帅帅 · Academic Homepage

个人学术主页源码，部署于 GitHub Pages：<https://anticipate218.github.io/>

Source of my academic homepage, deployed on GitHub Pages.

## 特性 / Features

- **中英双语**：右上角一键切换，记住选择；也支持 `?lang=en` / `?lang=zh`。
- **四套学术配色 + 跟随系统**：牛津蓝 Oxford、象牙白 Ivory、墨绿 Library、纸本 Paper，参数分别为 `?theme=celestial`、`daylight`、`aurora`、`paper`。配色参照牛津大学品牌规范，以 Oxford Blue 为主色，辅色只用天蓝、哑光金和赭红。
- **书脊式顶栏**：滚动后收拢成带压印细框的书脊，哑光金横线和赭红书签标出当前章节，书眉显示章节名，底边刻度记录阅读进度，标志中的卫星随滚动绕行。小屏幕打开的目录页会像书页一样翻入。
- **开场动画**以点阵地球为书封，翻至双语目录。正文沿滚动方向呈现翻页效果，点击右下角折页可转到下一节。支持跳过、重播和减少动态效果。访问 `#publications`、`#awards`、`#projects` 等直达链接时跳过开场。
- **顶栏导航**在页面顶部与首屏连成一体，滚动后收拢成带烫金边框的书脊。金色书签以弹簧和单摆物理滑到当前章节并轻微摆动，书眉翻页显示章节名，底边刻度记录阅读进度，标志里的卫星随滚动绕行。小屏幕上，目录页像书页一样从书脊翻开，并给出中英对照章节名。支持键盘操作、`aria-current` 和减少动态效果。
- **论文与荣誉**支持研究方向筛选、BibTeX 复制，以及按照时间展示奖项、赛道、署名或团队角色。
- **开源项目**按 Star 与 Fork 数排序，可按方向或在线体验筛选。通过 GitHub API 分页读取公开仓库，缓存六小时，离线时使用站内快照。
- **学术与开源数据**包括 Scholar 指标与同步日期、GitHub Stars 和贡献日历。
- **无构建步骤**：纯 HTML + CSS + JS，所有内容集中在 `assets/js/data.js`。
- 尊重 `prefers-reduced-motion`，并提供手动「动画」开关。

## 目录 / Structure

```
index.html                 页面结构 / markup
404.html                   404 页面
assets/css/style.css       样式与主题变量 / styles & theme tokens
assets/css/nav.css         顶栏、书签与目录页 / top bar, bookmark and contents page
assets/js/data.js          全部内容（个人信息、论文、动态、项目）/ all content
assets/js/i18n.js          界面文案 / UI strings
assets/js/viz.js           等距贡献日历 / isometric contribution calendar
assets/js/main.js          交互逻辑 / behaviour
assets/js/pages.js         目录、页码与翻页动效 / chapters and transitions
assets/js/nav.js           滚动高亮、书签物理效果与目录页 / scroll spy, bookmark physics and contents page
assets/js/nav.js           顶栏、书签、书眉、阅读进度与手机目录 / top bar, bookmark, running head, progress and contents page
assets/css/edition.css     书封与内页样式 / cover and pages
assets/css/nav.css         顶栏与目录页样式 / top bar and contents page
assets/js/earth.js         Natural Earth 陆地采样数据 / land mask
assets/js/orbit.js         开场和地球动画 / intro and globe
assets/img/                头像、背景、图标及论文原图与缩略图 / artwork
tools/serve.mjs            本地预览服务器（零依赖）/ zero-dependency preview server
tools/prepare-images.ps1   从 photo.png / bg.png 生成网页图片 / image optimisation
```

## 本地预览 / Local preview

```bash
node tools/serve.mjs        # → http://127.0.0.1:5173/
```

## 更新内容 / Updating content

- 在 `assets/js/data.js` 编辑简介、动态、论文、竞赛荣誉和项目。论文的 `figure` 记录图号、来源和中英文图说。缩略图和大图分别以 `thumb-<id>.webp`、`figure-<id>.webp` 保存。
- 荣誉条目中的 `prize` 保存获奖等级。`role` 可选，`first` 表示第一署名，`leader` 表示队长。同步检查 `index.html` 中的结构化数据。
- 项目可填写 `name`（显示名称）、`website`（在线体验地址）和 `icon`（站内 SVG 图标）；`repo` 保留 GitHub 仓库名称用于统计。
- 每次修改内容更新 `meta.updatedAt`（页脚更新日期），`meta.syncedAt` 仅表示 Scholar 数据同步日期。
- Scholar 指标（引用数、h 指数）：修改 `scholar` 字段与 `meta.syncedAt`。
- 邮箱：在 `profile.email` 填入后，个人卡片会自动显示「邮箱」行与复制按钮。
- 替换头像或背景：覆盖根目录的 `photo.png` / `bg.png`，然后运行
  `powershell -ExecutionPolicy Bypass -File tools/prepare-images.ps1`。

## 贡献记录与论文图片

`contributions` 收录作者在外部公开仓库已合并的 PR。每个项目保留 PR 编号，有双语说明的项目优先展示。更新时同时修改 `contributionsAsOf`。检索条件为 `author:anticipate218 is:pr is:merged is:public -user:anticipate218`。

- [Contrastive Mask Fidelity](https://arxiv.org/pdf/2608.09101#page=1) 第 1 页图 1。
- [cMoLLM at Scale](https://arxiv.org/pdf/2607.22577#page=2) 第 2 页图 1。
- [CBRNet](https://doi.org/10.1109/TGRS.2026.3674661) 作者稿第 11 页图 5。

## 致谢 / Credits

地球轮廓来自 [Natural Earth](https://www.naturalearthdata.com/) 公共领域地图数据。
贡献日历使用 [github-contributions-api](https://github.com/grubersjoe/github-contributions-api) 提供的数据，设计参考 [lowlighter/metrics](https://github.com/lowlighter/metrics)。
学术主页的内容组织参考 [al-folio](https://github.com/alshedivat/al-folio)。
