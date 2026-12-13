// Smoke tests for the built site: the paths a jury member will take, plus an accessibility scan (axe).
// Run against a preview server: BASE=http://localhost:4173 node tests/smoke.mjs
// Needs playwright and axe-core (the CI workflow installs both).
import { createRequire } from 'node:module'
import { chromium } from 'playwright'

const require = createRequire(import.meta.url)
const axeSource = require('fs').readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
const base = process.env.BASE || 'http://localhost:4173'
const results = []

async function test(name, fn) {
  try {
    await fn()
    results.push(`ok   ${name}`)
  } catch (e) {
    results.push(`FAIL ${name}: ${e.message.split('\n')[0]}`)
  }
}
function expect(cond, msg) {
  if (!cond) throw new Error(msg)
}

const browser = await chromium.launch()
const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
const errors = []
for (const p of [desktop, phone]) p.on('pageerror', (e) => errors.push(e.message))

await test('home shows the club voice; membership page links to the join form', async () => {
  await desktop.goto(`${base}/`, { waitUntil: 'networkidle' })
  expect((await desktop.locator('h1').first().textContent()).includes('Čuj, ti!'), 'hero title missing')
  expect(await desktop.locator('a', { hasText: 'Postani član' }).count() > 0, 'no join button')
  await desktop.goto(`${base}/clanstvo`, { waitUntil: 'networkidle' })
  expect(await desktop.locator('a[href*="studentski-klubi.si/public-forms"]').count() > 0, 'no link to the join form')
})

await test('events filter shows only the chosen category', async () => {
  await desktop.goto(`${base}/dogodki`, { waitUntil: 'networkidle' })
  await desktop.locator('.chip', { hasText: 'Glasba' }).first().click()
  const cats = await desktop.locator('.tickets .ticket .cat').allTextContents()
  expect(cats.length > 0, 'no tickets after filtering')
  expect(cats.every((c) => c.trim() === 'Glasba'), `other categories shown: ${[...new Set(cats)].join(', ')}`)
})

await test('a ticket opens its event page', async () => {
  await desktop.goto(`${base}/dogodki`, { waitUntil: 'networkidle' })
  const link = desktop.locator('.tickets .title-link').first()
  const title = (await link.textContent()).trim()
  await link.click()
  await desktop.waitForURL(/\/dogodek\//)
  await desktop.locator('h1', { hasText: title }).first().waitFor({ timeout: 5000 })
})

await test('idea form refuses an empty submit and says why', async () => {
  await desktop.goto(`${base}/sodeluj`, { waitUntil: 'networkidle' })
  await desktop.locator('form.form button[type="submit"]').click()
  expect(await desktop.locator('form.form .error').count() > 0, 'no error message shown')
})

await test('photo opens large and Escape closes it', async () => {
  await desktop.goto(`${base}/pisarna`, { waitUntil: 'networkidle' })
  await desktop.locator('img.zoomable').first().click()
  expect(await desktop.locator('dialog.viewer[open]').count() === 1, 'viewer did not open')
  await desktop.keyboard.press('Escape')
  await desktop.waitForTimeout(200)
  expect(await desktop.locator('dialog.viewer[open]').count() === 0, 'viewer did not close')
})

await test('membership check: Ruše is not eligible, Maribor is', async () => {
  await desktop.goto(`${base}/clanstvo`, { waitUntil: 'networkidle' })
  await desktop.locator('#pogoji select').selectOption('Ruše')
  await desktop.locator('#pogoji label', { hasText: 'Fakulteta' }).click()
  expect((await desktop.locator('#pogoji .answer').textContent()).includes('Upravno enoto Ruše'), 'Ruše should be refused with its unit named')
  await desktop.locator('#pogoji select').selectOption('Maribor')
  expect(await desktop.locator('#pogoji .answer a[href*="studentski-klubi.si"]').count() === 1, 'Maribor should get the join link')
})

await test('aging quiz: eight statements, explanation after each, score at the end', async () => {
  await desktop.goto(`${base}/projekti/medgeneracijska-pomoc/kviz`, { waitUntil: 'networkidle' })
  for (let i = 0; i < 8; i++) {
    await desktop.locator('.choice', { hasText: /^\s*Ne drži\s*$/ }).click()
    await desktop.locator('.feedback .why').waitFor()
    await desktop.locator('.feedback .btn').click()
  }
  const score = (await desktop.locator('.score .big').textContent()).trim()
  expect(score === '6', `expected 6 of 8 when every answer is "ne drži", got ${score}`)
})

await test('past event with photos shows them and credits the photographer', async () => {
  await desktop.goto(`${base}/dogodek/after-2026`, { waitUntil: 'networkidle' })
  expect(await desktop.locator('.photo-grid img').count() === 2, 'expected two photos')
  expect(await desktop.locator('.credit a[href*="mg_sound_visuals"]').count() === 1, 'photographer credit missing')
})

await test('a shared event link carries that event in its preview tags (before any JavaScript runs)', async () => {
  const html = await (await fetch(`${base}/dogodek/after-2026`)).text()
  expect(html.includes('<title>aFTeR 2026 | SK8 contest – KMŠ</title>'), 'page title not prerendered')
  expect(/<meta property="og:image" content="[^"]+after-sk8-2\.jpg"/.test(html), 'preview image is not the event photo')
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] || '{}')
  expect(ld['@type'] === 'Event' && ld.startDate === '2026-11-20T18:00:00+01:00', 'no schema.org Event data')
  const map = await (await fetch(`${base}/sitemap.xml`)).text()
  expect(map.includes('/projekti/medgeneracijska-pomoc/kviz'), 'sitemap misses the quiz')
})

await test('installable app: manifest, and the programme opens offline after one visit', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const p = await ctx.newPage()
  await p.goto(`${base}/`, { waitUntil: 'networkidle' })
  const manifest = await (await fetch(`${base}/manifest.webmanifest`)).json()
  expect(manifest.icons?.some((i) => i.purpose === 'maskable'), 'manifest has no maskable icon')
  await p.evaluate(() => navigator.serviceWorker.ready)
  const cached = await p.evaluate(async () => {
    const keys = await caches.keys()
    const main = keys.find((k) => k.startsWith('kms-') && k !== 'kms-runtime')
    return { keys, n: main ? (await (await caches.open(main)).keys()).length : 0, programme: !!(await caches.match('/dogodki')) }
  })
  expect(cached.programme, `programme not precached: ${JSON.stringify(cached)}`)
  await ctx.setOffline(true)
  const failed = []
  p.on('requestfailed', (r) => failed.push(r.url().replace(base, '')))
  const res = await p.goto(`${base}/dogodki`).catch((e) => e.message)
  const shown = await p.locator('.ticket').first().waitFor({ timeout: 10000 }).then(() => true, () => false)
  expect(shown, `no tickets offline: goto=${typeof res === 'string' ? res.slice(0, 80) : res?.status()} fromSW=${typeof res === 'string' ? '' : res?.fromServiceWorker()} failed=${failed.slice(0, 4).join(',')}`)
  await p.locator('.offline').waitFor({ timeout: 5000 })
  await ctx.close()
})

await test('unknown address shows the not-found page', async () => {
  await desktop.goto(`${base}/ni-te-strani`, { waitUntil: 'networkidle' })
  expect((await desktop.locator('h1').first().textContent()).length > 0, 'no heading')
  expect(await desktop.locator('a[href="/"]').count() > 0, 'no way home')
})

await test('phone: menu opens and back-to-top appears on a long page', async () => {
  await phone.goto(`${base}/dogodki`, { waitUntil: 'networkidle' })
  await phone.evaluate(() => window.scrollTo(0, 4000))
  await phone.waitForTimeout(400)
  expect(await phone.locator('.to-top').count() === 1, 'no back-to-top button')
  await phone.evaluate(() => window.scrollTo(0, 0))
  await phone.locator('button[aria-controls="mobile-menu"], .menu-btn').first().click()
  await phone.waitForTimeout(300)
  expect(await phone.locator('#mobile-nav a', { hasText: 'Kontakt' }).first().isVisible(), 'menu links not visible')
})

await test('phone: no page is wider than the screen', async () => {
  for (const path of ['/', '/dogodki', '/clanstvo', '/o-nas', '/sodeluj', '/pisarna', '/kontakt', '/novice']) {
    await phone.goto(`${base}${path}`, { waitUntil: 'networkidle' })
    const over = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(over <= 0, `${path} is ${over}px too wide`)
  }
})

// Accessibility: no serious or critical axe violations on the main pages.
for (const path of ['/', '/dogodki', '/projekti', '/iskanje', '/dogodek/benjamin-king', '/dogodek/after-2026', '/projekti/medgeneracijska-pomoc/kviz', '/clanstvo', '/o-nas', '/sodeluj', '/pisarna', '/kontakt', '/novice']) {
  await test(`axe ${path}`, async () => {
    await desktop.goto(`${base}${path}`, { waitUntil: 'networkidle' })
    await desktop.addScriptTag({ content: axeSource })
    const v = await desktop.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations)
    const bad = v.filter((x) => x.impact === 'serious' || x.impact === 'critical')
    expect(bad.length === 0, bad.map((x) => `${x.id} (${x.nodes.length})`).join(', '))
  })
}

await test('no JavaScript errors on any page visited', async () => {
  expect(errors.length === 0, errors.join(' | '))
})

await browser.close()
console.log(results.join('\n'))
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(`\n${results.length - failed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
