<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import {
  attachSpotlightListeners,
  initSteppedReveals,
  usePineslateBackToTop
} from './composables/usePineslateEnhancements'
import PineslateHeader from './components/PineslateHeader.vue'
import PineslateFooter from './components/PineslateFooter.vue'
import PineslateBreadcrumbs from './components/PineslateBreadcrumbs.vue'

import TplHome from './templates/TplHome.vue'
import TplTopicHub from './templates/TplTopicHub.vue'
import TplCommercialTopic from './templates/TplCommercialTopic.vue'
import TplLongtailArticle from './templates/TplLongtailArticle.vue'
import TplBrandDb from './templates/TplBrandDb.vue'
import TplDeepReview from './templates/TplDeepReview.vue'
import TplPlanPrices from './templates/TplPlanPrices.vue'
import TplBrandCompare from './templates/TplBrandCompare.vue'
import TplClientWiki from './templates/TplClientWiki.vue'
import TplProtocolEntity from './templates/TplProtocolEntity.vue'
import TplPerfReport from './templates/TplPerfReport.vue'
import TplRiskDossier from './templates/TplRiskDossier.vue'
import TplCalculator from './templates/TplCalculator.vue'
import TplSearch from './templates/TplSearch.vue'

const { frontmatter, page } = useData()
const route = useRoute()
const { showBackTop, scrollToTop } = usePineslateBackToTop()

const TEMPLATE_MAP: Record<string, unknown> = {
  home: TplHome,
  'topic-hub': TplTopicHub,
  'commercial-topic': TplCommercialTopic,
  'longtail-article': TplLongtailArticle,
  'brand-db': TplBrandDb,
  'deep-review': TplDeepReview,
  'plan-prices': TplPlanPrices,
  'brand-compare': TplBrandCompare,
  'client-wiki': TplClientWiki,
  'protocol-entity': TplProtocolEntity,
  'perf-report': TplPerfReport,
  'risk-dossier': TplRiskDossier,
  calculator: TplCalculator,
  search: TplSearch
}

const activeTemplate = computed(() => {
  const key = (frontmatter.value.template as string) || (page.value.relativePath === 'index.md' ? 'home' : 'longtail-article')
  return TEMPLATE_MAP[key] || TplLongtailArticle
})

let cleanupReveals: () => void = () => {}
let cleanupSpotlights: () => void = () => {}

function runEnhancements() {
  cleanupReveals()
  cleanupSpotlights()
  cleanupReveals = initSteppedReveals()
  cleanupSpotlights = attachSpotlightListeners()
}

onMounted(() => {
  runEnhancements()
})

watch(
  () => route.path,
  async () => {
    await nextTick()
    runEnhancements()
  }
)

onUnmounted(() => {
  cleanupReveals()
  cleanupSpotlights()
})
</script>

<template>
  <div class="pineslate-shell">
    <PineslateHeader />

    <main
      id="main-content"
      class="pineslate-main"
      :data-pagefind-body="frontmatter.skipPagefind ? null : ''"
      role="main"
    >
      <PineslateBreadcrumbs />

      <div v-if="page.isNotFound" class="pineslate-panel">
        <h1 class="pineslate-h1">页面未找到（404）</h1>
        <p class="pineslate-lead">
          您访问的路径可能已归档或移动。您可以通过全站检索或返回首页总库查找所需服务商与教程。
        </p>
        <div style="display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap;">
          <a href="/" class="pineslate-btn">返回首页总库</a>
          <a href="/pine-directory/search.html" class="pineslate-btn pineslate-btn-secondary">打开全站搜索</a>
        </div>
      </div>

      <component :is="activeTemplate" v-else />
    </main>

    <button
      v-show="showBackTop"
      type="button"
      class="pineslate-back-top"
      aria-label="返回页面顶部"
      @click="scrollToTop"
    >
      ↑ 返回顶部
    </button>

    <PineslateFooter />
  </div>
</template>
