# P0 部署清单（bindvor.com）

> 目标：让站点真实存在、被搜索引擎发现、被 AI 引擎读到。
> **逐条勾选，不要跳步**。每条都附了验证命令——做完立刻能确认成功与否。

预计耗时：**2–3 小时**（含 DNS 生效等待）。

---

## 阶段 0：本地构建通过

构建是后面一切的前提。**构建不过，别碰部署。**

### 0.1 确认 Node 版本

Astro 要求 `>= 22.23.4`。系统自带的 `/usr/bin/node` 是 22.23.4，WorkBuddy 内置的是 22.22.2（不达标）。

```bash
/usr/bin/node -v      # 必须 ≥ v22.23.4
```

- [ ] Node 版本达标

### 0.2 执行构建

```bash
cd /home/yozma/genesis-motion/site
PATH=/usr/bin:$PATH npm run build
```

期望末尾输出：

```
[gen-seo] N 个页面 → sitemap-0.xml；N 篇文章 → llms.txt；域=https://bindvor.com
```

- [ ] 构建成功，无 ERROR
- [ ] 看到 `[gen-seo]` 那行，且域名是 `bindvor.com`

### 0.3 本地验收产物

```bash
ls dist/sitemap-0.xml dist/sitemap-index.xml dist/llms.txt dist/robots.txt
grep -c "<url>" dist/sitemap-0.xml
head -5 dist/llms.txt
grep -o 'canonical" href="[^"]*"' dist/index.html
```

- [ ] `sitemap-0.xml` 里有意料之中的页面数
- [ ] `llms.txt` 第一行是 `# Bindvor — ...`（如还是 VMT，改 `scripts/gen-seo.mjs` 的标题段）
- [ ] `canonical` 指向 `https://bindvor.com/`，**不是** `*.pages.dev`

> ⚠️ 这里最容易出错：canonical 若仍指向 pages.dev，说明 `astro.config.mjs` 的 `site` 没生效，回头查。

---

## 阶段 1：注册域名（若未注册）

```bash
# 先确认是否可注册
dig +short NS bindvor.com    # 无输出 = 大概率可注册
```

- [ ] 在 Namecheap / Cloudflare Registrar 注册 `bindvor.com`（约 $10/年）
- [ ] **不要在阿里云买**——后面 DNS 要托管到 Cloudflare，跨商迁移多一道手续

---

## 阶段 2：Cloudflare Pages 部署

两条路，选一条。

### 路线 A：Direct Upload（推荐，最快）

不需要 Git，直接推本地 `dist/`。

```bash
npm i -g wrangler
wrangler login
cd /home/yozma/genesis-motion/site
wrangler pages project create bindvor --production-branch main
wrangler pages deploy dist --project-name bindvor
```

输出会给你一个 `https://bindvor.pages.dev` 地址。

- [ ] 部署成功，拿到 `*.pages.dev` 地址
- [ ] 访问该地址能看到首页

### 路线 B：Git 集成（长期更省事）

适合以后频繁更新。

1. 把 `site/` 推到 GitHub（先 `git init`）
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. 构建设置：

| 项 | 值 |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| **环境变量 `NODE_VERSION`** | **`22.23.4`** |
| 环境变量 `SITE_URL` | `https://bindvor.com` |

> **`NODE_VERSION` 必须设**，否则 Cloudflare 默认 Node 18/20，构建直接失败（Astro 版本校验）。

- [ ] 构建日志里 Node 版本是 22.x
- [ ] 部署状态 Success

---

## 阶段 3：绑定自定义域 + DNS

### 3.1 把 DNS 托管到 Cloudflare（最省事）

1. Cloudflare → Add a site → 输入 `bindvor.com`
2. 拿到两条 NS 记录
3. 回 Namecheap（或原注册商）把 NS 改成 Cloudflare 给的那两条
4. 等待生效（通常 10 分钟 – 2 小时）

```bash
dig +short NS bindvor.com     # 应显示 *.ns.cloudflare.com
```

- [ ] NS 已切到 Cloudflare

### 3.2 绑定自定义域

Cloudflare Pages → 项目 → Custom domains → Set up a domain → `bindvor.com`

Cloudflare 会自动创建 CNAME/ALIAS 记录，**apex 域也能处理**（其他 DNS 商通常不支持 apex CNAME，这是选 Cloudflare 的原因）。

- [ ] `bindvor.com` 显示 Active
- [ ] `www.bindvor.com` 也加上（或设一条重定向到主域）

### 3.3 验证线上

```bash
curl -sI https://bindvor.com/ | head -3
curl -s https://bindvor.com/robots.txt | grep -i sitemap
curl -s https://bindvor.com/sitemap-index.xml | head -5
curl -s https://bindvor.com/llms.txt | head -3
curl -s https://bindvor.com/blog/light-language-12-key-cad-keypad/ | grep -o 'canonical" href="[^"]*"'
```

- [ ] 首页 200
- [ ] robots.txt 里 Sitemap 指向 `https://bindvor.com/sitemap-index.xml`
- [ ] sitemap-index.xml 可访问，loc 是 bindvor.com
- [ ] llms.txt 可访问
- [ ] 文章页 canonical 指向 `https://bindvor.com/blog/light-language-12-key-cad-keypad/`

> 这五条全绿，才算"站点真实存在"。任一红，先修再往下。

---

## 阶段 4：Google Search Console

### 4.1 添加资源

https://search.google.com/search-console → 添加资源 → 选 **域名**（Domain）属性

### 4.2 DNS 验证（推荐）

它会给你一条 TXT 记录。在 Cloudflare → DNS → Add record：

| 类型 | 名称 | 内容 |
|---|---|---|
| TXT | `@` | `google-site-verification=xxxxx` |

- [ ] 验证通过

### 4.3 提交 sitemap

左侧 → 索引 → 站点地图 → 输入 `sitemap-index.xml` → 提交

- [ ] 状态显示「成功」
- [ ] 24–48 小时后回来查「已发现网址数」

### 4.4 请求编入索引（加速）

顶部搜索框输入 `https://bindvor.com/blog/light-language-12-key-cad-keypad/` → 请求编入索引

- [ ] 首篇文章已请求索引

---

## 阶段 5：Bing + IndexNow（别跳过）

**为什么必做**：Bing 的索引是多个 AI 搜索产品的底层来源之一。GEO 不能只盯 Google。

### 5.1 Bing Webmaster

https://www.bing.com/webmasters → 添加站点 → 可从 Google Search Console 直接导入（最快）

- [ ] 站点已验证
- [ ] 提交了 `sitemap-index.xml`

### 5.2 IndexNow 密钥

1. Bing Webmaster → IndexNow → 生成 key（一串 UUID）
2. 把 key 存成文件：`site/public/{key}.txt`，文件内容就是 key 本身
3. 重新构建部署，验证：

```bash
curl -s https://bindvor.com/{key}.txt     # 应返回 key 原文
```

- [ ] key 文件可访问

### 5.3 主动推送 URL

```bash
curl -X POST https://api.indexnow.org/indexnow \
  -H "Content-Type: application/json" \
  -d '{
    "host": "bindvor.com",
    "key": "你的KEY",
    "keyLocation": "https://bindvor.com/你的KEY.txt",
    "urlList": [
      "https://bindvor.com/",
      "https://bindvor.com/blog/light-language-12-key-cad-keypad/"
    ]
  }'
```

期望 `200` 或 `202`。

- [ ] 推送返回 200/202

---

## 阶段 6：埋点与回流验证

站点上线后，确认回流线真的收到数据。

### 6.1 设置埋点端点

`public/` 里埋点默认指向 `http://127.0.0.1:8204/api/track/event`，**公网访客打不通**。

在构建时注入：

```bash
PUBLIC_TRACK_ENDPOINT=https://api.bindvor.com/api/track/event PATH=/usr/bin:$PATH npm run build
```

（前提：API 已通过反代暴露到公网，且 CORS/Cloudflare 放行）

- [ ] 站点文章的 `sendBeacon` 指向公网 API
- [ ] 访问文章页后，`content_events` 表出现 `pageview` 记录

```bash
docker exec mtk-postgres psql -U admin -d user_db -c \
  "select event_type, slug, occurred_at from content_events order by id desc limit 5;"
```

- [ ] 能看到自己刚访问产生的记录

---

## 阶段 7：探针验证（第一次真实 GEO 反馈）

```bash
cd /home/yozma/genesis-motion/app/user-server
export GEO_DB_DSN='postgres://admin:...@127.0.0.1:8202/user_db?sslmode=disable'
export USER_JWT_SECRET="$(grep -E '^USER_JWT_SECRET=' ../.env | cut -d= -f2- | tr -d '"')"
export PROBE_PROXY=http://127.0.0.1:7890
go run ./cmd/geo-probe --query "best 12 key macropad for CAD" --domain bindvor.com
```

看两件事：

| 结果 | 含义 |
|---|---|
| 引用列表非空，但没有 bindvor.com | **通道正常**，是索引还没建立（正常，新站要 2–8 周） |
| 引用列表为空 | 引擎没联网，查 `--check` |

- [ ] 探针能跑出引用列表（哪怕不是自己的）

---

## 完成判据

全部满足才算 P0 完成：

- [ ] `https://bindvor.com/` 返回 200，canonical 指向主域
- [ ] `robots.txt` / `sitemap-index.xml` / `llms.txt` 三者线上可访问且域名正确
- [ ] Google Search Console 状态「已验证」，sitemap「成功」
- [ ] Bing Webmaster 已验证，IndexNow 推送返回 200/202
- [ ] 文章页访问后，`content_events` 有 pageview 记录
- [ ] 探针能拿到引用列表

---

## 常见故障

| 现象 | 原因 | 处理 |
|---|---|---|
| 构建报 `Node.js vXX is not supported` | Node < 22.23.4 | `PATH=/usr/bin:$PATH`，或 CF 设 `NODE_VERSION=22.23.4` |
| canonical 指向 `*.pages.dev` | `site` 未生效 | 查 `astro.config.mjs`，或设 `SITE_URL` 环境变量 |
| sitemap 里是旧域名 | 构建缓存 | 删 `dist/` 重构建 |
| 自定义域一直 Pending | NS 未切到 Cloudflare | `dig NS bindvor.com` 确认 |
| Search Console 验证失败 | TXT 记录未生效 | 等 10 分钟，或换 HTML 文件验证 |
| 埋点无数据 | 端点仍是 127.0.0.1 | 构建时注入 `PUBLIC_TRACK_ENDPOINT` |
| llms.txt 里还是 VMT | `gen-seo.mjs` 的标题段未改 | 改脚本，重构建 |

---

**版本**：v1.0 · 2026-11-30
**适用**：bindvor.com 首次上线
**下一步**：完成后进入 P1（第三方提及：Reddit / 目录站 / 评测）
