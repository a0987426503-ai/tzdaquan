<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { page, frontmatter } = useData()

interface Crumb {
  label: string
  url?: string
}

const SECTION_MAP: Record<string, { label: string; url: string }> = {
  'pine-directory': { label: '避坑总库', url: '/pine-directory/' },
  'provider-records': { label: '服务商名录', url: '/provider-records/' },
  'client-wiki': { label: '多端客户端百科', url: '/client-wiki/' },
  'network-protocols': { label: '协议与线路观测', url: '/network-protocols/' },
  'safety-guide': { label: '主备容灾与防踩坑', url: '/safety-guide/' },
  'plan-calculator': { label: '方案精算', url: '/plan-calculator/' }
}

const crumbs = computed<Crumb[]>(() => {
  const rel = page.value.relativePath || ''
  if (rel === 'index.md') return []
  const parts = rel.split('/')
  const list: Crumb[] = [{ label: '首页', url: '/' }]
  if (parts.length > 1 && SECTION_MAP[parts[0]]) {
    const sec = SECTION_MAP[parts[0]]
    if (parts[1] !== 'index.md') {
      list.push({ label: sec.label, url: sec.url })
    }
  }
  list.push({ label: frontmatter.value.shortTitle || frontmatter.value.title || page.value.title })
  return list
})
</script>

<template>
  <nav v-if="crumbs.length > 0" class="pineslate-breadcrumb" aria-label="面包屑导航">
    <template v-for="(c, idx) in crumbs" :key="idx">
      <span v-if="idx > 0" class="pineslate-breadcrumb-sep">/</span>
      <a v-if="c.url" :href="c.url">{{ c.label }}</a>
      <span v-else aria-current="page">{{ c.label }}</span>
    </template>
  </nav>
</template>
