<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { PROVIDERS, type BillingTag } from '../../../data/providers'
import PineslateCouponBadge from '../components/PineslateCouponBadge.vue'

const { frontmatter } = useData()

const selectedCycle = ref<'all' | BillingTag>('all')

const matchedProviders = computed(() => {
  const base = PROVIDERS.slice(0, 6)
  if (selectedCycle.value === 'all') return base
  return base.filter((p) => p.billingTags.includes(selectedCycle.value as BillingTag))
})
</script>

<template>
  <div class="pineslate-tpl-commercial-topic">
    <section class="pineslate-panel pineslate-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge">商业选型专题</span>
        <span class="pineslate-badge pineslate-badge-ochre">更新：{{ frontmatter.updatedAt || '2026-12-05' }}</span>
      </div>
      <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>

      <div v-if="frontmatter.verdict" class="pineslate-panel-alt" style="margin-top: 14px; border-left: 4px solid var(--pineslate-accent);">
        <strong>本专题核心选型结论：</strong>{{ frontmatter.verdict }}
      </div>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">主推与可核验阶梯筛选</h2>
        <span class="pineslate-section-sub">先月付验证晚高峰，再决定续费周期</span>
      </div>

      <div class="pineslate-filter-bar">
        <button
          v-for="btn in ([
            { k: 'all', l: '全部高关注梯队' },
            { k: 'monthly', l: '月付起步可测' },
            { k: 'payg', l: '含不限时备用包' },
            { k: 'annual', l: '含 ¥96 年付小包' }
          ] as const)"
          :key="btn.k"
          type="button"
          class="pineslate-pill-btn"
          :class="{ 'is-active': selectedCycle === btn.k }"
          @click="selectedCycle = btn.k"
        >
          {{ btn.l }}
        </button>
      </div>

      <div class="pineslate-grid-2">
        <div
          v-for="p in matchedProviders"
          :key="p.slug"
          class="pineslate-provider-card"
          :style="p.isPrimary ? 'border-color: var(--pineslate-accent); background: #f4faf6;' : ''"
        >
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px;">
            <div>
              <strong style="font-size: 1.08rem;">#{{ p.rank }} {{ p.name }}</strong>
              <span class="pineslate-badge" style="margin-left: 6px;" :class="p.isPrimary ? '' : 'pineslate-badge-neutral'">
                {{ p.featuredTag }}
              </span>
            </div>
            <PineslateCouponBadge :code="p.couponCode" :fallback-label="p.couponLabel" />
          </div>

          <p style="margin: 0 0 8px; font-size: 0.88rem; color: var(--pineslate-ink);">
            <strong>梯度摘要：</strong>{{ p.planDigest }}
          </p>
          <p style="margin: 0 0 12px; font-size: 0.83rem; color: var(--pineslate-muted);">
            <strong>容灾定位：</strong>{{ p.failoverRole }}
          </p>

          <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
            <a :href="p.affiliateUrl" target="_blank" rel="nofollow noopener noreferrer" class="pineslate-btn pineslate-btn-sm">
              {{ p.ctaText }}
            </a>
            <a :href="p.detailUrl" class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary">档案明细</a>
            <a v-if="p.deepReviewUrl" :href="p.deepReviewUrl" class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary">万字评测</a>
          </div>
        </div>
      </div>
    </section>

    <article class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </article>

    <section class="pineslate-panel-alt pineslate-section" style="font-size: 0.86rem; color: var(--pineslate-muted);">
      <strong>商业边界与选购提示：</strong>本站不冒充任何服务商官方，不对退款或永久服务质量作担保。所有价格与优惠码适用范围均以服务商结算页为准，请优先选择短周期验证晚高峰 20:00—23:00 连通稳定度。
    </section>
  </div>
</template>
