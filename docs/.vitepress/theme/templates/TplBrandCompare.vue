<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { PROVIDERS } from '../../../data/providers'
import PineslateCouponBadge from '../components/PineslateCouponBadge.vue'

const { frontmatter } = useData()

const selectedSlugs = ref<string[]>(['huanqiuti', 'dalaoyun', 'liulianyun', 'yunjiexian'])

function toggleSlug(slug: string) {
  const idx = selectedSlugs.value.indexOf(slug)
  if (idx >= 0) {
    if (selectedSlugs.value.length > 2) {
      selectedSlugs.value.splice(idx, 1)
    }
    return
  }
  if (selectedSlugs.value.length >= 4) {
    selectedSlugs.value.shift()
  }
  selectedSlugs.value.push(slug)
}

const activeProviders = computed(() =>
  PROVIDERS.filter((p) => selectedSlugs.value.includes(p.slug))
)
</script>

<template>
  <div class="pineslate-tpl-compare">
    <section class="pineslate-panel pineslate-reveal">
      <span class="pineslate-badge">横向对比矩阵（最多同时勾选 4 家）</span>
      <h1 class="pineslate-h1" style="margin-top: 8px;">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>

      <div class="pineslate-filter-bar" style="margin-top: 14px;" role="group" aria-label="选择参与横向对比的品牌">
        <button
          v-for="p in PROVIDERS"
          :key="p.slug"
          type="button"
          class="pineslate-pill-btn"
          :class="{ 'is-active': selectedSlugs.includes(p.slug) }"
          @click="toggleSlug(p.slug)"
        >
          #{{ p.rank }} {{ p.name }}
        </button>
      </div>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-table-wrap">
        <table class="pineslate-table">
          <thead>
            <tr>
              <th style="width: 140px;">对比维度</th>
              <th v-for="ap in activeProviders" :key="'h-' + ap.slug">
                #{{ ap.rank }} {{ ap.name }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>推荐标签</strong></td>
              <td v-for="ap in activeProviders" :key="'t-' + ap.slug">
                <span class="pineslate-badge" :class="ap.isPrimary ? '' : 'pineslate-badge-neutral'">
                  {{ ap.featuredTag }}
                </span>
              </td>
            </tr>
            <tr>
              <td><strong>入门与价格摘要</strong></td>
              <td v-for="ap in activeProviders" :key="'p-' + ap.slug" style="font-size: 0.85rem;">
                {{ ap.planDigest }}
              </td>
            </tr>
            <tr>
              <td><strong>容灾体系定位</strong></td>
              <td v-for="ap in activeProviders" :key="'f-' + ap.slug" style="font-size: 0.85rem;">
                {{ ap.failoverRole }}
              </td>
            </tr>
            <tr>
              <td><strong>账号隔离提醒</strong></td>
              <td v-for="ap in activeProviders" :key="'i-' + ap.slug" style="font-size: 0.85rem; color: var(--pineslate-muted);">
                {{ ap.isolationAdvice }}
              </td>
            </tr>
            <tr>
              <td><strong>不限时备用包</strong></td>
              <td v-for="ap in activeProviders" :key="'payg-' + ap.slug">
                {{ ap.hasPayg ? '支持不限时按量备用包' : '以月/年周期档为主（以官网实时页面为准）' }}
              </td>
            </tr>
            <tr>
              <td><strong>优惠码</strong></td>
              <td v-for="ap in activeProviders" :key="'c-' + ap.slug">
                <PineslateCouponBadge :code="ap.couponCode" :fallback-label="ap.couponLabel" />
              </td>
            </tr>
            <tr>
              <td><strong>注册入口</strong></td>
              <td v-for="ap in activeProviders" :key="'cta-' + ap.slug">
                <a :href="ap.affiliateUrl" target="_blank" rel="nofollow noopener noreferrer" class="pineslate-btn pineslate-btn-sm">
                  {{ ap.ctaText }}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <article class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </article>
  </div>
</template>
