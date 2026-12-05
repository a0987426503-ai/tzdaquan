<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'
import { SITE_CONFIG, TOP_NAV } from '../../../data/siteConfig'

const { page } = useData()

const openDropdown = ref<string | null>(null)
const mobileOpen = ref(false)

function isEntryActive(link?: string, items?: Array<{ link: string }>) {
  const current = '/' + (page.value.relativePath || '').replace(/index\.md$/, '').replace(/\.md$/, '.html')
  if (link && (current === link || (link !== '/' && current.startsWith(link.replace(/index\.html$/, ''))))) {
    return true
  }
  if (items) {
    return items.some((it) => current === it.link)
  }
  return false
}

function toggleDropdown(label: string) {
  openDropdown.value = openDropdown.value === label ? null : label
}

function closeAll() {
  openDropdown.value = null
  mobileOpen.value = false
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    closeAll()
  }
}

function onDocClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  if (!target?.closest('.pineslate-nav-item')) {
    openDropdown.value = null
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
  document.addEventListener('click', onDocClick)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  document.removeEventListener('click', onDocClick)
})
</script>

<template>
  <header class="pineslate-header" role="banner">
    <div class="pineslate-masthead-top">
      <a href="/" class="pineslate-masthead-brand" aria-label="返回梯子大全首页">
        <span class="pineslate-masthead-title">{{ SITE_CONFIG.brand }}</span>
        <span class="pineslate-masthead-sub">{{ SITE_CONFIG.subbrand }}</span>
      </a>
      <div class="pineslate-masthead-meta">
        {{ SITE_CONFIG.tagline }} · 独立实操档案
      </div>

      <button
        type="button"
        class="pineslate-mobile-nav-trigger"
        :aria-expanded="mobileOpen ? 'true' : 'false'"
        aria-controls="pineslate-mobile-drawer"
        @click="mobileOpen = !mobileOpen"
      >
        菜单 ☰
      </button>
    </div>

    <nav class="pineslate-nav-tier" aria-label="全站主导航">
      <ul class="pineslate-nav-list">
        <li
          v-for="entry in TOP_NAV"
          :key="entry.label"
          class="pineslate-nav-item"
          :class="{
            'is-open': openDropdown === entry.label,
            'is-active': isEntryActive(entry.link, entry.items)
          }"
          @mouseenter="entry.items ? (openDropdown = entry.label) : (openDropdown = null)"
          @mouseleave="entry.items ? (openDropdown = null) : null"
        >
          <a v-if="entry.link" :href="entry.link" class="pineslate-nav-link">
            {{ entry.label }}
          </a>

          <template v-else>
            <button
              type="button"
              class="pineslate-nav-trigger"
              :aria-expanded="openDropdown === entry.label ? 'true' : 'false'"
              @click.stop="toggleDropdown(entry.label)"
            >
              <span>{{ entry.label }}</span>
              <span class="pineslate-nav-caret" aria-hidden="true">∨</span>
            </button>

            <div v-show="openDropdown === entry.label" class="pineslate-dropdown" role="menu">
              <a
                v-for="sub in entry.items"
                :key="sub.link"
                :href="sub.link"
                class="pineslate-dropdown-item"
                role="menuitem"
                @click="openDropdown = null"
              >
                <span class="pineslate-dropdown-title">{{ sub.label }}</span>
                <span class="pineslate-dropdown-desc">{{ sub.desc }}</span>
              </a>
            </div>
          </template>
        </li>
      </ul>
    </nav>

    <div
      v-if="mobileOpen"
      class="pineslate-mobile-backdrop"
      aria-hidden="true"
      @click="mobileOpen = false"
    />
    <aside
      v-if="mobileOpen"
      id="pineslate-mobile-drawer"
      class="pineslate-mobile-drawer"
      aria-label="移动端导航抽屉"
    >
      <div class="pineslate-mobile-drawer-head">
        <span>{{ SITE_CONFIG.brand }} · 栏目导航</span>
        <button type="button" class="pineslate-mobile-close" @click="mobileOpen = false">
          关闭
        </button>
      </div>

      <div v-for="entry in TOP_NAV" :key="entry.label" class="pineslate-mobile-group">
        <a
          v-if="entry.link"
          :href="entry.link"
          class="pineslate-mobile-link"
          @click="mobileOpen = false"
        >
          {{ entry.label }}
        </a>
        <template v-else>
          <div class="pineslate-mobile-link">{{ entry.label }} ∨</div>
          <div class="pineslate-mobile-sublinks">
            <a
              v-for="sub in entry.items"
              :key="sub.link"
              :href="sub.link"
              class="pineslate-mobile-sublink"
              @click="mobileOpen = false"
            >
              {{ sub.label }}
            </a>
          </div>
        </template>
      </div>

      <a href="/pine-directory/search.html" class="pineslate-btn pineslate-btn-sm" @click="mobileOpen = false">
        全站检索
      </a>
    </aside>
  </header>
</template>
