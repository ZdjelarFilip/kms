// Link-preview images for events: the event's ticket as on the site, 1200x630, into public/img/og.
// Run by .github/workflows/og-tickets.yml whenever the programme changes. scripts/prerender.mjs
// uses an image only if it exists, so a new event falls back to its series photo until this runs.
import { mkdirSync, readdirSync, unlinkSync } from 'node:fs'
import { chromium } from 'playwright'
import { events, toneFor, dateParts } from '../../src/data/events.js'

const out = 'public/img/og'
mkdirSync(out, { recursive: true })

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const TONES = {
  paper: { bg: '#ffffff', fg: '#1d1a16', fg2: '#574e44', perf: 'rgba(29,26,22,0.18)', stub: '#912e2e' },
  red: { bg: '#912e2e', fg: '#fdfbf7', fg2: 'rgba(253,251,247,0.8)', perf: 'rgba(253,251,247,0.4)', stub: '#fdfbf7' },
  ink: { bg: '#1d1a16', fg: '#efe9de', fg2: '#aaa398', perf: 'rgba(239,233,222,0.3)', stub: '#e7b8ad' },
}

function page(e) {
  const t = TONES[toneFor(e.category)]
  const d = dateParts(e.date)
  const size = e.title.length > 44 ? 50 : e.title.length > 28 ? 60 : 72
  const when = [e.time && (e.end ? `${e.time}–${e.end}` : e.time), e.place].filter(Boolean).join('  ·  ')
  return `<!doctype html><html lang="sl"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600&family=Instrument+Sans:wght@500;600&display=block">
<style>
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; background: #f2eee7; font-family: 'Instrument Sans', sans-serif; color: #1d1a16; }
.top { position: absolute; left: 60px; top: 44px; display: flex; align-items: center; gap: 14px; font-size: 22px; color: #574e44; }
.top b { background: #912e2e; color: #fdfbf7; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 600; font-size: 24px; padding: 6px 11px; border-radius: 9px; }
.foot { position: absolute; left: 60px; right: 60px; bottom: 40px; display: flex; justify-content: space-between; font-size: 21px; color: #6b6256; }
.ticket { position: absolute; left: 60px; top: 120px; width: 1080px; height: 400px; display: grid; grid-template-columns: 1fr 250px;
  background: ${t.bg}; color: ${t.fg}; border-radius: 34px; box-shadow: 0 2px 4px rgba(29,26,22,0.06), 0 24px 60px rgba(29,26,22,0.14);
  -webkit-mask: radial-gradient(circle at calc(100% - 250px) 0, transparent 20px, #000 20.5px) top / 100% 51% no-repeat,
                radial-gradient(circle at calc(100% - 250px) 100%, transparent 20px, #000 20.5px) bottom / 100% 51% no-repeat; }
.main { padding: 52px 48px 48px 56px; display: flex; flex-direction: column; min-width: 0; }
.cat { font-size: 24px; font-weight: 500; color: ${t.fg2}; }
h1 { margin-top: 18px; font-family: 'Bricolage Grotesque', sans-serif; font-variation-settings: 'opsz' 96; font-weight: 500; font-size: ${size}px; line-height: 1.04; letter-spacing: -0.02em;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.where { margin-top: auto; font-size: 26px; font-weight: 500; color: ${t.fg2}; }
.stub { border-left: 3px dashed ${t.perf}; display: flex; flex-direction: column; align-items: center; justify-content: center; color: ${t.stub}; }
.wd { font-size: 28px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
.day { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 600; font-size: 132px; line-height: 0.95; letter-spacing: -0.04em; }
.mon { font-size: 30px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
</style></head><body>
<div class="top"><b>KMŠ</b> Klub mariborskih študentov</div>
<div class="ticket">
  <div class="main"><p class="cat">${esc(e.category)}</p><h1>${esc(e.title)}</h1><p class="where">${esc(when)}</p></div>
  <div class="stub"><span class="wd">${esc(d.weekday)}</span><span class="day">${esc(d.day)}</span><span class="mon">${esc(d.month)}</span></div>
</div>
<div class="foot"><span>Čuj, ti! V Mariboru si.</span><span>kms-prenova.pages.dev</span></div>
</body></html>`
}

const browser = await chromium.launch()
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const keep = new Set()
for (const e of events) {
  const name = `dogodek-${e.id}.jpg`
  keep.add(name)
  await tab.setContent(page(e), { waitUntil: 'networkidle' })
  await tab.evaluate(() => document.fonts.ready)
  await tab.screenshot({ path: `${out}/${name}`, type: 'jpeg', quality: 86 })
  console.log(`rendered ${name}`)
}
await browser.close()
for (const f of readdirSync(out)) if (!keep.has(f)) { unlinkSync(`${out}/${f}`); console.log(`removed ${f}`) }
