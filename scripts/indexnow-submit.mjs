/**
 * IndexNow 离线准备脚本（仅在获得用户明确授权后执行提交）
 * 区分：接收提交 (HTTP 200/202) ≠ 抓取 ≠ 收录 ≠ 排名
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://tizix.mom';
const KEY = '6cc51ad5f3ca41cea07ab4ce4053187e';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;

const dryRun = !process.argv.includes('--submit');
const sitemapFile = fs.existsSync(path.resolve('dist/sitemap.xml'))
  ? path.resolve('dist/sitemap.xml')
  : path.resolve('dist/sitemap-0.xml');

if (!fs.existsSync(sitemapFile)) {
  console.error('请先运行 npm run build 生成 dist/sitemap-0.xml');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapFile, 'utf-8');
const urls = [...new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()))].filter(
  (u) => !u.includes('/404') && !u.includes('/go/')
);

console.log(`[IndexNow] 发现 ${urls.length} 个规范 URL`);
console.log(`[IndexNow] KeyLocation: ${KEY_LOCATION}`);

if (dryRun) {
  console.log('[IndexNow] 当前为演练模式（未发送网络请求）。如需在获授权后提交，请传入 --submit。');
  process.exit(0);
}

const payload = {
  host: 'tizix.mom',
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`[IndexNow] 响应状态: ${res.status}`);
