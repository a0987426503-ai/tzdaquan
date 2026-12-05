<script setup lang="ts">
import { ref } from 'vue'
import { useData } from 'vitepress'
import PineslateSvgTopology from '../components/PineslateSvgTopology.vue'

const { frontmatter } = useData()

const checks = ref([
  { id: 'c1', label: '已记录白天 14:00 基准单线程与多线程表现（作为对照组）', done: false },
  { id: 'c2', label: '已在 20:30—22:30 晚高峰连续 3 天复测同一节点丢包率与首包时间', done: false },
  { id: 'c3', label: '已关闭本地 BT 下载、云盘大文件同步后确认未发生本地宽带拥塞', done: false },
  { id: 'c4', label: '已在客户端配置独立备用订阅组并测试手动/自动切换响应时间', done: false }
])
</script>

<template>
  <div class="pineslate-tpl-perf-report">
    <section class="pineslate-panel pineslate-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="pineslate-badge pineslate-badge-ochre">实测方法论与观测口径</span>
        <span class="pineslate-badge pineslate-badge-neutral">更新：{{ frontmatter.updatedAt || '2026-12-05' }}</span>
      </div>
      <h1 class="pineslate-h1">{{ frontmatter.title }}</h1>
      <p class="pineslate-lead">{{ frontmatter.description }}</p>

      <div class="pineslate-panel-alt" style="margin-top: 14px; border-left: 4px solid var(--pineslate-ochre); font-size: 0.9rem;">
        <strong>实测透明声明：</strong>不同省市、不同宽带运营商（电信/联通/移动/广电）与不同时段路由策略差异巨大。本站不编造脱离网络环境的通用虚假测速数字，而是提供标准化复测口径与波动排障框架，供您在自有宽带下完成 7 天月付验证。
      </div>
    </section>

    <section class="pineslate-section pineslate-reveal">
      <PineslateSvgTopology mode="routing" title="晚高峰拥塞分段定位路径图" />
    </section>

    <section class="pineslate-section pineslate-panel pineslate-reveal">
      <h2 style="margin: 0 0 10px; font-family: var(--pineslate-font-serif); font-size: 1.15rem;">
        晚高峰自检核验进度表（交互勾选）
      </h2>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <label
          v-for="item in checks"
          :key="item.id"
          style="display: flex; align-items: center; gap: 10px; cursor: pointer; padding: 8px 10px; background: var(--pineslate-surface-alt); border-radius: var(--pineslate-radius);"
        >
          <input v-model="item.done" type="checkbox" />
          <span :style="item.done ? 'text-decoration: line-through; color: var(--pineslate-subtle);' : ''">
            {{ item.label }}
          </span>
        </label>
      </div>
    </section>

    <article class="pineslate-panel pineslate-prose pineslate-section">
      <Content />
    </article>
  </div>
</template>
