/**
 * 结构化数据小工具。
 *
 * 为什么要抽出来：FAQPage 的 JSON-LD 需要与页面上可见的 FAQ 完全一致
 * （Google 会校验不一致的结构化数据为作弊），所以只能由同一个 faq 数组生成。
 * 每个页面各写一份的话，改一条 FAQ 就会漏改 schema。
 */

export interface FaqItem {
  q: string;
  a: string;
}

/** 把页面的 FAQ 数组转成 schema.org FAQPage */
export function faqPage(items: FaqItem[]): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/**
 * 硬件商品结构化数据。
 * 价格未公布，所以只给 availability，不写 price（写假价格比不写更糟）。
 */
export function product(opts: {
  name: string;
  description: string;
  url: string;
  sku?: string;
  specs?: { k: string; v: string }[];
}): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: opts.name,
    description: opts.description,
    brand: { '@type': 'Brand', name: 'Bindvor' },
    ...(opts.sku ? { sku: opts.sku } : {}),
    ...(opts.specs
      ? {
          additionalProperty: opts.specs.map((s) => ({
            '@type': 'PropertyValue',
            name: s.k,
            value: s.v,
          })),
        }
      : {}),
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/PreOrder',
      url: opts.url,
    },
  };
}
