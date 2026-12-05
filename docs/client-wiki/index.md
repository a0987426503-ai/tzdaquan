---
title: 多端客户端配置与订阅排障百科
shortTitle: 客户端百科
template: topic-hub
hubBadge: 客户端软件百科
hubPrefix: "/client-wiki/"
description: 覆盖 Clash Verge Rev、Mihomo、FlClash、OpenClash、Shadowrocket、Quantumult X、Surge、Stash、v2rayN、sing-box、Hiddify 与 Karing 的配置与故障排查。
updatedAt: "2026-12-05"
---

## 客户端选型核心原则：优先开源可审计与支持多订阅容灾

选择客户端时，不应只看界面是否美观，而应重点核对两项关键工程能力：

1. **内核长期维护与规则分流**：优先选用 Mihomo（Clash Meta）、sing-box 或 Xray-core 生态的活跃客户端，确保支持 `VLESS`、`Trojan`、`Hysteria 2` 等现代协议与 Geosite/Rule-Provider 规则更新。
2. **多订阅自动切换与本地安全**：支持直接挂载主用 + 备用两条订阅链接，并且无需依赖来历不明的在线订阅转换即可完成本地分流拼装。
