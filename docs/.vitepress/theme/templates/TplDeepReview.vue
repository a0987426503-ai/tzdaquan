<script setup lang="ts">
import { useData } from 'vitepress'
import { PROVIDERS } from '../../../data/providers'
import { usePineslateReadingProgress } from '../composables/usePineslateEnhancements'
import PineslateCouponBadge from '../components/PineslateCouponBadge.vue'
import PineslateStickyToc from '../components/PineslateStickyToc.vue'
import PineslateSvgTopology from '../components/PineslateSvgTopology.vue'

const { frontmatter } = useData()
const { progress } = usePineslateReadingProgress()
const primary = PROVIDERS[0]
</script>

<template>
  <div class="pineslate-tpl-deep-review">
    <div class="pineslate-reading-progress" :style="{ width: progress + '%' }" aria-hidden="true" />

    <section class="pineslate-spotlight-card pineslate-reveal" style="margin-bottom: 22px;">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px;">
        <div style="flex: 1 1 560px;">
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
            <span class="pineslate-badge">{{ primary.featuredTag }}</span>
            <span class="pineslate-badge pineslate-badge-ochre">万字级深度评测档案</span>
            <PineslateCouponBadge :code="primary.couponCode" :fallback-label="primary.couponLabel" />
          </div>
          <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>
          <p class="pineslate-lead">{{ frontmatter.description }}</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px; min-width: 220px;">
          <a :href="primary.affiliateUrl" target="_blank" rel="nofollow noopener noreferrer" class="pineslate-btn">
            {{ primary.ctaText }}
          </a>
          <a :href="primary.detailUrl" class="pineslate-btn pineslate-btn-secondary">
            查看简化版档案卡片
          </a>
        </div>
      </div>
    </section>

    <div style="margin-bottom: 22px;">
      <PineslateSvgTopology mode="failover" title="环球梯主力 + 不限时备用包双订阅容灾结构图" />
    </div>

    <div class="pineslate-article-shell">
      <article class="pineslate-panel pineslate-prose">
        <Content />
      </article>

      <PineslateStickyToc />
    </div>
  </div>
</template>
