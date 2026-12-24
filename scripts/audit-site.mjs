import fs from 'node:fs';
import path from 'node:path';

const EXPECTED_CTAS = {
  edgenova: '/go/edgenova/',
  jilianyun: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  guangnianti: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
  sujie: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  kuaili: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  kexinyun: 'https://shadow_vps.kosingaff.com/#/?code=R2ekQaIx',
  yunjiexian: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  dalaoyun: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  huanqiuti: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  shandianshu: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  liulianyun: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  shenxing: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
};

function walk(dir, ext) {
  const res = [];
  if (!fs.existsSync(dir)) return res;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) res.push(...walk(p, ext));
    else if (p.endsWith(ext)) res.push(p);
  }
  return res;
}

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('FAIL: dist/ 目录不存在，请先运行 npm run build');
  process.exit(1);
}

const htmlFiles = walk(distDir, '.html');
const brandLogos = Object.keys(EXPECTED_CTAS).map((s) => path.resolve('public/images/brands', `${s}.webp`));
const missingLogos = brandLogos.filter((p) => !fs.existsSync(p));

// 1. Check 12 brand pages & exact CTA URLs
const ctaResults = [];
for (const [slug, url] of Object.entries(EXPECTED_CTAS)) {
  const brandHtmlPath = path.join(distDir, 'brands', slug, 'index.html');
  const exists = fs.existsSync(brandHtmlPath);
  const content = exists ? fs.readFileSync(brandHtmlPath, 'utf-8') : '';
  const hasCta = content.includes(url);
  ctaResults.push({ slug, exists, hasCta });
}

// 2. Check duplicate <title>, missing canonical, missing h1
const titles = new Map();
const dupTitles = [];
const missingCanonical = [];
const missingH1 = [];
const missingSidebar = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf-8');
  const rel = path.relative(distDir, file);
  const tMatch = html.match(/<title>(.*?)<\/title>/i);
  const title = tMatch ? tMatch[1].trim() : '';
  if (title) {
    if (titles.has(title)) dupTitles.push({ title, files: [titles.get(title), rel] });
    else titles.set(title, rel);
  }
  if (!/<link[^>]+rel="canonical"/i.test(html)) missingCanonical.push(rel);
  if (!/<h1[\s>]/i.test(html)) missingH1.push(rel);
  if (!html.includes('id="global-left-sidebar"')) missingSidebar.push(rel);
}

const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const homeH1Match = homeHtml.match(/<h1[^>]*>(.*?)<\/h1>/i);
const homeH1 = homeH1Match ? homeH1Match[1].replace(/<[^>]+>/g, '').trim() : '';

// 3. Count articles & Chinese characters in src/content/articles
const articleFiles = walk(path.resolve('src/content/articles'), '.md');
let totalHanzi = 0;
for (const af of articleFiles) {
  const txt = fs.readFileSync(af, 'utf-8').replace(/^---[\s\S]*?---/, '');
  const hanzi = txt.match(/[\u4e00-\u9fff]/g);
  totalHanzi += hanzi ? hanzi.length : 0;
}

// 4. Sitemap & robots & pagefind
const hasSitemapIndex = fs.existsSync(path.join(distDir, 'sitemap-index.xml'));
const hasSitemapXml = fs.existsSync(path.join(distDir, 'sitemap.xml'));
const goEdgenovaPath = path.join(distDir, 'go', 'edgenova', 'index.html');
const goEdgenovaHtml = fs.existsSync(goEdgenovaPath) ? fs.readFileSync(goEdgenovaPath, 'utf-8') : '';
const edgenovaTargetsOk = [
  'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
].every((u) => goEdgenovaHtml.includes(u));
const sitemap0 = path.join(distDir, 'sitemap-0.xml');
const sitemapUrls = fs.existsSync(sitemap0)
  ? [...fs.readFileSync(sitemap0, 'utf-8').matchAll(/<loc>(.*?)<\/loc>/g)].length
  : 0;
const hasRobots = fs.existsSync(path.join(distDir, 'robots.txt'));
const hasPagefind = fs.existsSync(path.join(distDir, 'pagefind/pagefind-ui.js'));

const summary = {
  htmlPagesCount: htmlFiles.length,
  articleFilesCount: articleFiles.length,
  articleEffectiveHanzi: totalHanzi,
  brandsCount: ctaResults.filter((r) => r.exists).length,
  ctasVerifiedCount: ctaResults.filter((r) => r.hasCta).length,
  missingLogosCount: missingLogos.length,
  duplicateTitlesCount: dupTitles.length,
  missingCanonicalCount: missingCanonical.length,
  missingH1Count: missingH1.length,
  sidebarCoveredPages: htmlFiles.length - missingSidebar.length,
  missingSidebarCount: missingSidebar.length,
  homeH1,
  hasSitemapIndex,
  hasSitemapXml,
  edgenovaTargetsOk,
  sitemapUrlsCount: sitemapUrls,
  hasRobots,
  hasPagefind,
};

console.log(JSON.stringify(summary, null, 2));

const failed =
  summary.brandsCount !== 12 ||
  summary.ctasVerifiedCount !== 12 ||
  summary.missingLogosCount > 0 ||
  summary.duplicateTitlesCount > 0 ||
  summary.missingCanonicalCount > 0 ||
  summary.missingH1Count > 0 ||
  summary.missingSidebarCount > 0 ||
  summary.homeH1 !== '2026-2027梯子推荐指南' ||
  !hasSitemapIndex ||
  !hasSitemapXml ||
  !edgenovaTargetsOk ||
  !hasRobots ||
  !hasPagefind;

if (failed) {
  console.error('AUDIT FAILED:', { dupTitles, missingCanonical, missingH1, missingLogos });
  process.exit(1);
}
console.log('AUDIT PASSED: All automated checks succeeded.');
