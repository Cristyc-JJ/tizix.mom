import type { FAQItem } from '../types/brand';
import { BRANDS } from './brands';

export const GENERAL_FAQS: FAQItem[] = [
  // 1. 选型决策 (12)
  { id: 'faq-sel-1', category: '选型决策', question: '2026—2027 年新手选择梯子应该先看哪些硬指标？', answer: '建议按顺序核对五项指标：①计费周期与实际付款额（优先月付验证）；②每月有效流量额度与倍率（确认是否为×1）；③是否兼容自己常用的客户端（如 Clash Verge Rev、Shadowrocket）；④退款与重置条款；⑤官方业务入口是否可正常访问。切勿仅凭名称或宣传带宽做长期年付决策。', relatedUrl: '/recommend/' },
  { id: 'faq-sel-2', category: '选型决策', question: '梯子推荐和“机场”有什么区别？', answer: '中文语境中“梯子”泛指跨境网络代理工具与服务整体；“机场”通常指提供多节点订阅链接（如 Shadowsocks、VMess、VLESS、Trojan 节点）的服务商。梯子察以「梯子推荐与使用决策」为核心，同时收录十二家品牌档案与客户端知识。', relatedUrl: '/guide/' },
  { id: 'faq-sel-3', category: '选型决策', question: '为什么梯子察将「边缘节点 EdgeNova」设为全站唯一重点主推？', answer: '边缘节点是本轮项目配置中明确指定的唯一重点商业主推品牌。同时在产品资料维度，其在02档案中具备从15元月付小包、98元年付到1000GB极限档及不限时流量包的完整历史梯次，便于不同预算读者按需核对。', relatedUrl: '/brands/edgenova/' },
  { id: 'faq-sel-4', category: '选型决策', question: '免费梯子或一元机场适合作为主力工作网络吗？', answer: '不建议用于主力工作、开发或涉及重要账号的场景。免费或极低价服务往往存在节点超售、晚高峰严重丢包、IP 共享风控、突然停运及隐私策略不透明等风险。', relatedUrl: '/guide/' },
  { id: 'faq-sel-5', category: '选型决策', question: '好用的梯子必须支持不限设备数吗？', answer: '取决于个人终端数量。如果同时在电脑、手机、平板或软路由使用，不限设备（或高并发连接数）会更方便；但需注意「不限设备」通常仍受合理个人使用条款约束，不代表可多人公开共享订阅。', relatedUrl: '/recommend/' },
  { id: 'faq-sel-6', category: '选型决策', question: '如何判断一个梯子品牌档案的资料是否已经核验？', answer: '梯子察在每家品牌页面均标注了证据状态：如「历史快照（historical_snapshot）」「来源冲突（conflicted）」与「待核验（pending_verification）」，并单独标明「独立实测状态：待测试」，不把厂商宣传写成实测。', relatedUrl: '/brands/' },
  { id: 'faq-sel-7', category: '选型决策', question: '日常办公和 AI 工具使用需要选择多大流量的套餐？', answer: '纯网页搜索、文字类 AI 对话与文档协作，每月 50GB—100GB 通常足够；若频繁拉取海外镜像、远程桌面、同步网盘或观看高码率流媒体，建议选择 200GB—500GB 档位。', relatedUrl: '/pricing/' },
  { id: 'faq-sel-8', category: '选型决策', question: '需要准备备用梯子吗？什么情况下有必要？', answer: '若网络直接关系到日常开发、远程办公或重要业务，建议准备一条不同线路或不同服务商的月付小包或一次性不限时流量包作为应急备用，避免单点维护或局部路由波动影响工作。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-sel-9', category: '选型决策', question: '梯子排行榜的名次是否代表绝对速度最快？', answer: '不代表。依据本站证据规则，在缺乏同运营商、同时段、同测试端点的可比实测样本前，不得生成客观性能排名。本站商业主推与客观资料展示严格分离。', relatedUrl: '/ranking/' },
  { id: 'faq-sel-10', category: '选型决策', question: '为什么 2026 和 2027 推荐专题会提示先月付再考虑年付？', answer: '本地网络运营商（电信/联通/移动）、所在地区路由策略及个人设备环境差异极大，同一品牌在不同城市晚高峰体验可能完全不同。先用最低月付验证 7—30 天，比直接年付更稳妥。', relatedUrl: '/2026/' },
  { id: 'faq-sel-11', category: '选型决策', question: '宣传“原生 IP”或“家宽 IP”一定能解锁所有 AI 与流媒体吗？', answer: '不一定。AI 平台和流媒体的风控同时受 IP 历史信誉、ASN 归属、账号注册地区、支付方式与浏览器环境影响，IP 类型只是其中一项因素。', relatedUrl: '/knowledge/' },
  { id: 'faq-sel-12', category: '选型决策', question: '多品牌对比时应该优先比较总价还是每 GB 单价？', answer: '应结合自身实际月消耗量。若每月仅用 30GB，90元/年（7.5元/月）的总支出比 35元/月（0.14元/GB 但总量250GB用不完）更省钱；高用量用户则应重点看同周期下的每 GB 成本。', relatedUrl: '/compare/' },

  // 2. 速度与稳定性 (10)
  { id: 'faq-spd-1', category: '速度与稳定性', question: '什么是 IEPL 和 IPLC 专线？它们与普通直连有什么区别？', answer: 'IPLC（国际专线租用电路）与 IEPL（国际以太网专线）属于跨境点对点传输链路概念，理论上减少公网绕行与国际出口拥堵；普通直连则直接走公网路由，晚高峰易受国际出口丢包影响。', relatedUrl: '/knowledge/' },
  { id: 'faq-spd-2', category: '速度与稳定性', question: '为什么梯子白天速度很快，一到晚上 20:00—23:00 就卡顿？', answer: '晚高峰时段国内家庭宽带国际出口与本地运营商链路负载集中上升，若服务商入口带宽冗余不足、上游中转拥堵或发生跨网 QoS，就会出现延迟飙升、抖动和丢包。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-spd-3', category: '速度与稳定性', question: '延迟（Ping）低是不是就意味着下载速度一定快？', answer: '不是。延迟反映的是往返时间（RTT），而下载吞吐量还取决于带宽上限、并发连接数、丢包率以及 TCP/QUIC 拥塞控制表现。很多高丢包节点即使 Ping 值不高，实际加载网页和视频依然很慢。', relatedUrl: '/knowledge/' },
  { id: 'faq-spd-4', category: '速度与稳定性', question: '如何区分 1 MB/s 和 1 Mbps？', answer: '这是两个不同量纲的单位。Mbps 是兆比特每秒，MB/s 是兆字节每秒，十进制换算关系为 1 MB/s = 8 Mbps。例如 80 Mbps 的测速结果相当于 10 MB/s 的下载速度。', relatedUrl: '/knowledge/' },
  { id: 'faq-spd-5', category: '速度与稳定性', question: 'AI 编程工具（如 Claude Code、Codex）为什么对长连接稳定性要求很高？', answer: 'AI 编程与流式 API 调用依赖长时间保持的 HTTPS / SSE / WebSocket 连接。一旦节点发生短暂丢包或频繁自动切换节点导致出口 IP 跳变，就会出现流式输出中断或请求超时。', relatedUrl: '/knowledge/' },
  { id: 'faq-spd-6', category: '速度与稳定性', question: '应该选择香港、日本、新加坡还是美国节点？', answer: '物理距离越近通常基础延迟越低（如香港、台湾、日本、新加坡适合低延迟网页与通用代理）；但部分 AI 平台（如早期对特定地区限制较严的服务）或特定美区服务则必须使用美国、日本或新加坡等非受限出口。', relatedUrl: '/knowledge/' },
  { id: 'faq-spd-7', category: '速度与稳定性', question: '为什么客户端测速显示有延迟数值，但浏览器依然打不开网页？', answer: '常见原因包括：本地系统代理未接管或与浏览器插件冲突、DNS 解析污染/超时、Fake-IP 缓存异常，或节点仅能建立 TCP 握手但出口网络异常。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-spd-8', category: '速度与稳定性', question: '什么是“真连接延迟”与“URL Test”？', answer: '普通 TCP Ping 只测试到入口服务器端口的握手耗时，不能代表真实代理可用性；URL Test（真连接测试）会通过代理节点实际请求一个目标测试网址并计算响应时间，更能反映节点是否可用。', relatedUrl: '/clients/' },
  { id: 'faq-spd-9', category: '速度与稳定性', question: '移动、电信、联通宽带选节点有什么差异？', answer: '三大运营商的国际出口与骨干网互联策略不同，同一中转入口在电信与移动上的表现可能截然不同。部分服务商提供三网入口（如电信/联通/移动独立入口），建议逐一测试本地延迟与丢包。', relatedUrl: '/knowledge/' },
  { id: 'faq-spd-10', category: '速度与稳定性', question: '品牌宣传的“峰值 2.5Gbps”是什么意思？普通用户能跑满吗？', answer: '2.5Gbps 通常指服务器端口或节点集群的理论峰值带宽上限，并非单用户独享保底带宽，实际速度始终受限于用户本地宽带上限、Wi-Fi 速率、设备性能及同时在线共享人数。', relatedUrl: '/knowledge/' },

  // 3. 套餐与计费 (10)
  { id: 'faq-prc-1', category: '套餐与计费', question: '梯子月付、季付、半年付、年付和一次性不限时套餐怎么选？', answer: '新手或首次尝试某品牌强烈建议月付；已稳定使用数月且确认价格有真实折扣时再考虑季付/年付；一次性不限时包适合极低频备用，且本站规则明确一次性包不折算月均成本。', relatedUrl: '/pricing/' },
  { id: 'faq-prc-2', category: '套餐与计费', question: '什么是“流量倍率”（如 ×1、×2、×0.5）？', answer: '流量倍率指使用特定节点时后台扣除流量的系数。×1 表示消耗 1GB 实际流量扣除 1GB 套餐额度；×2 则扣除 2GB；×0.5 仅扣除 0.5GB。比较套餐价格时必须结合倍率看有效额度。', relatedUrl: '/pricing/' },
  { id: 'faq-prc-3', category: '套餐与计费', question: '什么是套餐价格“周期倒挂”？', answer: '部分品牌由于活动调价或录入历史原因，会出现季付/年付折合单月价格高于月付单价，或年付总价高于两次半年付的情况（例如极连云进阶版、速界超速版、快狸部分档位均有此类记录）。', relatedUrl: '/pricing/' },
  { id: 'faq-prc-4', category: '套餐与计费', question: '每 GB 流量成本是怎么计算出来的？', answer: '固定周期套餐按「实际周期支付额 ÷（每月流量额度 × 周期月数）」计算；一次性流量包按「实际支付额 ÷ 一次性总流量」计算。', relatedUrl: '/pricing/' },
  { id: 'faq-prc-5', category: '套餐与计费', question: '流量刷新周期是按自然月 1 号还是按购买日每 30 天？', answer: '不同品牌与面板系统规则不同，常见有「每月1日重置」「按购买日期每月同日重置」以及「每30天重置（如快狸档案记载）」三种，购前应在套餐详情确认。', relatedUrl: '/pricing/' },
  { id: 'faq-prc-6', category: '套餐与计费', question: '当月流量提前用完了怎么办？', answer: '通常有三种处理方式：购买面板提供的「流量重置包」（注意部分小包重置费可能接近新购价）、升级更高流量档位套餐，或临时启用备用一次性流量包。', relatedUrl: '/pricing/' },
  { id: 'faq-prc-7', category: '套餐与计费', question: '永久不限时套餐真的“永久有效”吗？', answer: '“不限时”是指流量额度不按月清零，直到消耗完毕为止；但它的实际可用生命周期仍取决于服务商自身的持续运营能力与条款变更。', relatedUrl: '/pricing/' },
  { id: 'faq-prc-8', category: '套餐与计费', question: '优惠码怎么使用？所有套餐都能用吗？', answer: '注册后在购买结算页输入优惠码即可核验是否生效。需注意很多品牌的“限时体验小包”或“特价年付包”会明确标注不参加优惠码活动（如边缘节点体验小包、速界单月试用）。', relatedUrl: '/brands/' },
  { id: 'faq-prc-9', category: '套餐与计费', question: '为什么同一品牌的 100GB 月付价格差异这么大？', answer: '定价差异通常与线路宣传定位（如普通直连/BGP中转 vs IEPL/IPLC 专线）、同时在线设备数、是否包含特定解锁节点及服务商自身定价策略有关。', relatedUrl: '/compare/' },
  { id: 'faq-prc-10', category: '套餐与计费', question: '本站价格表中的“历史快照”和“来源冲突”标记是什么意思？', answer: '「历史快照」表示价格摘自 02 档案历史记录，可能随官网调价而变化；「来源冲突」表示同一档案中卡片价格与正文价格、或重置公式与折扣描述存在矛盾，需以官方结算页为准。', relatedUrl: '/pricing/' },

  // 4. 客户端与订阅 (10)
  { id: 'faq-cli-1', category: '客户端与订阅', question: '什么是代理客户端？和梯子服务商是什么关系？', answer: '梯子服务商提供节点与订阅链接，代理客户端是安装在电脑或手机上用来解析订阅、执行分流规则并转发网络流量的软件。同一款开源通用客户端可以导入不同服务商的订阅。', relatedUrl: '/clients/' },
  { id: 'faq-cli-2', category: '客户端与订阅', question: '什么是“订阅链接”？为什么绝对不要公开分享？', answer: '订阅链接是包含你个人账号认证令牌（Token）的 URL，客户端通过它拉取你的专属节点配置。一旦泄露，他人即可使用你的流量甚至可能引发账号封禁。', relatedUrl: '/clients/' },
  { id: 'faq-cli-3', category: '客户端与订阅', question: 'Clash / Mihomo 订阅和 V2Ray Base64 订阅有什么区别？', answer: 'Clash / Mihomo 订阅通常是 YAML 文件，除了节点信息外还自带规则分流与策略组；Base64 订阅通常只包含节点列表，分流规则需由客户端（如 v2rayN、Shadowrocket）自行配置。', relatedUrl: '/clients/' },
  { id: 'faq-cli-4', category: '客户端与订阅', question: 'Clash for Windows 停更后应该用什么替代？', answer: 'Windows、macOS 和 Linux 用户可优先迁移至 Clash Verge Rev、FlClash 或 v2rayN；这些项目均保持活跃维护且支持现代 Mihomo / sing-box 内核。', relatedUrl: '/clients/clash-verge-rev/' },
  { id: 'faq-cli-5', category: '客户端与订阅', question: '系统代理（System Proxy）和 TUN 模式有什么区别？', answer: '系统代理只接管遵循系统 HTTP/SOCKS 代理设置的软件（如主流浏览器），部分命令行工具、桌面客户端或 UWP 应用会绕过它；TUN 模式通过虚拟网卡在网络层接管几乎所有流量。', relatedUrl: '/clients/' },
  { id: 'faq-cli-6', category: '客户端与订阅', question: '规则模式（Rule）和全局模式（Global）该用哪一个？', answer: '日常使用推荐「规则模式」，国内网站直连、海外网站走代理，兼顾速度与流量节省；仅在排查特定站点是否漏走直连或分流规则失效时临时切换「全局模式」测试。', relatedUrl: '/clients/' },
  { id: 'faq-cli-7', category: '客户端与订阅', question: '什么是 Fake-IP 模式？有什么优缺点？', answer: 'Fake-IP 会在本地立即返回保留网段（如 198.18.0.0/16）的虚拟 IP 给应用程序，从而省去本地 DNS 远程查询等待时间并提高域名分流准确率；缺点是部分局域网设备或特殊软件可能不兼容。', relatedUrl: '/knowledge/' },
  { id: 'faq-cli-8', category: '客户端与订阅', question: '哪里下载代理客户端才安全？', answer: '务必通过软件的官方 GitHub Releases 页面、官方项目主页或官方 App Store 商店页面下载，切勿从不明网盘、搜索引擎广告或来历不明的修改版链接下载安装包。', relatedUrl: '/clients/' },
  { id: 'faq-cli-9', category: '客户端与订阅', question: '自研专属客户端和通用第三方客户端怎么选？', answer: '专属客户端开箱即用门槛低，适合只想一键连接的新手；但通用开源客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）透明可控，且便于同时管理多个备用订阅。', relatedUrl: '/clients/' },
  { id: 'faq-cli-10', category: '客户端与订阅', question: '订阅更新失败提示“Connection refused”或超时怎么办？', answer: '首先检查订阅地址是否需要开启代理才能拉取（部分面板域名被本地运营商阻断），其次核对电脑系统时间是否准确、订阅是否已到期或重置，或在客户端开启「通过代理更新订阅」。', relatedUrl: '/troubleshooting/' },

  // 5. 系统配置 (8)
  { id: 'faq-sys-1', category: '系统配置', question: 'Windows 11 开启 Clash Verge Rev 的 TUN 模式提示权限不足怎么办？', answer: '在 Clash Verge Rev 设置中先安装并启用「Service Mode（服务模式）」，或右键以管理员身份运行客户端后再开启 TUN 开关。', relatedUrl: '/clients/clash-verge-rev/' },
  { id: 'faq-sys-2', category: '系统配置', question: 'macOS 安装开源客户端提示“已损坏，无法打开”怎么处理？', answer: '这通常是 macOS Gatekeeper 对未通过公证的开源应用触发的拦截。确认软件包来自官方 GitHub Release 后，可在终端对应用路径执行 `xattr -cr /Applications/软件名.app` 解除隔离属性。', relatedUrl: '/clients/' },
  { id: 'faq-sys-3', category: '系统配置', question: 'iPhone / iPad 如何下载 Shadowrocket（小火箭）？', answer: 'Shadowrocket 未在中国大陆区 App Store 上架。需在手机 App Store 退出当前账号并登录美区等海外区 Apple ID 购买下载（切勿在系统「设置-iCloud」登录他人共享账号，以免锁机风险）。', relatedUrl: '/clients/shadowrocket/' },
  { id: 'faq-sys-4', category: '系统配置', question: 'Android 手机锁屏后代理经常自动断开怎么办？', answer: '请将客户端加入系统电池优化白名单（允许后台无限制运行），在多任务界面锁定该应用，并在客户端设置中开启「绕过局域网」或保持通知栏常驻。', relatedUrl: '/clients/clash-meta-for-android/' },
  { id: 'faq-sys-5', category: '系统配置', question: 'OpenWrt 软路由配置 OpenClash 后手机连 Wi-Fi 还是打不开网页？', answer: '重点检查 OpenClash 的 DNS 设置、防火墙区域转发、DHCP 网关/DNS 下发是否指向软路由自身 IP，以及是否与路由器的 IPv6 DNS 发生冲突。', relatedUrl: '/clients/openclash/' },
  { id: 'faq-sys-6', category: '系统配置', question: '浏览器装了广告拦截或代理扩展（如 SwitchyOmega）会影响客户端吗？', answer: '会的。若浏览器扩展强行指定了与桌面客户端不一致的 SOCKS/HTTP 端口，或同时开启了两个代理插件，会导致所有网页无法加载。使用 Clash/v2rayN 系统代理时建议将浏览器扩展设为「系统代理」或停用冲突插件。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-sys-7', category: '系统配置', question: '命令行终端（Git / npm / curl）在 Windows 下不走系统代理怎么办？', answer: '很多 CLI 工具默认不读取 Windows 系统代理，需要开启客户端的 TUN 模式，或在终端手动设置 `HTTP_PROXY` 和 `HTTPS_PROXY` 环境变量指向客户端本地混合端口（如 `http://127.0.0.1:7897`）。', relatedUrl: '/knowledge/' },
  { id: 'faq-sys-8', category: '系统配置', question: 'Linux 桌面环境下如何配置代理客户端？', answer: '可使用 Clash Verge Rev、FlClash 或 v2rayN 的 Linux AppImage/deb 安装包，或直接使用 v2rayA 配合浏览器 Web UI 管理系统路由。', relatedUrl: '/clients/' },

  // 6. 网络与故障 (8)
  { id: 'faq-trb-1', category: '网络与故障', question: '所有节点全部显示超时（Timeout），是不是机场跑路了？', answer: '不一定。单一用户节点全部超时最常见的原因包括：本地电脑时间偏差超过 90 秒（导致 VMess/TLS 握手失败）、套餐流量已用尽或已过期、本地宽带断网或订阅地址过期未更新。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-trb-2', category: '网络与故障', question: '为什么关闭代理后，电脑依然无法正常上网？', answer: '这是客户端非正常退出时未清理 Windows/macOS 系统代理残留所致。打开系统「网络与 Internet -> 代理」设置，关闭「使用代理服务器」开关即可恢复。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-trb-3', category: '网络与故障', question: '访问海外网站提示 SSL 证书错误或“您的连接不是私密连接”怎么办？', answer: '先核对设备系统日期和时间是否准确；其次排查是否遭遇了本地 DNS 劫持或公司/校园网安全网关中间人拦截。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-trb-4', category: '网络与故障', question: '校园网或公司内网环境下连接不上节点怎么排查？', answer: '校园网和部分企业内网会封锁常见 UDP 端口（影响 Hysteria2/TUIC 等 QUIC 协议）或特定高位端口，建议尝试切换基于 TCP+TLS（443端口）的节点，或使用手机热点交叉对比验证。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-trb-5', category: '网络与故障', question: '访问 ChatGPT 或 Claude 提示地区不可用或被拦截怎么办？', answer: '首先确认所选节点出口地区属于目标平台官方支持列表（避开香港等受限出口）；其次检查浏览器是否开启了定位权限或残余本地直连缓存，必要时使用无痕模式重新登录。', relatedUrl: '/knowledge/' },
  { id: 'faq-trb-6', category: '网络与故障', question: '同一个节点看网页正常，但看 YouTube 4K 一直转圈缓冲是什么原因？', answer: '4K 视频需要持续稳定的 25—50 Mbps 以上吞吐量与低抖动；若节点当前负载过高或触发了端口限速，就会表现为网页能打开但高码率视频频繁缓冲。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-trb-7', category: '网络与故障', question: '本地端口冲突（如 7890 被占用）如何解决？', answer: '同时运行多个代理软件会抢占默认本地端口。关闭多余的代理程序，或在当前客户端设置中修改混合代理端口（Mixed Port）为其他空闲端口（如 7897）。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-trb-8', category: '网络与故障', question: '官方线路检测页或官网临时打不开怎么办？', answer: '官网域名临时无法访问可能是 DNS 缓存、本地运营商拦截或域名轮换维护。切勿直接搜索来历不明的仿冒域名，应先切换网络环境或查阅服务商已发布的备用地址。', relatedUrl: '/troubleshooting/' },

  // 7. 退款与风险 (6)
  { id: 'faq-rsk-1', category: '退款与风险', question: '大多数机场品牌支持无理由退款吗？', answer: '多数服务商由于网络服务具有即时消耗属性，通常规定“开通后不退款”或“已使用流量不支持退款”（例如极连云、光年梯档案均记载无退款）。购买前务必确认退款条款并优先月付试用。', relatedUrl: '/guide/' },
  { id: 'faq-rsk-2', category: '退款与风险', question: '发现订阅链接可能泄露了应该怎么紧急处理？', answer: '立即登录服务商官方用户面板，找到「重置订阅链接 / Reset Subscription」按钮生成新链接并作废旧令牌，然后在自己的各台设备上重新导入新订阅。', relatedUrl: '/troubleshooting/' },
  { id: 'faq-rsk-3', category: '退款与风险', question: '如何辨别真假官网和仿冒钓鱼站？', answer: '务必核对官方发布的原始域名或本站「品牌档案」记录的确认入口，警惕搜索引擎广告位的山寨域名；注意带有注册参数（如 `code=`）的官方注册页同样属于品牌官方业务入口，但切勿在不明页面输入常用密码或支付信息。', relatedUrl: '/brands/' },
  { id: 'faq-rsk-4', category: '退款与风险', question: '向梯子察提交内容纠错或故障求助时需要注意什么隐私保护？', answer: '切勿在任何公开评论区、反馈表单或社区群聊中发送你的完整订阅链接、登录密码、验证码、支付凭据或未经脱敏的客户端日志。', relatedUrl: '/contact/' },
  { id: 'faq-rsk-5', category: '退款与风险', question: '单条社区传言能证明某品牌已经跑路了吗？', answer: '不能。依据《06_风险情报》准则，单条传言、个人节点超时或临时域名变更不足以定性停运，需结合官方公告、多方独立证据与状态核验综合判断。', relatedUrl: '/disclaimer/' },
  { id: 'faq-rsk-6', category: '退款与风险', question: '如果需要从旧品牌迁移到新品牌，正确的操作顺序是什么？', answer: '先备份现有客户端的自定义规则与分流配置→保留旧服务直至确认新订阅在主力设备上导入且连通正常→在新品牌核对到期日与流量重置规则→最后再停用或作废旧订阅。', relatedUrl: '/guide/' },
];

export const ALL_FAQS: FAQItem[] = [
  ...GENERAL_FAQS,
  ...BRANDS.flatMap((brand) =>
    brand.faqs.map((f, idx) => ({
      id: `faq-${brand.slug}-${idx + 1}`,
      category: '品牌档案' as const,
      question: f.q,
      answer: f.a,
      relatedUrl: brand.reviewUrl,
      brandId: brand.brandId,
    }))
  ),
];
