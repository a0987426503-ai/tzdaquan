import { defineConfig, type HeadConfig } from 'vitepress'
import { SITE_CONFIG } from '../data/siteConfig'

const SECTION_LABELS: Record<string, { name: string; path: string }> = {
  'pine-directory': { name: '避坑总库', path: '/pine-directory/' },
  'provider-records': { name: '服务商名录', path: '/provider-records/' },
  'client-wiki': { name: '多端客户端百科', path: '/client-wiki/' },
  'network-protocols': { name: '协议与线路观测', path: '/network-protocols/' },
  'safety-guide': { name: '主备容灾与防踩坑', path: '/safety-guide/' },
  'plan-calculator': { name: '方案精算', path: '/plan-calculator/' }
}

function toCanonicalPath(relativePath: string): string {
  if (relativePath === 'index.md') return '/'
  if (relativePath.endsWith('/index.md')) {
    return '/' + relativePath.slice(0, -'index.md'.length)
  }
  return '/' + relativePath.replace(/\.md$/, '.html')
}

export default defineConfig({
  lang: SITE_CONFIG.language,
  title: SITE_CONFIG.brand,
  titleTemplate: `:title | ${SITE_CONFIG.brand}`,
  description:
    '聚焦账号隔离、月付先测与双订阅主备容灾实操，收录 15 家服务商档案、套餐价格库、客户端排障与晚高峰观测方法。',
  cleanUrls: false,
  appearance: false,
  lastUpdated: false,
  head: [
    ['meta', { name: 'theme-color', content: '#1d5c48' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_CONFIG.brand} RSS`, href: '/feed.xml' }]
  ],
  markdown: {
    lineNumbers: false
  },
  transformPageData(pageData) {
    if (pageData.relativePath === '404.md' || pageData.relativePath === 'not-found.md') {
      return
    }
    const canonicalPath = toCanonicalPath(pageData.relativePath)
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${canonicalPath}`
    const title = pageData.frontmatter.title || pageData.title || SITE_CONFIG.brand
    const description =
      pageData.frontmatter.description ||
      '防踩坑、账号隔离与主备容灾实操档案，覆盖 15 家服务商套餐核对、客户端分流与晚高峰验证指南。'
    const updatedAt = pageData.frontmatter.updatedAt || SITE_CONFIG.lastUpdated

    const head: HeadConfig[] = []
    head.push(['meta', { name: 'robots', content: 'index, follow' }])
    head.push(['link', { rel: 'canonical', href: canonicalUrl }])
    head.push(['meta', { property: 'og:site_name', content: SITE_CONFIG.brand }])
    head.push(['meta', { property: 'og:title', content: title }])
    head.push(['meta', { property: 'og:description', content: description }])
    head.push(['meta', { property: 'og:url', content: canonicalUrl }])
    head.push(['meta', { property: 'og:type', content: canonicalPath === '/' ? 'website' : 'article' }])

    // Build BreadcrumbList JSON-LD
    const parts = pageData.relativePath.split('/')
    const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
      {
        '@type': 'ListItem',
        position: 1,
        name: '首页',
        item: `${SITE_CONFIG.siteUrl}/`
      }
    ]
    if (parts.length > 1 && SECTION_LABELS[parts[0]] && parts[1] !== 'index.md') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: SECTION_LABELS[parts[0]].name,
        item: `${SITE_CONFIG.siteUrl}${SECTION_LABELS[parts[0]].path}`
      })
    }
    if (canonicalPath !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: breadcrumbItems.length + 1,
        name: pageData.frontmatter.shortTitle || title,
        item: canonicalUrl
      })
    }

    const jsonLdNodes: Array<Record<string, unknown>> = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems
      }
    ]

    if (canonicalPath === '/') {
      jsonLdNodes.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brand,
        alternateName: SITE_CONFIG.subbrand,
        url: `${SITE_CONFIG.siteUrl}/`,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.siteUrl}/pine-directory/search.html?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      })
    } else {
      jsonLdNodes.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        dateModified: updatedAt,
        datePublished: updatedAt,
        mainEntityOfPage: canonicalUrl,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.brand
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brand
        }
      })
    }

    const faqs = pageData.frontmatter.faqs as Array<{ q: string; a: string }> | undefined
    if (Array.isArray(faqs) && faqs.length > 0) {
      jsonLdNodes.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }))
      })
    }

    for (const node of jsonLdNodes) {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(node)])
    }

    pageData.frontmatter.head = [...(pageData.frontmatter.head || []), ...head]
  }
})
