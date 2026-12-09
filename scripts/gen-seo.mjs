#!/usr/bin/env node
/**
 * gen-seo.mjs —— 构建后生成 sitemap 与 llms.txt
 *
 * 为什么不用 @astrojs/sitemap：
 *   1. 少一个依赖，构建链更短（量产最怕依赖漂移）
 *   2. 需要同时产出 llms.txt —— 这是 AI 引擎的入口文件，Astro 生态没有现成方案
 *   3. 站群化时同一个脚本可用 SITE_URL / CONTENT_DIR 复用
 *
 * 输入：dist/ 下的 HTML 产物 + content/blogs/*.md
 * 输出：dist/sitemap-index.xml、dist/sitemap-0.xml、dist/llms.txt
 *
 * 用法：
 *   SITE_URL=https://oklot.com node scripts/gen-seo.mjs
 *   （package.json 的 build 已串联，无需手调）
 */
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const ROOT = process.cwd();
// DIST_DIR 允许指向临时产物目录，便于在不触碰真实 dist 的情况下验证脚本
const DIST = process.env.DIST_DIR ? path.resolve(process.env.DIST_DIR) : path.join(ROOT, 'dist');
const CONTENT_DIR = process.env.CONTENT_DIR || 'content/blogs';
const SITE = (process.env.SITE_URL || 'https://bindvor.com').replace(/\/$/, '');

if (!fs.existsSync(DIST)) {
  console.error('[gen-seo] dist/ 不存在，请先执行 astro build');
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** dist/blog/x/index.html → /blog/x/ ；dist/index.html → / */
function toUrlPath(file) {
  let rel = '/' + path.relative(DIST, file).split(path.sep).join('/');
  rel = rel.replace(/\/index\.html$/, '/');
  if (rel === '/index.html') rel = '/';
  return rel;
}

// 从 HTML 里摸 lastmod 线索（article:modified_time 优先，其次 published）
function lastModOf(html) {
  const m =
    html.match(/property="article:modified_time"\s+content="([^"]+)"/) ||
    html.match(/property="article:published_time"\s+content="([^"]+)"/);
  return m ? m[1] : null;
}

const files = walk(DIST);
const pages = files.map((f) => {
  const html = fs.readFileSync(f, 'utf-8');
  const noindex = /name="robots"\s+content="noindex/i.test(html);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [, ''])[1].trim();
  return { url: toUrlPath(f), lastmod: lastModOf(html), noindex, title };
}).filter((p) => !p.noindex)
  // CMS 后台与内部路径不进 sitemap：它们对搜索引擎和 AI 引擎都无价值，
  // 出现在索引里只会稀释"这个站是做什么的"这个信号。
  .filter((p) => !/^\/admin(\/|$)/.test(p.url) && !/^\/tina/.test(p.url));

// ── sitemap ────────────────────────────────────────────────────────────────
const urls = pages
  .map((p) => {
    const loc = `${SITE}${p.url}`;
    const lm = p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : '';
    const priority = p.url === '/' ? '1.0' : p.url.startsWith('/blog/') ? '0.8' : '0.6';
    return `  <url><loc>${loc}</loc>${lm}<priority>${priority}</priority></url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const today = new Date().toISOString();
const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${SITE}/sitemap-0.xml</loc><lastmod>${today}</lastmod></sitemap>
</sitemapindex>
`;

fs.writeFileSync(path.join(DIST, 'sitemap-0.xml'), sitemap);
fs.writeFileSync(path.join(DIST, 'sitemap-index.xml'), index);

// ── llms.txt ───────────────────────────────────────────────────────────────
// 按 llms.txt 约定：H1 站名 + 一句话定位 + 分组链接（标题 + 绝对 URL + 描述）
const blogsDir = path.join(ROOT, CONTENT_DIR);
let posts = [];
if (fs.existsSync(blogsDir)) {
  posts = fs
    .readdirSync(blogsDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(blogsDir, f), 'utf-8'));
      return {
        slug: f.replace(/\.md$/, ''),
        title: (data.title || '').toString().trim(),
        desc: (data.seoDesc || '').toString().replace(/\s+/g, ' ').trim(),
        date: data.date ? new Date(data.date) : new Date(0),
      };
    })
    // llms.txt 里放太多低质标题只会稀释信号，这里按日期取最近 200 篇
    .sort((a, b) => b.date - a.date)
    .slice(0, 200);
}

const postLines = posts
  .map((p) => `- [${p.title}](${SITE}/blog/${p.slug}/)${p.desc ? `: ${p.desc.slice(0, 160)}` : ''}`)
  .join('\n');

const llms = `# Bindvor

> A 12-key CAD pad with QMK firmware and VIA remapping, shipped with software for four capabilities: learning, practice, drawing review and drawing comparison. All four require the pad and run locally — drawings are never uploaded, and the software is not sold as a subscription.

## Core pages
- [Home](${SITE}/): what Bindvor makes, in one page
- [B12](${SITE}/b12/): 12-key CAD pad — QMK firmware with VIA remapping, OLED, mappable knob, factory CAD mapping
- [Drill](${SITE}/drill/): the software that ships with the pad — learning, practice, review and comparison
- [Learn](${SITE}/learn/): CAD command learning as 1,800+ one-command segments with key-light guidance
- [Train](${SITE}/train/): practice on 200+ task drawings using your own CAD application and keyboard
- [Check](${SITE}/check/): local drawing review against 1,700+ check points — reports differences, not a score
- [Compare](${SITE}/compare/): compare two DXF drawings on the pad without opening CAD
- [Writing](${SITE}/blog/): measured notes on CAD input and command frequency
- [About](${SITE}/about/)
- [Contact](${SITE}/contact/)

## Articles
${postLines || '- (no articles yet)'}
`;

fs.writeFileSync(path.join(DIST, 'llms.txt'), llms);

console.log(
  `[gen-seo] ${pages.length} 个页面 → sitemap-0.xml；${posts.length} 篇文章 → llms.txt；域=${SITE}`
);
