---
title: Shadowrocket（小火箭）iOS 订阅配置、多订阅切换与容错策略
shortTitle: Shadowrocket 小火箭百科
template: client-wiki
kernel: Shadowrocket Native Engine
platforms: iOS / iPadOS / Apple Silicon macOS
description: 涵盖 Shadowrocket 机场推荐、小火箭机场推荐、小火箭订阅推荐、外区账号隔离与 iOS 端主备订阅切换设置要点。
updatedAt: "2026-12-04"
faqs:
  - q: Shadowrocket 下载时的 Apple ID 需要和日常手机 iCloud 隔离吗？
    a: 务必隔离。购买和更新 Shadowrocket 时仅在 App Store 退出并临时登录独立外区 Apple ID，绝不要在系统“设置 -> iCloud”顶部的系统级账号栏登录陌生或共享外区 ID，防止手机被锁机或同步泄露通讯录与相册。
  - q: 小火箭订阅地址在弱网下更新失败会把旧节点全删掉吗？
    a: 若开启自动更新失败或服务器返回空页有时会导致列表异常。建议关闭“打开时自动更新”，改为联网稳定时手动右滑或点击更新，并保留另一家独立服务商订阅作为应急备组。
---

## iOS 端核心入口：Shadowrocket 选型与账号安全第一准则

在 iOS 生态中检索 **Shadowrocket 机场推荐** 或 **小火箭机场推荐** 时，几乎所有主流服务商（包括 [环球梯](/provider-records/huanqiuti.html)、[大佬云](/provider-records/dalaoyun.html)、[云界线](/provider-records/yunjiexian.html) 等）均原生支持一键导入小火箭订阅格式。

然而在导入订阅之前，**Apple ID 账号隔离** 是 iOS 用户最容易忽略的重大风险点：

1. **绝不在系统 iCloud 登录共享外区 ID**：只需打开 App Store 右上角头像退出当前商店账号、登录自有合规外区 Apple ID 下载正版 Shadowrocket 后立即切回主商店账号即可。
2. **拒绝来源不明的第三方破解包或描述文件**：一切要求安装非官方 MDM 企业描述文件的所谓“免费小火箭”均存在严重安全风险。

## 双订阅容灾在 Shadowrocket 中的高效管理法

虽然 Shadowrocket 不像桌面端 Mihomo 那样通过长段 YAML 写 `proxy-providers`，但通过分组命名和“连通性测试”同样能实现干脆利落的主备容灾：

1. **同时导入主力订阅与备用订阅**：将主力月付订阅与不限时备用流量包分别导入。小火箭会自动按订阅来源折叠为两个独立分组（可在订阅详情中分别重命名为 `01-主力月付` 和 `02-备用按量`）。
2. **开启“场景”或“Url-Test”**：对 `01-主力月付` 中的高频地区节点开启延迟测试选优；把 `02-备用按量` 平时保持折叠不参与自动全局轮询测速，防止按量包流量出现不必要的测速消耗。
3. **蜂窝网络与 Wi-Fi 切换自适应**：开启小火箭内置的“配置（Configuration）”标准分流规则，将国内主流 App 域名与 IP 段设为 `DIRECT` 直连，避免刷国内短视频误扣代理配额。

## 故障排查延伸

若遇到拉取节点提示 SSL 报错或超时，请参考 [小火箭订阅更新失败怎么解决](/safety-guide/shadowrocket-subscription-update-fix.html)。
