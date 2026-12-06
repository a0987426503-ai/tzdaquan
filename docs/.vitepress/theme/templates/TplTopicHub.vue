<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { CONTENT_REGISTRY, type ContentSection } from '../../../data/contentRegistry'
import { PROVIDERS } from '../../../data/providers'

const { frontmatter } = useData()

const filterSection = ref<'全部' | ContentSection>('全部')

const scopedEntries = computed(() => {
  const prefix = (frontmatter.value.hubPrefix as string) || ''
  const base = prefix
    ? CONTENT_REGISTRY.filter((item) => item.url.startsWith(prefix))
    : CONTENT_REGISTRY
  if (filterSection.value === '全部') return base
  return base.filter((item) => item.section === filterSection.value)
})

const showProvidersMatrix = computed(() => frontmatter.value.hubPrefix === '/provider-records/')
</script>

<template>
  <div class="pineslate-tpl-topic-hub">
    <section class="pineslate-panel pineslate-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge">{{ frontmatter.hubBadge || '一级栏目总览' }}</span>
        <span class="pineslate-badge pineslate-badge-neutral">共 {{ scopedEntries.length }} 篇专题与档案</span>
      </div>
      <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-filter-bar" role="group" aria-label="栏目维度筛选">
        <button
          v-for="sec in (['全部', '品牌档案', '套餐资费', '客户端教程', '线路与避坑'] as const)"
          :key="sec"
          type="button"
          class="pineslate-pill-btn"
          :class="{ 'is-active': filterSection === sec }"
          @click="filterSection = sec"
        >
          {{ sec }}
        </button>
      </div>

      <div class="pineslate-grid-2">
        <a
          v-for="entry in scopedEntries"
          :key="entry.url"
          :href="entry.url"
          class="pineslate-provider-card"
          style="display: block; text-decoration: none;"
        >
          <div style="display: flex; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
            <span class="pineslate-badge pineslate-badge-neutral">{{ entry.section }}</span>
            <span class="pineslate-mono-num" style="font-size: 0.78rem; color: var(--pineslate-subtle);">{{ entry.updatedAt }}</span>
          </div>
          <h2 style="margin: 0 0 6px; font-size: 1.05rem; color: var(--pineslate-ink); font-family: var(--pineslate-font-serif);">
            {{ entry.title }}
          </h2>
          <p style="margin: 0; font-size: 0.86rem; color: var(--pineslate-muted);">
            {{ entry.summary }}
          </p>
        </a>
      </div>
    </section>

    <section v-if="showProvidersMatrix" class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">15 家已建档服务商速览矩阵</h2>
        <a href="/provider-records/provider-comparison.html" class="pineslate-section-sub">打开横向对比 →</a>
      </div>
      <div class="pineslate-grid-3">
        <div v-for="p in PROVIDERS" :key="p.slug" class="pineslate-provider-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <strong style="font-size: 1rem;">#{{ p.rank }} {{ p.name }}</strong>
            <span class="pineslate-badge" :class="p.isPrimary ? '' : 'pineslate-badge-neutral'">{{ p.featuredTag }}</span>
          </div>
          <p style="margin: 0 0 10px; font-size: 0.84rem; color: var(--pineslate-muted);">{{ p.planDigest }}</p>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <a :href="p.detailUrl" class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary">档案详情</a>
            <a :href="p.affiliateUrl" target="_blank" rel="nofollow noopener noreferrer" class="pineslate-btn pineslate-btn-sm">{{ p.ctaText }}</a>
          </div>
        </div>
      </div>
    </section>

    <div class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </div>
  </div>
</template>
