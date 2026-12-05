import { CONTENT_REGISTRY, type ContentSection } from './contentRegistry'
import { PROVIDERS } from './providers'

export interface SearchDocumentItem {
  id: string
  url: string
  title: string
  section: ContentSection
  snippet: string
  tags: string[]
}

export const STATIC_SEARCH_INDEX: SearchDocumentItem[] = [
  ...PROVIDERS.map((p) => ({
    id: `provider-${p.slug}`,
    url: p.detailUrl,
    title: `${p.name} 品牌档案与套餐摘要（#${p.rank}）`,
    section: '品牌档案' as ContentSection,
    snippet: `${p.positioning}。${p.planDigest}`,
    tags: [
      p.name,
      p.couponCode ? p.couponCode : '直达注册',
      p.hasPayg ? '不限时流量包' : '周期套餐',
      '服务商名录'
    ]
  })),
  ...CONTENT_REGISTRY.map((entry) => ({
    id: `doc-${entry.url}`,
    url: entry.url,
    title: entry.title,
    section: entry.section,
    snippet: entry.summary,
    tags: entry.keywords
  }))
]
