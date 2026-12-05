import { onMounted, onUnmounted, ref } from 'vue'

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function usePineslateReadingProgress() {
  const progress = ref(0)

  const update = () => {
    const doc = document.documentElement
    const scrollTop = window.scrollY || doc.scrollTop || 0
    const maxScroll = doc.scrollHeight - window.innerHeight
    if (maxScroll <= 0) {
      progress.value = 0
      return
    }
    progress.value = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)))
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
  })

  return { progress }
}

export function usePineslateBackToTop() {
  const showBackTop = ref(false)

  const onScroll = () => {
    showBackTop.value = window.scrollY > Math.max(460, window.innerHeight * 0.9)
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    })
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
  })

  return { showBackTop, scrollToTop }
}

export function initSteppedReveals(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {}
  document.documentElement.classList.add('pineslate-enhanced')

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    return () => {}
  }

  const nodes = Array.from(document.querySelectorAll<HTMLElement>('.pineslate-reveal'))
  const pending: HTMLElement[] = []

  nodes.forEach((el, idx) => {
    const rect = el.getBoundingClientRect()
    // Keep anything currently in or near initial viewport immediately visible
    if (rect.top <= window.innerHeight * 0.96) {
      el.classList.add('pineslate-revealed')
      return
    }
    el.style.setProperty('--reveal-delay', `${Math.min(idx % 5, 4) * 55}ms`)
    el.classList.add('pineslate-will-reveal')
    pending.push(el)
  })

  if (!pending.length) return () => {}

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('pineslate-revealed')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  )

  pending.forEach((el) => observer.observe(el))

  // Safety net: ensure no element can remain hidden
  const safetyTimer = window.setTimeout(() => {
    pending.forEach((el) => el.classList.add('pineslate-revealed'))
    observer.disconnect()
  }, 1600)

  return () => {
    window.clearTimeout(safetyTimer)
    observer.disconnect()
  }
}

export function attachSpotlightListeners(): () => void {
  if (typeof window === 'undefined' || prefersReducedMotion()) return () => {}
  if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return () => {}

  const cards = Array.from(document.querySelectorAll<HTMLElement>('.pineslate-spotlight-card'))
  const handlers: Array<{ el: HTMLElement; fn: (e: MouseEvent) => void }> = []

  cards.forEach((el) => {
    const fn = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`)
      el.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`)
    }
    el.addEventListener('mousemove', fn, { passive: true })
    handlers.push({ el, fn })
  })

  return () => {
    handlers.forEach(({ el, fn }) => el.removeEventListener('mousemove', fn))
  }
}
