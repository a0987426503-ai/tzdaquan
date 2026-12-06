import fs from 'node:fs/promises'
import path from 'node:path'
import * as cheerio from 'cheerio'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist')
const PREVIEW_DIR = path.join(ROOT_DIR, 'local-preview')

const FORBIDDEN_PATTERNS = [
  '__SITE_DOMAIN__',
  '__SITE_BRAND__',
  '__SITE_SUBBRAND__',
  '__INDEXNOW_KEY__',
  '#R##N#',
  '#TAB#',
  '核验状态：待实测核验',
  '用户提供套餐价格信息',
  '含推广链接，通过链接注册可能为本站带来佣金',
  '对照基线 A',
  '对照基线 B',
  '对照基线 C',
  '文章专题导航',
  '苍松观测刊'
]

const REQUIRED_GO_PATHS = [
  '/go/huanqiuti',
  '/go/dalaoyun',
  '/go/yunjiexian',
  '/go/shenxing',
  '/go/liulianyun',
  '/go/shandianshu',
  '/go/kexinyun',
  '/go/sujie',
  '/go/kuailikuaili',
  '/go/bianyuanjiedian',
  '/go/yuntu',
  '/go/kunpeng',
  '/go/shunyun',
  '/go/jilianyun',
  '/go/guangnianti'
]

const REQUIRED_REDIRECT_TARGETS = [
  'https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0',
  'https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa',
  'https://pp01.yunjiexianaff.com/#/?code=6Y9vSMcc',
  'https://pps123.shenxingaff.com/#/?code=6tQ7zHUc',
  'https://123pp01.liulianyunaff.com/#/?code=MsZP3u7G',
  'https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB',
  'https://everett7623.kosingaff.com/#/?code=sFKkfEYs',
  'https://pygllc.speedworldaff.cc/#/?code=kcoensXG',
  'https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F',
  'https://wep.edgenovaaff.com/#/?code=mLLL6h6F',
  'https://super.ytjcok.org/#/register?code=poKwFVtv',
  'https://kunpengjiasu.com/#/register?code=WPugVZUe',
  'https://ddd.jichang.best/#/register?code=nldUZaYc',
  'https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO',
  'https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO'
]

async function collectHtmlFiles(dir, base = dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const list = []
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      list.push(...(await collectHtmlFiles(full, base)))
    } else if (e.name.endsWith('.html')) {
      list.push({ full, rel: path.relative(base, full).replace(/\\/g, '/') })
    }
  }
  return list
}

async function main() {
  const errors = []
  const distHtml = await collectHtmlFiles(DIST_DIR)
  const previewHtml = await collectHtmlFiles(PREVIEW_DIR)

  if (distHtml.length < 40) {
    errors.push(`dist HTML 页面数量不足：仅 ${distHtml.length} 页`)
  }
  if (previewHtml.length !== distHtml.length) {
    errors.push(`local-preview 页面数 (${previewHtml.length}) 与 dist (${distHtml.length}) 不一致`)
  }

  for (const f of distHtml) {
    const html = await fs.readFile(f.full, 'utf8')
    const $ = cheerio.load(html)

    // 1. Forbidden placeholders / strings
    for (const pat of FORBIDDEN_PATTERNS) {
      if (html.includes(pat)) {
        errors.push(`[${f.rel}] 命中禁用占位符或违规文本: ${pat}`)
      }
    }

    // 2. Strictly 1 <h1> per page
    const h1Count = $('h1').length
    if (h1Count !== 1) {
      errors.push(`[${f.rel}] <h1> 数量异常: ${h1Count}（应严格为 1）`)
    }

    // 3. Canonical & JSON-LD checks (skip 404.html)
    if (f.rel !== '404.html') {
      const canonical = $('link[rel="canonical"]').attr('href')
      if (!canonical || !canonical.startsWith('https://tizidaquan.mom/')) {
        errors.push(`[${f.rel}] 缺少规范 canonical 链接: ${canonical}`)
      }
      const jsonLdCount = $('script[type="application/ld+json"]').length
      if (jsonLdCount < 1) {
        errors.push(`[${f.rel}] 缺少 JSON-LD 结构化数据`)
      }
    }

    // 4. Telegram contact & nofollow sponsored on commercial links
    if (!html.includes('@swbl1100')) {
      errors.push(`[${f.rel}] 页脚或页面缺失 @swbl1100 联系方式`)
    }

    $('a[href^="/go/"]').each((_, el) => {
      const rel = $(el).attr('rel') || ''
      const target = $(el).attr('target') || ''
      if (!rel.includes('nofollow') || !rel.includes('noopener') || !rel.includes('noreferrer') || target !== '_blank') {
        errors.push(`[${f.rel}] 站内跳转外链缺少标准 target/rel 属性: ${$(el).attr('href')} (rel=${rel})`)
      }
    })
  }

  // 5. Check homepage has all 15 /go/* redirect paths, real stats, SVG, double-header nav & static readability
  const homeHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8')
  const $home = cheerio.load(homeHtml)
  for (const goPath of REQUIRED_GO_PATHS) {
    if (!homeHtml.includes(goPath)) {
      errors.push(`[index.html] 缺失站内中转路径: ${goPath}`)
    }
  }
  const navLabels = $home('.pineslate-nav-list > li > a, .pineslate-nav-list > li > button span:first-child')
    .map((_, el) => $home(el).text().trim())
    .get()
  const expectedNav = ['避坑总库', '主备容灾', '服务商名录', '软件与网络', '方案精算']
  if (JSON.stringify(navLabels) !== JSON.stringify(expectedNav)) {
    errors.push(`[index.html] 顶部双层居中导航项不匹配: ${JSON.stringify(navLabels)}`)
  }
  if ($home('.pineslate-main svg').length < 1) {
    errors.push('[index.html] 静态 HTML 缺少内置 SVG 拓扑图')
  }
  if ($home('.pineslate-collapsible-body').text().trim().length < 50) {
    errors.push('[index.html] 折叠面板在静态 HTML 中内容缺失')
  }

  // Check deep review & pricing matrix static readability
  const deepHtml = await fs.readFile(path.join(DIST_DIR, 'provider-records', 'huanqiuti-deep-review.html'), 'utf8')
  const $deep = cheerio.load(deepHtml)
  const deepChars = $deep('.pineslate-prose').text().replace(/\s+/g, '').length
  if (deepChars < 4000) {
    errors.push(`[huanqiuti-deep-review.html] 深度评测正文过短: ${deepChars} 字`)
  }

  // 6. Check SEO/Offline files
  const requiredArtifacts = [
    path.join(DIST_DIR, 'sitemap.xml'),
    path.join(DIST_DIR, 'feed.xml'),
    path.join(DIST_DIR, 'robots.txt'),
    path.join(DIST_DIR, '_redirects'),
    path.join(DIST_DIR, '.htaccess'),
    path.join(DIST_DIR, 'e8a4c91f7b2d40e39a5f12c68d0b3e74.txt'),
    path.join(DIST_DIR, 'pagefind', 'pagefind.js'),
    path.join(PREVIEW_DIR, 'index.html'),
    path.join(ROOT_DIR, '本地预览.html')
  ]
  for (const p of requiredArtifacts) {
    try {
      await fs.access(p)
    } catch {
      errors.push(`缺少关键构建产物: ${p}`)
    }
  }

  // Verify _redirects format and rules
  const redirectsRaw = await fs.readFile(path.join(DIST_DIR, '_redirects'), 'utf8')
  const redirectLines = redirectsRaw.trimEnd().split(/\r?\n/)
  for (const line of redirectLines) {
    if (!line.startsWith('/')) {
      errors.push(`[_redirects] 存在非 "/" 开头的规则行: ${line}`)
    }
  }
  if (!redirectLines.includes('/index.html / 301')) {
    errors.push('[_redirects] 缺少 /index.html / 301 规则')
  }
  for (const targetUrl of REQUIRED_REDIRECT_TARGETS) {
    if (!redirectsRaw.includes(targetUrl)) {
      errors.push(`[_redirects] 缺少目标推广跳转: ${targetUrl}`)
    }
  }

  // Verify robots.txt has Disallow: /go/ and Sitemap
  const robotsContent = await fs.readFile(path.join(DIST_DIR, 'robots.txt'), 'utf8')
  if (!robotsContent.includes('Disallow: /go/') || !robotsContent.includes('Sitemap: https://tizidaquan.mom/sitemap.xml')) {
    errors.push('[robots.txt] 缺少 Disallow: /go/ 或正确的 Sitemap 地址')
  }

  // Verify sitemap.xml uses new domain and no stale domain remains
  const sitemapContent = await fs.readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf8')
  if (!sitemapContent.includes('https://tizidaquan.mom/') || sitemapContent.includes('pineslate-gazette.com')) {
    errors.push('[sitemap.xml] 域名未正确更新为 https://tizidaquan.mom/')
  }

  // 7. Check CSS reduced-motion & offline preview inline CSS
  const previewIndexHtml = await fs.readFile(path.join(PREVIEW_DIR, 'index.html'), 'utf8')
  if (!previewIndexHtml.includes('prefers-reduced-motion') || !previewIndexHtml.includes('pineslate-inlined-css')) {
    errors.push('[local-preview/index.html] 离线预览包缺少内联 CSS 或 prefers-reduced-motion 规则')
  }
  if (previewIndexHtml.includes('<script type="module"')) {
    errors.push('[local-preview/index.html] 离线预览包仍残留会触发 file:// 阻塞的 module script')
  }

  if (errors.length > 0) {
    console.error(`全站自检发现 ${errors.length} 项问题：`)
    for (const err of errors) console.error('  - ' + err)
    process.exit(1)
  }

  console.log(`全站自检全部通过！共核验 ${distHtml.length} 个 dist 页面、${previewHtml.length} 个离线预览页面及全部 15 家推广外链/SEO/结构化数据/无障碍规则。`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
