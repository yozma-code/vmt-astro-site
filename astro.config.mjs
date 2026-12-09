// @ts-check
import { defineConfig } from 'astro/config';

// 内容链路唯一入口：Markdown + scripts/normalize-content.mjs 校验。
// 不接任何 CMS：第二写入口会绕过 git 版本链、strict CI 与审计闸门。
export default defineConfig({
  output: 'static',
  // publicDir 默认 'public'。在受限环境（CI / 沙箱）里 Node 的 fs.copyFileSync
  // 可能被安全策略拦成 EPERM，导致 vite 在 prepareOutDir 阶段复制 public/ 时
  // 直接失败。此时设 VITE_SKIP_PUBLIC_COPY=1 指向一个不存在的目录让 vite 跳过
  // 复制（Astro 的 publicDir 只接受字符串，不接受 false），构建后用系统 cp 补齐。
  publicDir: process.env.VITE_SKIP_PUBLIC_COPY === '1' ? '.no-public' : 'public',
  // 主域写死在这里：canonical / og:url / sitemap 全部由它推导，
  // 避免线上 sitemap 落到 *.pages.dev 子域导致主域攒不到权重。
  // 站群化时用 SITE_URL 覆盖。
  site: process.env.SITE_URL || 'https://bindvor.com',
  // 目录型产物（/blog/x/index.html）与带斜杠 URL 保持一致，避免重复内容
  trailingSlash: 'always',
});
