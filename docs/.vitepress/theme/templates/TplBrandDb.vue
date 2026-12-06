<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { PROVIDERS, getProviderBySlug } from '../../../data/providers'
import PineslateCouponBadge from '../components/PineslateCouponBadge.vue'

const { frontmatter } = useData()

const provider = computed(() => {
  return getProviderBySlug((frontmatter.value.providerSlug as string) || 'huanqiuti') || PROVIDERS[0]
})
</script>

<template>
  <div class="pineslate-tpl-brand-db">
    <!-- Top Brand Dossier Header -->
    <section class="pineslate-spotlight-card pineslate-reveal">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: flex-start;">
        <div style="flex: 1 1 520px;">
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px;">
            <span class="pineslate-badge">名录顺位 #{{ provider.rank }}</span>
            <span class="pineslate-badge" :class="provider.isPrimary ? '' : 'pineslate-badge-neutral'">
              {{ provider.featuredTag }}
            </span>
            <PineslateCouponBadge :code="provider.couponCode" :fallback-label="provider.couponLabel" />
          </div>

          <h1 class="pineslate-h1">{{ provider.name }} 品牌档案、套餐结构与防踩坑实操指南</h1>
          <p class="pineslate-lead">{{ provider.positioning }}</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px; min-width: 220px;">
          <a
            :href="provider.affiliateUrl"
            target="_blank"
            rel="nofollow noopener noreferrer"
            class="pineslate-btn"
          >
            {{ provider.ctaText }}
          </a>
          <a
            v-if="provider.deepReviewUrl"
            :href="provider.deepReviewUrl"
            class="pineslate-btn pineslate-btn-secondary"
          >
            阅读 {{ provider.name }} 万字深度评测
          </a>
          <a href="/provider-records/provider-comparison.html" class="pineslate-btn pineslate-btn-secondary">
            与其他服务商横向对比
          </a>
        </div>
      </div>
    </section>

    <!-- Structured Attributes & Plans Table -->
    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-grid-2" style="margin-bottom: 18px;">
        <div class="pineslate-panel">
          <h2 style="margin: 0 0 8px; font-size: 1.05rem;">主备容灾角色定位</h2>
          <p style="margin: 0; font-size: 0.9rem; color: var(--pineslate-muted);">{{ provider.failoverRole }}</p>
        </div>
        <div class="pineslate-panel">
          <h2 style="margin: 0 0 8px; font-size: 1.05rem;">账号与订阅隔离建议</h2>
          <p style="margin: 0; font-size: 0.9rem; color: var(--pineslate-muted);">{{ provider.isolationAdvice }}</p>
        </div>
      </div>

      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">{{ provider.name }} 套餐价格与配额明细</h2>
        <span class="pineslate-section-sub">{{ provider.entryPriceLabel }}</span>
      </div>

      <div v-if="provider.plans.length > 0" class="pineslate-table-wrap">
        <table class="pineslate-table">
          <thead>
            <tr>
              <th>套餐名称</th>
              <th>周期类型</th>
              <th>标示价格</th>
              <th>流量配额说明</th>
              <th>防踩坑选型建议</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="plan in provider.plans" :key="plan.id">
              <td><strong>{{ plan.name }}</strong></td>
              <td><span class="pineslate-badge pineslate-badge-neutral">{{ plan.cycleLabel }}</span></td>
              <td class="pineslate-mono-num" style="font-weight: 700;">{{ plan.priceText }}</td>
              <td>{{ plan.quotaLabel }}</td>
              <td style="font-size: 0.85rem; color: var(--pineslate-muted);">{{ plan.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="pineslate-panel-alt">
        <strong>多梯度档位说明：</strong>多梯度月付/年付可选，具体档位与结算价以服务商页面为准。{{ provider.compactSummary }}
      </div>

      <p style="margin-top: 10px; font-size: 0.83rem; color: var(--pineslate-subtle);">
        核验说明：{{ provider.riskReminder }}
      </p>
    </section>

    <article class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </article>
  </div>
</template>
