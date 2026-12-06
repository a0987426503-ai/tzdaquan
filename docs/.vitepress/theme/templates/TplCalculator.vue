<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { ALL_PLANS, PROVIDERS } from '../../../data/providers'
import PineslateCouponBadge from '../components/PineslateCouponBadge.vue'

const { frontmatter } = useData()

const isBackupMode = computed(() => frontmatter.value.calculatorMode === 'backup')

// Budget / Primary + Failover Calculator state
const monthlyBudget = ref(45)
const monthlyTrafficGb = ref(150)
const deviceCount = ref(2)
const needFailover = ref(true)

// Backup Estimator state
const backupPackPrice = ref(39)
const backupPackGb = ref(60)
const failoverEventsPerMonth = ref(4)
const gbPerFailoverDay = ref(3)

const matchedMainPlans = computed(() => {
  return ALL_PLANS.filter((p) => p.cycle === 'monthly' && (p.numericPrice ?? 999) <= monthlyBudget.value)
    .sort((a, b) => {
      if (a.providerSlug === 'huanqiuti' && b.providerSlug !== 'huanqiuti') return -1
      if (b.providerSlug === 'huanqiuti' && a.providerSlug !== 'huanqiuti') return 1
      return (b.numericPrice ?? 0) - (a.numericPrice ?? 0)
    })
    .slice(0, 6)
})

const paygBackupPlans = computed(() => ALL_PLANS.filter((p) => p.cycle === 'payg'))

const backupAnalysis = computed(() => {
  const monthlyFallbackGb = Math.max(1, failoverEventsPerMonth.value * gbPerFailoverDay.value)
  const estimatedMonths = Math.max(1, Number((backupPackGb.value / monthlyFallbackGb).toFixed(1)))
  const costPerMonth = (backupPackPrice.value / estimatedMonths).toFixed(2)
  const costPerGb = (backupPackPrice.value / Math.max(1, backupPackGb.value)).toFixed(2)
  return {
    monthlyFallbackGb,
    estimatedMonths,
    costPerMonth,
    costPerGb
  }
})

function getProvider(slug: string) {
  return PROVIDERS.find((p) => p.slug === slug)
}
</script>

<template>
  <div class="pineslate-tpl-calculator">
    <section class="pineslate-panel pineslate-reveal">
      <span class="pineslate-badge">交互式消费工具 · 实时读取套餐库</span>
      <h1 class="pineslate-h1" style="margin-top: 8px;">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>
    </section>

    <!-- Calculator 1: Primary + Failover Budget Matcher -->
    <section v-if="!isBackupMode" class="pineslate-section pineslate-grid-2 pineslate-reveal">
      <div class="pineslate-panel">
        <h2 style="margin: 0 0 14px; font-family: var(--pineslate-font-serif); font-size: 1.15rem;">
          输入您的月度预算与使用需求
        </h2>

        <div style="display: flex; flex-direction: column; gap: 14px;">
          <label style="display: block;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600;">
              <span>每月预算上限（人民币）</span>
              <span class="pineslate-mono-num">¥{{ monthlyBudget }}/月</span>
            </div>
            <input v-model.number="monthlyBudget" type="range" min="19" max="150" step="1" style="width: 100%; margin-top: 6px;" />
          </label>

          <label style="display: block;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600;">
              <span>预估每月流量消耗</span>
              <span class="pineslate-mono-num">{{ monthlyTrafficGb }} GB</span>
            </div>
            <input v-model.number="monthlyTrafficGb" type="range" min="30" max="750" step="10" style="width: 100%; margin-top: 6px;" />
          </label>

          <label style="display: block;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600;">
              <span>常用同时在线设备数</span>
              <span class="pineslate-mono-num">{{ deviceCount }} 台</span>
            </div>
            <input v-model.number="deviceCount" type="range" min="1" max="6" step="1" style="width: 100%; margin-top: 6px;" />
          </label>

          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.9rem;">
            <input v-model="needFailover" type="checkbox" />
            <span>开启双订阅容灾建议（主力月付 + 不限时备用包）</span>
          </label>
        </div>
      </div>

      <div class="pineslate-panel-alt">
        <h2 style="margin: 0 0 12px; font-family: var(--pineslate-font-serif); font-size: 1.15rem;">
          实时匹配结果与防踩坑建议
        </h2>
        <p style="margin: 0 0 10px; font-size: 0.88rem; color: var(--pineslate-muted);">
          根据 <strong>¥{{ monthlyBudget }}/月</strong>、<strong>{{ monthlyTrafficGb }}GB</strong> 与 <strong>{{ deviceCount }} 台设备</strong> 需求，推荐优先选择支持月付实测的档位：
        </p>

        <div style="display: flex; flex-direction: column; gap: 8px;">
          <div
            v-for="plan in matchedMainPlans"
            :key="plan.id"
            style="background: var(--pineslate-surface); border: 1px solid var(--pineslate-border); border-radius: var(--pineslate-radius); padding: 10px 12px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px;"
          >
            <div>
              <strong>{{ plan.providerName }} · {{ plan.name }}</strong>
              <span class="pineslate-mono-num" style="margin-left: 8px; color: var(--pineslate-accent); font-weight: 700;">{{ plan.priceText }}</span>
              <div style="font-size: 0.78rem; color: var(--pineslate-muted);">{{ plan.quotaLabel }}</div>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <PineslateCouponBadge :code="getProvider(plan.providerSlug)?.couponCode || null" />
              <a
                :href="getProvider(plan.providerSlug)?.affiliateUrl || '#'"
                target="_blank"
                rel="nofollow noopener noreferrer"
                class="pineslate-btn pineslate-btn-sm"
              >
                前往 {{ plan.providerName }} 注册 / 选购
              </a>
            </div>
          </div>
        </div>

        <div v-if="needFailover" style="margin-top: 12px; padding: 10px 12px; background: var(--pineslate-ochre-soft); border-radius: var(--pineslate-radius); font-size: 0.84rem;">
          <strong>双订阅容灾搭配提示：</strong>建议额外配置一份独立服务商的不限时备用流量包（如 环球梯备用包 ¥39 或 大佬云闲云 ¥99），主线故障时客户端自动切换。
        </div>
      </div>
    </section>

    <!-- Calculator 2: Backup PAYG Pack Cost Estimator -->
    <section v-else class="pineslate-section pineslate-grid-2 pineslate-reveal">
      <div class="pineslate-panel">
        <h2 style="margin: 0 0 14px; font-family: var(--pineslate-font-serif); font-size: 1.15rem;">
          不限时备用包持有周期测算
        </h2>
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <label style="display: block;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600;">
              <span>备用流量包购入总价</span>
              <span class="pineslate-mono-num">¥{{ backupPackPrice }}</span>
            </div>
            <input v-model.number="backupPackPrice" type="range" min="39" max="300" step="1" style="width: 100%; margin-top: 6px;" />
          </label>

          <label style="display: block;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600;">
              <span>备用包总可用流量参考</span>
              <span class="pineslate-mono-num">{{ backupPackGb }} GB</span>
            </div>
            <input v-model.number="backupPackGb" type="range" min="30" max="300" step="5" style="width: 100%; margin-top: 6px;" />
          </label>

          <label style="display: block;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600;">
              <span>每月触发主备切换天数</span>
              <span class="pineslate-mono-num">{{ failoverEventsPerMonth }} 天/月</span>
            </div>
            <input v-model.number="failoverEventsPerMonth" type="range" min="1" max="15" step="1" style="width: 100%; margin-top: 6px;" />
          </label>

          <label style="display: block;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600;">
              <span>每次应急日耗流量</span>
              <span class="pineslate-mono-num">{{ gbPerFailoverDay }} GB/天</span>
            </div>
            <input v-model.number="gbPerFailoverDay" type="range" min="1" max="15" step="1" style="width: 100%; margin-top: 6px;" />
          </label>
        </div>
      </div>

      <div class="pineslate-panel-alt">
        <h2 style="margin: 0 0 12px; font-family: var(--pineslate-font-serif); font-size: 1.15rem;">
          测算结果输出
        </h2>
        <div class="pineslate-grid-2" style="gap: 10px;">
          <div class="pineslate-panel" style="padding: 12px;">
            <div style="font-size: 0.8rem; color: var(--pineslate-subtle);">预计可用时长</div>
            <div class="pineslate-mono-num" style="font-size: 1.4rem; font-weight: 800; color: var(--pineslate-accent);">
              {{ backupAnalysis.estimatedMonths }} 个月
            </div>
          </div>
          <div class="pineslate-panel" style="padding: 12px;">
            <div style="font-size: 0.8rem; color: var(--pineslate-subtle);">折合月均持仓成本</div>
            <div class="pineslate-mono-num" style="font-size: 1.4rem; font-weight: 800; color: var(--pineslate-ochre);">
              ¥{{ backupAnalysis.costPerMonth }}/月
            </div>
          </div>
        </div>
        <p style="margin: 12px 0 10px; font-size: 0.86rem; color: var(--pineslate-muted);">
          折算单 GB 成本约 <strong>¥{{ backupAnalysis.costPerGb }}/GB</strong>（每月应急消耗约 {{ backupAnalysis.monthlyFallbackGb }} GB）。当月均持仓成本低于最低月付档（¥19—¥23/月）时，购买不限时备用包远比长期续费两家月付更划算。
        </p>
        <div style="font-size: 0.84rem;">
          <strong>站内已登记不限时/备用包参考：</strong>
          <ul style="margin: 6px 0 0; padding-left: 18px;">
            <li v-for="bp in paygBackupPlans" :key="bp.id">
              {{ bp.providerName }} · {{ bp.name }}（{{ bp.priceText }}，{{ bp.quotaLabel }}）
            </li>
          </ul>
        </div>
      </div>
    </section>

    <article class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </article>
  </div>
</template>
