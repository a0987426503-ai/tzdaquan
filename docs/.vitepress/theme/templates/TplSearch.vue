<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { type ContentSection } from '../../../data/contentRegistry'
import { STATIC_SEARCH_INDEX, type SearchDocumentItem } from '../../../data/searchIndex'

const { frontmatter } = useData()

const query = ref('')
const activeSection = ref<'全部' | ContentSection>('全部')
const pagefindResults = ref<Array<{ url: string; title: string; excerpt: string }>>([])
const usingPagefind = ref(false)

const categories: Array<'全部' | ContentSection> = ['全部', '品牌档案', '套餐资费', '客户端教程', '线路与避坑']

const localMatches = computed<SearchDocumentItem[]>(() => {
  const q = query.value.trim().toLowerCase()
  const base =
    activeSection.value === '全部'
      ? STATIC_SEARCH_INDEX
      : STATIC_SEARCH_INDEX.filter((item) => item.section === activeSection.value)

  if (!q) return base
  return base.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.snippet.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
  )
})

async function runPagefindSearch(q: string) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:' || !q.trim()) {
    pagefindResults.value = []
    usingPagefind.value = false
    return
  }
  try {
    // Dynamic runtime load so local file:// preview or dev without dist/pagefind never breaks build
    const pfUrl = '/pagefind/pagefind.js'
    const pf = await import(/* @vite-ignore */ pfUrl)
    if (pf && typeof pf.search === 'function') {
      const search = await pf.search(q)
      const hydrated = await Promise.all(
        search.results.slice(0, 12).map((r: { data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }> }) => r.data())
      )
      pagefindResults.value = hydrated.map((d) => ({
        url: d.url,
        title: d.meta?.title || d.url,
        excerpt: d.excerpt || ''
      }))
      usingPagefind.value = hydrated.length > 0
    }
  } catch {
    usingPagefind.value = false
  }
}

watch(query, (val) => {
  runPagefindSearch(val)
})

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const initialQ = params.get('q')
  if (initialQ) {
    query.value = initialQ
  }
})
</script>

<template>
  <div class="pineslate-tpl-search">
    <section class="pineslate-panel pineslate-reveal">
      <span class="pineslate-badge">全站结构化检索引擎</span>
      <h1 class="pineslate-h1" style="margin-top: 8px;">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>

      <div class="pineslate-search-form" style="margin-top: 16px;">
        <input
          v-model="query"
          type="search"
          class="pineslate-search-input"
          placeholder="输入服务商名称、优惠码（如 HQ66 / dly88）、客户端或问题关键词..."
          aria-label="输入搜索词"
        />
        <button
          v-if="query"
          type="button"
          class="pineslate-btn pineslate-btn-secondary"
          @click="query = ''"
        >
          清空
        </button>
      </div>

      <div class="pineslate-filter-bar" style="margin-top: 14px; margin-bottom: 0;" role="group" aria-label="按内容分类筛选搜索结果">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="pineslate-pill-btn"
          :class="{ 'is-active': activeSection === cat }"
          @click="activeSection = cat"
        >
          {{ cat }}
        </button>
      </div>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">
          结构化索引命中结果（{{ localMatches.length }} 条）
        </h2>
        <span class="pineslate-section-sub">
          {{ usingPagefind ? '已联动 Pagefind 全文索引' : '本地即时索引模式（离线与在线均可用）' }}
        </span>
      </div>

      <div v-if="localMatches.length > 0" class="pineslate-grid-2">
        <a
          v-for="item in localMatches"
          :key="item.id"
          :href="item.url"
          class="pineslate-provider-card"
          style="display: block; text-decoration: none;"
        >
          <span class="pineslate-badge pineslate-badge-neutral">{{ item.section }}</span>
          <h3 style="margin: 8px 0 6px; font-size: 1.02rem; color: var(--pineslate-ink);">{{ item.title }}</h3>
          <p style="margin: 0 0 8px; font-size: 0.85rem; color: var(--pineslate-muted);">{{ item.snippet }}</p>
          <div style="display: flex; flex-wrap: wrap; gap: 4px;">
            <span
              v-for="tag in item.tags.slice(0, 4)"
              :key="tag"
              style="font-size: 0.74rem; color: var(--pineslate-accent-strong); background: var(--pineslate-accent-soft); padding: 1px 7px; border-radius: 4px;"
            >
              {{ tag }}
            </span>
          </div>
        </a>
      </div>

      <div v-else class="pineslate-panel-alt">
        <strong>未找到完全匹配的条目。</strong>您可以尝试缩短关键词（例如仅输入 <code>Clash</code>、<code>月付</code>、<code>环球梯</code> 或 <code>不限时</code>），或直接浏览下方常用入口：
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
          <a href="/provider-records/" class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary">15 家服务商名录</a>
          <a href="/provider-records/plan-pricing-matrix.html" class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary">套餐价格库</a>
          <a href="/safety-guide/dual-subscription-failover.html" class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary">双订阅容灾方案</a>
          <a href="/plan-calculator/" class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary">方案精算器</a>
        </div>
      </div>

      <!-- Pagefind Full-Text Matches when running over HTTP/HTTPS -->
      <div v-if="usingPagefind && pagefindResults.length > 0" class="pineslate-panel" style="margin-top: 18px;">
        <h3 style="margin: 0 0 10px; font-size: 1.02rem;">Pagefind 全文正文字段命中</h3>
        <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px;">
          <li v-for="pf in pagefindResults" :key="pf.url">
            <a :href="pf.url"><strong>{{ pf.title }}</strong></a>
            <div style="font-size: 0.84rem; color: var(--pineslate-muted);" v-html="pf.excerpt" />
          </li>
        </ul>
      </div>
    </section>

    <div class="pineslate-prose pineslate-section">
      <Content />
    </div>
  </div>
</template>
