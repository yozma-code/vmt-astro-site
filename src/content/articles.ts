import { GENERATED_ARTICLES } from "./articles.generated";
import { GENERATED_CASE_ARTICLES } from "./cases.generated";
export type Article = { slug: string; title: string; description: string; kicker: string; body: string; date: string; updated: string; readMin: number };

const MANUAL_ARTICLES: Article[] = [
  {
    slug: 'check-my-autocad-drawing',
    kicker: 'Guide · Architectural drafting',
    date: '2026-12-08',
    updated: '2026-12-08',
    readMin: 5,
    title: 'How to check if your AutoCAD drawing is correct',
    description: 'A practical checklist for verifying an AutoCAD floor plan before sending it out — and why visual review is not enough.',
    body: `
<p>Most drawing errors are not wrong lines — they are missing lines. Visual review is bad at finding absence.</p>
<h2>1. Start with a reference, not a memory</h2>
<p>If you have no reference sheet, you are checking against your own expectations — which is exactly what produced the mistake. Use the supplied plan, a previous approved drawing, or a template.</p>
<h2>2. Compare entity by entity</h2>
<p>For every element ask: does it exist, is it on the right layer, is it the right size, is it in the right place?</p>
<ul><li><strong>Exist</strong> — walls, openings, blocks, dimensions, text</li><li><strong>Layer</strong> — hatch on the hatch layer, dimensions on dims</li><li><strong>Geometry</strong> — lengths, radii, angles within tolerance</li><li><strong>Position</strong> — insertion points and offsets</li></ul>
<h2>3. Use a tolerance, not “looks right”</h2>
<p>A 2 mm tolerance catches sloppy snaps without flagging legitimate construction differences. Without a tolerance you either miss small errors or chase noise.</p>
<h2>4. Automate the diff</h2>
<p>Export to DXF, compare with the reference programmatically, and list differences: missing entities, moved entities, wrong layers. That is what BINDVOR's checker does — it reports differences, not a score.</p>
<h2>5. Fix, re-check, then plot</h2>
<p>Re-run the check after fixing. A drawing that passes the diff is not “perfect”, but it is consistent with the reference — which is what a reviewer will compare against.</p>
`,
  },
  {
    slug: 'autocad-practice-drawings',
    kicker: 'Guide · Practice',
    date: '2026-12-08',
    updated: '2026-12-08',
    readMin: 4,
    title: 'AutoCAD practice drawings (and how to know you got them right)',
    description: 'Why practising without feedback plateaus, and how to structure practice so each drawing teaches you something.',
    body: `
<p>Practice makes permanent. Without feedback, it makes mistakes permanent too.</p>
<h2>Pick drawings that isolate one skill</h2>
<p>A full floor plan on day one teaches you confusion. Start with a wall run, then openings, then blocks, then dimensions — each drawing should have one thing to get right.</p>
<h2>Keep the reference visible</h2>
<p>Draw next to the reference, not from memory. Memory checks come later; first build the mapping from command to line.</p>
<h2>Check, don't grade</h2>
<p>A grade tells you 72%. A difference list tells you the north wall is 14 mm short and the door block is on the wrong layer. The second one is actionable.</p>
<h2>Repeat the same drawing twice</h2>
<p>Second pass without looking at the video is where the command becomes yours. If you can't, rewatch the stage — not the whole lesson.</p>
`,
  },
  {
    slug: 'how-many-shortcuts',
    kicker: 'Guide · Shortcuts',
    date: '2026-12-08',
    updated: '2026-12-08',
    readMin: 4,
    title: 'How many AutoCAD shortcuts do you actually need?',
    description: 'Command frequency data behind a 12-key, two-layer macropad — and why 96% coverage is enough.',
    body: `
<p>Not 200. Our logs say 12 keys on two layers cover 96.46% of drafting actions.</p>
<h2>The data</h2>
<p>Across 51,328 real AutoCAD sessions, a small set of commands dominates: line, offset, trim, move, copy, dimension, text, extend. The long tail exists, but it is rare enough to live on a second layer or the keyboard.</p>
<h2>Layer 1: the drafting core</h2>
<p>LINE, OFFSET, TRIM, MOVE, COPY, TEXT, DIMLINEAR, EXTEND, UNDO, ESC, ENTER, CHECK.</p>
<h2>Layer 2: the modifiers</h2>
<p>SCALE, ROTATE, MIRROR, HATCH, RECTANG, PLINE, MATCHPROP, FILLET, EXPLODE, JOIN, CIRCLE, ERASE. One encoder press away.</p>
<h2>Why not more keys</h2>
<p>Every extra key costs reach and increases mis-presses. Two layers with a physical switch beat one layer with 30 keys you have to look at.</p>
`,
  },
];

// 自动生成文章：Genesis GEO 文章 + CAD 判卷案例库（公开规模采用 200+ / 1,800+ 模糊表述）
// 两者都是生成文件，重跑脚本只覆盖各自 generated.ts，不碰上面的 MANUAL_ARTICLES。
export const ARTICLES: Article[] = [...MANUAL_ARTICLES, ...GENERATED_ARTICLES, ...GENERATED_CASE_ARTICLES];
