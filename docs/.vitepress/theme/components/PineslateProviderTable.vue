<script setup lang="ts">
import { computed, ref } from 'vue'
import { PROVIDERS, type BillingTag, type ProviderProfile } from '../../../data/providers'
import PineslateCouponBadge from './PineslateCouponBadge.vue'

const props = withDefaults(
  defineProps<{
    enableCompare?: boolean
    limit?: number
  }>(),
  {
    enableCompare: true,
    limit: 15
  }
)

type FilterMode = 'all' | BillingTag

const activeFilter = ref<FilterMode>('all')
const selectedSlugs = ref<string[]>(['huanqiuti', 'dalaoyun'])

const filterOptions: Array<{ key: FilterMode; label: string }> = [
  { key: 'all', label: `全部（${PROVIDERS.length}家）` },
  { key: 'monthly', label: '月付起步可测' },
  { key: 'payg', label: '含不限时备用包' },
  { key: 'annual', label: '含年付小包' },
  { key: 'coupon', label: '支持优惠码' }
]

const visibleProviders = computed(() => {
  const base = PROVIDERS.slice(0, props.limit)
  if (activeFilter.value === 'all') return base
  return base.filter((p) => p.billingTags.includes(activeFilter.value as BillingTag))
})

const comparedProviders = computed<ProviderProfile[]>(() =>
  PROVIDERS.filter((p) => selectedSlugs.value.includes(p.slug))
)

function toggleCompare(slug: string) {
  const idx = selectedSlugs.value.indexOf(slug)
  if (idx >= 0) {
    selectedSlugs.value.splice(idx, 1)
    return
  }
  if (selectedSlugs.value.length >= 4) {
    selectedSlugs.value.shift()
  }
  selectedSlugs.value.push(slug)
}
</script>

<template>
  <div>
    <div class="pineslate-filter-bar" role="group" aria-label="按计费与容灾特性筛选服务商">
      <button
        v-for="opt in filterOptions"
        :key="opt.key"
        type="button"
        class="pineslate-pill-btn"
        :class="{ 'is-active': activeFilter === opt.key }"
        @click="activeFilter = opt.key"
      >
        {{ opt.label }}
      </button>
    </div>

    <div class="pineslate-table-wrap">
      <table class="pineslate-table">
        <thead>
          <tr>
            <th v-if="enableCompare" style="width: 56px;">对比</th>
            <th style="width: 56px;">顺位</th>
            <th style="width: 150px;">服务商与标签</th>
            <th>套餐价格与配额摘要（防踩坑与容灾视角）</th>
            <th style="width: 120px;">优惠码</th>
            <th style="width: 170px;">注册 / 档案</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in visibleProviders"
            :key="item.slug"
            :class="{
              'is-primary-row': item.isPrimary,
              'is-compare-selected': enableCompare && selectedSlugs.includes(item.slug)
            }"
          >
            <td v-if="enableCompare">
              <label style="display: inline-flex; align-items: center; gap: 4px; cursor: pointer; font-size: 0.8rem;">
                <input
                  type="checkbox"
                  :checked="selectedSlugs.includes(item.slug)"
                  :aria-label="`加入对比 ${item.name}`"
                  @change="toggleCompare(item.slug)"
                />
                <span>选</span>
              </label>
            </td>

            <td class="pineslate-mono-num" style="font-weight: 700;">
              #{{ item.rank }}
            </td>

            <td>
              <div style="font-weight: 700; font-size: 0.96rem;">
                <a :href="item.detailUrl">{{ item.name }}</a>
              </div>
              <div style="margin-top: 4px;">
                <span
                  class="pineslate-badge"
                  :class="item.isPrimary ? '' : 'pineslate-badge-neutral'"
                >
                  {{ item.featuredTag }}
                </span>
              </div>
            </td>

            <td style="line-height: 1.55;">
              <div style="font-weight: 600; color: var(--pineslate-ink);">
                {{ item.planDigest }}
              </div>
              <div style="margin-top: 4px; font-size: 0.82rem; color: var(--pineslate-muted);">
                {{ item.failoverRole }}
              </div>
            </td>

            <td>
              <PineslateCouponBadge :code="item.couponCode" :fallback-label="item.couponLabel" />
            </td>

            <td>
              <div style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start;">
                <a
                  :href="item.affiliateUrl"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  class="pineslate-btn pineslate-btn-sm"
                >
                  {{ item.ctaText }}
                </a>
                <div style="display: flex; gap: 8px; font-size: 0.78rem;">
                  <a :href="item.detailUrl">品牌档案</a>
                  <a v-if="item.deepReviewUrl" :href="item.deepReviewUrl">深度评测</a>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Comparison Status Bar (#11) -->
    <div v-if="enableCompare && comparedProviders.length >= 2" class="pineslate-compare-bar">
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 0.86rem;">
        <strong>已选横向对比（{{ comparedProviders.length }}/4）：</strong>
        <span
          v-for="cp in comparedProviders"
          :key="'chip-' + cp.slug"
          style="background: rgba(255,255,255,0.14); padding: 3px 9px; border-radius: 999px;"
        >
          #{{ cp.rank }} {{ cp.name }}（{{ cp.entryPriceLabel }}）
        </span>
      </div>
      <div style="display: flex; gap: 8px;">
        <a href="/provider-records/provider-comparison.html" class="pineslate-btn pineslate-btn-sm">
          打开对比视图
        </a>
        <button
          type="button"
          class="pineslate-btn pineslate-btn-sm pineslate-btn-secondary"
          @click="selectedSlugs = []"
        >
          清空勾选
        </button>
      </div>
    </div>
  </div>
</template>
