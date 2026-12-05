export interface NavDropdownItem {
  label: string
  link: string
  desc: string
}

export interface NavEntry {
  label: string
  link?: string
  items?: NavDropdownItem[]
}

export const SITE_CONFIG = {
  siteUrl: 'https://tizidaquan.mom',
  domain: 'tizidaquan.mom',
  brand: '梯子大全',
  subbrand: 'Pine Slate Editorial Gazette',
  tagline: '防踩坑 · 账号隔离 · 主备容灾实操档案',
  primaryBrand: '环球梯',
  telegram: '@swbl1100',
  indexNowKey: 'e8a4c91f7b2d40e39a5f12c68d0b3e74',
  language: 'zh-CN',
  publishYear: 2026,
  lastUpdated: '2026-12-05',
  perspective: '防踩坑、账号隔离与主备容灾实操视角',
  editorialDisclosure:
    '本站为独立技术观察与选型档案站，不冒充任何服务商官方；部分外部注册入口含推广标识，我们不对任何第三方服务的持续在线率、退款政策、隐私边界或永久服务质量作担保。所有价格与配额以服务商结算页实时显示为准，强烈建议优先以月付或小额短周期验证晚高峰表现。'
} as const

export const TOP_NAV: NavEntry[] = [
  {
    label: '避坑总库',
    link: '/pine-directory/'
  },
  {
    label: '主备容灾',
    items: [
      {
        label: '双订阅容灾方案',
        link: '/safety-guide/dual-subscription-failover.html',
        desc: '主线与备用流量包分池配置、自动切换策略'
      },
      {
        label: '账号与订阅隔离',
        link: '/safety-guide/account-subscription-isolation.html',
        desc: '独立邮箱隔离、订阅链接轮换与泄露止损'
      },
      {
        label: '低价年付排雷',
        link: '/safety-guide/low-price-annual-pitfalls.html',
        desc: '超低价长周期风险识别与先月付验证清单'
      }
    ]
  },
  {
    label: '服务商名录',
    link: '/provider-records/'
  },
  {
    label: '软件与网络',
    items: [
      {
        label: '多端客户端配置',
        link: '/client-wiki/',
        desc: 'Clash / Shadowrocket / v2rayN / sing-box 百科'
      },
      {
        label: '协议与线路词典',
        link: '/network-protocols/',
        desc: 'VLESS / Trojan / Hysteria 2 与 IEPL / BGP 拆解'
      },
      {
        label: '晚高峰观测',
        link: '/network-protocols/evening-peak-observation.html',
        desc: '20:00—23:00 稳连复测口径与波动排查'
      }
    ]
  },
  {
    label: '方案精算',
    link: '/plan-calculator/'
  }
]
