# Bindvor GEO + SEO 方案

> 版本：2026-12-10　｜　范围：bindvor.com 主站　｜　配套文档：`product-overview.md`
> 目标：让 AI 引擎在回答"CAD 键盘/学快捷键/查图纸错误/比较两张图"时，**引用我们**；让搜索引擎把这些问句的落地页排到前面。

---

## 一、先看清现状（不要凭感觉定策略）

2026-12-10 用真实探针（Perplexity + DeepSeek）跑了 1,057 条品类级问题，结论直接决定打法：

| 诊断项 | 实测 | 含义 |
|---|---|---|
| 品牌在品类问题里的提及率 | 59.6% | "CAD 键盘"联想**已建立**，硬件不用从零开始 |
| "比较两张 CAD 图"类问题的硬件建议 | **0 次** | 对比场景**完全空白**，且竞品 DraftSight 出现时我们缺席 25.4% |
| "怎么学 CAD 快捷键"类问题的产品建议 | **0 次** | 学习/训练场景**完全空白**，AI 只给方法论 |
| 竞品结构 | 3Dconnexion 6.2%（硬件）/ BricsCAD 6.1%、DraftSight 6.0%（判卷）/ Bluebeam 2.0%（审图） | 硬件与判卷是**两个独立战场**，打法不能混 |
| 信息缺口 | AI 明确写"Bindvor 是否支持 VIA 需向厂商确认" | 产品能力没被抓到，**正在杀转化** |

**三条结论：**
1. 硬件要守（已有 59.6% 基础），重点是"被并列推荐时不缺席"。
2. 学习/训练/对比三块是空白地，先占即得。
3. 技术参数（QMK/VIA/本地处理）必须进结构化规格表，否则 AI 会把"不确定"写成购买风险。

---

## 二、GEO 与 SEO 的分工

| | SEO | GEO |
|---|---|---|
| 面向 | Google / Bing 排名 | ChatGPT / Perplexity / Claude / AI Overviews 的引用 |
| 关键动作 | 关键词覆盖、内链、结构化数据、站点速度 | 直接回答问句、可验证数据点、FAQ 结构、llms.txt、清晰实体定义 |
| 共同底座 | 一个问句 = 一个页面，页面里有"结论 + 表格 + 数字" | 同左 |

实操上二者合并：**每篇内容按"能被人搜索、能被 AI 摘取"双标准写**。

---

## 三、关键词矩阵（按四项能力分簇）

意图标记：`I`=信息型（怎么学/什么是）　`C`=商业调查（买什么/和谁比）　`T`=交易（买）

### 簇 A｜硬件（守住已有 59.6%）
| 关键词 | 意图 | 落地页 |
|---|---|---|
| 12 key macro pad / 12-key keypad | C | /b12/ |
| best keyboard for CAD drafting | C | /b12/ |
| keyboard with CAD shortcuts printed | C | /b12/ |
| programmable keypad for CAD software | C | /b12/ |
| keyboard with VIA support / QMK VIA keyboard | C | /b12/ |
| CAD keyboard alternatives | C | /b12/ |

### 簇 B｜学习 + 训练（空白地，先占）
| 关键词 | 意图 | 落地页 |
|---|---|---|
| how to learn CAD shortcuts | I | /learn/ |
| best way to memorize AutoCAD shortcuts | I | /learn/ |
| CAD shortcut training app | C | /learn/ |
| practice CAD commands for beginners | I | /train/ |
| keyboard trainer for design software | C | /train/ |
| how to get faster at CAD drafting | I | /train/ |

### 簇 C｜审图（已占位，加固）
| 关键词 | 意图 | 落地页 |
|---|---|---|
| how to check a drawing for drafting errors | I | /check/ |
| check CAD drawing against drafting standards | I | /check/ |
| drawing compliance check tool | C | /check/ |
| review architectural drawings for mistakes | I | /check/ |
| CAD drawing QA checklist | I | 博客集群 |

### 簇 D｜对比（最大缺口，主攻）
| 关键词 | 意图 | 落地页 |
|---|---|---|
| how to compare two CAD drawings | I | /compare/ |
| tool to compare drawing revisions | C | /compare/ |
| find differences between two drawing versions | I | /compare/ |
| overlay two drawings to find differences | I | /compare/ |
| compare as-built vs design drawing | I | /compare/ |
| drawing revision comparison software | C | /compare/ |

### 簇 E｜竞品对比（截流）
- `Bluebeam alternative for drawing review`（不是替代，是"更轻的那一步"）
- `DraftSight compare vs hardware check`
- `Stream Deck for CAD`（说明形态差异）
> 竞品页只做客观分工对比，不贬损；每条都写清"什么情况该用对方"。

---

## 四、页面架构（Pillar → Cluster）

```
/b12/        硬件 Pillar（规格表 + 出厂映射 + QMK/VIA + FAQ）
/drill/      软件总览 Pillar（四能力 + 交付物清单）
/learn/      能力页：学（切片 + 灯路 + 屏幕 + APP）
/train/      能力页：练（自有 CAD + 我们图纸）
/check/      能力页：审图（找差距不打分，1700+ 检查点，ISO 摘要）
/compare/    能力页：对比（题库外完图 vs 参考图）
/blog/*      集群文章，每篇 2-3 条内链指回能力页与 /b12/
```

**为什么按能力分页而不是塞进一页**：AI 被问"怎么比较两张图"时，需要一个*正好回答这个问题*的页面；四个能力挤在一页，每个都不够聚焦，匹配度会掉。分页后每页可独立被引用。

---

## 五、内容生产规范（每篇的硬要求）

1. **标题就是用户问句**：`How to Find Differences Between Two CAD Drawings`，不要 `对比功能深度解析`。
2. **首段 80–120 字给结论**，AI 摘取的是这一段。
3. **必须有 1 张表**（方案对比 / 参数 / 检查维度）——AI 引用率最高的结构。
4. **必须有 1 个独有数据点**，来源限定为：
   - 探针实测（我们有全套系统，别人没有）
   - 内容库统计（200+ 任务、1800+ 切片、1700+ 检查点、命令频次分布）
   - 硬件实测（延迟、亮度、功耗）
5. **FAQ 3–4 条**，用买家原话提问。
6. **2–3 条内链**，锚文本含关键词。
7. **主动写边界**："不做什么"段落反而提升可信度与被引用率。

---

## 六、技术侧（必须配齐，否则内容白写）

| 项 | 现状 | 待办 |
|---|---|---|
| 规格表承载参数 | b12 有 8 行，**缺固件/改键** | 加 `Firmware: QMK`、`Remapping: VIA`、`Factory mapping: CAD commands preloaded` |
| JSON-LD | 有基础 | 补 `Product`（含 brand/sku/offers 状态）、`FAQPage`、`HowTo`（审图流程） |
| llms.txt | 已修（16 条，构建生成） | 保持随构建更新，能力页也要进 Core pages |
| sitemap | 构建生成 | 保持 |
| canonical | trailingSlash 统一 | 保持 |
| 实体一致性 | "Bindvor" vs "BindVor" 混用 | 全站统一为 **Bindvor**，JSON-LD 用同一写法 |
| 页面速度 | 静态站 | 保持，不引入重型 JS |

---

## 七、分发（内容写完后必须做的事）

| 渠道 | 做法 | 频率 |
|---|---|---|
| Reddit | r/cad、r/AutoCAD、r/SolidWorks、r/MechanicalEngineering：**只发"实测数据/工具方法"，不做产品广告**；签名放链接 | 每周 1 条 |
| YouTube | 每个能力拍 1 条 60–90 秒演示（灯路指路 / 审图找差异 / 两图对比） | 每月 2 条 |
| GitHub | 把"CAD 检查点清单 + ISO 摘要"开源成 repo（README 指向站点），获取技术背书与外链 | 一次性 |
| 独立站/论坛 | CADTutor、Eng-Tips：回答具体问题，链接到对应能力页 | 每周 1–2 次 |

---

## 八、度量与迭代（闭环，不靠感觉）

| 指标 | 工具 | 目标（90 天） |
|---|---|---|
| 品类问题品牌提及率 | 自有探针系统（`/geo-tools/visibility`） | 59.6% → 70% |
| 对比场景缺席率 | 同上（DraftSight 缺席 25.4%） | ≤15% |
| 学习/训练场景出现次数 | 同上（当前 0） | 出现 ≥10% |
| Google 曝光/点击 | Search Console | 曝光月增 30% |
| AI 引用（回答里带 bindvor.com 链接） | Perplexity citations / 探针 citations 字段 | 每月 ≥5 条 |
| 询盘 | 站点表单 | 每月 ≥3 |

**迭代规则**：每两周跑一次固定问题集（30 条），把"我们缺席且竞品出现"的问题挑出来，每题补一篇内容或改一页文案。这是 GEO 的核心飞轮。

---

## 九、30 / 60 / 90 天

### 第 0–30 天（打底）
- [x] 修规格表信息缺口（QMK / VIA / 出厂映射）
- [ ] 新建 4 个能力页：`/learn/` `/train/` `/check/` `/compare/`
- [ ] 首页定位改为"一台硬件、四项能力、软件不收钱"
- [ ] `/drill/` 升级：四能力 + 交付物清单（200 / 1800 / 1700 / ISO 摘要）
- [ ] 补 JSON-LD：Product + FAQPage
- [ ] 集群文章 4 篇（每能力 1 篇，用真实探针数据）

### 第 31–60 天（攻缺口）
- [ ] 对比场景深挖 6 篇（revision / as-built / overlay / PDF vs DWG / 客户改图 / 版本混乱）
- [ ] 竞品分工页 2 篇（Bluebeam、DraftSight），客观不贬损
- [ ] Reddit 4 条实测帖 + YouTube 2 条演示
- [ ] 开源"检查点清单"repo

### 第 61–90 天（放大）
- [ ] 学习/训练场景 6 篇（切片教学法、命令频次、练习顺序）
- [ ] 探针回流：按缺席问题补内容，第二轮复测
- [ ] 落地页 A/B（灯路演示视频 vs 静态图）
- [ ] 渠道扩展：Product Hunt / Hacker News（硬件发布时）

---

## 十、立即可做的 5 件事（本周）

1. `/b12/` 规格表补 `QMK` / `VIA` / `出厂 CAD 映射`（**修复 AI 劝退**）
2. 首页一句话改成"四合一 + 送软件"
3. `drill` 页补交付物清单（200/1800/1700）
4. 建 `/compare/` 页（最大缺口，已有文章可复用）
5. 全站统一实体写法 **Bindvor**
