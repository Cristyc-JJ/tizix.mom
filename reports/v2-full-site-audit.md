# V2.0 全站源代码与路由基线审计报告（Full-Site Audit）

> 审计时间：2026-12-16（V2.0 改造前基线）
> 静态页面总数：111 页

## 一、全局结构审计发现（改造前基线问题）

1. **全站左侧边栏缺失**：`BaseLayout.astro` 目前仅包含 `Header + main + Footer`，未实现全站统一的科技感编辑式左侧导航系统与移动端抽屉。
2. **首页 H1 与板块路径**：V1.0 首页 H1 为「梯子察 tizix.mom」，V2.0 要求明确展示 `H1：2026-2027梯子推荐指南`，并按 12 大阅读路径重组。
3. **文章正文深度不足**：V1.0 的 62 篇文章 Markdown 正文总计 10,085 汉字（篇均约 163 汉字），需按 V2.0 要求进行实质性深度扩充（核心支柱/年度 10000+ 字，深评/对比/教程/知识/指南对应扩充）。
4. **技术 SEO 基线良好**：111 页零重复 Title、零缺失 Canonical、零缺失 H1，`sitemap-index.xml`、`robots.txt`、`rss.xml`、Pagefind 中文索引均正常。

## 二、全站 111 页路由清单（改造前基线）

| URL | 页面 H1 | 主区汉字数 | 折叠FAQ数 | 主区内链数 | 改造计划 |
|---|---|---|---|---|---|
| `/2026/` | 2026 梯子推荐：什么梯子比较稳定？价格、套餐与避坑指南 | 417 | 0 | 12 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/2027/` | 2027 梯子推荐哪个比较好？客户端演进与选型前瞻 | 366 | 0 | 10 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/404.html` | 页面未找到 | 52 | 0 | 4 | 接入全站左侧栏 + 强化内链 |
| `/about/` | 关于我们 — 梯子察（tizix.mom） | 231 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/articles/2026-2027-ladder-recommendation-master-guide/` | 2026—2027 梯子推荐完全指南：十二家品牌档案对比、线路原理与防坑 | 2201 | 4 | 9 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/ai-coding-long-connection-network-guide/` | AI 编程与长连接网络需求指南：ChatGPT、Claude Code  | 1305 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/android-clash-meta-and-v2rayng-guide/` | Android 梯子客户端教程：Clash Meta for Andro | 421 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/billing-cycle-price-inversion-warning/` | 警惕梯子套餐“周期倒挂”：为什么买年付或季付有时比月付更贵 | 475 | 2 | 9 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/budget-15-to-25-rmb-ladder-guide/` | 15—25 元月付梯子怎么选？低预算档位流量与条款横评 | 417 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/campus-and-corporate-network-port-blocks/` | 校园网或公司内网连不上梯子节点怎么排查？协议与端口适配建议 | 460 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/chatgpt-claude-gemini-network-requirements/` | ChatGPT、Claude 与 Gemini 网络需求对比：地区开放与 | 502 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/clash-verge-rev-complete-tutorial/` | Clash Verge Rev 新手到进阶：下载核对、订阅导入、TUN  | 1177 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/cost-effective-ladder-guide/` | 性价比梯子怎么选？从 15 元月付到 89—98 元年付的每 GB 成本 | 738 | 3 | 9 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/cursor-copilot-terminal-proxy-setup/` | Cursor、GitHub Copilot 与终端开发工具网络配置与代理 | 428 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/dalaoyun-archive-analysis/` | 大佬云资料分析：IEPL 与 IPLC 分档定位及一次性流量包对比 | 546 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/direct-vs-relay-network-latency/` | 公网直连与国内中转入口有什么区别？为什么晚高峰差距明显 | 478 | 2 | 9 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/edgenova-deep-analysis/` | 边缘节点 EdgeNova 深度资料解析：24 条套餐梯度、线路宣称与冲 | 1432 | 4 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/edgenova-vs-guangnianti-comparison/` | 边缘节点 EdgeNova 与光年梯对比：常规梯度与定制专线差异 | 486 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/edgenova-vs-jilianyun-comparison/` | 边缘节点 EdgeNova 与极连云横向对比：套餐梯度、不限时包与条款差 | 590 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/edgenova-vs-kexinyun-comparison/` | 边缘节点 EdgeNova 与可信云对比：IPLC 与 IEPL 宣传及 | 409 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/edgenova-vs-sujie-comparison/` | 边缘节点 EdgeNova 与速界 SuJie 对比：15 元小包与年付 | 434 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/entry-annual-plans-89-to-120-comparison/` | 89—120 元入门年付梯子套餐横向评测：流量、月均成本与限制一览 | 517 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/fake-ip-and-dns-leak-prevention/` | Fake-IP 与 DNS 防泄漏原理解析：为什么代理后本地 DNS 仍 | 476 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/flclash-cross-platform-tutorial/` | FlClash 跨平台客户端教程：Windows、macOS 与 And | 364 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/good-ladder-criteria-for-beginners/` | 好用的梯子具备哪些特征？新手避开隐形门槛的 6 个检查点 | 635 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/guangnianti-archive-analysis/` | 光年梯资料分析：18 元入门档与 680 元独享私人专线 IEPL 详解 | 612 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/hiddify-sing-box-client-guide/` | Hiddify 客户端全平台配置指南：基于 sing-box 的极简多端 | 373 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/hk-tw-jp-sg-us-node-selection/` | 香港、台湾、日本、新加坡、美国节点怎么选？按场景匹配地区出口 | 524 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/how-to-calculate-per-gb-traffic-cost/` | 梯子套餐流量怎么选择？每 GB 成本与流量倍率（×1/×2）计算教程 | 455 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/how-to-judge-high-speed-ladder/` | 高速梯子推荐与判断标准：如何识别真实的吞吐量而非只看 2.5Gbps 宣 | 854 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/how-to-verify-airport-risks-and-backups/` | 如何理性核验机场异常与跑路传言？风险判断与配置迁移备份指南 | 524 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/huanqiuti-archive-status/` | 环球梯档案核验说明：官方业务入口确认与购前核查清单 | 563 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/iepl-vs-iplc-vs-bgp-explained/` | IEPL、IPLC 与 BGP 中转线路有什么区别？技术原理与营销话术拆 | 529 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/` | 梯子推荐与网络技术原创文章全集 | 4982 | 0 | 125 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/jilianyun-archive-analysis/` | 极连云资料分析：18 条计费周期、不限时价格冲突与周期倒挂核验 | 663 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/karing-multi-format-client-guide/` | Karing 客户端使用教程：多订阅合并与全平台兼容配置 | 393 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/kexinyun-archive-analysis/` | 可信云资料分析：规整 0.167 元/GB 阶梯与年费小礼包实算 | 520 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/kuaili-archive-analysis/` | 快狸 KuaiLi 资料分析：每 30 天刷新机制与多周期价格倒挂核查 | 498 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/kuaili-vs-dalaoyun-comparison/` | 快狸 KuaiLi 与大佬云对比：30 天刷新 vs 分档专线及一次性包 | 401 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/latency-jitter-packet-loss-explained/` | 延迟、抖动与丢包率科普：为什么 Ping 值只有 40ms 网页却转圈 | 467 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/liulianyun-archive-status/` | 榴莲云档案核验说明：官方注册入口、待核验字段与安全购前提示 | 527 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/mac-ladder-client-selection-guide/` | Mac 梯子怎么选择？macOS Intel 与 Apple Silic | 367 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/mihomo-vs-sing-box-core-guide/` | Mihomo 与 sing-box 两大代理内核有什么区别？GUI 客户 | 395 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/monthly-vs-annual-vs-onetime-plans/` | 梯子月付、年付和一次性不限时套餐有什么区别？怎么算账不吃亏 | 579 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/multi-device-and-concurrent-connections/` | 手机、电脑多设备同时使用梯子：如何避免触发服务商并发风控 | 484 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/native-ip-vs-datacenter-ip/` | 原生 IP、住宅 IP 与数据中心 IP 区别：对流媒体和 AI 风控的 | 491 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/node-timeout-and-subscription-failure-fix/` | 梯子节点全部超时或订阅更新失败怎么办？6 步低风险本地排查法 | 580 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/official-entry-identification-and-anti-phishing/` | 如何识别梯子品牌官方业务入口与防钓鱼域名？带参数链接属于官网吗 | 558 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/onetime-non-expiring-traffic-packs/` | 一次性不限时梯子流量包划算吗？适用场景与潜在运营风险 | 481 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/openclash-openwrt-transparent-proxy/` | OpenWrt 软路由 OpenClash 配置入门：透明代理、Fake | 411 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/peak-hour-lag-causes-and-fixes/` | 梯子晚高峰卡顿怎么办？20:00—23:00 国际出口拥塞与排查思路 | 572 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/refund-policy-and-trial-pitfalls/` | 梯子退款政策与试用避坑：为什么多数品牌标注开通后不退款 | 512 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/shadowrocket-ios-setup-guide/` | iPhone 梯子怎么使用？Shadowrocket（小火箭）下载与订阅 | 423 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/shandianshu-archive-status/` | 闪电鼠档案核验说明：不以名称推断性能，保留官方入口与待核验清单 | 555 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/shenxing-archive-status/` | 神行加速档案核验说明：区分通用代理与游戏加速器，保留官方入口 | 532 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/ssl-certificate-and-dns-error-troubleshooting/` | 访问网页提示 SSL 证书错误或 DNS_PROBE_FINISHED  | 421 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/stable-ladder-selection-guide/` | 2026—2027 稳定梯子推荐框架：为什么低延迟不等于高稳定 | 775 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/streaming-4k-bandwidth-and-region-rules/` | 流媒体 4K 视频需要多少带宽？Netflix、Disney+ 与 Yo | 446 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/subscription-link-leak-emergency-guide/` | 机场订阅链接泄露了怎么办？紧急重置 Token 与账号安全防护 | 474 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/sujie-archive-analysis/` | 速界 SuJie 资料分析：超速/光速流量口径差异与半年付对比 | 608 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/system-proxy-leftover-no-internet-fix/` | 关闭梯子后电脑依然无法上网怎么办？系统代理残留清理教程 | 445 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/telecom-unicom-mobile-broadband-routing/` | 电信、联通、移动宽带选梯子节点有什么区别？三网路由特征浅析 | 541 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/traffic-reset-and-overage-rules/` | 梯子流量用完怎么办？流量刷新周期、重置包费用与升级补差价解析 | 505 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/url-test-vs-tcp-ping-difference/` | 客户端里的 TCP Ping 和 URL Test（真连接延迟）有什么区 | 439 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/vless-trojan-hysteria2-comparison/` | VLESS、Trojan、Hysteria2 与 Shadowsocks | 417 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/windows-ladder-client-recommendation/` | Windows 电脑梯子客户端推荐：Clash Verge Rev、Fl | 364 | 2 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/articles/yunjiexian-archive-status/` | 云界线档案核验说明：已确认官方入口与待核验字段清单 | 625 | 3 | 8 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/brands/dalaoyun/` | 大佬云（DaLaoYun / 大佬云机场） 品牌档案与评测分析 | 2109 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/edgenova/` | 边缘节点（EdgeNova / 边缘节点 EdgeNova） 品牌档案与 | 3470 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/guangnianti/` | 光年梯（光年梯机场） 品牌档案与评测分析 | 2513 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/huanqiuti/` | 环球梯（GlobalTi） 品牌档案与评测分析 | 1317 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/` | 十二家梯子品牌大全与资料核验总览 | 1605 | 0 | 25 | 接入全站左侧栏 + 强化内链 |
| `/brands/jilianyun/` | 极连云（JLY / 极连云机场） 品牌档案与评测分析 | 3030 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/kexinyun/` | 可信云（KeXinYun / 可信云机场） 品牌档案与评测分析 | 2514 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/kuaili/` | 快狸（KuaiLi / 快狸 KuaiLi） 品牌档案与评测分析 | 2694 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/liulianyun/` | 榴莲云（DurianCloud） 品牌档案与评测分析 | 1314 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/shandianshu/` | 闪电鼠（FlashMouse） 品牌档案与评测分析 | 1358 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/shenxing/` | 神行加速（ShenXing） 品牌档案与评测分析 | 1372 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/sujie/` | 速界（SuJie / 速界 SuJie） 品牌档案与评测分析 | 2664 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/brands/yunjiexian/` | 云界线（YunJieXian） 品牌档案与评测分析 | 1540 | 8 | 8 | 接入全站左侧栏 + 强化内链 |
| `/clients/clash-meta-for-android/` | Clash Meta for Android（CMFA） | 171 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/clash-verge-rev/` | Clash Verge Rev（Clash Verge / CVR） | 191 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/flclash/` | FlClash（Flutter Clash） | 161 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/hiddify/` | Hiddify（Hiddify Next） | 190 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/` | 代理客户端中心与官方项目目录 | 870 | 0 | 25 | 接入全站左侧栏 + 强化内链 |
| `/clients/karing/` | Karing（KaringX） | 178 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/mihomo-core/` | Mihomo 内核（Clash.Meta） | 173 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/openclash/` | OpenClash（OpenWrt OpenClash） | 191 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/shadowrocket/` | Shadowrocket（小火箭） | 220 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/sing-box-core/` | sing-box 内核（SagerNet sing-box） | 193 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/stash/` | Stash（Stash iOS / Stash Mac） | 183 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/v2rayn/` | v2rayN（v2rayN桌面端） | 192 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/clients/v2rayng/` | v2rayNG（v2rayNG安卓版） | 171 | 0 | 2 | 接入全站左侧栏 + 强化内链 |
| `/compare/` | 十二家梯子品牌横向比较 | 202 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/contact/` | 联系我们 | 200 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/corrections/` | 内容纠错机制 | 248 | 0 | 3 | 接入全站左侧栏 + 强化内链 |
| `/disclaimer/` | 免责声明 | 241 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/faq/` | 梯子常见问题知识库（共 160 题） | 11644 | 160 | 161 | 接入全站左侧栏 + 强化内链 |
| `/guide/` | 梯子新手指南：购买前检查、流量评估与迁移安全 | 484 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/` | 梯子察 tizix.mom 基于可核验档案的梯子推荐与网络技术平台 | 3629 | 6 | 94 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/knowledge/` | 网络线路、代理协议与 AI 网络知识库 | 387 | 0 | 11 | 接入全站左侧栏 + 强化内链 |
| `/pricing/` | 套餐价格比较与流量成本核算中心 | 2379 | 0 | 122 | 接入全站左侧栏 + 强化内链 |
| `/privacy/` | 隐私政策 | 202 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/ranking/` | 梯子排行榜与品牌收录列表 | 1167 | 0 | 25 | 接入全站左侧栏 + 强化内链 |
| `/recommend/` | 梯子推荐中心：基于真实档案的选型与主动筛选 | 784 | 0 | 26 | 接入全站左侧栏 + 深度扩写/排版升级 |
| `/search/` | 梯子察全站检索 | 94 | 0 | 6 | 接入全站左侧栏 + 强化内链 |
| `/sitemap/` | HTML 网站地图（全站页面索引） | 1604 | 0 | 109 | 接入全站左侧栏 + 强化内链 |
| `/terms/` | 服务条款 | 213 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/troubleshooting/` | 梯子故障排查与分步诊断流程 | 246 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
| `/tutorials/` | 梯子使用教程：下载、订阅导入与系统代理配置 | 239 | 0 | 17 | 接入全站左侧栏 + 强化内链 |
| `/updates/` | 全站更新记录 | 188 | 0 | 1 | 接入全站左侧栏 + 强化内链 |
