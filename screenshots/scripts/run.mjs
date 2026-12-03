// node run.mjs <steps.json>: runs capture steps in one signed-in browser.
// Step: {go:url} | {click:text|selector} | {fill:[selector,text]} | {wait:ms} |
//       {shot:path, full?:bool} | {viewport:'phone'|'computer'} | {eval:js}
import { chromium } from 'playwright';
import fs from 'fs';
const steps = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const ctx = await chromium.launchPersistentContext(new URL('./profile', import.meta.url).pathname, {
  headless: true, colorScheme: process.env.SCHEME || 'light', deviceScaleFactor: 2, viewport: { width: 1280, height: 800 },
});
const page = ctx.pages()[0] ?? await ctx.newPage();
const hide = () => page.addStyleTag({ content: 'nextjs-portal{display:none!important}' }).catch(() => {});
const log = [];
for (const s of steps) {
  try {
    if (s.viewport) await page.setViewportSize(s.viewport === 'phone' ? { width: 390, height: 844 } : { width: 1280, height: 800 });
    if (s.go) { await page.goto(s.go, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {}); await page.waitForTimeout(2000); }
    if (s.click) {
      const loc = s.click.startsWith('css=') ? page.locator(s.click.slice(4)) : page.getByText(s.click, { exact: s.exact ?? true });
      await loc.first().click({ timeout: 8000 }); await page.waitForTimeout(s.after ?? 1500);
    }
    if (s.fill) { await page.locator(s.fill[0]).first().fill(s.fill[1]); await page.waitForTimeout(800); }
    if (s.wait) await page.waitForTimeout(s.wait);
    if (s.eval) log.push(await page.evaluate(s.eval));
    if (s.shot) { await hide(); fs.mkdirSync(s.shot.replace(/\/[^/]+$/, ''), { recursive: true }); await page.screenshot({ path: s.shot, fullPage: !!s.full }); log.push('shot ' + s.shot); }
  } catch (e) { log.push('FAIL ' + JSON.stringify(s) + ' ' + e.message.split('\n')[0]); }
}
console.log(log.join('\n'));
await ctx.close();
