// Takes desktop + mobile screenshots of every route from a running preview server.
// Usage: node .github/scripts/screenshots.mjs http://localhost:4173 out-dir
import { chromium } from 'playwright'
import fs from 'node:fs'

const base = process.argv[2] || 'http://localhost:4173'
const out = process.argv[3] || 'shots'
fs.mkdirSync(out, { recursive: true })

const routes = ['', 'dogodki', 'dogodki/kms-oder', 'projekti/medgeneracijska-pomoc', 'novice', 'novice/ctrl-create-natecaj', 'o-nas', 'clanstvo', 'sodeluj', 'pisarna', 'kontakt', 'dogodek/snops', 'dogodek/after-2026', 'projekti/s-kms-po-svetu/s-kms-po-svetu-miami', 'projekti/medgeneracijska-pomoc/kviz', 'dogodki/jazz-veceri']
const sizes = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 800, only: ['', 'dogodki'] },
  { name: 'tablet', width: 900, height: 1200, only: ['', 'dogodki'] },
  { name: 'mid', width: 1000, height: 800, only: [''] },
  { name: 'small', width: 320, height: 700, only: ['', 'dogodki'] },
  { name: 'mobile', width: 390, height: 844, deviceScaleFactor: 2, isMobile: true },
]

const browser = await chromium.launch()
const errors = []
for (const size of sizes) {
  const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.deviceScaleFactor || 1, isMobile: !!size.isMobile, timezoneId: 'Europe/Ljubljana', locale: 'sl-SI' })
  const page = await ctx.newPage()
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${size.name}] ${m.type()}: ${m.text()}`) })
  page.on('pageerror', (e) => errors.push(`[${size.name}] pageerror: ${e.message}`))
  for (const r of size.only || routes) {
    await page.goto(`${base}/${r}`, { waitUntil: 'networkidle' })
    // Scroll through the page so lazy images load, then back to top
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)) }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(700)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 0) errors.push(`[${size.name}] /${r} is ${overflow}px wider than the screen`)
    const file = `${out}/${size.name}-${r.replace(/\//g, '_') || 'home'}.png`
    await page.screenshot({ path: file, fullPage: true })
    console.log('saved', file)
  }
  if (size.name === 'mobile') {
    await page.goto(`${base}/`, { waitUntil: 'networkidle' })
    await page.click('.menu-btn')
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${out}/mobile-menu-open.png` })
    await page.goto(`${base}/`, { waitUntil: 'networkidle' })
    await page.click('.a11y-btn')
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${out}/mobile-a11y-open.png` })
    await page.goto(`${base}/dogodki`, { waitUntil: 'networkidle' })
    await page.evaluate(() => window.scrollTo(0, 3000))
    await page.waitForTimeout(600)
    await page.screenshot({ path: `${out}/mobile-scrolled.png` })
    // Membership check answered, and the quiz after one answer.
    await page.goto(`${base}/clanstvo`, { waitUntil: 'networkidle' })
    await page.locator('#pogoji select').selectOption('Ruše')
    await page.locator('#pogoji label', { hasText: 'Fakulteta' }).click()
    await page.locator('#pogoji').screenshot({ path: `${out}/mobile-eligibility.png` })
    await page.goto(`${base}/projekti/medgeneracijska-pomoc/kviz`, { waitUntil: 'networkidle' })
    await page.locator('.choice', { hasText: /^\s*Drži\s*$/ }).click()
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${out}/mobile-quiz-answered.png`, fullPage: true })
    await page.goto(`${base}/pisarna`, { waitUntil: 'networkidle' })
    await page.click('img.zoomable')
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${out}/mobile-photo-viewer.png` })
    await page.keyboard.press('Escape')
  }
  await ctx.close()
}
// Link check: follow every internal link from every page and report the ones that land on a "not found" page.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await ctx.newPage()
  const seen = new Set()
  const queue = ['/']
  const broken = []
  const notFound = /^(Te strani ni|Tega dogodka ni|Te zgodbe ni|Tega projekta ni|Te objave ni)/
  while (queue.length && seen.size < 400) {
    const path = queue.shift()
    if (seen.has(path)) continue
    seen.add(path)
    await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
    const h1 = ((await page.locator('h1').first().textContent().catch(() => '')) || '').trim()
    if (notFound.test(h1)) broken.push(`${path} -> "${h1}"`)
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')))
    for (const h of hrefs) {
      const clean = h.split('#')[0].split('?')[0] || '/'
      if (!/\.(pdf|png|jpe?g|webp|xml|txt|ics)$/i.test(clean) && !seen.has(clean)) queue.push(clean)
    }
  }
  const report = `checked ${seen.size} internal pages\n` + (broken.length ? broken.join('\n') : 'no broken internal links')
  fs.writeFileSync(`${out}/links.txt`, report)
  console.log(report)
  await ctx.close()
}

await browser.close()
fs.writeFileSync(`${out}/console.txt`, errors.join('\n') || 'no console errors')
console.log(errors.join('\n') || 'no console errors')
