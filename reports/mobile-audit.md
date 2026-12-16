# 移动端优先审计报告（Mobile Audit）

> 审计日期：2026-12-16
> 基准宽度：320px 起步（覆盖 320 / 360 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 px 响应式断点设计）

## 1. 代码级 Mobile First 实现核查

| 组件 / 模块 | 移动端适配实现 | 状态 |
|---|---|---|
| Viewport & Overflow | `SEOHead.astro` 设置 `width=device-width, initial-scale=1, viewport-fit=cover`；`body` 设置 `overflow-x: clip` | PASS（代码检查） |
| Header 与折叠菜单 | 1100px 以下切换 `44×44px` 汉堡菜单与两列抽屉面板，支持 `aria-expanded` 与键盘焦点 | PASS（代码检查） |
| 品牌 Logo | `BrandLogo.astro` 使用 `aspect-ratio: 240 / 64` 与 `object-fit: contain`，不拉伸不变形 | PASS（代码检查） |
| 套餐价格表 | `PlanLedger.astro` 在 `<820px` 隐藏宽表，转为纵向独立套餐卡片（完整保留周期、月均、每GB与冲突备注）；通用宽表包裹 `.table-scroll` | PASS（代码检查） |
| 横向品牌滑动 | 首页 `.brand-rail` 采用独立容器横向滚动与 `scroll-snap-type: x mandatory`，不撑宽整页 | PASS（代码检查） |
| 侧边栏与目录 | 品牌详情页与文章页侧边栏在移动端自动降级为纵向模块；文章目录在移动端提供 `<details>` 折叠面板 | PASS（代码检查） |
| 悬浮内容通知 | `ContentUpdateNotice.astro` 遵循 `env(safe-area-inset-bottom)` 与 `prefers-reduced-motion`，支持一键关闭 | PASS（代码检查） |
| 三栏 Footer | `Footer.astro` 在 `<768px` 纵向堆叠第一/二/三栏，底部 7 项政策入口自动换行且点击热区 `>=36px` | PASS（代码检查） |

## 2. 真实浏览器与实机测试状态

- **真机 iOS / Android 测试**：`UNVERIFIED`（本地离线构建环境无实机接入）。
- **Playwright 自动化截图检查**：`UNVERIFIED`（本轮未启动无头浏览器截图脚本）。
