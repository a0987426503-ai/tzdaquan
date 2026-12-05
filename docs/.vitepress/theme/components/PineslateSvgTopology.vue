<script setup lang="ts">
import { ref } from 'vue'

export interface TopologyNodeItem {
  id: string
  label: string
  sub: string
  x: number
  y: number
  detail: string
}

const props = withDefaults(
  defineProps<{
    title?: string
    mode?: 'failover' | 'routing'
  }>(),
  {
    title: '双订阅主备容灾与账号隔离路径示意',
    mode: 'failover'
  }
)

const nodes: TopologyNodeItem[] =
  props.mode === 'routing'
    ? [
        { id: 'client', label: '本地客户端分流', sub: 'Mihomo / Shadowrocket', x: 75, y: 110, detail: '通过规则集将国内直连与跨境流量分离，并设置独立 AI 分组' },
        { id: 'entry', label: '国内 BGP 入口', sub: '电信 / 联通 / 移动', x: 255, y: 55, detail: '负责降低本地宽带到中转机之间的第一跳丢包与晚高峰抖动' },
        { id: 'tunnel', label: '加密隧道 / 专线', sub: 'IEPL / Trojan / VLESS', x: 455, y: 55, detail: '跨境传输段承载主干数据，避免公网直连易受路径拥塞影响' },
        { id: 'exit', label: '落地出口与解锁', sub: '原生 IP / 独立出口', x: 645, y: 110, detail: '面向 AI 工具与流媒体的独立落地池，减少高频共享导致风控' },
        { id: 'backup', label: '独立备用流量池', sub: '不限时按量订阅', x: 355, y: 168, detail: '当主订阅入口超时时由 Fallback 策略组自动接管' }
      ]
    : [
        { id: 'user', label: '用户多端设备', sub: '独立邮箱隔离注册', x: 75, y: 110, detail: '桌面与移动端分离设备授权，订阅链接不经过未知第三方转换站' },
        { id: 'primary', label: '主订阅池（月付）', sub: '如：环球梯畅享/进阶', x: 280, y: 55, detail: '承担日常 85% 以上高频流量，先月付验证 20:00—23:00 稳连' },
        { id: 'backup', label: '备订阅池（按量）', sub: '独立品牌不限时包', x: 280, y: 168, detail: '零月租冷备，主线检修或晚高峰单点拥塞时自动切换接管' },
        { id: 'group', label: 'Url-Test / Fallback', sub: '客户端自动容灾组', x: 490, y: 110, detail: '定时探测可用性，主用节点连续超时即无缝切至备用池' },
        { id: 'target', label: '目标工作服务', sub: '开发 / AI / 跨区资料', x: 660, y: 110, detail: '保障关键开发、检索与业务连续性，杜绝单家停摆影响工作' }
      ]

const activeId = ref<string>(nodes[0].id)

function getActiveNode() {
  return nodes.find((n) => n.id === activeId.value) || nodes[0]
}
</script>

<template>
  <div class="pineslate-panel" style="padding: 18px 20px;">
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px;">
      <strong style="font-family: var(--pineslate-font-serif); font-size: 1.02rem;">{{ title }}</strong>
      <span class="pineslate-badge pineslate-badge-neutral">悬停或点击节点查看说明</span>
    </div>

    <div style="width: 100%; overflow-x: auto;">
      <svg
        viewBox="0 0 740 220"
        role="img"
        :aria-label="title"
        style="width: 100%; max-width: 740px; height: auto; display: block; margin: 0 auto;"
      >
        <defs>
          <marker id="pineslate-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d5c48" />
          </marker>
        </defs>

        <!-- Primary Flow -->
        <path
          v-if="mode === 'failover'"
          d="M 140 102 L 212 62 M 348 62 L 422 102 M 558 110 L 598 110"
          fill="none"
          stroke="#1d5c48"
          stroke-width="2.2"
          class="pineslate-svg-flow"
          marker-end="url(#pineslate-arrow)"
        />
        <path
          v-if="mode === 'failover'"
          d="M 140 120 L 212 162 M 348 162 L 422 120"
          fill="none"
          stroke="#9a651a"
          stroke-width="1.8"
          stroke-dasharray="4 4"
          marker-end="url(#pineslate-arrow)"
        />

        <path
          v-if="mode === 'routing'"
          d="M 140 102 L 190 60 M 320 55 L 385 55 M 520 62 L 585 102"
          fill="none"
          stroke="#1d5c48"
          stroke-width="2.2"
          class="pineslate-svg-flow"
          marker-end="url(#pineslate-arrow)"
        />
        <path
          v-if="mode === 'routing'"
          d="M 140 122 L 285 166 M 425 166 L 585 122"
          fill="none"
          stroke="#9a651a"
          stroke-width="1.8"
          stroke-dasharray="4 4"
          marker-end="url(#pineslate-arrow)"
        />

        <g
          v-for="node in nodes"
          :key="node.id"
          style="cursor: pointer;"
          tabindex="0"
          @mouseenter="activeId = node.id"
          @click="activeId = node.id"
          @keydown.enter="activeId = node.id"
        >
          <rect
            :x="node.x - 68"
            :y="node.y - 28"
            width="136"
            height="56"
            rx="8"
            :fill="activeId === node.id ? '#e3efe9' : '#ffffff'"
            :stroke="activeId === node.id ? '#1d5c48' : '#9fb0a3'"
            :stroke-width="activeId === node.id ? '2' : '1.2'"
          />
          <text
            :x="node.x"
            :y="node.y - 4"
            text-anchor="middle"
            font-size="12"
            font-weight="700"
            fill="#172620"
          >
            {{ node.label }}
          </text>
          <text
            :x="node.x"
            :y="node.y + 14"
            text-anchor="middle"
            font-size="10"
            fill="#4b5c54"
          >
            {{ node.sub }}
          </text>
        </g>
      </svg>
    </div>

    <div
      class="pineslate-panel-alt"
      style="margin-top: 12px; padding: 12px 14px; font-size: 0.88rem;"
      aria-live="polite"
    >
      <strong>{{ getActiveNode().label }}（{{ getActiveNode().sub }}）：</strong>
      <span>{{ getActiveNode().detail }}</span>
    </div>

    <!-- All node summaries rendered statically in DOM for zero JS / crawler readability -->
    <ul style="margin: 12px 0 0; padding-left: 18px; font-size: 0.83rem; color: var(--pineslate-muted);">
      <li v-for="node in nodes" :key="'dom-' + node.id">
        <strong>{{ node.label }}</strong>（{{ node.sub }}）：{{ node.detail }}
      </li>
    </ul>
  </div>
</template>
