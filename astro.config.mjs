// @ts-check
import { defineConfig } from 'astro/config';

// TinaCMS 按需启用（默认关闭）。
//
// 为什么默认关：Tina 的 Astro 集成在构建时会初始化 admin 包，
// 需要 NEXT_PUBLIC_TINA_CLIENT_ID / TINA_TOKEN，缺了就直接失败。
// 而我们的内容流程是「Markdown + scripts/normalize-content.mjs 校验」，
// 不依赖任何 CMS 服务——构建链保持零外部依赖。
//
// 需要图形化编辑时：
//   ENABLE_TINA=1 NEXT_PUBLIC_TINA_CLIENT_ID=... TINA_TOKEN=... npm run dev
const enableTina = process.env.ENABLE_TINA === '1';

const integrations = [];
const vitePlugins = [];

if (enableTina) {
  const { default: tina } = await import('@tinacms/astro/integration');
  const { tinaAdminDevRedirect } = await import('@tinacms/astro/vite');
  const { default: react } = await import('@astrojs/react');
  integrations.push(react(), tina());
  vitePlugins.push(tinaAdminDevRedirect());
}

export default defineConfig({
  output: 'static',
  // 主域必须写死在这里：canonical / og:url / sitemap 全部由它推导。
  // 之前没有 site，导致线上 sitemap 与文章链接全部落到 *.pages.dev 子域，
  // 主域攒不到权重。可用 SITE_URL 覆盖以支持站群。
  site: process.env.SITE_URL || 'https://bindvor.com',
  // 目录型产物（/blog/x/index.html）与带斜杠 URL 保持一致，避免重复内容
  trailingSlash: 'always',
  integrations,
  vite: {
    plugins: vitePlugins,
    ssr: { noExternal: ['@tinacms/astro', '@tinacms/bridge'] },
  },
});
