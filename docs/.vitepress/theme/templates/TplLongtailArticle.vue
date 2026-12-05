<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { CONTENT_REGISTRY } from '../../../data/contentRegistry'
import { usePineslateReadingProgress } from '../composables/usePineslateEnhancements'

const { frontmatter, page } = useData()
const { progress } = usePineslateReadingProgress()

const relatedDocs = computed(() => {
  const customUrls = (frontmatter.value.related as string[]) || []
  if (customUrls.length > 0) {
    return CONTENT_REGISTRY.filter((c) => customUrls.includes(c.url)).slice(0, 4)
  }
  const currentUrl = '/' + (page.value.relativePath || '').replace(/\.md$/, '.html')
  return CONTENT_REGISTRY.filter((c) => c.url !== currentUrl).slice(0, 3)
})
</script>

<template>
  <div class="pineslate-tpl-longtail">
    <div class="pineslate-reading-progress" :style="{ width: progress + '%' }" aria-hidden="true" />

    <article class="pineslate-panel pineslate-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge">{{ frontmatter.category || '实操指南' }}</span>
        <span class="pineslate-badge pineslate-badge-neutral">核校日期：{{ frontmatter.updatedAt || '2026-12-05' }}</span>
      </div>

      <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>

      <div v-if="frontmatter.verdict" class="pineslate-panel-alt" style="margin: 14px 0 18px; border-left: 4px solid var(--pineslate-accent);">
        <strong>直接结论（Answer-First）：</strong>{{ frontmatter.verdict }}
      </div>

      <div class="pineslate-prose">
        <Content />
      </div>
    </article>

    <section v-if="relatedDocs.length > 0" class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">延伸阅读与相关排障档案</h2>
      </div>
      <div class="pineslate-grid-3">
        <a
          v-for="doc in relatedDocs"
          :key="doc.url"
          :href="doc.url"
          class="pineslate-provider-card"
          style="display: block; text-decoration: none;"
        >
          <span class="pineslate-badge pineslate-badge-neutral">{{ doc.section }}</span>
          <h3 style="margin: 8px 0 6px; font-size: 0.98rem; color: var(--pineslate-ink);">{{ doc.title }}</h3>
          <p style="margin: 0; font-size: 0.83rem; color: var(--pineslate-muted);">{{ doc.summary }}</p>
        </a>
      </div>
    </section>
  </div>
</template>
