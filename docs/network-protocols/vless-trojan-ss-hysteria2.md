---
title: VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议区别与客户端兼容边界
shortTitle: 传输协议词典
template: protocol-entity
entityType: 代理传输协议对比
scope: 传输安全 · 弱网抗丢包 · 客户端支持
description: 深入拆解 VLESS、Trojan、Shadowsocks（AEAD/2022）与 Hysteria 2 协议机制差异，辅助辨别协议兼容性与跨网络适用场景。
updatedAt: "2026-12-05"
---

## 四大主流传输协议机制拆解

对于普通用户，无需死记密码学参数，重点应理解不同协议在**传输层（TCP vs QUIC/UDP）**及**伪装抗干扰特性**上的分工：

| 协议类型 | 传输层核心 | 典型优势 | 常见局限与防踩坑注意 |
| :--- | :--- | :--- | :--- |
| **Shadowsocks (AEAD / 2022)** | TCP / UDP | 极轻量化、CPU 占用低，几乎 100% 客户端均支持 | 在公网直连环境下若缺乏中转，抗深度探测能力较弱；通常在中转/专线下配合使用表现极佳 |
| **Trojan** | TLS over TCP | 高度模仿标准 HTTPS 443 端口握手特征，穿透常规防火墙稳健 | 依赖标准 TLS 握手，对本地系统时间准确性有一定要求 |
| **VLESS (XTLS / Vision / Reality)** | TCP + 现代流控 | 去掉了传统冗余加密层，结合 Reality 免自购域名证书，防探测能力强 | 必须使用新版 Xray-core、Mihomo 或 sing-box 内核，过旧客户端会导入报错 |
| **Hysteria 2** | 基于 QUIC (UDP) | 自带暴力/自适应拥塞控制，在高丢包弱网（如移动蜂窝、跨境直连）下吞吐恢复极快 | 部分公司内网、校园网或特定省份运营商夜间对大流量 UDP 实施限速（QoS），此时需切回 TCP 系协议 |

## 从主备容灾视角如何组合协议？

最稳健的订阅结构不是把鸡蛋全压在 Hysteria 2 或单一协议上，而是：

- **常规办公与专线/BGP 中转节点**：Shadowsocks / Trojan / VLESS TCP 链路在企业内网、校园网及严格防火墙下通过率最高，不容易被 UDP 限速误伤。
- **弱网兜底备用**：当处于高铁移动网络或跨区丢包较高路段时，若备用列表提供 Hysteria 2 节点，往往能救回网页响应速度；一旦进入严格限制 UDP 的办公内网，立即切回基于 TCP 443 的 Trojan/VLESS 节点。
