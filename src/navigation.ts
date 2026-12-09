import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Demo', href: getPermalink('/demo') },
    {
      text: 'Tour',
      links: [
        { text: 'Overview', href: getPermalink('/how-it-works') },
        { text: 'Learn shortcuts', href: getPermalink('/learn-cad-shortcuts') },
        { text: 'Practice on real drawings', href: getPermalink('/practice-cad-drawings') },
        { text: 'Check a drawing', href: getPermalink('/check-cad-drawing') },
        { text: 'Compare two drawings', href: getPermalink('/compare-cad-drawings') },
      ],
    },
    {
      text: 'Products',
      links: [
        { text: 'All products', href: getPermalink('/products') },
        { text: 'Macropad', href: getPermalink('/products/macropad') },
      ],
    },
    { text: 'Guides', href: getPermalink('/learn') },
    { text: 'Support', href: getPermalink('/support') },
  ],
  actions: [],
};

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Macropad', href: getPermalink('/products/macropad') },
        { text: 'All products', href: getPermalink('/products') },
          ],
    },
    {
      title: 'Resources',
      links: [
        { text: 'Guides', href: getPermalink('/learn') },
        { text: 'Demo', href: getPermalink('/demo') },
        { text: 'Tour', href: getPermalink('/how-it-works') },
        { text: 'Learn shortcuts', href: getPermalink('/learn-cad-shortcuts') },
        { text: 'Practice', href: getPermalink('/practice-cad-drawings') },
        { text: 'Check a drawing', href: getPermalink('/check-cad-drawing') },
        { text: 'Compare drawings', href: getPermalink('/compare-cad-drawings') },
        { text: 'Activate', href: 'https://app.bindvor.com/activate' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'Support', href: getPermalink('/support') },
        { text: 'Privacy', href: getPermalink('/legal/privacy') },
        { text: 'Terms', href: getPermalink('/legal/terms') },
        { text: 'Refund', href: getPermalink('/legal/refund') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Learning center', href: 'https://app.bindvor.com' },
    { text: 'support@bindvor.com', href: 'mailto:support@bindvor.com' },
  ],
  socialLinks: [],
  footNote: '© 2026 BINDVOR. All rights reserved.',
};
