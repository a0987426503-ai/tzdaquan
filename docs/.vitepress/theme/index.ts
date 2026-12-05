import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import PineslateCollapsible from './components/PineslateCollapsible.vue'
import PineslateCouponBadge from './components/PineslateCouponBadge.vue'
import './styles/pineslate.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('PineslateCollapsible', PineslateCollapsible)
    app.component('PineslateCouponBadge', PineslateCouponBadge)
  }
} satisfies Theme
