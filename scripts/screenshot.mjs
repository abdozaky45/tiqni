// Dev-only visual QA helper: full-page screenshots via the installed Edge.
// Usage: node scripts/screenshot.mjs <url> <out.png> [--dark] [--mobile] [--viewport]
import { chromium } from 'playwright-core'

const [url, out, ...flags] = process.argv.slice(2)
if (!url || !out) {
  console.error('usage: node scripts/screenshot.mjs <url> <out.png> [--dark] [--mobile] [--viewport]')
  process.exit(1)
}
const dark = flags.includes('--dark')
const mobile = flags.includes('--mobile')
const viewportOnly = flags.includes('--viewport')

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const page = await browser.newPage({
  viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
  colorScheme: dark ? 'dark' : 'light',
  // DPR 1 for full-page shots: tall pages at 2x exceed Chromium's GPU
  // texture limit (~16384px) and come out tiled/duplicated.
  deviceScaleFactor: mobile && viewportOnly ? 2 : 1,
})

await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 })
// next-themes keys off the .dark class; mirror the requested scheme.
if (dark) await page.evaluate(() => document.documentElement.classList.add('dark'))
await page.evaluate(() => document.fonts.ready)

// Viewport shots of the top of the page need no scroll walk; full-page and
// anchored shots walk first so whileInView reveals fire.
const hasHash = new URL(url).hash !== ''
if (!viewportOnly || hasHash) {
  await page.evaluate(async () => {
    // The site sets scroll-behavior: smooth — force instant scrolling so the
    // screenshot isn't taken mid-glide.
    document.documentElement.style.scrollBehavior = 'auto'
    const step = window.innerHeight / 2
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    const target = location.hash && document.querySelector(location.hash)
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  })
}
await page.waitForTimeout(900)
const scrollY = await page.evaluate(() => Math.round(window.scrollY))
console.log('scrollY at capture:', scrollY)

await page.screenshot({ path: out, fullPage: !viewportOnly })
await browser.close()
console.log('saved', out)
