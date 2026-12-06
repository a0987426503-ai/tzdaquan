<script setup lang="ts">
import { computed, ref } from 'vue'
import { CONTENT_REGISTRY, HUB_SUMMARIES } from '../../../data/contentRegistry'
import { ALL_PLANS, PROVIDERS, getSiteMetrics } from '../../../data/providers'
import { SITE_CONFIG } from '../../../data/siteConfig'
import { STATIC_SEARCH_INDEX } from '../../../data/searchIndex'
import PineslateCouponBadge from '../components/PineslateCouponBadge.vue'
import PineslateProviderTable from '../components/PineslateProviderTable.vue'
import PineslateSvgTopology from '../components/PineslateSvgTopology.vue'
import PineslateCollapsible from '../components/PineslateCollapsible.vue'

const primaryProvider = PROVIDERS[0]
const metrics = computed(() => {
  const clientCount = CONTENT_REGISTRY.filter((c) => c.template === 'client-wiki').length
  const protocolCount = CONTENT_REGISTRY.filter((c) => c.template === 'protocol-entity' || c.template === 'perf-report').length
  return getSiteMetrics(CONTENT_REGISTRY.length, clientCount, protocolCount)
})

const quickQuery = ref('')
const quickResults = computed(() => {
  const q = quickQuery.value.trim().toLowerCase()
  if (!q) return []
  return STATIC_SEARCH_INDEX.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.snippet.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
  ).slice(0, 6)
})

const scenarioCategories = [
  {
    title: '月付低门槛试错',
    desc: '优先挑选 ¥19—¥24 入门月付档验证 7 天晚高峰稳连',
    link: '/pine-directory/cheap-monthly-airport-guide.html',
    tag: '防踩坑首选'
  },
  {
    title: '不限时备用流量池',
    desc: '针对双订阅容灾场景，按量不限时流量包零月租冷备',
    link: '/safety-guide/dual-subscription-failover.html',
    tag: '主备切换'
  },
  {
    title: 'IEPL 专线与 BGP 中转',
    desc: '拆解延迟来源、跨境入口路线与优惠码适用规则',
    link: '/pine-directory/iepl-dedicated-line-selection.html',
    tag: '线路选型'
  },
  {
    title: 'AI 与流媒体分流解锁',
    desc: 'ChatGPT / Claude / TikTok / Netflix 独立出口配置',
    link: '/network-protocols/ai-chatgpt-tiktok-streaming-unlock.html',
    tag: '场景分流'
  }
]

const clientEntries = CONTENT_REGISTRY.filter((c) => c.template === 'client-wiki')
const protocolEntries = CONTENT_REGISTRY.filter((c) => c.template === 'protocol-entity' || c.template === 'perf-report')
const recentEntries = [...CONTENT_REGISTRY].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6)
const previewPlans = ALL_PLANS.slice(0, 10)
</script>

<template>
  <div class="pineslate-tpl-home">
    <!-- 1. Brand Positioning & Encyclopedia Instant Search (No full-screen marketing Hero) -->
    <section class="pineslate-panel pineslate-reveal">
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge">2026 百科索引版</span>
        <span class="pineslate-badge pineslate-badge-ochre">{{ SITE_CONFIG.perspective }}</span>
      </div>

      <h1 class="pineslate-h1">
        2026 稳定机场推荐与防踩坑实操总库：账号隔离、月付实测与主备容灾指南
      </h1>

      <p class="pineslate-lead">
        {{ SITE_CONFIG.brand }}（{{ SITE_CONFIG.subbrand }}）聚焦真实可核对的套餐梯度、客户端容灾分流与长周期风险排查。所有收录均坚持“先月付实测晚高峰、账号与订阅链路隔离、主线搭配独立备用流量包”三大实操底线，杜绝盲目重仓单家年付。
      </p>

      <form
        action="/pine-directory/search.html"
        method="get"
        class="pineslate-search-form"
        style="margin-top: 16px;"
        role="search"
      >
        <input
          v-model="quickQuery"
          type="search"
          name="q"
          class="pineslate-search-input"
          placeholder="搜索品牌、优惠码、客户端报错或关键词（如：环球梯、HQ66、Clash、晚高峰、不限时）..."
          aria-label="全站百科检索"
        />
        <button type="submit" class="pineslate-btn">全站检索</button>
      </form>

      <div
        v-if="quickResults.length > 0"
        class="pineslate-panel-alt"
        style="margin-top: 10px; padding: 12px 14px;"
      >
        <div style="font-size: 0.82rem; font-weight: 700; margin-bottom: 6px; color: var(--pineslate-accent-strong);">
          即时匹配条目（{{ quickResults.length }} 条）：
        </div>
        <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; font-size: 0.88rem;">
          <li v-for="res in quickResults" :key="res.id">
            <a :href="res.url"><strong>{{ res.title }}</strong></a>
            <span style="color: var(--pineslate-subtle); font-size: 0.8rem;"> — [{{ res.section }}]</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- 2. Dynamic Real-Time Site Data Index -->
    <section class="pineslate-section pineslate-reveal" aria-label="站点真实收录数据索引">
      <div class="pineslate-grid-4">
        <div class="pineslate-panel" style="padding: 16px;">
          <div style="font-size: 0.8rem; color: var(--pineslate-subtle);">已建档服务商</div>
          <div class="pineslate-mono-num" style="font-size: 1.65rem; font-weight: 800; color: var(--pineslate-accent);">
            {{ metrics.providerCount }} 家
          </div>
          <div style="font-size: 0.78rem; color: var(--pineslate-muted);">
            含 {{ metrics.couponProviderCount }} 家公开优惠码登记
          </div>
        </div>

        <div class="pineslate-panel" style="padding: 16px;">
          <div style="font-size: 0.8rem; color: var(--pineslate-subtle);">已登记明细套餐</div>
          <div class="pineslate-mono-num" style="font-size: 1.65rem; font-weight: 800; color: var(--pineslate-accent);">
            {{ metrics.detailedPlanCount }} 档
          </div>
          <div style="font-size: 0.78rem; color: var(--pineslate-muted);">
            覆盖月付、年付及 {{ metrics.paygProviderCount }} 家不限时备用包
          </div>
        </div>

        <div class="pineslate-panel" style="padding: 16px;">
          <div style="font-size: 0.8rem; color: var(--pineslate-subtle);">原创指南与实体词条</div>
          <div class="pineslate-mono-num" style="font-size: 1.65rem; font-weight: 800; color: var(--pineslate-accent);">
            {{ metrics.guideAndEntityCount }} 篇
          </div>
          <div style="font-size: 0.78rem; color: var(--pineslate-muted);">
            含 {{ metrics.clientWikiCount }} 篇客户端百科与 {{ metrics.protocolEntityCount }} 篇线路观测
          </div>
        </div>

        <div class="pineslate-panel" style="padding: 16px;">
          <div style="font-size: 0.8rem; color: var(--pineslate-subtle);">实测核验原则</div>
          <div style="font-size: 1.15rem; font-weight: 800; color: var(--pineslate-ink); margin: 6px 0 4px;">
            零虚构 · 先月付
          </div>
          <div style="font-size: 0.78rem; color: var(--pineslate-muted);">
            不编造虚假跑分或虚假在线率
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Risk Intelligence & Failover High-Frequency Entries -->
    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">防踩坑与主备容灾高频入口</h2>
        <a href="/safety-guide/" class="pineslate-section-sub">进入主备容灾专题 →</a>
      </div>

      <div class="pineslate-grid-3" style="margin-bottom: 16px;">
        <a href="/safety-guide/dual-subscription-failover.html" class="pineslate-provider-card" style="display: block; text-decoration: none;">
          <span class="pineslate-badge">核心架构</span>
          <h3 style="margin: 8px 0 6px; font-size: 1.02rem; color: var(--pineslate-ink);">双订阅主备容灾方案</h3>
          <p style="margin: 0; font-size: 0.86rem; color: var(--pineslate-muted);">
            主线月付主力 + 独立品牌不限时流量包，在 Mihomo 与 Shadowrocket 中实现自动切换接管。
          </p>
        </a>

        <a href="/safety-guide/account-subscription-isolation.html" class="pineslate-provider-card" style="display: block; text-decoration: none;">
          <span class="pineslate-badge pineslate-badge-ochre">安全底线</span>
          <h3 style="margin: 8px 0 6px; font-size: 1.02rem; color: var(--pineslate-ink);">账号与订阅链接隔离</h3>
          <p style="margin: 0; font-size: 0.86rem; color: var(--pineslate-muted);">
            独立邮箱注册、禁用不明在线订阅转换、定期刷新订阅 Token 的四层隔离清单。
          </p>
        </a>

        <a href="/safety-guide/low-price-annual-pitfalls.html" class="pineslate-provider-card" style="display: block; text-decoration: none;">
          <span class="pineslate-badge pineslate-badge-neutral">排雷清单</span>
          <h3 style="margin: 8px 0 6px; font-size: 1.02rem; color: var(--pineslate-ink);">低价年付机场排雷</h3>
          <p style="margin: 0; font-size: 0.86rem; color: var(--pineslate-muted);">
            识别超低价年付陷阱与先月付 7 日晚高峰验证流程，降低长周期沉没成本。
          </p>
        </a>
      </div>

      <PineslateSvgTopology mode="failover" title="双订阅主备容灾与账号隔离路径示意" />
    </section>

    <!-- 4. Primary Brand Spotlight: 环球梯 -->
    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">主推精选档案：{{ primaryProvider.name }}</h2>
        <span class="pineslate-badge">{{ primaryProvider.featuredTag }}</span>
      </div>

      <div class="pineslate-spotlight-card">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: flex-start;">
          <div style="flex: 1 1 520px;">
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 8px;">
              <strong style="font-family: var(--pineslate-font-serif); font-size: 1.32rem;">
                #1 {{ primaryProvider.name }}
              </strong>
              <span class="pineslate-badge">{{ primaryProvider.featuredTag }}</span>
              <PineslateCouponBadge :code="primaryProvider.couponCode" :fallback-label="primaryProvider.couponLabel" />
            </div>

            <p style="margin: 0 0 10px; color: var(--pineslate-ink); font-weight: 500;">
              {{ primaryProvider.positioning }}
            </p>
            <p style="margin: 0 0 10px; font-size: 0.9rem; color: var(--pineslate-muted);">
              {{ primaryProvider.compactSummary }}
            </p>
            <div style="font-size: 0.86rem; color: var(--pineslate-accent-strong); background: var(--pineslate-accent-soft); padding: 10px 12px; border-radius: var(--pineslate-radius);">
              <strong>全梯度价格结构：</strong>{{ primaryProvider.planDigest }}
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 8px; min-width: 210px;">
            <a
              :href="primaryProvider.affiliateUrl"
              target="_blank"
              rel="nofollow noopener noreferrer"
              class="pineslate-btn"
            >
              {{ primaryProvider.ctaText }}
            </a>
            <a :href="primaryProvider.deepReviewUrl" class="pineslate-btn pineslate-btn-secondary">
              阅读万字级深度评测
            </a>
            <a :href="primaryProvider.detailUrl" class="pineslate-btn pineslate-btn-secondary">
              查看完整套餐数据库
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. 15 Providers Directory & Leaderboard -->
    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">15 家服务商名录与容灾档案榜单</h2>
        <a href="/provider-records/provider-comparison.html" class="pineslate-section-sub">进入多品牌横向对比 →</a>
      </div>

      <PineslateProviderTable :enable-compare="true" :limit="15" />
    </section>

    <!-- 6. Plan Pricing Database Preview -->
    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">热门套餐价格与备用流量包摘录</h2>
        <a href="/provider-records/plan-pricing-matrix.html" class="pineslate-section-sub">
          查看全部 {{ metrics.detailedPlanCount }} 档完整价格库 →
        </a>
      </div>

      <div class="pineslate-table-wrap">
        <table class="pineslate-table">
          <thead>
            <tr>
              <th>服务商</th>
              <th>套餐名称</th>
              <th>计费周期</th>
              <th>标示价格</th>
              <th>配额与容灾适用说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="plan in previewPlans" :key="plan.id">
              <td><strong>{{ plan.providerName }}</strong></td>
              <td>{{ plan.name }}</td>
              <td><span class="pineslate-badge pineslate-badge-neutral">{{ plan.cycleLabel }}</span></td>
              <td class="pineslate-mono-num" style="font-weight: 700;">{{ plan.priceText }}</td>
              <td style="font-size: 0.85rem; color: var(--pineslate-muted);">{{ plan.quotaLabel }} — {{ plan.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 7. Scenario Category Selector -->
    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">按实际场景与预算周期筛选入口</h2>
        <a href="/plan-calculator/" class="pineslate-section-sub">打开方案精算器 →</a>
      </div>

      <div class="pineslate-grid-4">
        <a
          v-for="cat in scenarioCategories"
          :key="cat.link"
          :href="cat.link"
          class="pineslate-provider-card"
          style="display: block; text-decoration: none;"
        >
          <span class="pineslate-badge pineslate-badge-neutral">{{ cat.tag }}</span>
          <h3 style="margin: 8px 0 6px; font-size: 1rem; color: var(--pineslate-ink);">{{ cat.title }}</h3>
          <p style="margin: 0; font-size: 0.84rem; color: var(--pineslate-muted);">{{ cat.desc }}</p>
        </a>
      </div>
    </section>

    <!-- 8. Hubs, Client Wiki, Protocols, Tools, Recent Updates & Editorial Disclosure -->
    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-grid-2">
        <div class="pineslate-panel">
          <div class="pineslate-section-header" style="margin-bottom: 12px;">
            <h2 class="pineslate-section-title" style="font-size: 1.12rem;">多端客户端与排障百科</h2>
            <a href="/client-wiki/" style="font-size: 0.82rem;">全部客户端 →</a>
          </div>
          <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem;">
            <li v-for="c in clientEntries" :key="c.url">
              <a :href="c.url"><strong>{{ c.title }}</strong></a>
            </li>
          </ul>
        </div>

        <div class="pineslate-panel">
          <div class="pineslate-section-header" style="margin-bottom: 12px;">
            <h2 class="pineslate-section-title" style="font-size: 1.12rem;">线路协议、AI 解锁与晚高峰观测</h2>
            <a href="/network-protocols/" style="font-size: 0.82rem;">全部词条 →</a>
          </div>
          <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem;">
            <li v-for="p in protocolEntries" :key="p.url">
              <a :href="p.url"><strong>{{ p.title }}</strong></a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <div class="pineslate-section-header">
        <h2 class="pineslate-section-title">全站栏目地图与最近更新</h2>
        <span class="pineslate-section-sub">最近核校：{{ SITE_CONFIG.lastUpdated }}</span>
      </div>

      <div class="pineslate-grid-3" style="margin-bottom: 16px;">
        <a
          v-for="hub in HUB_SUMMARIES"
          :key="hub.url"
          :href="hub.url"
          class="pineslate-provider-card"
          style="display: block; text-decoration: none;"
        >
          <span class="pineslate-badge">{{ hub.badge }}</span>
          <h3 style="margin: 8px 0 4px; font-size: 1rem; color: var(--pineslate-ink);">{{ hub.title }}</h3>
          <p style="margin: 0; font-size: 0.84rem; color: var(--pineslate-muted);">{{ hub.desc }}</p>
        </a>
      </div>

      <PineslateCollapsible title="最近更新档案与编辑独立性原则" hint="静态 HTML 默认完整可见">
        <div class="pineslate-grid-2">
          <div>
            <h3 style="margin-top: 0; font-size: 0.98rem;">最近更新内容</h3>
            <ul style="margin: 0; padding-left: 18px; font-size: 0.88rem;">
              <li v-for="rec in recentEntries" :key="rec.url">
                <span class="pineslate-mono-num" style="color: var(--pineslate-subtle);">{{ rec.updatedAt }}</span> ·
                <a :href="rec.url">{{ rec.title }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 style="margin-top: 0; font-size: 0.98rem;">编辑原则与合规披露</h3>
            <p style="margin: 0 0 8px; font-size: 0.88rem; color: var(--pineslate-muted);">
              {{ SITE_CONFIG.editorialDisclosure }}
            </p>
            <p style="margin: 0; font-size: 0.88rem;">
              纠错、反馈与商务联系 Telegram：<strong>{{ SITE_CONFIG.telegram }}</strong> ·
              <a href="/safety-guide/editorial-principles.html">阅读完整编辑原则声明</a>
            </p>
          </div>
        </div>
      </PineslateCollapsible>
    </section>

    <div class="pineslate-prose" style="margin-top: 20px;">
      <Content />
    </div>
  </div>
</template>
