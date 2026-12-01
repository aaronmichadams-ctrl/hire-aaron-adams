// Renders public/og.png (1200x630), the link preview for LinkedIn, Slack and email.
// Run: npm run og   (needs Playwright with Chromium: `npx playwright install chromium`)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const font = readFileSync(root + 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2').toString('base64');
const photo = readFileSync(root + 'public/aaron-hero-560.webp').toString('base64');

const html = `<!doctype html><html><head><style>
@font-face{font-family:I;src:url(data:font/woff2;base64,${font});font-weight:100 900}
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#fff;font-family:I;color:#1d1d1f;overflow:hidden;position:relative;letter-spacing:-.02em}
.t{position:absolute;left:84px;top:150px;width:680px}
.e{font-size:34px;font-weight:600;margin:0 0 6px}
h1{margin:0;font-size:112px;font-weight:800;letter-spacing:-.055em;line-height:1}
.s{margin:28px 0 0;font-size:30px;font-weight:500;color:#424245}
.s2{margin:10px 0 0;font-size:26px;color:#6e6e73}
.p{position:absolute;right:40px;bottom:-40px;width:430px;-webkit-mask-image:linear-gradient(#000 80%,transparent)}
.dots{position:absolute;left:84px;bottom:70px;display:flex;gap:14px}
.dots i{width:30px;height:30px;border-radius:50%}
</style></head><body>
<div class="t"><p class="e">Aaron Adams</p><h1>Hello, I'm<br>Aaron.</h1><p class="s">Operations, sales, marketing and programs.</p><p class="s2">Atlanta metro, GA · hireaaronadams.com</p></div>
<img class="p" src="data:image/webp;base64,${photo}">
<div class="dots"><i style="background:#0071e3"></i><i style="background:#e3542b"></i><i style="background:#bf4bd8"></i><i style="background:#1d9a5b"></i></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: root + 'public/og.png' });
await browser.close();
console.log('Wrote public/og.png');
