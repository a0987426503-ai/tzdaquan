<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { ALL_PLANS, PROVIDERS, type ProviderPlan } from '../../../data/providers'
import PineslateCouponBadge from '../components/PineslateCouponBadge.vue'

const { frontmatter } = useData()

type CycleFilter = 'all' | ProviderPlan['cycle'] | 'couponOnly'
const cycleFilter = ref<CycleFilter>('all')

const couponBrandSlugs = new Set(PROVIDERS.filter((p) => p.couponCode).map((p) => p.slug))

const filteredPlans = computed(() => {
  if (cycleFilter.value === 'all') return ALL_PLANS
  if (cycleFilter.value === 'couponOnly') {
    return ALL_PLANS.filter((p) => couponBrandSlugs.has(p.providerSlug))
  }
  return ALL_PLANS.filter((p) => p.cycle === cycleFilter.value)
})

const otherProviders = PROVIDERS.filter((p) => p.plans.length === 0)

function getProviderMeta(slug: string) {
  return PROVIDERS.find((p) => p.slug === slug)
}
</script>

<template>
  <div class="pineslate-tpl-plan-prices">
    <section class="pineslate-panel pineslate-reveal">
      <span class="pineslate-badge">全站套餐价格数据库</span>
      <h1 class="pineslate-h1" style="margin-top: 8px;">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-filter-bar" role="group" aria-label="按套餐周期筛选">
        <button
          v-for="tab in ([
            { k: 'all', l: `全部已登记套餐（${ALL_PLANS.length}档）` },
            { k: 'monthly', l: '月付起步档' },
            { k: 'payg', l: '不限时备用流量包' },
            { k: 'annual', l: '¥96 年付小包' },
            { k: 'couponOnly', l: '支持优惠码品牌' }
          ] as const)"
          :key="tab.k"
          type="button"
          class="pineslate-pill-btn"
          :class="{ 'is-active': cycleFilter === tab.k }"
          @click="cycleFilter = tab.k"
        >
          {{ tab.l }}
        </button>
      </div>

      <div class="pineslate-table-wrap">
        <table class="pineslate-table">
          <thead>
            <tr>
              <th>服务商</th>
              <th>套餐名称</th>
              <th>计费周期</th>
              <th>标示价格</th>
              <th>流量配额</th>
              <th>优惠码</th>
              <th>注册入口</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="plan in filteredPlans"
              :key="plan.id"
              :class="{ 'is-primary-row': plan.providerSlug === 'huanqiuti' }"
            >
              <td>
                <a :href="getProviderMeta(plan.providerSlug)?.detailUrl || '#'">
                  <strong>{{ plan.providerName }}</strong>
                </a>
              </td>
              <td>{{ plan.name }}</td>
              <td><span class="pineslate-badge pineslate-badge-neutral">{{ plan.cycleLabel }}</span></td>
              <td class="pineslate-mono-num" style="font-weight: 700;">{{ plan.priceText }}</td>
              <td style="font-size: 0.85rem;">{{ plan.quotaLabel }}</td>
              <td>
                <PineslateCouponBadge
                  :code="getProviderMeta(plan.providerSlug)?.couponCode || null"
                  :fallback-label="getProviderMeta(plan.providerSlug)?.couponLabel"
                />
              </td>
              <td>
                <a
                  :href="getProviderMeta(plan.providerSlug)?.affiliateUrl || '#'"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  class="pineslate-btn pineslate-btn-sm"
                >
                  前往 {{ plan.providerName }} 注册 / 选购
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">第 7～15 名服务商档位核对入口</h2>
        <span class="pineslate-section-sub">多梯度月付/年付可选，具体档位与结算价以服务商页面为准</span>
      </div>
      <div class="pineslate-grid-3">
        <div v-for="op in otherProviders" :key="op.slug" class="pineslate-provider-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <strong>#{{ op.rank }} {{ op.name }}</strong>
            <PineslateCouponBadge :code="op.couponCode" :fallback-label="op.couponLabel" />
          </div>
          <p style="margin: 0 0 10px; font-size: 0.84rem; color: var(--pineslate-muted);">{{ op.planDigest }}</p>
          <a :href="op.affiliateUrl" target="_blank" rel="nofollow noopener noreferrer" class="pineslate-btn pineslate-btn-sm">
            {{ op.ctaText }}
          </a>
        </div>
      </div>
    </section>

    <article class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </article>
  </div>
</template>
