# Bindvor 内容站（Genesis 内）

Astro + TinaCMS 内容站，**SEO 与 GEO/AEO 双重优化**。这里是内容的起草与归档落点；对外发布由 `AICAD_DataHub/code/bindvor-web-v2` 构建后经 Gitea Actions 部署到 Cloudflare Pages。

## 目录

| 路径 | 作用 |
|---|---|
| `src/layouts/Layout.astro` | 全站 SEO 骨架：canonical（强制 `https://bindvor.com`，禁止落到 `*.pages.dev`）、Open Graph / Twitter Card、robots meta、hreflang 预留、RSS 自动发现、`Organization` + `WebSite` JSON-LD |
| `src/pages/blog/[slug].astro` | 文章页：`Article` + `BreadcrumbList` JSON-LD，读取 frontmatter 的 `title` / `seoDesc` / `lang` / `date` |
| `src/pages/` | 首页、产品页（b12 / drill）、about、contact、legal、blog 列表 |
| `src/components/FAQ.astro` | `FAQPage` JSON-LD |
| `public/robots.txt` | 显式放行 GPTBot / OAI-SearchBot / ChatGPT-User / PerplexityBot / ClaudeBot / Google-Extended / Applebot-Extended —— GEO 的前提是被 AI 爬虫读到 |
| `public/llms.txt` | 面向 AI 的内容目录，逐篇列出标题 + URL + 关键词 |
| `public/sitemap*.xml` | 搜索引擎收录入口 |
| `content/blogs/` | 已发布文章（`*.md`），GEO 发布链路的落点 |
| `content/drafts/` | 草稿箱；GEO 流水线产出先落这里，质检不过的进 `drafts/blocked/` |
| `content/_archive/` | VMT 时期旧文归档，不参与构建 |
| `node_modules/` | **不可删**：`AICAD_DataHub/scripts/sync_articles_to_v2.mjs` 直接依赖其中的 `marked` 解析 markdown |

## 命令

```bash
npm install          # 安装依赖（node_modules 丢失时恢复）
npm run dev          # 本地开发，http://localhost:4321
npm run build        # 构建到 ./dist/
npm run preview      # 本地预览构建产物
```

## 内容怎么上线的

```
AICAD_DataHub/scripts/geo-pdca/pdca-orchestrator.py
  -> 选题（探针缺口优先）-> DeepSeek 生成 -> 脱敏门禁 + 双异构质检
  -> content/drafts/*.md
AICAD_DataHub/scripts/geo-publish.sh
  -> 审计闸门 + 复核门禁 -> content/blogs/*.md
  -> node scripts/sync_articles_to_v2.mjs 注入 bindvor-web-v2
  -> git commit + push -> Gitea Actions -> Cloudflare Pages
```

不要手动在 `content/blogs/` 里放草稿；未过质检的草稿会被发布脚本的审计闸门拦下。

## 注意

- canonical 必须是 `https://bindvor.com/...`，不能是 `*.pages.dev` 或相对路径，否则会产生双份内容、分散权重。
- 本目录是 Genesis 的**内容源**，不是最终发布站；改了文章要跑发布脚本才会上线。
- 站点埋点 `PUBLIC_TRACK_ENDPOINT` 默认指 `http://127.0.0.1:8204/api/track/event`，公网部署时需改成可公网访问的地址。
