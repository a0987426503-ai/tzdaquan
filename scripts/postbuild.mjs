import fs from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import * as cheerio from 'cheerio'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist')
const PREVIEW_DIR = path.join(ROOT_DIR, 'local-preview')
const SITE_URL = 'https://tizidaquan.mom'
const SITE_BRAND = '梯子大全'
const INDEXNOW_KEY = 'e8a4c91f7b2d40e39a5f12c68d0b3e74'

async function collectFiles(dir, base = dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const results = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...(await collectFiles(full, base)))
    } else {
      results.push({
        fullPath: full,
        relPath: path.relative(base, full).replace(/\\/g, '/')
      })
    }
  }
  return results
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function relToCanonicalPath(relPath) {
  if (relPath === 'index.html') return '/'
  if (relPath.endsWith('/index.html')) {
    return '/' + relPath.slice(0, -'index.html'.length)
  }
  return '/' + relPath
}

async function generateSeoArtifacts(htmlFiles) {
  const urls = []
  const rssItems = []
  const todayIso = new Date().toISOString().split('T')[0]

  for (const file of htmlFiles) {
    if (file.relPath === '404.html') continue
    const html = await fs.readFile(file.fullPath, 'utf8')
    const $ = cheerio.load(html)
    const canonicalPath = relToCanonicalPath(file.relPath)
    const fullUrl = `${SITE_URL}${canonicalPath}`
    const title = ($('title').first().text() || SITE_BRAND).trim()
    const desc = ($('meta[name="description"]').attr('content') || '').trim()

    urls.push({
      loc: fullUrl,
      lastmod: todayIso,
      priority: canonicalPath === '/' ? '1.0' : canonicalPath.endsWith('/') ? '0.8' : '0.7'
    })

    if (canonicalPath !== '/' && canonicalPath !== '/sitemap.html') {
      rssItems.push({
        title,
        link: fullUrl,
        description: desc || title,
        pubDate: new Date().toUTCString()
      })
    }
  }

  // 1. sitemap.xml
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

  // 2. feed.xml (RSS 2.0)
  const feedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_BRAND)} — 防踩坑、账号隔离与主备容灾实操档案</title>
    <link>${SITE_URL}/</link>
    <description>聚焦 2026 稳定机场选型、月付实测与双订阅容灾。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${rssItems
  .slice(0, 30)
  .map(
    (it) => `    <item>
      <title>${escapeXml(it.title)}</title>
      <link>${escapeXml(it.link)}</link>
      <guid>${escapeXml(it.link)}</guid>
      <pubDate>${it.pubDate}</pubDate>
      <description>${escapeXml(it.description)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`
  await fs.writeFile(path.join(DIST_DIR, 'feed.xml'), feedXml, 'utf8')

  // 3. robots.txt
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /go/

Sitemap: ${SITE_URL}/sitemap.xml
`
  await fs.writeFile(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8')

  // 4. Apache .htaccess (compatible with Apache & ignored cleanly on Cloudflare Pages)
  const htaccess = `Options -Indexes
AddDefaultCharset UTF-8
ErrorDocument 404 /404.html

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json image/svg+xml
</IfModule>
`
  await fs.writeFile(path.join(DIST_DIR, '.htaccess'), htaccess, 'utf8')

  // 5. Verify IndexNow verification file
  const keyTarget = path.join(DIST_DIR, `${INDEXNOW_KEY}.txt`)
  await fs.writeFile(keyTarget, `${INDEXNOW_KEY}\n`, 'utf8')
}

function runPagefind() {
  const pagefindCli = path.join(ROOT_DIR, 'node_modules', 'pagefind', 'lib', 'runner', 'bin.cjs')
  console.log('正在生成 Pagefind 全文搜索索引...')
  execFileSync(process.execPath, [pagefindCli, '--site', DIST_DIR], {
    stdio: 'inherit'
  })
}

function toRelativeTarget(fromRelHtml, rawHref) {
  if (!rawHref) return rawHref
  if (
    rawHref.startsWith('http://') ||
    rawHref.startsWith('https://') ||
    rawHref.startsWith('mailto:') ||
    rawHref.startsWith('tel:') ||
    rawHref.startsWith('#') ||
    rawHref.startsWith('javascript:') ||
    rawHref.startsWith('data:')
  ) {
    return rawHref
  }

  let [pathname, hashPart] = rawHref.split('#')
  const [cleanPath, queryPart] = pathname.split('?')

  if (!cleanPath.startsWith('/')) {
    return rawHref
  }

  let targetRel = cleanPath.slice(1)
  if (targetRel === '' || targetRel.endsWith('/')) {
    targetRel = `${targetRel}index.html`
  }

  const fromDir = path.posix.dirname(fromRelHtml)
  let rel = path.posix.relative(fromDir === '.' ? '' : fromDir, targetRel)
  if (!rel || rel === '') rel = 'index.html'
  if (!rel.startsWith('.')) rel = `./${rel}`

  if (queryPart) rel += `?${queryPart}`
  if (hashPart !== undefined) rel += `#${hashPart}`
  return rel
}

function buildOfflineHelperScript(relHomePrefix) {
  return `
<script>
(function () {
  if (window.location.protocol !== 'file:') return;

  function copyFallback(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  document.addEventListener('click', function (e) {
    var copyBtn = e.target.closest('[data-copy-code]');
    if (copyBtn) {
      var code = copyBtn.getAttribute('data-copy-code');
      if (code && copyFallback(code)) {
        copyBtn.classList.add('is-copied');
        copyBtn.textContent = '已复制 ✓';
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          copyBtn.textContent = code;
        }, 2000);
      }
      return;
    }

    var colBtn = e.target.closest('.pineslate-collapsible-toggle');
    if (colBtn) {
      var box = colBtn.closest('.pineslate-collapsible');
      if (box) {
        var collapsed = box.classList.toggle('is-collapsed');
        colBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        colBtn.textContent = collapsed ? '展开全文' : '收起章节';
      }
      return;
    }

    var mobileBtn = e.target.closest('.pineslate-mobile-nav-trigger');
    if (mobileBtn) {
      var nav = document.querySelector('.pineslate-nav-tier');
      if (nav) {
        var shown = nav.style.display === 'block';
        nav.style.display = shown ? '' : 'block';
      }
      return;
    }

    var navTrigger = e.target.closest('.pineslate-nav-trigger');
    if (navTrigger) {
      var dd = navTrigger.parentElement && navTrigger.parentElement.querySelector('.pineslate-dropdown');
      if (dd) {
        var isOpen = dd.style.display === 'block';
        document.querySelectorAll('.pineslate-dropdown').forEach(function (el) { el.style.display = 'none'; });
        dd.style.display = isOpen ? 'none' : 'block';
      }
      return;
    }

    var pill = e.target.closest('.pineslate-pill-btn');
    if (pill && pill.parentElement) {
      pill.parentElement.querySelectorAll('.pineslate-pill-btn').forEach(function (b) { b.classList.remove('is-active'); });
      pill.classList.add('is-active');
    }
  });

  // Allow homepage quick search form in file:// mode to navigate cleanly to local search.html
  var searchForm = document.querySelector('form[action*="search.html"]');
  if (searchForm) {
    searchForm.setAttribute('action', '${relHomePrefix}pine-directory/search.html');
  }
})();
</script>
`
}

async function generateLocalPreview() {
  console.log('正在构建双击可预览离线包 ./local-preview/ ...')
  await fs.rm(PREVIEW_DIR, { recursive: true, force: true })
  await fs.cp(DIST_DIR, PREVIEW_DIR, { recursive: true })

  const allPreviewFiles = await collectFiles(PREVIEW_DIR)
  const cssFiles = allPreviewFiles.filter((f) => f.relPath.endsWith('.css'))
  let combinedCss = ''
  for (const cf of cssFiles) {
    combinedCss += '\n' + (await fs.readFile(cf.fullPath, 'utf8'))
  }

  const htmlFiles = allPreviewFiles.filter((f) => f.relPath.endsWith('.html'))

  for (const file of htmlFiles) {
    const rawHtml = await fs.readFile(file.fullPath, 'utf8')
    const $ = cheerio.load(rawHtml)

    // Remove VitePress ESM module scripts & preloads that trigger CORS/white-screen on file://
    $('script[type="module"]').remove()
    $('link[rel="modulepreload"]').remove()
    $('link[rel="preload"]').remove()

    // Inline critical compiled CSS so local file:// preview always preserves 100% styling
    if (combinedCss.trim().length > 0) {
      $('link[rel="stylesheet"]').remove()
      $('head').append(`<style id="pineslate-inlined-css">${combinedCss}</style>`)
    }

    // Rewrite root-relative links and resource attributes to true relative paths
    $('[href]').each((_, el) => {
      const href = $(el).attr('href')
      if (href && href.startsWith('/') && $(el).attr('rel') !== 'canonical') {
        $(el).attr('href', toRelativeTarget(file.relPath, href))
      }
    })

    $('[src]').each((_, el) => {
      const src = $(el).attr('src')
      if (src && src.startsWith('/')) {
        $(el).attr('src', toRelativeTarget(file.relPath, src))
      }
    })

    $('form[action]').each((_, el) => {
      const action = $(el).attr('action')
      if (action && action.startsWith('/')) {
        $(el).attr('action', toRelativeTarget(file.relPath, action))
      }
    })

    const depth = file.relPath.split('/').length - 1
    const relHomePrefix = depth === 0 ? './' : '../'.repeat(depth)
    $('body').append(buildOfflineHelperScript(relHomePrefix))

    await fs.writeFile(file.fullPath, $.html(), 'utf8')
  }

  // Generate root shortcut 本地预览.html
  const shortcutHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0;url=./local-preview/index.html" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${SITE_BRAND} — 本地离线预览入口</title>
  <style>
    body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; background: #f6f7f3; color: #172620; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    .card { background: #fff; border: 1px solid #d4ddd5; border-radius: 10px; padding: 28px 32px; max-width: 480px; text-align: center; box-shadow: 0 6px 20px rgba(23,38,32,0.08); }
    a.btn { display: inline-block; margin-top: 14px; padding: 10px 20px; background: #1d5c48; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="card">
    <h1 style="margin: 0 0 8px; font-size: 1.3rem;">${SITE_BRAND} · 本地离线预览</h1>
    <p style="margin: 0; color: #4b5c54; font-size: 0.92rem;">正在自动跳转至离线静态站点首页；若浏览器未自动跳转，请点击下方按钮进入。</p>
    <a class="btn" href="./local-preview/index.html">立即打开本地预览</a>
  </div>
</body>
</html>
`
  await fs.writeFile(path.join(ROOT_DIR, '本地预览.html'), shortcutHtml, 'utf8')
}

async function main() {
  const notFoundSrc = path.join(DIST_DIR, 'not-found.html')
  const notFoundDst = path.join(DIST_DIR, '404.html')
  try {
    await fs.access(notFoundSrc)
    await fs.rename(notFoundSrc, notFoundDst)
  } catch {
    // ignore if not present
  }

  const allDistFiles = await collectFiles(DIST_DIR)
  const htmlFiles = allDistFiles.filter((f) => f.relPath.endsWith('.html'))

  await generateSeoArtifacts(htmlFiles)
  runPagefind()
  await generateLocalPreview()
  console.log(`postbuild 完成：共处理 ${htmlFiles.length} 个 HTML 页面，已输出 Pagefind 索引与 ./local-preview/ 离线包。`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
