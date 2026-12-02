#!/usr/bin/env node
/**
 * normalize-content.mjs —— 按 docs/content-spec.md 检测并修复内容元数据
 *
 * 只做「可机械化」的部分：
 *   - title 去尾部省略号，若已截断则从正文首个 H1 恢复
 *   - seoDesc 若命中模板化句式，用正文首段重写（不编造，只截取）
 *   - slug 去掉哈希后缀、中文与连续横线
 *   - 检测同题重复（标题相似度 > 70%）与过短正文
 *
 * **不做的部分**：不重写正文、不改事实、不补充数据点 —— 那些需要人或模型，
 * 机械脚本硬改只会制造另一种指纹。
 *
 * 用法：
 *   node scripts/normalize-content.mjs              # 只报告
 *   node scripts/normalize-content.mjs --write      # 应用机械修复
 *   node scripts/normalize-content.mjs --min-words 400
 *   node scripts/normalize-content.mjs --strict     # CI 用：有问题退出 1，阻断构建
 *
 * 正文骨架（H2 / 表格 / FAQ / CTA）只检测不自动修 —— 机器硬写会制造新的指纹。
 */
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const STRICT = args.includes('--strict');
const MIN_CHARS = Number((args.find((a) => a.startsWith('--min-words=')) || '').split('=')[1] || 400);
const DIR = path.join(process.cwd(), process.env.CONTENT_DIR || 'content/blogs');

const TEMPLATE_DESC = /^关于.+的(深度)?解析。?$/;
const ELLIPSIS_TAIL = /(…|\.\.\.)\s*$/;

function zhLen(s) {
  return [...s].length;
}

/** 从正文取一段可用的描述：跳过标题行、代码块、过短的句子 */
function deriveDesc(body, limit = 150) {
  const lines = body
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('```') && !l.startsWith('|'));
  let buf = '';
  for (const line of lines) {
    buf += (buf ? ' ' : '') + line;
    if (zhLen(buf) >= limit) break;
  }
  buf = buf.replace(/\s+/g, ' ').trim();
  return zhLen(buf) > limit ? [...buf].slice(0, limit).join('') : buf;
}

/** 从正文找 H1 恢复被截断的标题 */
function h1Of(body) {
  const m = body.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : '';
}

const STOP = new Set(['a','an','the','of','for','to','in','on','and','or','with','your','our','is','are','vs','how','what','why']);

/** 英文 kebab-case：保留 ASCII 词，去停用词与哈希；中文标题返回空串（不硬造） */
function toSlug(title) {
  const words = (title || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const kept = [];
  for (const w of words) {
    if (STOP.has(w) && kept.length === 0) continue; // 首词不停用
    if (STOP.has(w) && kept.length > 0) continue;
    if (/^[0-9a-f]{6,8}$/.test(w)) continue; // 哈希段
    kept.push(w);
    if (kept.length >= 5) break;
  }
  return kept.join('-').replace(/-{2,}/g, '-').replace(/^-|-$/g, '');
}

/** 标题相似度：按字符 bigram 的 Jaccard，够用且不引依赖 */
function similarity(a, b) {
  const norm = (s) => s.toLowerCase().replace(/[\s\p{P}]/gu, '');
  const A = new Set();
  const B = new Set();
  const ga = norm(a);
  const gb = norm(b);
  for (let i = 0; i < ga.length - 1; i++) A.add(ga.slice(i, i + 2));
  for (let i = 0; i < gb.length - 1; i++) B.add(gb.slice(i, i + 2));
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const g of A) if (B.has(g)) inter++;
  return inter / (A.size + B.size - inter);
}

const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md')) : [];
const items = files.map((f) => {
  const full = path.join(DIR, f);
  const raw = fs.readFileSync(full, 'utf-8');
  const { data, content } = matter(raw);
  const body = content.trim();
  return { file: f, full, raw, data, body, chars: zhLen(body) };
});

const problems = [];
const fixes = [];

for (const it of items) {
  const p = [];
  let title = String(it.data.title || '').trim();
  let desc = String(it.data.seoDesc || '').trim();
  let slug = it.file.replace(/\.md$/, '');
  const newData = { ...it.data };

  // 1) 标题截断
  if (ELLIPSIS_TAIL.test(title)) {
    const h1 = h1Of(it.body);
    if (h1 && zhLen(h1) <= 70) {
      p.push(`标题被截断 → 用 H1 恢复：「${h1.slice(0, 30)}…」`);
      title = h1;
      newData.title = h1;
    } else {
      p.push('标题被截断，且正文无 H1 可恢复 —— 正文本身缺结构，需重写');
    }
  }
  if (zhLen(title) > 60) p.push(`标题过长（${zhLen(title)} > 60）`);
  if (/深度解析|全面解析|一站式解析/.test(title)) p.push('标题含空词（深度解析等）');

  // 2) 描述模板化
  if (TEMPLATE_DESC.test(desc)) {
    const derived = deriveDesc(it.body);
    if (zhLen(derived) >= 60) {
      p.push('描述是模板句 → 用正文首段替换');
      newData.seoDesc = derived;
    } else {
      p.push('描述模板化且正文不足以生成，需人工重写');
    }
  } else if (desc && (zhLen(desc) < 100 || zhLen(desc) > 160)) {
    p.push(`描述长度越界（${zhLen(desc)}，建议 120–155）`);
  }

  // 3) slug 脏
  if (/[^a-z0-9-]/.test(slug) || /-\d{6,}$/.test(slug) || /-{2,}/.test(slug)) {
    const clean = toSlug(title || it.data.title);
    if (!clean) {
      p.push('slug 无法自动生成（标题非英文），需人工指定英文 slug');
    } else if (clean !== slug) {
      p.push(`slug 需规范：${slug.slice(0, 34)}… → ${clean}`);
      newData.__slug = clean;
    }
  }

  // 4) 正文过短
  if (it.chars < MIN_CHARS) p.push(`正文过短（${it.chars} 字符 < ${MIN_CHARS}）`);

  // 4b) 正文骨架（docs/content-spec.md 第三节）——只检测，不自动修。
  // 表格是 AI 引擎最爱引用的结构；FAQ/CTA 是转化与长尾问法的入口。
  const h2Count = (it.body.match(/^##\s+\S/mg) || []).length;
  const hasTable = /^\|.+\|\s*$/m.test(it.body);
  const hasFAQ = /(^##\s+FAQ|^##\s+常见问题|^###\s+Q[\d.])/mi.test(it.body);
  // CTA 两种形态都算：显式标题段，或正文末尾的产品页/联系页/相关文章链接。
  // 后者是本站旧稿的实际写法（结尾 footer + Related links），不能误判为缺失。
  const tail = it.body.slice(-600);
  const hasCTA = /^##\s+(CTA|The short version|Next step|Get started|开始)/mi.test(it.body)
    || /\[[^\]]+\]\(\/(b12|drill|contact|about|blog)\/?\)/i.test(tail);
  if (h2Count < 3) p.push(`正文骨架：H2 只有 ${h2Count} 个（规范 ≥3）`);
  if (!hasTable) p.push('正文骨架：缺表格（规范每篇 1 个，AI 引擎引用率最高）');
  if (!hasFAQ) p.push('正文骨架：缺 FAQ 段');
  if (!hasCTA) p.push('正文骨架：缺 CTA / 短结论段');

  // 5) 缺 lang
  if (!newData.lang) p.push('缺 lang 字段（会继承默认 en，中文稿会被标错）');

  if (p.length) problems.push({ file: it.file, items: p, newData, chars: it.chars });
  if (Object.keys(newData).some((k) => k === '__slug' || newData[k] !== it.data[k])) {
    fixes.push({ it, newData });
  }
}

// 同题重复检测
const dup = [];
for (let i = 0; i < items.length; i++) {
  for (let j = i + 1; j < items.length; j++) {
    const ta = String(items[i].data.title || '');
    const tb = String(items[j].data.title || '');
    const s = similarity(ta, tb);
    // 中文标题常靠后缀区分（"从场景到落地" vs "跨境场景下的清单"），
    // 单看整体相似度会漏判，故加一条：前 14 字相同即视为同题
    const samePrefix = ta.replace(/\s/g, '').slice(0, 14) === tb.replace(/\s/g, '').slice(0, 14);
    if (s > 0.7 || samePrefix) dup.push({ a: items[i].file, b: items[j].file, s: s.toFixed(2) });
  }
}

// ── 报告 ───────────────────────────────────────────────────────────────────
console.log(`\n== 内容体检：${items.length} 篇 ==\n`);
for (const r of problems) {
  console.log(`• ${r.file}  (${r.chars} 字符)`);
  for (const i of r.items) console.log(`    - ${i}`);
}
if (!problems.length) console.log('（无元数据问题）');

if (dup.length) {
  console.log('\n== 同题重复（标题相似度 > 70%，必须合并或删除）==');
  for (const d of dup) console.log(`  ${d.s}  ${d.a}  ↔  ${d.b}`);
}

console.log(`\n合计：${problems.length} 篇有元数据问题，${dup.length} 组同题重复`);

// ── CI 闸门 ─────────────────────────────────────────────────────────────────
// 默认报告模式永远 exit 0（方便本地看）；--strict 时任何问题都阻断，
// 避免低质稿混过 build 被部署。注意 --write 的机械修复不会让本次 strict 通过：
// 正文骨架与事实类问题必须人改完后重新跑。
if (STRICT && (problems.length || dup.length)) {
  console.error(`\n❌ 内容质量闸门未通过：${problems.length} 篇问题 + ${dup.length} 组同题重复。构建已阻断。`);
  process.exit(1);
}

// ── 应用修复 ───────────────────────────────────────────────────────────────
if (!WRITE) {
  console.log('\n（报告模式。加 --write 应用标题/描述/slug/lang 的机械修复；正文类问题需人工处理）');
  process.exit(0);
}

let applied = 0;
for (const f of fixes) {
  const { it, newData } = f;
  const out = { ...newData };
  const newSlug = out.__slug;
  delete out.__slug;
  if (!out.lang) out.lang = /[\u4e00-\u9fff]/.test(it.body.slice(0, 300)) ? 'zh' : 'en';

  const body = it.body;
  const rebuilt = matter.stringify(body, out);
  fs.writeFileSync(it.full, rebuilt, 'utf-8');

  if (newSlug && newSlug !== it.file.replace(/\.md$/, '')) {
    const target = path.join(path.dirname(it.full), `${newSlug}.md`);
    if (!fs.existsSync(target)) {
      fs.renameSync(it.full, target);
      console.log(`  renamed: ${it.file} → ${newSlug}.md`);
    } else {
      console.log(`  skip rename（目标已存在）: ${newSlug}.md`);
    }
  }
  applied++;
}
console.log(`\n已修复 ${applied} 篇。正文结构与数据点需人工/模型处理，脚本不碰。`);
