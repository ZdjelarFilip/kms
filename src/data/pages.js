// Title, description and link-preview image for every page. One source for the browser tab
// (router.js) and for the prerendered HTML that link previews read (scripts/prerender.mjs).
import { events, past, weekly, findEvent, longDate } from './events.js'
import { series, findSeries } from './series.js'
import { projects, findProject } from './projects.js'
import { news, findArticle } from './news.js'

export const SITE = 'https://kms-prenova.pages.dev'
export const DEFAULT_IMAGE = { src: '/img/og.jpg', w: 1200, h: 630, alt: 'KMŠ – Čuj, ti! V Mariboru si. Fotografija polne dvorane na koncertu.' }

export const staticPages = {
  '/': { title: 'KMŠ – Klub mariborskih študentov', ogTitle: 'Čuj, ti! V Mariboru si. – KMŠ', description: 'Klub dijakov in študentov iz UE Maribor in Pesnica: Ftrgatev, KMŠ ODER, koncerti v Pisarni na Vetrinjski 30 in članstvo na enem mestu.' },
  '/dogodki': { title: 'Dogodki', description: 'Decembrski napovednik KMŠ, pretekli dogodki s fotografijami in serije od Ftrgatve do KMŠ ODRA.' },
  '/projekti': { title: 'Projekti', description: 'Projekti KMŠ: S KMŠ po svetu, Potuj s KMŠ: Naše tajne, Medgeneracijska (po)moč in Za medije, z zgodbami sodelujočih.' },
  '/novice': { title: 'Novice', description: 'Razpisi, vabila na skupščino in novice Kluba mariborskih študentov.' },
  '/o-nas': { title: 'O nas', description: 'Vrednote, upravni odbor, nadzorna komisija, častno razsodišče, sekcije in dokumenti KMŠ.' },
  '/clanstvo': { title: 'Članstvo', description: 'Kdo se lahko včlani v KMŠ, preverjanje pogojev, kako poteka včlanitev in kaj dobiš kot član. Spletna pristopnica.' },
  '/sodeluj': { title: 'Sodeluj', description: 'Postani aktivist KMŠ, predlagaj idejo za dogodek ali vprašaj študentsko svetovalnico.' },
  '/pisarna': { title: 'Pisarna', description: 'Pisarna na Vetrinjski 30: prostor za učenje in delo, kvizi, delavnice in koncerti. Odpiralni čas.', image: { src: '/img/pisarna-jazz-publika.jpg', w: 2048, h: 1536, alt: 'Pisarna polna poslušalcev na jazz večeru' } },
  '/iskanje': { title: 'Iskanje', description: 'Išči po dogodkih, serijah, novicah in projektih Kluba mariborskih študentov.' },
  '/kontakt': { title: 'Kontakt', description: 'Naslov, odpiralni čas, telefon, e-pošta in družbena omrežja Kluba mariborskih študentov.' },
  '/projekti/medgeneracijska-pomoc/kviz': { title: 'Kviz o staranju', description: 'Osem trditev o starejših in staranju iz projekta Medgeneracijska (po)moč. Preveri, katere držijo.' },
}

const clip = (text, n = 160) => {
  const t = String(text || '').replace(/\s+/g, ' ').trim()
  if (t.length <= n) return t
  const cut = t.slice(0, n - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:–-]+$/, '')}…`
}
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1)
const photo = (p) => p && { src: `/img/${p.src}`, w: p.w, h: p.h, alt: p.alt || '' }
const full = (title) => (/KMŠ$/.test(title) || title.startsWith('KMŠ – ') ? title : `${title} – KMŠ`)

// schema.org Event for search engines (dates in Ljubljana time; winter +01:00, summer +02:00).
function eventLd(e, image) {
  const at = (date, time) => {
    if (!time || !/^\d{1,2}\.\d{2}$/.test(time)) return date
    const [h, min] = time.split('.')
    const [y, m, d] = date.split('-').map(Number)
    const summer = m > 3 && m < 11
    return `${date}T${h.padStart(2, '0')}:${min}:00${summer ? '+02:00' : '+01:00'}`
  }
  let endDate
  if (e.end && e.time) {
    const next = Number(e.end.split('.')[0]) < Number(e.time.split('.')[0])
    const d = new Date(`${e.date}T12:00:00`)
    if (next) d.setDate(d.getDate() + 1)
    endDate = at(d.toISOString().slice(0, 10), e.end)
  }
  const [street, ...rest] = e.place.split(', ')
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.title,
    startDate: at(e.date, e.time),
    ...(endDate && { endDate }),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: rest.length ? street : e.place, address: { '@type': 'PostalAddress', streetAddress: rest.join(', ') || e.place, addressLocality: 'Maribor', addressCountry: 'SI' } },
    ...(e.text && { description: e.text }),
    image: [`${SITE}${image.src}`],
    organizer: { '@type': 'Organization', name: 'Klub mariborskih študentov', url: SITE },
  }
}

// `stories`: stories.json, when the caller has it (the prerender does; the browser loads it only on story pages).
// `ogImages`: names of the rendered event images in public/img/og, when known.
export function metaFor(path, { stories = null, ogImages = null } = {}) {
  const p = path.length > 1 ? path.replace(/\/$/, '') : path
  if (staticPages[p]) {
    const s = staticPages[p]
    return { title: full(s.title), ogTitle: s.ogTitle || full(s.title), description: s.description, image: s.image || DEFAULT_IMAGE }
  }

  let m
  if ((m = p.match(/^\/dogodek\/([^/]+)$/))) {
    const e = findEvent(m[1])
    if (!e) return null
    // Weekly events have no fixed date: say when they happen instead of the date at build time.
    const when = e.when ? `${e.when}, ${e.place}.` : `${cap(longDate(e.date))}${e.time ? ` ob ${e.time}` : ''}, ${e.place}.`
    const rendered = ogImages?.has(`dogodek-${e.id}.jpg`)
    const image = rendered
      ? { src: `/img/og/dogodek-${e.id}.jpg`, w: 1200, h: 630, alt: `Vstopnica: ${e.title}, ${longDate(e.date)}` }
      : photo(e.photos?.[0]) || photo(findSeries(e.series)?.image) || DEFAULT_IMAGE
    return { title: full(e.title), description: clip(`${when} ${e.text || ''}`), image, jsonLd: e.when ? null : eventLd(e, image) }
  }
  if ((m = p.match(/^\/dogodki\/([^/]+)$/))) {
    const s = findSeries(m[1])
    return s && { title: full(s.title), description: clip(`${s.lead} ${s.body?.[0] || ''}`), image: photo(s.image) }
  }
  if ((m = p.match(/^\/projekti\/([^/]+)\/([^/]+)$/))) {
    const pr = findProject(m[1])
    const entry = pr?.entries.find((e) => e.post === m[2])
    if (!entry) return null
    const story = stories?.[entry.post]
    const firstText = story?.blocks?.find((b) => b.type === 'p' && b.text.length > 60)?.text
    return {
      title: `${entry.title} – ${pr.title} – KMŠ`,
      description: clip(firstText || `${pr.title}: ${pr.lead}`),
      image: photo(story?.photos?.[0]) || DEFAULT_IMAGE,
    }
  }
  if ((m = p.match(/^\/projekti\/([^/]+)$/))) {
    const pr = findProject(m[1])
    return pr && { title: full(pr.title), description: clip(`${pr.lead} ${pr.body?.[0] || ''}`), image: DEFAULT_IMAGE }
  }
  if ((m = p.match(/^\/novice\/([^/]+)$/))) {
    const a = findArticle(m[1])
    return a && { title: full(a.title), description: clip(a.excerpt || a.body?.[0]), image: DEFAULT_IMAGE }
  }
  return null
}

// Every address the site has, for the prerender and the sitemap.
export function allPaths() {
  return [
    ...Object.keys(staticPages),
    ...[...events, ...past, ...weekly].map((e) => `/dogodek/${e.id}`),
    ...series.map((s) => `/dogodki/${s.slug}`),
    ...projects.flatMap((pr) => [`/projekti/${pr.slug}`, ...pr.entries.filter((e) => e.post).map((e) => `/projekti/${pr.slug}/${e.post}`)]),
    ...news.map((a) => `/novice/${a.slug}`),
  ]
}
