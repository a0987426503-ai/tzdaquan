export type AffiliateSlug =
  | 'huanqiuti'
  | 'dalaoyun'
  | 'liulianyun'
  | 'yunjiexian'
  | 'shandianshu'
  | 'shenxing'
  | 'shunyun'
  | 'kexinyun'
  | 'bianyuanjiedian'
  | 'jilianyun'
  | 'sujie'
  | 'yuntu'
  | 'guangnianti'
  | 'kuailikuaili'
  | 'kunpeng'

export interface AffiliateRecord {
  slug: AffiliateSlug
  name: string
  url: string
  targetUrl: string
  couponCode: string | null
  couponLabel: string
  discountNote: string
  rel: 'nofollow noopener noreferrer'
  target: '_blank'
}

export const AFFILIATES: Record<AffiliateSlug, AffiliateRecord> = {
  huanqiuti: {
    slug: 'huanqiuti',
    name: '环球梯',
    url: '/go/huanqiuti',
    targetUrl: 'https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0',
    couponCode: 'HQ66',
    couponLabel: '8折优惠码',
    discountNote: '结算页输入 HQ66（适用规则以官方结算页为准）',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  dalaoyun: {
    slug: 'dalaoyun',
    name: '大佬云',
    url: '/go/dalaoyun',
    targetUrl: 'https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa',
    couponCode: 'dly88',
    couponLabel: '8折优惠码',
    discountNote: '结算页输入 dly88（适用范围以官方结算页为准）',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  yunjiexian: {
    slug: 'yunjiexian',
    name: '云界线',
    url: '/go/yunjiexian',
    targetUrl: 'https://pp01.yunjiexianaff.com/#/?code=6Y9vSMcc',
    couponCode: 'yjx888',
    couponLabel: '8折优惠码',
    discountNote: '结算页输入 yjx888（适用范围以官方结算页为准）',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  shenxing: {
    slug: 'shenxing',
    name: '神行加速',
    url: '/go/shenxing',
    targetUrl: 'https://pps123.shenxingaff.com/#/?code=6tQ7zHUc',
    couponCode: 'sx0077',
    couponLabel: '8折优惠码',
    discountNote: '结算页输入 sx0077（适用范围以官方结算页为准）',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  liulianyun: {
    slug: 'liulianyun',
    name: '榴莲云',
    url: '/go/liulianyun',
    targetUrl: 'https://123pp01.liulianyunaff.com/#/?code=MsZP3u7G',
    couponCode: 'll88',
    couponLabel: '8折优惠码',
    discountNote: '结算页输入 ll88（适用范围以官方结算页为准）',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  shandianshu: {
    slug: 'shandianshu',
    name: '闪电鼠',
    url: '/go/shandianshu',
    targetUrl: 'https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB',
    couponCode: 'sds88',
    couponLabel: '8折优惠码',
    discountNote: '结算页输入 sds88（适用范围以官方结算页为准）',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  kexinyun: {
    slug: 'kexinyun',
    name: '可信云',
    url: '/go/kexinyun',
    targetUrl: 'https://everett7623.kosingaff.com/#/?code=sFKkfEYs',
    couponCode: 'kxy80',
    couponLabel: '优惠码',
    discountNote: '结算页输入 kxy80 核对折后价',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  sujie: {
    slug: 'sujie',
    name: '速界',
    url: '/go/sujie',
    targetUrl: 'https://pygllc.speedworldaff.cc/#/?code=kcoensXG',
    couponCode: 'sujie888',
    couponLabel: '优惠码',
    discountNote: '结算页输入 sujie888 核对折后价',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  kuailikuaili: {
    slug: 'kuailikuaili',
    name: '快狸快狸',
    url: '/go/kuailikuaili',
    targetUrl: 'https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F',
    couponCode: 'kl888',
    couponLabel: '优惠码',
    discountNote: '结算页输入 kl888 核对折后价',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  bianyuanjiedian: {
    slug: 'bianyuanjiedian',
    name: '边缘节点',
    url: '/go/bianyuanjiedian',
    targetUrl: 'https://wep.edgenovaaff.com/#/?code=mLLL6h6F',
    couponCode: 'xk808',
    couponLabel: '优惠码',
    discountNote: '结算页输入 xk808 核对折后价',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  yuntu: {
    slug: 'yuntu',
    name: '云图机场',
    url: '/go/yuntu',
    targetUrl: 'https://super.ytjcok.org/#/register?code=poKwFVtv',
    couponCode: null,
    couponLabel: '直达注册',
    discountNote: '实时档位与活动优惠以结算页为准',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  kunpeng: {
    slug: 'kunpeng',
    name: '鲲鹏加速',
    url: '/go/kunpeng',
    targetUrl: 'https://kunpengjiasu.com/#/register?code=WPugVZUe',
    couponCode: null,
    couponLabel: '直达注册',
    discountNote: '实时档位与活动优惠以结算页为准',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  shunyun: {
    slug: 'shunyun',
    name: '瞬云',
    url: '/go/shunyun',
    targetUrl: 'https://ddd.jichang.best/#/register?code=nldUZaYc',
    couponCode: null,
    couponLabel: '直达注册',
    discountNote: '实时档位与活动优惠以结算页为准',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  jilianyun: {
    slug: 'jilianyun',
    name: '极连云',
    url: '/go/jilianyun',
    targetUrl: 'https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO',
    couponCode: 'JLY888',
    couponLabel: '优惠码',
    discountNote: '结算页输入 JLY888 核对折后价',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  },
  guangnianti: {
    slug: 'guangnianti',
    name: '光年梯',
    url: '/go/guangnianti',
    targetUrl: 'https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO',
    couponCode: 'GNT80',
    couponLabel: '优惠码',
    discountNote: '结算页输入 GNT80 核对折后价',
    rel: 'nofollow noopener noreferrer',
    target: '_blank'
  }
}

export function getAffiliate(slug: AffiliateSlug): AffiliateRecord {
  return AFFILIATES[slug]
}
