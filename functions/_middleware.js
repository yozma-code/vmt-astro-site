/**
 * Cloudflare Pages Functions 中间件：把真实 AI/搜索爬虫的访问回传 analytics。
 *
 * 为什么放在边缘：站点是纯静态 Pages，没有服务器日志可读。只有在这里（请求必经之路）
 * 才能拿到真实 UA 与客户端 IP。此前「爬虫统计」用的是定时任务模拟抓取（IP 全空、
 * UA 仅 8 种、每天条数恒定），已清空停用。
 *
 * 设计取舍：
 *   1. 只对 HTML 页面请求做判断（跳过 /_astro/、图片等静态资源），减少函数调用
 *   2. 命中才回传，且用 waitUntil 异步，不阻塞响应
 *   3. 回传失败静默忽略——统计不能影响用户访问
 *   4. 密钥走 Pages 环境变量 GEO_INGEST_TOKEN（在 CF 后台配置，不进代码）
 */

const BOT_PATTERNS = [
  /GPTBot/i,
  /OAI-SearchBot/i,
  /ChatGPT-User/i,
  /ClaudeBot/i,
  /anthropic-ai/i,
  /PerplexityBot/i,
  /Google-Extended/i,
  /Googlebot/i,
  /bingbot/i,
  /CCBot/i,
  /Bytespider/i,
  /Applebot/i,
  /Meta-ExternalAgent/i,
  /DuckDuckBot/i,
];

const INGEST_URL = 'https://api.bindvor.com/api/geo/crawler/ingest';

export async function onRequest(context) {
  const { request, next, env } = context;

  // 只处理文档请求；静态资源不参与统计
  const accept = request.headers.get('accept') || '';
  if (!accept.includes('text/html')) {
    return next();
  }

  const ua = request.headers.get('user-agent') || '';
  if (!BOT_PATTERNS.some((re) => re.test(ua))) {
    return next();
  }

  const token = env && env.GEO_INGEST_TOKEN;
  if (token) {
    const payload = JSON.stringify({
      ua,
      path: new URL(request.url).pathname,
      ip: request.headers.get('cf-connecting-ip') || '',
    });
    context.waitUntil(
      fetch(INGEST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Ingest-Token': token },
        body: payload,
      }).catch(() => {})
    );
  }

  return next();
}
