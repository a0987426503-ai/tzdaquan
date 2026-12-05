<script setup lang="ts">
import { SITE_CONFIG } from '../../../data/siteConfig'
</script>

<template>
  <footer class="pineslate-footer" role="contentinfo">
    <div class="pineslate-footer-inner">
      <div class="pineslate-footer-grid">
        <div>
          <h3>{{ SITE_CONFIG.brand }} · {{ SITE_CONFIG.subbrand }}</h3>
          <p style="margin: 0 0 10px; line-height: 1.65;">
            {{ SITE_CONFIG.editorialDisclosure }}
          </p>
          <p style="margin: 0; color: #ffffff;">
            合作纠错与商务联络（Telegram）：<strong>{{ SITE_CONFIG.telegram }}</strong>
          </p>
        </div>

        <div>
          <h3>核心选型与名录</h3>
          <ul>
            <li><a href="/">首页百科总索引</a></li>
            <li><a href="/pine-directory/">避坑总库与专题导览</a></li>
            <li><a href="/provider-records/">15 家服务商档案名录</a></li>
            <li><a href="/provider-records/huanqiuti-deep-review.html">环球梯万字深度评测</a></li>
            <li><a href="/provider-records/plan-pricing-matrix.html">套餐价格与优惠码库</a></li>
          </ul>
        </div>

        <div>
          <h3>容灾与客户端百科</h3>
          <ul>
            <li><a href="/safety-guide/dual-subscription-failover.html">双订阅主备容灾方案</a></li>
            <li><a href="/safety-guide/account-subscription-isolation.html">账号与订阅链接隔离</a></li>
            <li><a href="/safety-guide/low-price-annual-pitfalls.html">低价年付排雷清单</a></li>
            <li><a href="/client-wiki/">多端客户端配置百科</a></li>
            <li><a href="/network-protocols/evening-peak-observation.html">晚高峰复测观测报告</a></li>
          </ul>
        </div>

        <div>
          <h3>消费工具与站内检索</h3>
          <ul>
            <li><a href="/plan-calculator/">预算与周期方案精算</a></li>
            <li><a href="/plan-calculator/backup-traffic-estimator.html">备用流量包性价比测算</a></li>
            <li><a href="/pine-directory/search.html">全站结构化搜索</a></li>
            <li><a href="/safety-guide/editorial-principles.html">编辑独立性与合规披露</a></li>
            <li><a href="/sitemap.html">全站索引地图（HTML）</a></li>
          </ul>
        </div>
      </div>

      <div class="pineslate-footer-bottom">
        <span>© {{ SITE_CONFIG.publishYear }} {{ SITE_CONFIG.brand }} ({{ SITE_CONFIG.domain }})</span>
        <span>Telegram: {{ SITE_CONFIG.telegram }} · 最近核校：{{ SITE_CONFIG.lastUpdated }}</span>
      </div>
    </div>
  </footer>
</template>
