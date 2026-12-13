// Submission package: 60 s walkthrough video with captions + before/after screenshots.
// Usage: node .github/scripts/submission.mjs http://localhost:4173 out-dir
import { chromium } from 'playwright'
import fs from 'node:fs'

const base = process.argv[2] || 'http://localhost:4173'
const out = process.argv[3] || 'submission'
fs.mkdirSync(`${out}/raw`, { recursive: true })

const browser = await chromium.launch()

// ---------- Before / after screenshots ----------
async function shot(url, file, viewport, isMobile = false, scrollToText = null) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: isMobile ? 2 : 1, isMobile, locale: 'sl-SI', timezoneId: 'Europe/Ljubljana' })
  const page = await ctx.newPage()
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
  } catch (e) {
    console.log('load warning', url, e.message)
  }
  await page.waitForTimeout(2500)
  if (scrollToText) {
    // The old site's header video (Vimeo) does not load on CI runners; show the content right under it instead.
    await page.evaluate((t) => {
      const el = [...document.querySelectorAll('h1,h2,h3,h4')].find((h) => h.textContent.includes(t))
      if (el) { el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -140) }
    }, scrollToText)
    await page.waitForTimeout(4500) // let the old site's counters finish counting up
  }
  await page.screenshot({ path: file })
  await ctx.close()
}
await shot('https://www.klub-kms.si/', `${out}/raw/old-desktop.png`, { width: 1440, height: 900 }, false, 'Napovednik dogodkov')
await shot(`${base}/`, `${out}/raw/new-desktop.png`, { width: 1440, height: 900 })
await shot('https://www.klub-kms.si/', `${out}/raw/old-mobile.png`, { width: 390, height: 844 }, true)
await shot(`${base}/`, `${out}/raw/new-mobile.png`, { width: 390, height: 844 }, true)

// ---------- Walkthrough video ----------
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: `${out}/raw`, size: { width: 1280, height: 720 } },
  locale: 'sl-SI',
  timezoneId: 'Europe/Ljubljana',
})
const page = await ctx.newPage()

async function caption(text) {
  await page.evaluate((t) => {
    let el = document.getElementById('__cap')
    if (!el) {
      el = document.createElement('div')
      el.id = '__cap'
      el.style.cssText =
        'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;max-width:80%;' +
        'padding:12px 20px;border-radius:12px;background:rgba(31,27,22,.92);color:#fdfbf7;' +
        "font:500 20px/1.35 'Instrument Sans',system-ui,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25);pointer-events:none"
      document.body.appendChild(el)
    }
    el.textContent = t
  }, text)
}
async function scrollBy(px, steps = 12) {
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, px / steps)
    await page.waitForTimeout(60)
  }
}
async function go(path, text) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await caption(text)
}

await go('/', '»Čuj, ti! V Mariboru si.« – naslovnica v glasu kluba, s pravimi fotografijami')
await page.waitForTimeout(4000)
await scrollBy(450)
await caption('Ta teden v klubu: vstopnice z datumom tik pod naslovnim delom')
await page.waitForTimeout(3000)
await scrollBy(800)
await caption('Kaj delamo: serije dogodkov s fotografijami KMŠ')
await page.waitForTimeout(3000)
await scrollBy(900)
await caption('Pisarna na Vetrinjski 30 – in ali je prav zdaj odprta')
await page.waitForTimeout(3000)

await go('/dogodki', 'Program po tednih, filtri po vrsti in arhiv 2026')
await page.waitForTimeout(2500)
await page.getByRole('button', { name: 'Glasba' }).first().click()
await page.waitForTimeout(2000)
await page.getByRole('button', { name: 'Vse' }).first().click()
await page.waitForTimeout(1000)
// The button sits on the ticket here, so the punched stub is in the picture.
const cal = page.locator('button.cal').first()
await cal.evaluate((el) => el.closest('.ticket').scrollIntoView({ block: 'center', behavior: 'smooth' }))
await page.waitForTimeout(1200)
await caption('Ob »Dodaj v koledar« se vstopnica preluknja, dogodek pa gre v tvoj koledar')
await cal.click()
await page.waitForTimeout(2500)
await scrollBy(900)
await page.waitForTimeout(1500)

await go('/dogodek/blefiraj', 'Vsak dogodek ima svojo stran z vsemi podatki in vstopnino')
await page.waitForTimeout(2000)
await scrollBy(400)
await page.waitForTimeout(2000)

await go('/dogodek/after-2026', 'Pretekli dogodki s fotografijami in podpisi fotografov')
await page.waitForTimeout(1500)
await scrollBy(550)
await page.waitForTimeout(2500)

await go('/novice/razpis-volitve-organi-december-2026', 'Novice: datum, ki ga bralec išče, je na vrhu z odštevanjem')
await page.waitForTimeout(2500)
await scrollBy(450)
await page.waitForTimeout(2000)

await go('/clanstvo', 'Članstvo: pred pristopnico preveriš, ali izpolnjuješ pogoje')
await page.locator('#pogoji').scrollIntoViewIfNeeded()
await page.waitForTimeout(1200)
await page.locator('#pogoji select').selectOption('Maribor')
await page.waitForTimeout(700)
await page.locator('#pogoji label', { hasText: 'Fakulteta' }).click()
await page.waitForTimeout(3000)

await go('/projekti/medgeneracijska-pomoc/kviz', 'Kviz o staranju je zdaj na strani, z odgovori sledilcev iz leta 2021')
await page.waitForTimeout(1500)
await page.locator('.choice', { hasText: /^\s*Ne drži\s*$/ }).click()
await page.waitForTimeout(3500)

await go('/o-nas', 'O nas: upravni odbor, nadzorna komisija in častno razsodišče')
await scrollBy(650)
await page.waitForTimeout(3000)

await go('/sodeluj', 'Sodeluj: postani aktivist ali predlagaj idejo – obrazec res pošilja')
await scrollBy(700)
await page.waitForTimeout(3000)

await go('/', 'Meni za dostopnost: večja pisava, visok kontrast, podčrtane povezave')
await page.getByRole('button', { name: 'Nastavitve dostopnosti' }).click()
await page.waitForTimeout(1200)
await page.getByRole('switch', { name: 'Visok kontrast' }).click()
await page.waitForTimeout(1800)
await page.getByRole('switch', { name: 'Visok kontrast' }).click()
await page.keyboard.press('Escape')
await caption('Namestiš ga na telefon, program se odpre tudi brez povezave · kms-prenova.pages.dev')
await page.waitForTimeout(3000)

const video = page.video()
await ctx.close()
fs.renameSync(await video.path(), `${out}/raw/walkthrough.webm`)
await browser.close()
console.log('done')
