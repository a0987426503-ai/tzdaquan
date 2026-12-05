import { AFFILIATES, type AffiliateSlug } from './affiliates'

export type BillingTag = 'monthly' | 'annual' | 'payg' | 'coupon'

export interface ProviderPlan {
  id: string
  providerSlug: AffiliateSlug
  providerName: string
  name: string
  priceText: string
  numericPrice: number | null
  cycle: 'monthly' | 'quarterly' | 'annual' | 'payg'
  cycleLabel: string
  quotaLabel: string
  note: string
}

export interface ProviderProfile {
  rank: number
  slug: AffiliateSlug
  name: string
  isPrimary: boolean
  featuredTag: string
  positioning: string
  failoverRole: string
  isolationAdvice: string
  compactSummary: string
  planDigest: string
  billingTags: BillingTag[]
  clientSupport: string[]
  protocolFocus: string[]
  entryPriceLabel: string
  hasPayg: boolean
  hasAnnualEntry: boolean
  plans: ProviderPlan[]
  riskReminder: string
  detailUrl: string
  deepReviewUrl?: string
  ctaText: string
  affiliateUrl: string
  couponCode: string | null
  couponLabel: string
}

// #1-#2 fixed; #3-#6 shuffled order (liulianyun, yunjiexian, shandianshu, shenxing);
// #7-#15 shuffled order (shunyun, kexinyun, bianyuanjiedian, jilianyun, sujie, yuntu, guangnianti, kuailikuaili, kunpeng)
export const PROVIDERS: ProviderProfile[] = [
  {
    rank: 1,
    slug: 'huanqiuti',
    name: '环球梯',
    isPrimary: true,
    featuredTag: '编辑精选 · 全场景多梯度',
    positioning: '全梯度周期套餐与不限时备用流量包兼备的主力/容灾双栖服务商',
    failoverRole: '可同时承担高频主力订阅与独立不限时备用包，适合单品牌分层或主备混搭',
    isolationAdvice: '建议使用独立别名邮箱注册，主力月付档与备用流量包分账号或分订阅组隔离配置',
    compactSummary:
      '梯度覆盖最完整，既有 ¥19/月起的周期套餐也有 ¥39 起的不限时备用包，适合作为主备容灾架构中的主力底座。建议先月付验证晚高峰 20:00—23:00 稳健度再决定是否拉长周期。',
    planDigest:
      '周期档：轻享 ¥19 / 畅享 ¥29 / 畅游 ¥39 / 进阶 ¥52 / 尊享 ¥69 / 极客 ¥128；年付学生 ¥96；备用流量包 ¥39—¥688。',
    billingTags: ['monthly', 'annual', 'payg', 'coupon'],
    clientSupport: ['Clash Verge / Meta', 'Shadowrocket', 'Quantumult X', 'v2rayN / sing-box'],
    protocolFocus: ['标准主流协议栈', '多地域出入口调度', '多终端订阅导入'],
    entryPriceLabel: '¥19.00/月起 · ¥96/年 · ¥39备用包',
    hasPayg: true,
    hasAnnualEntry: true,
    riskReminder: '具体档位流量配额、优惠码适用范围与最终结算价以服务商结算页实时展示为准。',
    detailUrl: '/provider-records/huanqiuti.html',
    deepReviewUrl: '/provider-records/huanqiuti-deep-review.html',
    ctaText: '前往 环球梯 注册 / 选购',
    affiliateUrl: AFFILIATES.huanqiuti.url,
    couponCode: AFFILIATES.huanqiuti.couponCode,
    couponLabel: AFFILIATES.huanqiuti.couponLabel,
    plans: [
      { id: 'hq-student', providerSlug: 'huanqiuti', providerName: '环球梯', name: '环球学生套餐', priceText: '¥96.00', numericPrice: 96, cycle: 'annual', cycleLabel: '年付入门', quotaLabel: '轻量周期配额（以结算页为准）', note: '适合极低频网页检索与应急验证，不建议高耗流使用' },
      { id: 'hq-light', providerSlug: 'huanqiuti', providerName: '环球梯', name: '环球轻享', priceText: '¥19.00', numericPrice: 19, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '入门月付配额', note: '先月付实测晚高峰 20:00—23:00 的首选试错档' },
      { id: 'hq-enjoy', providerSlug: 'huanqiuti', providerName: '环球梯', name: '环球畅享', priceText: '¥29.00', numericPrice: 29, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '日常月付配额', note: '单人办公、查资料与 AI 工具高频对话均衡档位' },
      { id: 'hq-travel', providerSlug: 'huanqiuti', providerName: '环球梯', name: '环球畅游', priceText: '¥39.00', numericPrice: 39, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '中阶月付配额', note: '兼顾多端设备同步与晚间高清流媒体播放' },
      { id: 'hq-pro', providerSlug: 'huanqiuti', providerName: '环球梯', name: '环球进阶', priceText: '¥52.00', numericPrice: 52, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '高配月付配额', note: '适合重度远程开发、多设备并发与稳定分流需求' },
      { id: 'hq-vip', providerSlug: 'huanqiuti', providerName: '环球梯', name: '环球尊享', priceText: '¥69.00', numericPrice: 69, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '大流量月付配额', note: '高频跨区协作与多路媒体消费主力档位' },
      { id: 'hq-geek', providerSlug: 'huanqiuti', providerName: '环球梯', name: '环球极客', priceText: '¥128.00', numericPrice: 128, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '高负载旗舰配额', note: '大吞吐研发拉取与重度团队级单户配额' },
      { id: 'hq-backup', providerSlug: 'huanqiuti', providerName: '环球梯', name: '备用包', priceText: '¥39.00', numericPrice: 39, cycle: 'payg', cycleLabel: '按量/备用', quotaLabel: '独立备用流量包', note: '适合接入主备容灾组，主线波动时自动切入' },
      { id: 'hq-go', providerSlug: 'huanqiuti', providerName: '环球梯', name: '随行包', priceText: '¥86.00', numericPrice: 86, cycle: 'payg', cycleLabel: '按量/备用', quotaLabel: '中量随行流量包', note: '适合差旅或双线长期低频冷备' },
      { id: 'hq-flex', providerSlug: 'huanqiuti', providerName: '环球梯', name: '灵活包', priceText: '¥299.00', numericPrice: 299, cycle: 'payg', cycleLabel: '按量/备用', quotaLabel: '大额灵活流量包', note: '周期不固定用户的长跨度弹性流量池' },
      { id: 'hq-mega', providerSlug: 'huanqiuti', providerName: '环球梯', name: '海量包', priceText: '¥688.00', numericPrice: 688, cycle: 'payg', cycleLabel: '按量/备用', quotaLabel: '超大流量包', note: '长跨度高流量储备，建议充分实测后按需选购' }
    ]
  },
  {
    rank: 2,
    slug: 'dalaoyun',
    name: '大佬云',
    isPrimary: false,
    featuredTag: '多周期 + 不限时双线备选',
    positioning: '同时提供月/季/年周期套餐与 78GB/160GB 不限时流量包的稳健备选',
    failoverRole: '适合作为主力之外的第二独立服务商，尤其闲云/悠云不限时包便于长期冷备',
    isolationAdvice: '与主服务商采用不同注册邮箱与独立密码，在客户端设为 Fallback 备选策略组',
    compactSummary:
      '周期梯次明确（入门 130GB 至高级 600GB），且保留 78GB/160GB 不限时次卡，容灾搭配灵活。建议优先月付 ¥23 入门版或 78GB 随心包作为双订阅备胎测试。',
    planDigest:
      '入门 ¥23/月(130GB)、基础 ¥43/月(300GB)、高级 ¥73/月(600GB)；年付小包 ¥96(60GB/月)；不限时 ¥99(78GB) / ¥199(160GB)。',
    billingTags: ['monthly', 'annual', 'payg', 'coupon'],
    clientSupport: ['Clash Meta / Verge', 'Shadowrocket', 'Quantumult X', 'v2rayN'],
    protocolFocus: ['主流加密代理协议', '多周期计费', '不限时流量包'],
    entryPriceLabel: '¥23.00/月起 · ¥99不限时',
    hasPayg: true,
    hasAnnualEntry: true,
    riskReminder: '季付/年付虽单月折算更低，但建议先完成至少 1 个月付周期的晚高峰复测。',
    detailUrl: '/provider-records/dalaoyun.html',
    ctaText: '前往 大佬云 注册 / 选购',
    affiliateUrl: AFFILIATES.dalaoyun.url,
    couponCode: AFFILIATES.dalaoyun.couponCode,
    couponLabel: AFFILIATES.dalaoyun.couponLabel,
    plans: [
      { id: 'dly-annual96', providerSlug: 'dalaoyun', providerName: '大佬云', name: '年付活动包', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', cycleLabel: '年付', quotaLabel: '60GB/月', note: '轻量备选年包，注意单月上限与长周期锁定期风险' },
      { id: 'dly-entry', providerSlug: 'dalaoyun', providerName: '大佬云', name: '初云·入门版', priceText: '¥23.00/月', numericPrice: 23, cycle: 'monthly', cycleLabel: '月付/季/年', quotaLabel: '130GB/月（季¥66 / 年¥228）', note: '月付首测推荐档位，流量充裕' },
      { id: 'dly-basic', providerSlug: 'dalaoyun', providerName: '大佬云', name: '凌云·基础版', priceText: '¥43.00/月', numericPrice: 43, cycle: 'monthly', cycleLabel: '月付/季/年', quotaLabel: '300GB/月（季¥123 / 年¥408）', note: '高频远程与常规影音适用' },
      { id: 'dly-adv', providerSlug: 'dalaoyun', providerName: '大佬云', name: '御云·高级版', priceText: '¥73.00/月', numericPrice: 73, cycle: 'monthly', cycleLabel: '月付/季/年', quotaLabel: '600GB/月（季¥210 / 年¥696）', note: '大流量多设备日常主力档' },
      { id: 'dly-payg1', providerSlug: 'dalaoyun', providerName: '大佬云', name: '闲云·随心包', priceText: '¥99.00/次', numericPrice: 99, cycle: 'payg', cycleLabel: '不限时', quotaLabel: '78GB 不限时', note: '经典冷备流量池，主线故障时零月租接管' },
      { id: 'dly-payg2', providerSlug: 'dalaoyun', providerName: '大佬云', name: '悠云·长享包', priceText: '¥199.00/次', numericPrice: 199, cycle: 'payg', cycleLabel: '不限时', quotaLabel: '160GB 不限时', note: '中长周期低频用户或差旅备用池' }
    ]
  },
  {
    rank: 3,
    slug: 'liulianyun',
    name: '榴莲云',
    isPrimary: false,
    featuredTag: '梯度清晰 · 750GB 大流量可选',
    positioning: '从 ¥96/年小包覆盖至 750GB/月高配档位的多梯度周期服务商',
    failoverRole: '适合作为主力或异构备选线路，140GB 起步档配额相对宽松',
    isolationAdvice: '独立注册邮箱 + 仅导入必需客户端，避免在公开测速工具泄露订阅 URL',
    compactSummary:
      '月付起步 ¥24 即提供 140GB 配额，高阶档可达 750GB/月，且有 ¥96/年轻量包。建议首次试用先选择 ¥24 轻享包测试目标地区的晚间丢包情况。',
    planDigest:
      '年付特惠 ¥96(60GB/月)；轻享 ¥24/月(140GB)、畅享 ¥40/月(260GB)、尊享 ¥60/月(420GB)、榴莲王 ¥100/月(750GB)。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['Clash Verge / Meta', 'Shadowrocket', 'v2rayN / v2rayNG'],
    protocolFocus: ['主流多节点调度', '月/年周期方案'],
    entryPriceLabel: '¥24.00/月起 · ¥96/年',
    hasPayg: false,
    hasAnnualEntry: true,
    riskReminder: '暂无不限时流量包标注，年付小包下单前建议先验证当前网络环境连通性。',
    detailUrl: '/provider-records/liulianyun.html',
    ctaText: '前往 榴莲云 注册 / 选购',
    affiliateUrl: AFFILIATES.liulianyun.url,
    couponCode: AFFILIATES.liulianyun.couponCode,
    couponLabel: AFFILIATES.liulianyun.couponLabel,
    plans: [
      { id: 'lly-annual96', providerSlug: 'liulianyun', providerName: '榴莲云', name: '榴莲包·年付特惠版', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', cycleLabel: '年付', quotaLabel: '60GB/月', note: '低耗流常驻备选，不适合高码率视频' },
      { id: 'lly-light', providerSlug: 'liulianyun', providerName: '榴莲云', name: '轻享包', priceText: '¥24.00/月', numericPrice: 24, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '140GB/月', note: '月付试测首推档，成本可控' },
      { id: 'lly-enjoy', providerSlug: 'liulianyun', providerName: '榴莲云', name: '畅享包', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '260GB/月', note: '主流办公与开发高频使用档' },
      { id: 'lly-vip', providerSlug: 'liulianyun', providerName: '榴莲云', name: '尊享包', priceText: '¥60.00/月', numericPrice: 60, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '420GB/月', note: '适合多设备共享配额（需遵守并发限制）' },
      { id: 'lly-king', providerSlug: 'liulianyun', providerName: '榴莲云', name: '榴莲王', priceText: '¥100.00/月', numericPrice: 100, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '750GB/月', note: '重度吞吐场景月付上限档位' }
    ]
  },
  {
    rank: 4,
    slug: 'yunjiexian',
    name: '云界线',
    isPrimary: false,
    featuredTag: '周期 + 不限时兼备',
    positioning: '兼具 ¥22 月付入门与 ¥99/¥199 不限时次卡的灵活型服务商',
    failoverRole: '支持同时配置独立月付主线与不限时备用包，容灾兼容度高',
    isolationAdvice: '主线与次卡分开生成订阅 Token，定期在后台重置闲置旧订阅链接',
    compactSummary:
      '¥22/月即含 150GB 流量，叠加 8 折码 yjx888 后单 GB 门槛较低；同时保留不限时随心包与长享包，适合作为双订阅容灾体系中的副线储备。',
    planDigest:
      '轻云 ¥22/月(150GB)、凌云 ¥40/月(300GB)、御云 ¥66/月(600GB)；年付小包 ¥96；不限时 ¥99 / ¥199。',
    billingTags: ['monthly', 'annual', 'payg', 'coupon'],
    clientSupport: ['Clash Verge / Meta', 'Shadowrocket', 'Stash / Surge', 'sing-box'],
    protocolFocus: ['标准多端订阅', '周期+按量混合'],
    entryPriceLabel: '¥22.00/月起 · ¥99不限时',
    hasPayg: true,
    hasAnnualEntry: true,
    riskReminder: '不限时流量包具体额度及优惠码适用范围请以官方结账界面为准。',
    detailUrl: '/provider-records/yunjiexian.html',
    ctaText: '前往 云界线 注册 / 选购',
    affiliateUrl: AFFILIATES.yunjiexian.url,
    couponCode: AFFILIATES.yunjiexian.couponCode,
    couponLabel: AFFILIATES.yunjiexian.couponLabel,
    plans: [
      { id: 'yjx-annual96', providerSlug: 'yunjiexian', providerName: '云界线', name: '云界年付小包', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', cycleLabel: '年付', quotaLabel: '年付轻量包（以结算页为准）', note: '轻量保活备选，注意年付沉没成本' },
      { id: 'yjx-light', providerSlug: 'yunjiexian', providerName: '云界线', name: '轻云·基础版', priceText: '¥22.00/月', numericPrice: 22, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '150GB/月', note: '入门实测推荐，配额比常规 100GB 档更宽裕' },
      { id: 'yjx-pro', providerSlug: 'yunjiexian', providerName: '云界线', name: '凌云·进阶版', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '300GB/月', note: '日常主力均衡档位' },
      { id: 'yjx-vip', providerSlug: 'yunjiexian', providerName: '云界线', name: '御云·高级版', priceText: '¥66.00/月', numericPrice: 66, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '600GB/月', note: '高配大容量月付档位' },
      { id: 'yjx-payg1', providerSlug: 'yunjiexian', providerName: '云界线', name: '闲云·随心包', priceText: '¥99.00/次', numericPrice: 99, cycle: 'payg', cycleLabel: '不限时', quotaLabel: '按次不限时流量包', note: '用于双订阅容灾冷备，具体容量以结算页为准' },
      { id: 'yjx-payg2', providerSlug: 'yunjiexian', providerName: '云界线', name: '悠云·长享包', priceText: '¥199.00/次', numericPrice: 199, cycle: 'payg', cycleLabel: '不限时', quotaLabel: '大容量不限时流量包', note: '适合长期低频用户或差旅应急储备' }
    ]
  },
  {
    rank: 5,
    slug: 'shandianshu',
    name: '闪电鼠',
    isPrimary: false,
    featuredTag: '阶梯明晰 · 月付 ¥22 起',
    positioning: '提供 120GB/250GB/500GB 三档月付及 ¥96 年付小包的规整型服务商',
    failoverRole: '适合作为双线容灾的第二节点池，套餐结构简单不易踩坑',
    isolationAdvice: '在 Clash / Mihomo 中作为独立 Proxy-Provider 挂载，与主线间隔健康检查周期',
    compactSummary:
      '三档月付结构清晰（¥22/120GB 至 ¥70/500GB），另设 ¥96/年 60GB/月小包。建议新户优先从 ¥22 轻快版月付切入，核验自身本地宽带晚高峰连通率。',
    planDigest:
      '年付小包 ¥96(60GB/月)；轻快版 ¥22/月(120GB)、疾速版 ¥40/月(250GB)、雷霆版 ¥70/月(500GB)。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['Clash Verge / Meta', 'Shadowrocket', 'v2rayN / Hiddify'],
    protocolFocus: ['主流通用订阅', '三档月付结构'],
    entryPriceLabel: '¥22.00/月起 · ¥96/年',
    hasPayg: false,
    hasAnnualEntry: true,
    riskReminder: '建议首月勿直接购入长期周期，先观察本地运营商在 21:00 左右的表现。',
    detailUrl: '/provider-records/shandianshu.html',
    ctaText: '前往 闪电鼠 注册 / 选购',
    affiliateUrl: AFFILIATES.shandianshu.url,
    couponCode: AFFILIATES.shandianshu.couponCode,
    couponLabel: AFFILIATES.shandianshu.couponLabel,
    plans: [
      { id: 'sds-annual96', providerSlug: 'shandianshu', providerName: '闪电鼠', name: '限时钜惠小包', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', cycleLabel: '年付', quotaLabel: '60GB/月', note: '轻量文字检索保活小包，注意周期锁定' },
      { id: 'sds-light', providerSlug: 'shandianshu', providerName: '闪电鼠', name: '闪电鼠·轻快版', priceText: '¥22.00/月', numericPrice: 22, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '120GB/月', note: '月付入门测速推荐档' },
      { id: 'sds-fast', providerSlug: 'shandianshu', providerName: '闪电鼠', name: '闪电鼠·疾速版', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '250GB/月', note: '常规工作与 AI 工具中坚档' },
      { id: 'sds-thunder', providerSlug: 'shandianshu', providerName: '闪电鼠', name: '闪电鼠·雷霆版', priceText: '¥70.00/月', numericPrice: 70, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '500GB/月', note: '多设备高消耗适用月付档' }
    ]
  },
  {
    rank: 6,
    slug: 'shenxing',
    name: '神行加速',
    isPrimary: false,
    featuredTag: '紧凑三档 + 年付小包',
    positioning: '以 120GB/260GB/520GB 月付梯度为核心的紧凑型服务商',
    failoverRole: '适合作为特定区域或跨运营商对照测试的备选订阅源',
    isolationAdvice: '注册时避免复用常用社交账号密码，并在分流规则中单独标注节点组前缀',
    compactSummary:
      '月付从 ¥23/120GB 起步至 ¥72/520GB，配合优惠码 sx0077 可先以较低成本试测单月。建议结合自身电信/联通/移动宽带做晚间实测对比后再纳入主备名单。',
    planDigest:
      '尝鲜包 ¥23/月(120GB)、基础包 ¥40/月(260GB)、尊享包 ¥72/月(520GB)；年付特惠 ¥96/年(60GB/月)。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['Clash Verge / Meta', 'Shadowrocket', 'v2rayN'],
    protocolFocus: ['标准主流协议', '紧凑周期套餐'],
    entryPriceLabel: '¥23.00/月起 · ¥96/年',
    hasPayg: false,
    hasAnnualEntry: true,
    riskReminder: '具体协议明细与设备在线数限制以官方产品页最新公告为准。',
    detailUrl: '/provider-records/shenxing.html',
    ctaText: '前往 神行加速 注册 / 选购',
    affiliateUrl: AFFILIATES.shenxing.url,
    couponCode: AFFILIATES.shenxing.couponCode,
    couponLabel: AFFILIATES.shenxing.couponLabel,
    plans: [
      { id: 'sx-annual96', providerSlug: 'shenxing', providerName: '神行加速', name: '神行-年付特惠版', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', cycleLabel: '年付', quotaLabel: '60GB/月', note: '轻量级年付备选，务必先月付验证再考虑' },
      { id: 'sx-try', providerSlug: 'shenxing', providerName: '神行加速', name: '神行·尝鲜包', priceText: '¥23.00/月', numericPrice: 23, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '120GB/月', note: '首月试测专用，支持优惠码 sx0077' },
      { id: 'sx-basic', providerSlug: 'shenxing', providerName: '神行加速', name: '神行·基础包', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '260GB/月', note: '日常办公与常规开发适用档' },
      { id: 'sx-vip', providerSlug: 'shenxing', providerName: '神行加速', name: '神行·尊享包', priceText: '¥72.00/月', numericPrice: 72, cycle: 'monthly', cycleLabel: '月付', quotaLabel: '520GB/月', note: '大流量场景月付档位' }
    ]
  },
  // #7-#15 randomized order, objective description without fabricated pricing/metrics
  {
    rank: 7,
    slug: 'shunyun',
    name: '瞬云',
    isPrimary: false,
    featuredTag: '多梯度备选观察名单',
    positioning: '纳入防踩坑观察名单的候选服务商，用于多线路备选扩充',
    failoverRole: '可作为第三梯队异构备选测试源，建议优先以最短周期验证可用性',
    isolationAdvice: '新站接入务必使用全新一次性或独立别名邮箱，零关联主账号信息',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。建议优先查看官网最新月付档与节点协议说明，先完成晚高峰小周期实测再决定是否常驻。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。',
    billingTags: ['monthly', 'annual'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '建议优先选最短月付档测试，确认晚高峰连通与协议兼容性后再评估续费。',
    detailUrl: '/provider-records/shunyun.html',
    ctaText: '前往 瞬云 注册 / 选购',
    affiliateUrl: AFFILIATES.shunyun.url,
    couponCode: AFFILIATES.shunyun.couponCode,
    couponLabel: AFFILIATES.shunyun.couponLabel,
    plans: []
  },
  {
    rank: 8,
    slug: 'kexinyun',
    name: '可信云',
    isPrimary: false,
    featuredTag: '支持优惠码 · 多梯度备选',
    positioning: '提供优惠码 kxy80 的多梯度备选服务商档案',
    failoverRole: '适合跨网络环境交叉比对或补充备用节点池',
    isolationAdvice: '注册后先检查订阅转换安全性，避免使用未知第三方在线订阅转换站',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。结账前可尝试输入优惠码 kxy80 核对折扣规则，首次使用建议从小额月付起步验证。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（支持核对优惠码 kxy80）。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '优惠码适用套餐周期及实时价格请以结账页显示为准。',
    detailUrl: '/provider-records/kexinyun.html',
    ctaText: '前往 可信云 注册 / 选购',
    affiliateUrl: AFFILIATES.kexinyun.url,
    couponCode: AFFILIATES.kexinyun.couponCode,
    couponLabel: AFFILIATES.kexinyun.couponLabel,
    plans: []
  },
  {
    rank: 9,
    slug: 'bianyuanjiedian',
    name: '边缘节点',
    isPrimary: false,
    featuredTag: '支持优惠码 · 多梯度备选',
    positioning: '支持优惠码 xk808 的备选服务商档案',
    failoverRole: '适合对不同入口链路做分散容灾时的补充选择',
    isolationAdvice: '在路由器或桌面端启用独立策略组隔离，记录到期时间避免误续费',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。可在结算页核验优惠码 xk808 的实际减免额度，建议先以短周期核验本地运营商适配度。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（支持核对优惠码 xk808）。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '建议先月付验证目标服务（如开发文档或 AI 工具）连通表现。',
    detailUrl: '/provider-records/bianyuanjiedian.html',
    ctaText: '前往 边缘节点 注册 / 选购',
    affiliateUrl: AFFILIATES.bianyuanjiedian.url,
    couponCode: AFFILIATES.bianyuanjiedian.couponCode,
    couponLabel: AFFILIATES.bianyuanjiedian.couponLabel,
    plans: []
  },
  {
    rank: 10,
    slug: 'jilianyun',
    name: '极连云',
    isPrimary: false,
    featuredTag: '支持优惠码 · 多梯度备选',
    positioning: '提供优惠码 JLY888 的备选服务商档案',
    failoverRole: '可作为特定时段或备用客户端环境的独立候选节点源',
    isolationAdvice: '保持账号与支付凭证独立，订阅链接仅在受信本地客户端导入',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。下单时可填写优惠码 JLY888 确认实时折扣，初次接触请优先选择月付档降低长周期风险。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（支持核对优惠码 JLY888）。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '避免在未做连续 7 天晚高峰观测前购买半年以上长周期套餐。',
    detailUrl: '/provider-records/jilianyun.html',
    ctaText: '前往 极连云 注册 / 选购',
    affiliateUrl: AFFILIATES.jilianyun.url,
    couponCode: AFFILIATES.jilianyun.couponCode,
    couponLabel: AFFILIATES.jilianyun.couponLabel,
    plans: []
  },
  {
    rank: 11,
    slug: 'sujie',
    name: '速界',
    isPrimary: false,
    featuredTag: '支持优惠码 · 多梯度备选',
    positioning: '支持优惠码 sujie888 的候选服务商档案',
    failoverRole: '适合作为主线之外的差异化节点池补充',
    isolationAdvice: '注册密码单独生成并保存于密码管理器，定期核对后台在线设备数',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。结算阶段可输入优惠码 sujie888 查看适用情况，建议通过短周期试错验证稳定性。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（支持核对优惠码 sujie888）。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '订阅节点数量与协议变更频次建议结合客户端日志观察一周。',
    detailUrl: '/provider-records/sujie.html',
    ctaText: '前往 速界 注册 / 选购',
    affiliateUrl: AFFILIATES.sujie.url,
    couponCode: AFFILIATES.sujie.couponCode,
    couponLabel: AFFILIATES.sujie.couponLabel,
    plans: []
  },
  {
    rank: 12,
    slug: 'yuntu',
    name: '云图机场',
    isPrimary: false,
    featuredTag: '多梯度备选观察名单',
    positioning: '无额外公开折扣码标注的常规直达备选档案',
    failoverRole: '用于多源分散测试时的独立候选订阅商',
    isolationAdvice: '建议单独设立浏览器配置或无痕容器访问面板，避免 Cookie 串号',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。本站未额外记录固定折扣码，下单前请直接在官方注册页面核对套餐配额与设备并发要求。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。',
    billingTags: ['monthly', 'annual'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '购买前注意查看退款说明与流量重置日规则，首选月付测试。',
    detailUrl: '/provider-records/yuntu.html',
    ctaText: '前往 云图机场 注册 / 选购',
    affiliateUrl: AFFILIATES.yuntu.url,
    couponCode: AFFILIATES.yuntu.couponCode,
    couponLabel: AFFILIATES.yuntu.couponLabel,
    plans: []
  },
  {
    rank: 13,
    slug: 'guangnianti',
    name: '光年梯',
    isPrimary: false,
    featuredTag: '支持优惠码 · 多梯度备选',
    positioning: '提供优惠码 GNT80 的多梯度备选档案',
    failoverRole: '适合跨线路测试或作为第三备用池纳入观察',
    isolationAdvice: '主备切换时采用不同客户端分组名，方便在断流时迅速定位源站',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。注册后可在结算页测试优惠码 GNT80，建议从最小月付周期开启实测流程。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（支持核对优惠码 GNT80）。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '关注节点命名规范与客户端一键导入成功率，切勿一次大额预付。',
    detailUrl: '/provider-records/guangnianti.html',
    ctaText: '前往 光年梯 注册 / 选购',
    affiliateUrl: AFFILIATES.guangnianti.url,
    couponCode: AFFILIATES.guangnianti.couponCode,
    couponLabel: AFFILIATES.guangnianti.couponLabel,
    plans: []
  },
  {
    rank: 14,
    slug: 'kuailikuaili',
    name: '快狸快狸',
    isPrimary: false,
    featuredTag: '支持优惠码 · 多梯度备选',
    positioning: '支持优惠码 kl888 的候选服务商档案',
    failoverRole: '适合特定场景分流或移动网络环境下做对照组测速',
    isolationAdvice: '独立账密管理，如更换主力设备应同步刷新订阅密钥',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。结算页可核对优惠码 kl888 适用说明，建议配合移动 5G 与家庭宽带分别进行晚间复测。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（支持核对优惠码 kl888）。',
    billingTags: ['monthly', 'annual', 'coupon'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '切勿仅凭白天测速结论直接升级年付，务必覆盖晚高峰时段。',
    detailUrl: '/provider-records/kuailikuaili.html',
    ctaText: '前往 快狸快狸 注册 / 选购',
    affiliateUrl: AFFILIATES.kuailikuaili.url,
    couponCode: AFFILIATES.kuailikuaili.couponCode,
    couponLabel: AFFILIATES.kuailikuaili.couponLabel,
    plans: []
  },
  {
    rank: 15,
    slug: 'kunpeng',
    name: '鲲鹏加速',
    isPrimary: false,
    featuredTag: '多梯度备选观察名单',
    positioning: '常规直达注册的多梯度备选观察档案',
    failoverRole: '用于完善 15 家横向收录基线与补充备用方案测试',
    isolationAdvice: '遵循最小权限原则，不在公司内网或公共设备保留自动登录状态',
    compactSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。暂无额外优惠码登记，建议进入注册页核实实时套餐价格后再按短周期实测。',
    planDigest: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准。',
    billingTags: ['monthly', 'annual'],
    clientSupport: ['主流 Clash / Shadowrocket / v2rayN 客户端'],
    protocolFocus: ['以服务商实时下发订阅协议为准'],
    entryPriceLabel: '以服务商实时结算页为准',
    hasPayg: false,
    hasAnnualEntry: false,
    riskReminder: '长周期套餐前需确认是否支持工单响应与节点在线状态通知渠道。',
    detailUrl: '/provider-records/kunpeng.html',
    ctaText: '前往 鲲鹏加速 注册 / 选购',
    affiliateUrl: AFFILIATES.kunpeng.url,
    couponCode: AFFILIATES.kunpeng.couponCode,
    couponLabel: AFFILIATES.kunpeng.couponLabel,
    plans: []
  }
]

export const ALL_PLANS: ProviderPlan[] = PROVIDERS.flatMap((p) => p.plans)

export function getProviderBySlug(slug: string): ProviderProfile | undefined {
  return PROVIDERS.find((p) => p.slug === slug)
}

export function getSiteMetrics(totalArticlesCount: number, totalClientsCount: number, totalProtocolsCount: number) {
  return {
    providerCount: PROVIDERS.length,
    detailedPlanCount: ALL_PLANS.length,
    couponProviderCount: PROVIDERS.filter((p) => Boolean(p.couponCode)).length,
    paygProviderCount: PROVIDERS.filter((p) => p.hasPayg).length,
    guideAndEntityCount: totalArticlesCount + totalClientsCount + totalProtocolsCount,
    clientWikiCount: totalClientsCount,
    protocolEntityCount: totalProtocolsCount
  }
}
