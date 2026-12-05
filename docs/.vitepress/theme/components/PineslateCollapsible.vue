<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  title: string
  hint?: string
}>()

// Static HTML and initial render MUST remain expanded and visible;
// users can collapse interactively after hydration.
const collapsed = ref(false)
</script>

<template>
  <section
    class="pineslate-collapsible"
    :class="{ 'is-collapsed': collapsed }"
    data-pineslate-collapsible="true"
  >
    <div class="pineslate-collapsible-head">
      <div>
        <span>{{ title }}</span>
        <span v-if="hint" style="margin-left: 8px; font-size: 0.78rem; font-weight: 400; color: var(--pineslate-subtle);">
          {{ hint }}
        </span>
      </div>
      <button
        type="button"
        class="pineslate-collapsible-toggle"
        :aria-expanded="collapsed ? 'false' : 'true'"
        @click="collapsed = !collapsed"
      >
        {{ collapsed ? '展开全文' : '收起章节' }}
      </button>
    </div>
    <div class="pineslate-collapsible-body">
      <slot />
    </div>
  </section>
</template>
