#!/usr/bin/env node
/**
 * 梯子大全 — IndexNow 增量 URL 提交脚本
 * 仅允许通过命令行参数传入本次新增或修改的 URL/路径，严禁全站批量刷提交。
 * 用法示例：
 *   node push_indexnow.js /provider-records/huanqiuti.html /safety-guide/dual-subscription-failover.html
 *   node push_indexnow.js https://tizidaquan.mom/pine-directory/2026-stable-airport-guide.html
 */

const HOST = 'tizidaquan.mom'
const BASE_URL = `https://${HOST}`
const KEY = 'e8a4c91f7b2d40e39a5f12c68d0b3e74'
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

const rawArgs = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const isDryRun = process.argv.includes('--dry-run')

if (rawArgs.length === 0) {
  console.error('错误：请通过命令行参数传入本次新增或更新的 URL（禁止无参数全站批量提交）。')
  console.error('示例：node push_indexnow.js /provider-records/huanqiuti.html')
  process.exit(1)
}

if (rawArgs.length > 50) {
  console.error('错误：单次增量提交最多允许 50 条 URL，请勿批量全站刷提交。')
  process.exit(1)
}

const urlList = Array.from(
  new Set(
    rawArgs.map((arg) => {
      if (arg.startsWith('http://') || arg.startsWith('https://')) {
        const parsed = new URL(arg)
        if (parsed.hostname !== HOST) {
          throw new Error(`URL 域名与站点 ${HOST} 不一致：${arg}`)
        }
        return parsed.toString()
      }
      const normalizedPath = arg.startsWith('/') ? arg : `/${arg}`
      return `${BASE_URL}${normalizedPath}`
    })
  )
)

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

if (isDryRun) {
  console.log('[Dry-Run] 准备提交的 IndexNow 载荷：')
  console.log(JSON.stringify(payload, null, 2))
  process.exit(0)
}

async function main() {
  console.log(`正在向 IndexNow 提交 ${urlList.length} 条增量 URL...`)
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  })
  const text = await res.text()
  console.log(`HTTP ${res.status} ${res.statusText}`)
  if (text) console.log(text)
  if (!res.ok) {
    process.exit(1)
  }
  console.log('IndexNow 增量提交完成。')
}

main().catch((err) => {
  console.error('IndexNow 提交失败：', err.message)
  process.exit(1)
})
