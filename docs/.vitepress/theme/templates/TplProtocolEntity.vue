<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { CONTENT_REGISTRY } from '../../../data/contentRegistry'
import PineslateSvgTopology from '../components/PineslateSvgTopology.vue'

const { frontmatter, page } = useData()

const relatedEntities = computed(() => {
  const currentUrl = '/' + (page.value.relativePath || '').replace(/\.md$/, '.html')
  return CONTENT_REGISTRY.filter(
    (c) => (c.template === 'protocol-entity' || c.template === 'perf-report' || c.template === 'client-wiki') && c.url !== currentUrl
  ).slice(0, 4)
})
</script>

<template>
  <div class="pineslate-tpl-protocol-entity">
    <section class="pineslate-panel pineslate-reveal" style="margin-bottom: 20px;">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge">{{ frontmatter.entityType || '网络与协议实体词条' }}</span>
        <span v-if="frontmatter.scope" class="pineslate-badge pineslate-badge-neutral">{{ frontmatter.scope }}</span>
      </div>
      <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>
    </section>

    <div style="margin-bottom: 20px;">
      <PineslateSvgTopology mode="routing" title="跨境传输节点与出口分流机制示意" />
    </div>

    <article class="pineslate-panel pineslate-prose pineslate-reveal">
      <Content />
    </article>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">关联技术词条与客户端配置</h2>
      </div>
      <div class="pineslate-grid-2">
        <a
          v-for="rel in relatedEntities"
          :key="rel.url"
          :href="rel.url"
          class="pineslate-provider-card"
          style="display: block; text-decoration: none;"
        >
          <span class="pineslate-badge pineslate-badge-neutral">{{ rel.section }}</span>
          <h3 style="margin: 8px 0 4px; font-size: 0.98rem; color: var(--pineslate-ink);">{{ rel.title }}</h3>
          <p style="margin: 0; font-size: 0.84rem; color: var(--pineslate-muted);">{{ rel.summary }}</p>
        </a>
      </div>
    </section>
  </div>
</template>
