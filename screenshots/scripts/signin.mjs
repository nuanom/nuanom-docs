// Opens the docs-screenshot browser (its own profile) so the user can sign in.
// Stays open until the window is closed.
import { chromium } from 'playwright';
const ctx = await chromium.launchPersistentContext(new URL('./profile', import.meta.url).pathname, {
  headless: false, viewport: { width: 1280, height: 800 }, colorScheme: 'light',
});
const page = ctx.pages()[0] ?? await ctx.newPage();
await page.goto(process.argv[2] ?? 'http://localhost:3005/');
await new Promise((r) => ctx.on('close', r));
