# tizix.mom｜梯子察 — 原始资料映射表（Data Mapping）

> 生成时间：2026-12-16
> 目的：建立八份原始参考资料与本站实体、字段、URL、组件、SEO目标及验收项的唯一映射。
> 原则：仅收录本项目指定的 12 家品牌；用户本轮链接优先于 02 历史链接；未提供或待核验字段如实标注，不编造实测或价格。

---

## 一、八份资料与工程职责映射

| 原始文件 | 角色与实体 | 核心数据字段 | 目标页面 URL | 对应组件 | SEO / GEO / AEO 目标 | 验收项目 |
|---|---|---|---|---|---|---|
| `00_总台词_V7.0(1).md` | 全局配置、权限边界、商业规则、Mobile First、三栏 Footer | `siteDomain`, `siteName`, `primaryBrand`, `features`, `pricing.order`, `permissions`, `footer` | 全站公共层（`/` 及所有路由） | `BaseLayout.astro`, `Header.astro`, `Footer.astro`, `ContentUpdateNotice.astro` | 静态 HTML 输出、三栏 Footer + 7 项政策入口、禁止虚构购买/评价 | 构建成功、320px 无溢出、权限边界零越界 |
| `01_ChatGPT专用规划母提示词_V4.0(1).md` | Site DNA、视觉系统、SEO/GEO/AEO、法律页面、联系入口 | `siteDNA`, `colorTokens`, `jsonLd`, `canonical`, `sitemap`, `robots`, `legalPages` | `/`, `/about/`, `/privacy/`, `/terms/`, `/disclaimer/`, `/corrections/`, `/updates/`, `/sitemap/`, `/contact/` | `SEOHead.astro`, `Breadcrumb.astro`, `HeroCinema.astro`, `HomeBento.astro` | 独立 Title/Description/H1、JSON-LD、XML+HTML Sitemap、IndexNow | 重复标题检查、Canonical 校验、JSON-LD 校验 |
| `02_机场品牌档案_V3.0(1).md` | 12 家指定品牌档案与套餐原始数据（7 家有历史档案，5 家待补充） | `brandId`, `brandName`, `aliases`, `officialEntry`, `plans[]`, `lineType`, `regions`, `protocols`, `refundPolicy`, `observedAt`, `evidenceStatus` | `/brands/`, `/brands/[slug]/`, `/recommend/`, `/ranking/`, `/2026/`, `/2027/`, `/compare/`, `/pricing/` | `BrandCard.astro`, `PlanLedger.astro`, `BrandProfile.astro`, `EdgeNovaSpotlight.astro` | 品牌实体页独立索引、Offer/Product/ItemList 结构化数据、月付→年付→一次性排序 | 12 家品牌全覆盖、12 条 CTA 精确匹配、价格冲突标明、无虚构套餐 |
| `03_客户端知识库_V10.0(1).md` | 代理客户端、内核、协议与平台兼容矩阵 | `clientId`, `name`, `kind`, `platforms`, `architectures`, `core`, `protocols`, `officialSite`, `repository`, `maintenanceStatus` | `/clients/`, `/clients/[slug]/`, `/tutorials/` | `ClientDirectory.astro`, `ClientSelector.astro`, `CompatibilityMatrix.astro` | 客户端实体中心、SoftwareApplication/HowTo 结构化数据 | 官方仓库/商店链接准确、GUI 与内核不混写、无游戏排除词越界 |
| `04_内容矩阵与搜索关键词资源库_V9.0(1).md` | 关键词台账、搜索意图、60+ 原创文章集群、FAQ 知识体系 | `keyword`, `intent`, `cluster`, `targetUrl`, `contentType`, `priority`, `evidenceReady`, `internalLinks` | `/articles/`, `/articles/[slug]/`, `/guide/`, `/knowledge/`, `/faq/` | `ArticleLayout.astro`, `TableOfContents.astro`, `FAQAccordion.astro`, `SearchModal.astro` | 核心词「梯子推荐」+ 年度/高速/稳定/性价比支柱、Pagefind 中文搜索 | 60+ 篇原创文章、150+ 条独立 FAQ、无机械换名重复 |
| `05_评测证据与真实数据_V4.0(1).md` | 证据台账、计算口径、测试方法与准入门禁 | `evidenceId`, `entityId`, `sourceType`, `status`, `observedAt`, `verifiedAt`, `limitations`, `unitCostFormula` | `/brands/[slug]/`, `/pricing/`, `/compare/`, `/ranking/` | `EvidenceCaption.astro`, `EvidenceSummary.astro`, `CostCalculator.astro` | 明确区分「品牌宣称 / 历史快照 / 编辑计算 / 待测试」、不伪造实测 | 月均/每GB 公式可复算、一次性包不折算月均、无假实测图 |
| `06_风险情报与替代内容_V4.0(1).md` | 故障分流、风险核验、账号与订阅安全、迁移指南 | `eventId`, `category`, `status`, `steps[]`, `fallback`, `privacyNotice` | `/troubleshooting/`, `/articles/*`, `/guide/` | `TroubleshootingTree.astro`, `SafetyNotice.astro` | 故障排查流程交互、安全边界提示（不收集敏感订阅/令牌） | 分步诊断可用、无未经核实跑路指控 |
| `07_机场品牌图表与原创数据可视化工程_V1.0(2).md` | 原创 SVG 数据可视化、网络路径图鉴、套餐阶梯图 | `chartId`, `chartType`, `evidenceType`, `metrics[]`, `limitations[]` | `/`, `/brands/[slug]/`, `/compare/`, `/pricing/`, `/knowledge/` | `NetworkPathDiagram.astro`, `PlanCostChart.astro`, `RegionCoverageChart.astro` | 可访问 SVG + 等价 HTML 表格、标注「原理示意」或「资料来源/日期」 | 320px 窄屏不裁切、不依赖颜色区分状态 |

---

## 二、十二家指定品牌原始资料核对清单

| # | 品牌 ID | 中文品牌名 | 别名 | 本轮指定官方业务入口（最高优先级） | 02 档案状态 | 历史链接冲突说明 | Logo 状态 |
|---|---|---|---|---|---|---|---|
| 01 | `edgenova` | 边缘节点 | EdgeNova | `https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9` | 有完整档案（L1523，9款套餐/24条计费记录） | 02 历史为 `work.edgenovaaff.cc`，以本轮链接为准 | 原创文字标识（待核验） |
| 02 | `jilianyun` | 极连云 | — | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` | 有完整档案（L1309，6款套餐/18条计费记录，含不限时价格冲突记录） | 02 历史为 `kdjhao.jlyvipaff.com`，以本轮链接为准 | 原创文字标识（待核验） |
| 03 | `guangnianti` | 光年梯 | — | `https://gnt001.gntvipaff.cc/#/?code=MGibKzrz` | 有完整档案（L1372，6款套餐/18条计费记录，含定制IEPL） | 02 历史为 `ggmq.gntaff.com`，以本轮链接为准 | 原创文字标识（待核验） |
| 04 | `sujie` | 速界 | SuJie | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` | 有完整档案（L1653，6款套餐/18条计费记录，含流量口径冲突说明） | 02 历史为 `work.speedworldaff.cc`，以本轮链接为准 | 原创文字标识（待核验） |
| 05 | `kuaili` | 快狸 | KuaiLi | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` | 有完整档案（L1718，6款套餐/18条计费记录，含周期倒挂说明） | 02 历史为 `work.kuailicloud.cc`，以本轮链接为准 | 原创文字标识（待核验） |
| 06 | `kexinyun` | 可信云 | — | `https://shadow_vps.kosingaff.com/#/?code=R2ekQaIx` | 有完整档案（L1591，6款套餐/18条计费记录） | 02 历史为 `work.kosingaff.com`，以本轮链接为准 | 原创文字标识（待核验） |
| 07 | `yunjiexian` | 云界线 | — | `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` | 02 档案未收录（套餐/线路/条款标为待核验，不编造） | 无历史记录 | 原创文字标识（待核验） |
| 08 | `dalaoyun` | 大佬云 | — | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` | 有完整档案（L241，7款套餐/7条计费记录） | 02 历史为 `ifwkrifm.dlydalao.sbs`，以本轮链接为准 | 原创文字标识（待核验） |
| 09 | `huanqiuti` | 环球梯 | — | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` | 02 档案未收录（套餐/线路/条款标为待核验，不编造） | 无历史记录 | 原创文字标识（待核验） |
| 10 | `shandianshu` | 闪电鼠 | — | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` | 02 档案未收录（套餐/线路/条款标为待核验，不编造） | 无历史记录 | 原创文字标识（待核验） |
| 11 | `liulianyun` | 榴莲云 | — | `https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` | 02 档案未收录（套餐/线路/条款标为待核验，不编造） | 无历史记录 | 原创文字标识（待核验） |
| 12 | `shenxing` | 神行加速 | — | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` | 02 档案未收录（套餐/线路/条款标为待核验，不编造） | 无历史记录 | 原创文字标识（待核验） |
