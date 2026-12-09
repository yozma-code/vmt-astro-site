export type Lang = 'en' | 'zh';

export const NAV: Record<Lang, { text: string; href: string; links?: { text: string; href: string }[] }[]> = {
  en: [
    { text: 'Demo', href: '/demo' },
    { text: 'Tour', href: '/how-it-works' },
    { text: 'Products', href: '/products', links: [{ text: 'All products', href: '/products' }, { text: 'Macropad', href: '/products/macropad' }] },
    { text: 'Guides', href: '/learn' },
    { text: 'Support', href: '/support' },
  ],
  zh: [
    { text: '演示', href: '/demo' },
    { text: '产品导览', href: '/how-it-works' },
    { text: '产品', href: '/products', links: [{ text: '全部产品', href: '/products' }, { text: '宏键盘', href: '/products/macropad' }] },
    { text: '指南', href: '/learn' },
    { text: '支持', href: '/support' },
  ],
};

export const FOOTER: Record<Lang, { title: string; links: { text: string; href: string }[] }[]> = {
  en: [
    { title: 'Product', links: [{ text: 'Macropad', href: '/products/macropad' }, { text: 'All products', href: '/products' }] },
    { title: 'Resources', links: [{ text: 'Guides', href: '/learn' }, { text: 'Demo', href: '/demo' }, { text: 'Activate', href: 'https://app.bindvor.com/activate' }] },
    { title: 'Company', links: [{ text: 'Support', href: '/support' }, { text: 'Privacy', href: '/legal/privacy' }, { text: 'Terms', href: '/legal/terms' }, { text: 'Refund', href: '/legal/refund' }] },
  ],
  zh: [
    { title: '产品', links: [{ text: '宏键盘', href: '/products/macropad' }, { text: '全部产品', href: '/products' }] },
    { title: '资源', links: [{ text: '指南', href: '/learn' }, { text: '演示', href: '/demo' }, { text: '激活', href: 'https://app.bindvor.com/activate' }] },
    { title: '公司', links: [{ text: '支持', href: '/support' }, { text: '隐私', href: '/legal/privacy' }, { text: '条款', href: '/legal/terms' }, { text: '退款', href: '/legal/refund' }] },
  ],
};

export const UI: Record<Lang, Record<string, string>> = {
  en: {
    'foot.learning': 'Learning center',
    'foot.rights': '© 2026 BINDVOR. All rights reserved.',
    'lang.other': 'CN',
  },
  zh: {
    'foot.learning': '学习中心',
    'foot.rights': '© 2026 BINDVOR 保留所有权利',
    'lang.other': 'EN',
  },
};

export function langFromPath(pathname: string): Lang {
  return pathname.startsWith('/zh') ? 'zh' : 'en';
}

export function altPath(pathname: string, lang: Lang): string {
  if (lang === 'en') return pathname === '/' ? '/zh/' : `/zh${pathname}`;
  const p = pathname.replace(/^\/zh/, '');
  return p === '' ? '/' : p || '/';
}
