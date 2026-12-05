#!/usr/bin/env node
import fs from 'node:fs/promises'
import path from 'node:path'
import * as cheerio from 'cheerio'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist')
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml')
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
const isDryRun = process.argv.includes('--dry-run')

async function findKeyFile() {
  const entries = await fs.readdir(DIST_DIR, { withFileTypes: true })
  const match = entries.find((e) => e.isFile() && /^[a-f0-9]{32}\.txt$/i.test(e.name))
  if (!match) {
    throw new Error(`未在 ${DIST_DIR} 根目录找到 32 位十六进制 IndexNow 验证文件 (<key>.txt)`)
  }
  const content = (await fs.readFile(path.join(DIST_DIR, match.name), 'utf8')).trim()
  if (!/^[a-f0-9]{32}$/i.test(content)) {
    throw new Error(`验证文件 ${match.name} 内容格式不是合法的 32 位十六进制 Key`)
  }
  return { fileName: match.name, key: content }
}

async function readSitemapUrls() {
  const xml = await fs.readFile(SITEMAP_PATH, 'utf8')
  const $ = cheerio.load(xml, { xmlMode: true })
  const urls = []
  $('url > loc').each((_, el) => {
    const loc = $(el).text().trim()
    if (loc) urls.push(loc)
  })
  return Array.from(new Set(urls))
}

async function main() {
  const { fileName, key } = await findKeyFile()
  const urlList = await readSitemapUrls()
  if (urlList.length === 0) {
    throw new Error('sitemap.xml 中未解析到任何 URL')
  }

  const firstUrl = new URL(urlList[0])
  const host = firstUrl.hostname
  const keyLocation = `${firstUrl.protocol}//${host}/${fileName}`

  const payload = {
    host,
    key,
    keyLocation,
    urlList
  }

  if (isDryRun) {
    console.log(`[Dry-Run] 已从 sitemap.xml 解析 ${urlList.length} 条 URL`)
    console.log(JSON.stringify({ ...payload, urlList: urlList.slice(0, 5).concat([`... 共 ${urlList.length} 条`]) }, null, 2))
    return
  }

  console.log(`正在向 IndexNow 提交来自 sitemap.xml 的 ${urlList.length} 条 URL（host=${host}）...`)
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  })
  const text = await res.text()
  console.log(`IndexNow 响应状态: HTTP ${res.status} ${res.statusText}`)
  if (text) console.log(`响应内容: ${text}`)

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1
  }
}

main().catch((err) => {
  console.error('IndexNow 自动提交失败:', err.message)
  process.exit(1)
})
