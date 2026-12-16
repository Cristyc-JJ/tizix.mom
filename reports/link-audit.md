# 全站链接与官方入口审计报告（Link Audit）

> 审计日期：2026-12-16
> 核验工具：`scripts/audit-site.mjs` + `check_urls.py`

## 1. 十二家品牌官方业务入口精确核对

| # | 品牌 | 链接归属 | 构建产物 `dist/brands/[slug]/index.html` 精确匹配 |
|---|---|---|---|
| 01 | 边缘节点 EdgeNova | `https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9` | PASS |
| 02 | 极连云 | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` | PASS |
| 03 | 光年梯 | `https://gnt001.gntvipaff.cc/#/?code=MGibKzrz` | PASS |
| 04 | 速界 SuJie | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` | PASS |
| 05 | 快狸 KuaiLi | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` | PASS |
| 06 | 可信云 | `https://shadow_vps.kosingaff.com/#/?code=R2ekQaIx` | PASS |
| 07 | 云界线 | `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` | PASS |
| 08 | 大佬云 | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` | PASS |
| 09 | 环球梯 | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` | PASS |
| 10 | 闪电鼠 | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` | PASS |
| 11 | 榴莲云 | `https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` | PASS |
| 12 | 神行加速 | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` | PASS |

## 2. 内部路由与 Footer 七项核查

- 三栏 Footer 底部 7 项：`/about/`、`/privacy/`、`/terms/`、`/disclaimer/`、`/corrections/`、`/updates/`、`/sitemap/` 全部已生成真实静态页面，无 `#` 占位链接。
- Telegram 群链接：本轮未配置，`/contact/` 按规范显示「Telegram 群链接暂未开放」，不生成虚假外链。
