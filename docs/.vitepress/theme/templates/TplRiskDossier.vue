<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { CONTENT_REGISTRY } from '../../../data/contentRegistry'

const { frontmatter, page } = useData()

const peerDossiers = computed(() => {
  const currentUrl = '/' + (page.value.relativePath || '').replace(/\.md$/, '.html')
  return CONTENT_REGISTRY.filter((c) => c.template === 'risk-dossier' && c.url !== currentUrl)
})
</script>

<template>
  <div class="pineslate-tpl-risk-dossier">
    <section class="pineslate-panel pineslate-reveal" style="border-top: 4px solid var(--pineslate-danger);">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge" style="background: var(--pineslate-danger-soft); color: var(--pineslate-danger); border-color: rgba(148, 52, 45, 0.25);">
          风险情报与防踩坑档案
        </span>
        <span class="pineslate-badge pineslate-badge-neutral">核校：{{ frontmatter.updatedAt || '2026-12-05' }}</span>
      </div>
      <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>
    </section>

    <article class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </article>

    <section v-if="peerDossiers.length > 0" class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">同系列防踩坑与安全隔离档案</h2>
      </div>
      <div class="pineslate-grid-3">
        <a
          v-for="d in peerDossiers"
          :key="d.url"
          :href="d.url"
          class="pineslate-provider-card"
          style="display: block; text-decoration: none;"
        >
          <strong style="display: block; margin-bottom: 6px; color: var(--pineslate-ink);">{{ d.title }}</strong>
          <p style="margin: 0; font-size: 0.84rem; color: var(--pineslate-muted);">{{ d.summary }}</p>
        </a>
      </div>
    </section>
  </div>
</template>
