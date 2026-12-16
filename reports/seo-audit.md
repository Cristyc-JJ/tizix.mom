# SEO / GEO / AEO 技术审计报告（SEO Audit）

> 站点域名：https://tizix.mom/
> 审计日期：2026-12-16

## 1. 技术抓取与索引基础

| 检查项 | 实际产物与配置 | 状态 |
|---|---|---|
| 静态 HTML 输出 | `dist/` 共生成 111 个静态 HTML 页面，核心正文、表格、FAQ 均直接存在于服务端输出 HTML | PASS |
| XML Sitemap | `@astrojs/sitemap` 生成 `dist/sitemap-index.xml` 与 `dist/sitemap-0.xml`（110 条规范 URL，已排除 `/404`） | PASS |
| HTML 网站地图 | `/sitemap/` 面向用户与爬虫提供全站分组链接索引 | PASS |
| Robots.txt | `public/robots.txt` 已配置 `Allow: /` 与 `Sitemap: https://tizix.mom/sitemap-index.xml` | PASS |
| RSS Feed | `src/pages/rss.xml.ts` 生成 `dist/rss.xml`（收录 62 篇原创文章） | PASS |
| Canonical & Title | 111 页零重复 Title、零缺失 Canonical、零缺失 H1 | PASS |
| 中文全文搜索 | Pagefind 1.6.0 已索引 111 页（`zh-cn`）并输出至 `dist/pagefind/` | PASS |
| IndexNow 准备 | 已提供验证文件 `public/tizix-indexnow-key.txt` 及演练脚本 `scripts/indexnow-submit.mjs`（未擅自执行线上提交） | PASS |

## 2. 结构化数据（JSON-LD）覆盖

- 全站公共层：`Organization`、`WebSite`（含站内检索 `SearchAction`）
- 面包屑：`BreadcrumbList`
- 首页 / 品牌大全 / 排行榜：`CollectionPage`、`ItemList`
- 品牌详情页 & FAQ 中心：`FAQPage`（与页面可见问题和答案完全一致）
- 客户端档案页：`SoftwareApplication`
- 文章详情页：`Article` + `FAQPage`
