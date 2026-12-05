export type ContentSection =
  | '品牌档案'
  | '套餐资费'
  | '客户端教程'
  | '线路与避坑'

export type TemplateKind =
  | 'home'
  | 'topic-hub'
  | 'commercial-topic'
  | 'longtail-article'
  | 'brand-db'
  | 'deep-review'
  | 'plan-prices'
  | 'brand-compare'
  | 'client-wiki'
  | 'protocol-entity'
  | 'perf-report'
  | 'risk-dossier'
  | 'calculator'
  | 'search'

export interface ContentEntry {
  url: string
  title: string
  section: ContentSection
  template: TemplateKind
  summary: string
  keywords: string[]
  updatedAt: string
  featured?: boolean
}

export const CONTENT_REGISTRY: ContentEntry[] = [
  // 商业专题
  {
    url: '/pine-directory/2026-stable-airport-guide.html',
    title: '2026 年稳定机场与靠谱梯子怎么选：从主备容灾视角拆解选型框架',
    section: '线路与避坑',
    template: 'commercial-topic',
    summary: '抛弃单一高价或低价滤镜，以月付试错、晚高峰稳连验证与异构备用包构建 2026 年可靠跨网方案。',
    keywords: ['机场推荐', '机场推荐 2026', '2026 机场推荐', '稳定机场推荐', '靠谱机场推荐', '老牌机场推荐', '晚高峰稳定机场'],
    updatedAt: '2026-12-05',
    featured: true
  },
  {
    url: '/pine-directory/cheap-monthly-airport-guide.html',
    title: '低价月付、学生党与按量不限时流量包选型指南',
    section: '套餐资费',
    template: 'commercial-topic',
    summary: '对比 ¥19—¥24 入门月付、¥96 年付小包与 ¥39—¥199 不限时流量包的真实使用边界与防踩坑策略。',
    keywords: ['便宜机场推荐', '低价机场推荐', '便宜梯子推荐', '月付机场推荐', '年付机场推荐', '季付机场怎么选', '按量计费机场', '不限时机场推荐'],
    updatedAt: '2026-12-04',
    featured: true
  },
  {
    url: '/pine-directory/iepl-dedicated-line-selection.html',
    title: '专线与中转机场怎么选：低延迟架构与优惠码实测核对',
    section: '线路与避坑',
    template: 'commercial-topic',
    summary: '拆解 IEPL/IPLC 专线与 BGP 中转的实际差异，梳理各品牌优惠码适用门槛与先短周期验证原则。',
    keywords: ['专线机场推荐', '中转机场推荐', 'BGP 机场推荐', 'IEPL 专线机场推荐', 'IPLC 专线机场推荐', '低延迟机场推荐', '机场优惠码', '机场折扣码'],
    updatedAt: '2026-12-03',
    featured: true
  },
  {
    url: '/pine-directory/high-speed-airport-2026.html',
    title: '高性价比与多终端通用机场推荐：手机、电脑与大流量配置策略',
    section: '线路与避坑',
    template: 'commercial-topic',
    summary: '面向 Windows、macOS、iOS 与 Android 多终端协同用户的配额分配、并发隔离与大流量梯度挑选思路。',
    keywords: ['高速机场推荐', '好用机场推荐', '2026 梯子推荐', '好用的梯子推荐', '高性价比机场推荐', '手机梯子推荐', '电脑梯子推荐', '大流量套餐怎么选'],
    updatedAt: '2026-12-02',
    featured: true
  },

  // 万字级深度评测 & 价格矩阵 & 对比
  {
    url: '/provider-records/huanqiuti-deep-review.html',
    title: '环球梯深度评测（2026）：全梯度月付、备用流量包与主备容灾实操档案',
    section: '品牌档案',
    template: 'deep-review',
    summary: '万字级深度拆解环球梯全系 11 档产品结构、HQ66 优惠码核对、双订阅主备搭配、账号隔离方案与晚高峰实测指南。',
    keywords: ['环球梯', '梯子推荐', '科学上网机场推荐', '稳定梯子推荐', 'HQ66', '备用流量包'],
    updatedAt: '2026-12-05',
    featured: true
  },
  {
    url: '/provider-records/plan-pricing-matrix.html',
    title: '15 家服务商套餐价格与优惠码实时对照库',
    section: '套餐资费',
    template: 'plan-prices',
    summary: '集中展示可核验的月付、季付、年付、不限时流量包价格梯度与优惠码规则，支持一键复制与周期筛选。',
    keywords: ['机场优惠码', '机场折扣码', '机场优惠活动', '优惠码怎么用', '月付机场推荐', '按量计费机场'],
    updatedAt: '2026-12-05',
    featured: true
  },
  {
    url: '/provider-records/provider-comparison.html',
    title: '15 家服务商横向对比与主备容灾组合矩阵',
    section: '品牌档案',
    template: 'brand-compare',
    summary: '支持勾选 2～4 家品牌进入横向比对视图，快速核对月付起点、不限时备选与隔离建议。',
    keywords: ['机场推荐', '服务商对比', '主备容灾', '高性价比机场推荐'],
    updatedAt: '2026-12-04',
    featured: true
  },

  // 风险情报与防踩坑档案
  {
    url: '/safety-guide/dual-subscription-failover.html',
    title: '双订阅主备容灾实战：告别单点故障与突发断联',
    section: '线路与避坑',
    template: 'risk-dossier',
    summary: '用“月付主力 + 独立品牌不限时备用包”架构替代重仓单家年付，在 Mihomo 与 Shadowrocket 中实现无感切换。',
    keywords: ['双订阅容灾', '备用流量包', '稳定机场推荐', '防踩坑'],
    updatedAt: '2026-12-05',
    featured: true
  },
  {
    url: '/safety-guide/account-subscription-isolation.html',
    title: '账号注册、支付凭证与订阅链接安全隔离操作手册',
    section: '线路与避坑',
    template: 'risk-dossier',
    summary: '防止撞库与订阅 Token 泄露的四层隔离法：别名邮箱、独立密钥、本地转换与定期轮换订阅。',
    keywords: ['账号隔离', '订阅安全', '订阅链接泄露', '防踩坑'],
    updatedAt: '2026-12-04',
    featured: true
  },
  {
    url: '/safety-guide/low-price-annual-pitfalls.html',
    title: '低价年付机场避坑指南：识别过度营销与长周期锁死风险',
    section: '线路与避坑',
    template: 'risk-dossier',
    summary: '解析超低价年付背后的超售压力与停服风险，建立下单前必查的 7 项风险排查清单。',
    keywords: ['低价年付机场避坑', '年付机场推荐', '便宜机场推荐', '机场优惠活动'],
    updatedAt: '2026-12-03',
    featured: true
  },
  {
    url: '/safety-guide/editorial-principles.html',
    title: '编辑原则、实测口径声明与商务联系（@swbl1100）',
    section: '线路与避坑',
    template: 'risk-dossier',
    summary: '公开本站商业边界、无虚构测试原则、常规推广披露与 Telegram @swbl1100 联络渠道。',
    keywords: ['编辑原则', '免责声明', '@swbl1100'],
    updatedAt: '2026-12-05'
  },

  // 客户端百科（5 篇）
  {
    url: '/client-wiki/clash-verge-meta-flclash-openclash.html',
    title: 'Clash Verge Rev、Clash Meta (Mihomo)、FlClash 与 OpenClash 配置与容灾指南',
    section: '客户端教程',
    template: 'client-wiki',
    summary: '详述桌面与路由器端 Mihomo 内核订阅导入、Proxy-Providers 故障转移组与防订阅泄露配置。',
    keywords: ['Clash 机场推荐', 'Clash 订阅机场推荐', 'Clash Verge 机场推荐', 'Clash Meta 机场推荐', 'FlClash / OpenClash 选型'],
    updatedAt: '2026-12-05',
    featured: true
  },
  {
    url: '/client-wiki/shadowrocket-ios-guide.html',
    title: 'Shadowrocket（小火箭）iOS 订阅配置、多订阅切换与容错策略',
    section: '客户端教程',
    template: 'client-wiki',
    summary: '覆盖 iOS 小火箭订阅自动更新间隔、Url-Test 测速组设置与外区 Apple ID 隔离规范。',
    keywords: ['Shadowrocket 机场推荐', '小火箭机场推荐', '小火箭订阅推荐', 'Shadowrocket 节点推荐', '手机梯子推荐'],
    updatedAt: '2026-12-04'
  },
  {
    url: '/client-wiki/quantumult-x-surge-stash.html',
    title: 'Quantumult X（圈 X）、Surge 与 Stash 进阶策略组与分流对比',
    section: '客户端教程',
    template: 'client-wiki',
    summary: '面向苹果生态进阶用户的策略组语法差异、资源解析器安全校验与规则分流隔离方案。',
    keywords: ['Quantumult X 机场推荐', '圈 X 机场推荐', 'Surge 机场推荐', 'Stash 机场推荐'],
    updatedAt: '2026-12-03'
  },
  {
    url: '/client-wiki/v2rayn-v2rayng-guide.html',
    title: 'v2rayN 与 v2rayNG 轻量化客户端选型、内核切换与路由设置',
    section: '客户端教程',
    template: 'client-wiki',
    summary: 'Windows 与 Android 经典轻量客户端的 Xray/sing-box 核心切换、TUN 模式与分应用代理说明。',
    keywords: ['v2rayN 机场推荐', 'v2rayNG 机场推荐', '电脑梯子推荐', 'Android 客户端'],
    updatedAt: '2026-12-02'
  },
  {
    url: '/client-wiki/sing-box-hiddify-karing.html',
    title: 'sing-box、Hiddify 与 Karing 新一代跨平台客户端使用与防踩坑指南',
    section: '客户端教程',
    template: 'client-wiki',
    summary: '解析统一规则集、Hiddify 一键兼容与 Karing 多订阅合并容灾的操作细节。',
    keywords: ['sing-box 机场推荐', 'Hiddify 机场推荐', 'Karing 客户端怎么用', '梯子软件推荐'],
    updatedAt: '2026-12-01'
  },

  // 技术实体与性能观测（5 篇）
  {
    url: '/network-protocols/vless-trojan-ss-hysteria2.html',
    title: 'VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议区别与客户端兼容边界',
    section: '线路与避坑',
    template: 'protocol-entity',
    summary: '从握手特征、UDP 拥塞控制与弱网抗丢包表现拆解四大主流代理协议的适用场景。',
    keywords: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2 协议区别'],
    updatedAt: '2026-12-05',
    featured: true
  },
  {
    url: '/network-protocols/iepl-iplc-bgp-relay-vs-direct.html',
    title: 'IEPL / IPLC 专线、BGP 中转与直连线路有什么区别？选型判断标准',
    section: '线路与避坑',
    template: 'protocol-entity',
    summary: '厘清公网直连、BGP 多线中转与跨境内网专线的路由路径、抗阻断特性与成本结构。',
    keywords: ['专线和中转有什么区别', '直连和专线怎么选', 'IEPL 专线机场推荐', 'IPLC 专线机场推荐', 'BGP 机场推荐', '直连机场推荐'],
    updatedAt: '2026-12-04'
  },
  {
    url: '/network-protocols/native-ip-vs-residential-ip.html',
    title: '原生 IP、广播 IP 与住宅 IP 区别解析及跨区账号风控防护',
    section: '线路与避坑',
    template: 'protocol-entity',
    summary: '解释 ASN 属性、IP 库判定机制对流媒体、支付及 AI 账号风控的影响与隔离思路。',
    keywords: ['原生 IP 和住宅 IP 区别', 'TikTok 机场推荐', '账号风控'],
    updatedAt: '2026-12-03'
  },
  {
    url: '/network-protocols/ai-chatgpt-tiktok-streaming-unlock.html',
    title: 'ChatGPT / AI 工具与 TikTok / Netflix / Disney+ 解锁节点怎么选',
    section: '线路与避坑',
    template: 'protocol-entity',
    summary: '梳理 OpenAI/Claude 稳定对话与流媒体解锁所需的独立分流组设置与出口纯净度要求。',
    keywords: ['ChatGPT 机场推荐', 'AI 工具稳定节点怎么选', 'TikTok 机场推荐', '流媒体解锁机场推荐', 'Netflix / Disney+ 解锁怎么选'],
    updatedAt: '2026-12-02'
  },
  {
    url: '/network-protocols/evening-peak-observation.html',
    title: '晚高峰 20:00—23:00 稳连复测口径与波动排查观测报告',
    section: '线路与避坑',
    template: 'perf-report',
    summary: '提供可复现的晚高峰三时段对比验证表、路由路径观测要点与不编造虚假跑分的实测原则。',
    keywords: ['晚高峰稳定机场', '晚高峰 20 点到 23 点卡顿怎么办', '节点掉线/丢包排查'],
    updatedAt: '2026-12-05',
    featured: true
  },

  // 三级长尾文章（8 篇）
  {
    url: '/safety-guide/first-month-trial-before-annual.html',
    title: '为什么坚持“先月付实测再续费”？机场试用与防踩坑 7 日验证法',
    section: '线路与避坑',
    template: 'longtail-article',
    summary: '解析低成本试错逻辑，说明如何用 7 天晚高峰记录替代“听信宣传直接年付”。',
    keywords: ['机场试用', '免费试用机场', '先月付实测再续费', '低价年付机场避坑'],
    updatedAt: '2026-12-04'
  },
  {
    url: '/safety-guide/backup-traffic-pack-timing.html',
    title: '备用流量包什么时候买？按量不限时流量池搭配时机全解析',
    section: '套餐资费',
    template: 'longtail-article',
    summary: '拆解何时需要补充 ¥39—¥199 不限时备用流量包，避免流量过期浪费与主线断流手足无措。',
    keywords: ['备用流量包什么时候买', '流量包机场推荐', '不限时机场推荐', '按量计费机场'],
    updatedAt: '2026-12-04'
  },
  {
    url: '/safety-guide/clash-subscription-import-failed.html',
    title: 'Clash 订阅导入失败怎么办？6 步快速排查 UA、TLS 与系统代理冲突',
    section: '客户端教程',
    template: 'longtail-article',
    summary: '针对订阅超时、YAML 格式报错与拉取空白节点列表的逐层排障手册。',
    keywords: ['Clash 订阅导入失败怎么办', 'Clash 订阅机场推荐', 'Clash 科学上网机场'],
    updatedAt: '2026-12-03'
  },
  {
    url: '/safety-guide/clash-routing-rules-guide.html',
    title: 'Clash 规则分流怎么配？国内直连、AI 工具专组与自动故障转移实战',
    section: '客户端教程',
    template: 'longtail-article',
    summary: '给出清晰的分流优先级模板，解决国内站点绕远、AI 频跳验证与单节点失效卡死问题。',
    keywords: ['Clash 规则分流怎么配', 'Clash 节点推荐', 'ChatGPT 机场推荐'],
    updatedAt: '2026-12-03'
  },
  {
    url: '/safety-guide/shadowrocket-subscription-update-fix.html',
    title: '小火箭订阅更新失败怎么解决？iOS 节点拉取与本地 DNS 清理步骤',
    section: '客户端教程',
    template: 'longtail-article',
    summary: '排查小火箭拉取失败、证书报错及系统开启代理后反而无法更新订阅的常见误区。',
    keywords: ['小火箭订阅更新失败怎么解决', 'Shadowrocket 节点推荐', '小火箭订阅推荐'],
    updatedAt: '2026-12-02'
  },
  {
    url: '/safety-guide/v2rayn-connection-troubleshooting.html',
    title: 'v2rayN 订阅失败或连不上怎么排查？系统时间、核心版本与端口占用核对',
    section: '客户端教程',
    template: 'longtail-article',
    summary: '手把手修复 Windows 端 v2rayN 时间偏移导致 TLS 握手失败、核心缺失与系统代理残留问题。',
    keywords: ['v2rayN 订阅失败/连不上怎么排查', 'v2rayN 机场推荐', '电脑梯子推荐'],
    updatedAt: '2026-12-01'
  },
  {
    url: '/safety-guide/evening-peak-lag-diagnosis.html',
    title: '晚高峰 20 点到 23 点卡顿怎么办？运营商 QoS、本地 Wi-Fi 与节点切换排障',
    section: '线路与避坑',
    template: 'longtail-article',
    summary: '区分本地宽带晚间拥塞、路由器性能瓶颈与远端出口负载，建立可操作的切换止损流程。',
    keywords: ['晚高峰 20 点到 23 点卡顿怎么办', '节点掉线/丢包排查', '晚高峰稳定机场'],
    updatedAt: '2026-12-01'
  },
  {
    url: '/safety-guide/cross-device-software-selection.html',
    title: 'Windows、Android 与 iOS 科学上网软件推荐与多端分账隔离策略',
    section: '客户端教程',
    template: 'longtail-article',
    summary: '按系统生态筛选开源或主流客户端，规范设备数上限控制与跨端订阅隔离。',
    keywords: ['科学上网软件推荐', '梯子软件推荐', 'Windows/Android/iOS 客户端推荐', '手机梯子推荐', '电脑梯子推荐'],
    updatedAt: '2026-11-30'
  },

  // 消费计算器
  {
    url: '/plan-calculator/',
    title: '科学上网预算、流量与主备方案精算器',
    section: '套餐资费',
    template: 'calculator',
    summary: '输入每月预算、流量需求、设备数与容灾偏好，实时匹配真实可核对的 15 家服务商与组合策略。',
    keywords: ['高性价比机场推荐', '学生党/轻量用户便宜机场', '大流量套餐怎么选', '方案精算'],
    updatedAt: '2026-12-05',
    featured: true
  },
  {
    url: '/plan-calculator/backup-traffic-estimator.html',
    title: '不限时备用流量包性价比与折算月耗测算工具',
    section: '套餐资费',
    template: 'calculator',
    summary: '对比月付低配包与一次性不限时备用包的持有成本，精准评估备用流量包何时更划算。',
    keywords: ['备用流量包什么时候买', '不限时机场推荐', '按量计费机场'],
    updatedAt: '2026-12-04'
  }
]

export const HUB_SUMMARIES = [
  {
    title: '避坑总库',
    url: '/pine-directory/',
    desc: '商业选型专题、月付试错攻略与防站群同质化选型坐标',
    badge: '选型导览'
  },
  {
    title: '服务商名录',
    url: '/provider-records/',
    desc: '15 家完整品牌档案、套餐矩阵、优惠码与横向比较面板',
    badge: '15 家档案'
  },
  {
    title: '主备容灾专题',
    url: '/safety-guide/',
    desc: '双订阅自动切换、账号邮箱隔离、低价年付排雷实操清单',
    badge: '核心视角'
  },
  {
    title: '软件与客户端百科',
    url: '/client-wiki/',
    desc: 'Clash / Shadowrocket / Quantumult X / v2rayN / sing-box 全解析',
    badge: '多端兼容'
  },
  {
    title: '协议与晚高峰观测',
    url: '/network-protocols/',
    desc: 'IEPL 专线 vs 中转、VLESS/Hysteria 2 与 20:00—23:00 复测方法',
    badge: '技术词典'
  },
  {
    title: '方案精算工具',
    url: '/plan-calculator/',
    desc: '动态读取真实价格库，一键测算主力月付 + 备用流量池配置',
    badge: '互动精算'
  }
]
