#!/usr/bin/env node
/**
 * 从 content-src/blogs/*.md 生成 src/content/articles.generated.ts
 *
 * 为什么放在站点仓库内：文章源原先在 genesis-motion/site/content/blogs，
 * 由 AICAD_DataHub/scripts/sync_articles_to_v2.mjs 跨项目同步。站点迁到本仓库后，
 * 那条链路跨两个项目、两个 git 历史，改一篇稿要动三处。
 * 现在源与产物同仓：content-src/blogs/*.md → 本脚本 → src/content/articles.generated.ts。
 *
 * 规则（与旧同步脚本保持一致，避免历史文章样式漂移）：
 *   - 只收 lang=en（本站主语种）；zh 稿跳过
 *   - 正文开头的 H1 去掉（页面模板已渲染 <h1>，否则一页两个 H1）
 *   - kicker 按标题与正文前 400 字的关键词归类
 *   - readMin = 字数 / 220，下限 3
 *   - 按日期降序排列
 *
 * 用法：npm run build:articles
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'content-src', 'blogs');
const OUT = path.join(ROOT, 'src', 'content', 'articles.generated.ts');

marked.setOptions({ gfm: true, breaks: false });

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return null;
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*"?(.*?)"?\s*$/);
    if (kv) meta[kv[1]] = kv[2];
  }
  return { meta, body: m[2] };
}

function plainText(md) {
  return md
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`>]/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function toDate(iso) {
  return (iso || '').slice(0, 10) || new Date().toISOString().slice(0, 10);
}

function kickerOf(title, body) {
  const t = `${title} ${plainText(body).slice(0, 400)}`.toLowerCase();
  if (/shortcut|keypad|macro|key|light language/.test(t)) return 'Guide · Keypad';
  if (/review|check|quality|diff|audit|compar/.test(t)) return 'Guide · Drawing review';
  if (/practice|learn|draft/.test(t)) return 'Guide · Practice';
  return 'Guide · CAD';
}

if (!fs.existsSync(SRC)) {
  console.error(`❌ 找不到文章源目录: ${SRC}`);
  process.exit(1);
}

const files = fs.readdirSync(SRC).filter((f) => f.endsWith('.md')).sort();
const articles = [];
const skipped = [];

for (const file of files) {
  const raw = fs.readFileSync(path.join(SRC, file), 'utf-8');
  const parsed = parseFrontmatter(raw);
  if (!parsed) {
    skipped.push(`${file}（无 frontmatter）`);
    continue;
  }
  const { meta, body } = parsed;
  if (meta.lang && meta.lang !== 'en') {
    skipped.push(`${file}（lang=${meta.lang}）`);
    continue;
  }
  const slug = file.replace(/\.md$/, '');
  const title = meta.title || slug;
  const cleanBody = body.replace(/^\s*#\s+[^\n]+\n+/, '');
  const words = plainText(cleanBody).split(/\s+/).filter(Boolean).length;
  articles.push({
    slug,
    kicker: kickerOf(title, body),
    date: toDate(meta.date),
    updated: toDate(meta.updated || meta.date),
    readMin: Math.max(3, Math.round(words / 220)),
    title,
    description:
      (meta.seoDesc || '').replace(/…$/, '').replace(/\s+$/, '') || `${title} — BINDVOR guide.`,
    body: marked.parse(cleanBody).trim(),
  });
}

articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

const entries = articles.map((a) => {
  const fields = ['slug', 'kicker', 'date', 'updated', 'readMin', 'title', 'description', 'body'];
  const inner = fields.map((k) => `  ${k}: ${JSON.stringify(a[k])}`).join(',\n');
  return `  {\n${inner}\n  },`;
});

const header = `// 由 scripts/build-articles.mjs 自动生成，请勿手改。
// 来源：content-src/blogs/*.md
// 生成时间：${new Date().toISOString()}
// 内联类型，避免与 articles.ts 形成循环引用（import type 虽会擦除，构建器仍可能告警）。
type Article = { slug: string; title: string; description: string; kicker: string; body: string; date: string; updated: string; readMin: number };

export const GENERATED_ARTICLES: Article[] = [
`;

fs.writeFileSync(OUT, header + entries.join('\n') + '\n];\n', 'utf-8');

console.log(`博客源 ${files.length} 篇 → 生成 ${articles.length} 篇`);
for (const a of articles) console.log(`  ✓ ${a.slug}  ${a.date}  ${a.readMin} min`);
for (const s of skipped) console.log(`  – 跳过 ${s}`);
