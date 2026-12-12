<div align="center">

# LXBlog

### 芭乐通信 · GUAVA DISPATCH

喊我吃芭乐的个人主页与内容档案。

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23.4-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-12.23.0-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![License](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

[在线访问](https://blog.kinley7.cn) · [Firefly 上游](https://github.com/CuteLeaf/Firefly) · [Firefly 文档](https://docs-firefly.cuteleaf.cn/)

</div>

## 关于项目

LXBlog 是基于 [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly) 长期维护的个人博客分支，站点名称为 **芭乐通信**。项目保留 Firefly 的 Astro 内容系统、响应式布局和可配置能力，并围绕个人写作、生活记录与长期归档进行了定制。

这个仓库包含站点专属的内容、配置和设计取舍。如果你需要一套干净、通用的博客模板，请直接使用 [Firefly](https://github.com/CuteLeaf/Firefly)。

## 当前形态

- **杂志式主页**：`/` 以刊头、本期主稿、此刻、最近动态、平台动态、生活索引和数据页脚组织内容。
- **独立文章列表**：完整文章位于 `/posts/`，支持列表／图文视图切换、分页、分类、标签、归档、系列和上一篇／下一篇导航。
- **生活内容归档**：按配置启用动态、相册、书架、影视与音乐、书签导航、留言板和更新日志。
- **顶部导航**：保留分段导航与滚动收缩；搜索入口仅在文章、归档、分类、标签、系列、搜索、书架、影视音乐与音乐页显示，切页时清理搜索面板。
- **阅读体验**：支持亮暗主题、响应式布局、全文搜索、目录、沉浸阅读、代码高亮和 Swup 页面过渡。
- **内容输出**：提供 RSS、Atom、sitemap 和 `llms.txt`。
- **数据集成**：包含豆瓣评分缓存、GitHub 与 Steam 平台动态快照、GitHub 卡片、图片 LQIP、字体子集化和 Pagefind 索引。
- **Markdown 扩展**：支持 GFM、提醒块、Mermaid、PlantUML、增强代码块与 GitHub 仓库卡片。

部分页面虽然保留实现，但会在没有真实内容时关闭。页面是否公开以 `src/config/siteConfig.ts` 中的 `siteConfig.pages` 为准。

## 技术栈

- [Astro 7](https://astro.build/)：静态站点生成与页面路由
- [Svelte 5](https://svelte.dev/)：交互组件
- [TypeScript](https://www.typescriptlang.org/)：类型约束
- [Tailwind CSS](https://tailwindcss.com/)：样式工具
- [Swup](https://swup.js.org/)：页面过渡
- [Pagefind](https://pagefind.app/)：静态全文搜索
- [Biome](https://biomejs.dev/)：格式化与代码检查

## 本地开发

### 环境要求

- Node.js `>=22.23.4`
- pnpm `12.23.0`

项目通过 `packageManager` 固定 pnpm 版本，推荐使用 Corepack：

```bash
git clone https://github.com/KellyCaesar/lxblog.git
cd lxblog

corepack enable
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

开发服务器默认运行在 <http://localhost:4321>。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动本地开发服务器 |
| `pnpm check` | 运行 Astro 类型与模板检查 |
| `pnpm type-check` | 运行 TypeScript 检查 |
| `pnpm build` | 执行完整生产构建 |
| `pnpm preview` | 预览生产构建结果 |
| `pnpm new-post <文件名>` | 创建文章草稿 |
| `pnpm new-d <内容>` | 创建一条动态 |
| `pnpm douban-ratings` | 增量同步豆瓣评分 |
| `pnpm sync-platform-activity` | 更新 GitHub 和已配置的 Steam 平台动态 |
| `pnpm github-cards` | 更新 GitHub 卡片缓存 |
| `pnpm admin` | 启动本地内容管理工具 |

`pnpm build` 包含联网数据拉取和生成步骤，可能刷新 `src/constants/` 下的缓存文件。提交前请检查 Git diff，避免把网络失败造成的空缓存或无关时间戳变化纳入提交。

## 配置入口

配置统一放在 `src/config/`，常用入口如下：

| 文件 | 作用 |
| --- | --- |
| `siteConfig.ts` | 站点信息、页面开关、文章与订阅设置 |
| `homeConfig.ts` | 首页刊头、主稿、此刻、生活入口和模块顺序 |
| `profileConfig.ts` | 头像、签名和社交链接 |
| `navBarConfig.ts` | 顶部导航及子菜单 |
| `backgroundWallpaper.ts` | 背景与壁纸模式 |
| `sidebarConfig.ts` | 侧栏结构 |
| `musicConfig.ts` | 全局音乐播放器 |
| `dynamicConfig.ts` | 动态页与 Memos 数据源 |
| `platformActivityConfig.ts` | 首页平台动态开关、账号和精选条目 |
| `commentConfig.ts` | 评论系统 |

配置项是项目的公共接口。新增或调整配置时，应同步维护 `src/types/` 中的类型和 `src/config/index.ts` 的导出。

## 内容目录

| 路径 | 内容 |
| --- | --- |
| `src/content/posts/` | 文章与系列文章 |
| `src/content/dynamic/` | 短动态（首次运行 `pnpm new-d` 时自动创建） |
| `src/content/life/` | 书架、相册等生活记录 |
| `src/content/bangumi/` | 影视、动画和音乐条目 |
| `src/content/changelog/` | 站点更新日志 |

文章与内容条目使用 Markdown／MDX，并由 `src/content.config.ts` 中的集合 schema 校验。封面图片优先与内容文件放在一起并使用相对路径。

## 分支与上游同步

- `master`：跟随 `upstream/master` 的上游镜像分支。
- `develop`：本地功能开发与验证分支。
- `kelly`：保留站点定制的稳定分支，也是部署分支。
- `origin`：本项目自己的远端仓库。
- `upstream`：`CuteLeaf/Firefly`，用于获取上游更新。

同步 Firefly 时先更新 `master`，再把需要的改动整合到本地分支。个人内容、站点配置和专属设计只保留在本仓库中，不写入上游。

### 平台动态

GitHub 卡片同步个人资料、公开推送和近 12 周的公开贡献日历。日历独立同步，颜色对应 GitHub 的公开活跃等级。

首页平台动态位于 `/#platform-activity`。GitHub 默认沿用个人资料的主页账号。Steam 默认关联 Kinley7，`STEAM_ID` 可提供 SteamID64 以直接查询。需在 Cloudflare 的构建环境和 Pages Functions 或 Workers 运行环境中配置 `STEAM_API_KEY`，构建时同步公开的近期游玩记录，`/api/steam-status` 实时提供公开在线状态。构建写入 `src/constants/platform-activity.json`，同步失败时保留同一账号的上次成功数据。

Waken-wa 卡片显示公开的在线状态和当前活动。卡片在视口内时立即查询，此后每 30 秒刷新。通过 `src/config/platformActivityConfig.ts` 的 `waken.profileUrl` 指定 Waken-wa 站点。博客的 `/api/waken-status` 读取公开状态和正在进行的活动，向卡片提供应用名、设备类型、开始时间及可用的应用图标。查询失败时显示「暂时无法读取状态」。

网易云卡片在构建时同步 `netease.playlistId` 指定的公开歌单，默认展示歌单的前六首曲目。同步失败时沿用同一歌单的快照，仍可打开网易云歌单原页。也可填写手选曲目作为回退内容。首页播放器继续使用自己的本地音频列表。

## 部署

生产环境通过 Cloudflare 的 Git 集成从 `kelly` 分支构建。通用部署参数如下：

```text
安装命令：pnpm install --frozen-lockfile
构建命令：pnpm build
输出目录：dist
```

完整构建会访问外部数据源。部署环境中需要使用的令牌应通过平台环境变量提供，不要写入源码或提交历史。

Waken-wa 的在线状态需要 Cloudflare 提供 `/api/waken-status`。Cloudflare Pages 的 Git 构建会编译仓库根目录下的 `functions/`，Cloudflare Workers 则通过 `wrangler.jsonc` 部署 `worker.ts` 和 `dist`。仅托管静态 `dist` 时，卡片显示查询失败并提供 Waken-wa 主页入口。

## 贡献范围

这是个人站点仓库，内容、个人配置和站点专属功能在本仓库维护。对于能够在原版 Firefly 中复现的通用显示问题或代码缺陷，会在完成复现、验证并剥离个人配置后，再考虑向上游提交 Pull Request。

## 致谢与许可

本项目建立在以下开源项目和贡献之上：

- [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly)
- [saicaca/fuwari](https://github.com/saicaca/fuwari)

项目遵循 [MIT License](./LICENSE)。使用和分发时请保留原项目版权声明及许可证文本。

## 芭乐通信：内容与验证约定

本站域名为 `https://blog.kinley7.cn`，使用杂志式个人主页。

- **公开文章**：`draft: true` 表示草稿。文章菜单始终保留，暂无公开文章时 `/posts/` 显示空状态，首页主按钮进入“关于我”；主稿与随机阅读不使用示例补位。发布 `draft: false` 的真实文章并重新构建，即可展示真实文章及阅读候选。
- **栏目显示**：在 `src/config/siteConfig.ts` 的 `pages` 中控制栏目开关。目前恢复书架、动态、笔记本、相册、留言板和生活聚合页，暂未添加内容时显示空状态。相册支持 `draft: true`，两个演示配置及媒体保留为草稿，列表、详情和历史别名均不公开；添加真实相册并设为 `draft: false` 即可展示。未启用评论服务时留言板显示邮件联系方式。完整构建仍统一清理关闭栏目的页面和历史别名。
- **首页与侧栏**：首页由 `homeConfig`、`profileConfig` 驱动，首页索引展示已开启的栏目，包括暂无内容的入口。`musicPlayerConfig.showOnHomepage` 控制首页音乐面板，与导航播放器共享歌单、播放进度和唯一音频实例；切页后持续同步，打开首页不会自动播放。侧栏默认左侧单栏，非文章页显示个人资料，文章详情仅显示目录，无目录时正文占满。公告、日历、音乐和统计侧栏卡片保持关闭。
- **封面与日期**：封面与条目共置，以相对路径引用并经过构建优化。页面生成时间仅说明构建时间，最近活动使用真实内容日期。

验证命令（Node.js ≥22.23.4，pnpm 12.23.0）：

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm type-check
pnpm build
pnpm exec playwright install chromium
pnpm test:blog:scenarios
```

`pnpm build` 包含字体准备、数据生成、Astro 构建、关闭页面清理、资源裁剪、字体子集化、脚本压缩、Pagefind 索引和产物验收。发布验证应执行完整命令。`pnpm test:blog` 验证已有产物；`pnpm test:blog:scenarios` 额外在 `.zcode/blog-verification/` 隔离副本中验证零篇及一篇文章，测试内容不进入原始内容或正式产物。浏览器不在默认位置时，可通过 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 指定 Chromium。
