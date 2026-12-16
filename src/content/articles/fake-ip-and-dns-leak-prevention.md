---
title: "Fake-IP 与 DNS 防泄漏原理解析：为什么代理后本地 DNS 仍可能暴露请求"
description: "用通俗语言解释传统 Redir-Host 与 Fake-IP 的工作流程，以及如何避免 DNS 污染导致网页打不开。"
category: "线路与协议知识"
primaryKeyword: "Fake-IP原理"
pubDate: "2026-12-16"
updatedDate: "2026-12-16"
featured: false
relatedBrand: "edgenova"
conclusion: "Fake-IP 通过本地分配虚拟保留 IP 省去远程 DNS 往返等待并彻底避免本地 DNS 污染，是 Clash/Mihomo 生态推荐的默认解析方案。"
applicableConditions: "部分需要获取真实目标 IP 的内网软件或特殊服务可能需要将域名加入 fake-ip-filter 过滤列表。"
sources:
  - "03_客户端知识库_V10.0(1).md"
faqs:
  - q: "开启 Fake-IP 后 ping 域名显示 198.18.x.x 是中毒了吗？"
    a: "不是。198.18.0.0/16 是 IANA 保留的基准测试网段，正是 Mihomo/sing-box 用来映射 Fake-IP 的正常地址。"
---

## 一、Fake-IP 如何同时解决污染与速度问题

在传统模式下，浏览器每次访问海外域名都要先发起 DNS 查询，若本地 DNS 遭到污染或超时，后续代理节点根本无从下手。而开启 **Fake-IP** 后，客户端直接把域名封装进代理请求发往海外节点，由海外节点在无污染环境下完成最终 DNS 解析，既快又防泄漏。

## 传输层协议、专线架构与客观证据边界

理解代理技术中的线路与协议术语，有助于在选购时不被营销名词误导。从架构层面看，**IPLC / IEPL** 指代跨境点对点专线传输概念，理论上可避开公网国际出口的晚高峰拥堵；**BGP 中转** 则依赖国内多线机房接入电信、联通、移动流量后再跨境转发；**公网直连** 则直接通过运营商普通路由连接海外服务器。然而，“线路名称”并不等于“端到端实测质量”，如果专线带宽超售或本地到中转入口发生跨网抖动，体验依然会下降。

从协议层面看，**VLESS + TLS** 与 **Trojan** 依托标准 TCP 443 端口与 TLS 1.3 加密，在校园网与企业防火墙环境下穿透兼容性最好；**Hysteria2** 基于 QUIC（UDP）与特定拥塞控制算法，在高丢包公网环境下吞吐量表现突出，但若所在网络环境屏蔽或限速 UDP 流量则会无法连接或断流。实际使用时应根据本地网络特征在客户端中灵活切换协议与节点。

## 上下游专题与延伸阅读

- 知识百科：[网络技术知识库](/knowledge/)
- 协议对比：[Mihomo 与 sing-box 内核定位差异](/articles/mihomo-vs-sing-box-core-guide/)
- 选型结合：[梯子推荐与十二家品牌档案](/brands/)
