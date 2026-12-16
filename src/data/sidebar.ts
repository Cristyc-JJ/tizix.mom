export interface SidebarLink {
  label: string;
  href: string;
  badge?: string;
}

export interface SidebarGroup {
  id: string;
  title: string;
  links: SidebarLink[];
}

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    id: 'recommend',
    title: '一、梯子推荐',
    links: [
      { label: '梯子推荐中心', href: '/recommend/' },
      { label: '2026 梯子推荐', href: '/2026/' },
      { label: '2027 梯子推荐', href: '/2027/' },
      { label: '最新梯子推荐指南', href: '/articles/2026-2027-ladder-recommendation-master-guide/' },
      { label: '高速梯子推荐', href: '/articles/how-to-judge-high-speed-ladder/' },
      { label: '稳定梯子推荐', href: '/articles/stable-ladder-selection-guide/' },
      { label: '性价比梯子', href: '/articles/cost-effective-ladder-guide/' },
      { label: '便宜梯子推荐', href: '/articles/budget-15-to-25-rmb-ladder-guide/' },
      { label: '付费梯子推荐标准', href: '/articles/good-ladder-criteria-for-beginners/' },
    ],
  },
  {
    id: 'ranking',
    title: '二、梯子排行榜',
    links: [
      { label: '综合推荐榜说明', href: '/ranking/' },
      { label: '年度推荐专题', href: '/2026/' },
      { label: '稳定性参考框架', href: '/articles/stable-ladder-selection-guide/' },
      { label: '高速线路专题', href: '/articles/how-to-judge-high-speed-ladder/' },
      { label: '套餐价格对比', href: '/pricing/' },
      { label: '品牌综合对比', href: '/compare/' },
    ],
  },
  {
    id: 'brands',
    title: '三、品牌资料库',
    links: [
      { label: '十二家品牌大全', href: '/brands/' },
      { label: '边缘节点 EdgeNova', href: '/brands/edgenova/', badge: '重点主推' },
      { label: '极连云', href: '/brands/jilianyun/' },
      { label: '光年梯', href: '/brands/guangnianti/' },
      { label: '速界 SuJie', href: '/brands/sujie/' },
      { label: '快狸 KuaiLi', href: '/brands/kuaili/' },
      { label: '可信云', href: '/brands/kexinyun/' },
      { label: '云界线', href: '/brands/yunjiexian/' },
      { label: '大佬云', href: '/brands/dalaoyun/' },
      { label: '环球梯', href: '/brands/huanqiuti/' },
      { label: '闪电鼠', href: '/brands/shandianshu/' },
      { label: '榴莲云', href: '/brands/liulianyun/' },
      { label: '神行加速', href: '/brands/shenxing/' },
    ],
  },
  {
    id: 'guide',
    title: '四、梯子选购指南',
    links: [
      { label: '梯子怎么选择', href: '/guide/' },
      { label: '新手购买指南', href: '/articles/good-ladder-criteria-for-beginners/' },
      { label: '月付和年付区别', href: '/articles/monthly-vs-annual-vs-onetime-plans/' },
      { label: '流量套餐选择', href: '/articles/how-to-calculate-per-gb-traffic-cost/' },
      { label: '节点地区选择', href: '/articles/hk-tw-jp-sg-us-node-selection/' },
      { label: '线路类型解析', href: '/articles/iepl-vs-iplc-vs-bgp-explained/' },
      { label: '购买前注意事项', href: '/articles/refund-policy-and-trial-pitfalls/' },
    ],
  },
  {
    id: 'clients',
    title: '五、客户端教程',
    links: [
      { label: '客户端中心总览', href: '/clients/' },
      { label: 'Windows 梯子客户端', href: '/articles/windows-ladder-client-recommendation/' },
      { label: 'macOS 梯子客户端', href: '/articles/mac-ladder-client-selection-guide/' },
      { label: 'iOS 小火箭教程', href: '/articles/shadowrocket-ios-setup-guide/' },
      { label: 'Android 安卓教程', href: '/articles/android-clash-meta-and-v2rayng-guide/' },
      { label: 'Clash Verge Rev', href: '/articles/clash-verge-rev-complete-tutorial/' },
      { label: 'Shadowrocket 档案', href: '/clients/shadowrocket/' },
      { label: 'Sing-box 内核档案', href: '/clients/sing-box-core/' },
      { label: '订阅导入与使用', href: '/tutorials/' },
    ],
  },
  {
    id: 'knowledge',
    title: '六、网络知识库',
    links: [
      { label: '网络知识库首页', href: '/knowledge/' },
      { label: 'IPLC 与 IEPL 专线', href: '/articles/iepl-vs-iplc-vs-bgp-explained/' },
      { label: '直连与中转区别', href: '/articles/direct-vs-relay-network-latency/' },
      { label: '节点与原生 IP 知识', href: '/articles/native-ip-vs-datacenter-ip/' },
      { label: '延迟与丢包解析', href: '/articles/latency-jitter-packet-loss-explained/' },
      { label: '协议对比与网速', href: '/articles/vless-trojan-hysteria2-comparison/' },
      { label: 'AI 网络使用指南', href: '/articles/ai-coding-long-connection-network-guide/' },
      { label: '流媒体 4K 网络知识', href: '/articles/streaming-4k-bandwidth-and-region-rules/' },
    ],
  },
  {
    id: 'troubleshooting',
    title: '七、故障排查',
    links: [
      { label: '故障诊断流程树', href: '/troubleshooting/' },
      { label: '梯子连接失败排查', href: '/articles/campus-and-corporate-network-port-blocks/' },
      { label: '节点全部超时处理', href: '/articles/node-timeout-and-subscription-failure-fix/' },
      { label: '晚高峰速度慢卡顿', href: '/articles/peak-hour-lag-causes-and-fixes/' },
      { label: '无法导入订阅处理', href: '/articles/subscription-link-leak-emergency-guide/' },
      { label: 'DNS 与 SSL 报错', href: '/articles/ssl-certificate-and-dns-error-troubleshooting/' },
      { label: '关闭代理无法上网', href: '/articles/system-proxy-leftover-no-internet-fix/' },
    ],
  },
  {
    id: 'faq',
    title: '八、常见问题',
    links: [
      { label: '160+ FAQ 总库', href: '/faq/' },
      { label: '购买与退款问题', href: '/faq/?q=退款' },
      { label: '套餐与周期问题', href: '/faq/?q=年付' },
      { label: '客户端配置问题', href: '/faq/?q=Clash' },
      { label: '线路与地区问题', href: '/faq/?q=IEPL' },
    ],
  },
];

export const SIDEBAR_WIDGETS = {
  featuredTopics: [
    { label: '2026—2027 梯子推荐总指南', href: '/articles/2026-2027-ladder-recommendation-master-guide/' },
    { label: '89—120元入门年付横评', href: '/articles/entry-annual-plans-89-to-120-comparison/' },
  ],
  latestArticles: [
    { label: '边缘节点 EdgeNova 深度解析', href: '/articles/edgenova-deep-analysis/' },
    { label: '警惕套餐周期倒挂陷阱', href: '/articles/billing-cycle-price-inversion-warning/' },
    { label: 'AI 编程长连接网络指南', href: '/articles/ai-coding-long-connection-network-guide/' },
  ],
  hotKnowledge: [
    { label: 'Fake-IP 与 DNS 防泄漏原理', href: '/articles/fake-ip-and-dns-leak-prevention/' },
    { label: 'Mihomo 与 sing-box 差异', href: '/articles/mihomo-vs-sing-box-core-guide/' },
  ],
};
