<script setup lang="ts">
import { useData } from 'vitepress'
import { usePineslateReadingProgress } from '../composables/usePineslateEnhancements'
import PineslateStickyToc from '../components/PineslateStickyToc.vue'

const { frontmatter } = useData()
const { progress } = usePineslateReadingProgress()
</script>

<template>
  <div class="pineslate-tpl-client-wiki">
    <div class="pineslate-reading-progress" :style="{ width: progress + '%' }" aria-hidden="true" />

    <section class="pineslate-panel pineslate-reveal" style="margin-bottom: 22px;">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge">客户端知识百科</span>
        <span v-if="frontmatter.kernel" class="pineslate-badge pineslate-badge-ochre">
          内核：{{ frontmatter.kernel }}
        </span>
        <span v-if="frontmatter.platforms" class="pineslate-badge pineslate-badge-neutral">
          适用平台：{{ frontmatter.platforms }}
        </span>
      </div>
      <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>
    </section>

    <div class="pineslate-article-shell">
      <article class="pineslate-panel pineslate-prose">
        <Content />
      </article>
      <PineslateStickyToc />
    </div>
  </div>
</template>
