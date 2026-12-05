<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

export interface TocHeadingItem {
  id: string
  text: string
  level: 2 | 3
}

const headings = ref<TocHeadingItem[]>([])
const activeId = ref<string>('')
let observer: IntersectionObserver | null = null

onMounted(() => {
  const container = document.querySelector('.pineslate-prose')
  if (!container) return

  const nodes = Array.from(container.querySelectorAll<HTMLElement>('h2, h3'))
  const collected: TocHeadingItem[] = []

  nodes.forEach((el, index) => {
    if (!el.id) {
      el.id = `section-${index + 1}`
    }
    collected.push({
      id: el.id,
      text: el.textContent?.trim() || `小节 ${index + 1}`,
      level: el.tagName === 'H3' ? 3 : 2
    })
  })

  headings.value = collected
  if (collected.length) {
    activeId.value = collected[0].id
  }

  if ('IntersectionObserver' in window && nodes.length) {
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0 && visible[0].target.id) {
          activeId.value = visible[0].target.id
        }
      },
      { rootMargin: '-100px 0px -65% 0px', threshold: 0 }
    )
    nodes.forEach((el) => observer?.observe(el))
  }
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <aside v-if="headings.length > 0" class="pineslate-toc-aside" aria-label="文章章节目录">
    <div class="pineslate-toc-title">本页章节目录</div>
    <ul class="pineslate-toc-list">
      <li v-for="h in headings" :key="h.id">
        <a
          :href="`#${h.id}`"
          class="pineslate-toc-link"
          :class="{
            'is-sub': h.level === 3,
            'is-active': activeId === h.id
          }"
        >
          {{ h.text }}
        </a>
      </li>
    </ul>
  </aside>
</template>
