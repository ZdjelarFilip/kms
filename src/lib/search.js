// Site search: one index of events, series, news, projects and their stories, built from the same
// data files the pages use. Matching ignores case and Slovene diacritics (š = s), every word of
// the query has to appear, and a hit in the title counts more than one in the text.
import { events, past, weekly, formatDate, isPast } from '../data/events.js'
import { series } from '../data/series.js'
import { news } from '../data/news.js'
import { projects } from '../data/projects.js'

export const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

function entries() {
  const list = []
  const seen = new Set()
  for (const e of [...events, ...past]) {
    if (seen.has(e.id)) continue
    seen.add(e.id)
    list.push({
      group: isPast(e) ? 'Že bilo' : 'Dogodki',
      title: e.title,
      meta: `${formatDate(e.date)} · ${e.place}`,
      to: `/dogodek/${e.id}`,
      text: [e.category, e.text, e.place, e.price].join(' '),
      date: e.date,
    })
  }
  for (const w of weekly) list.push({ group: 'Dogodki', title: w.title, meta: `${w.when} · ${w.place}`, to: `/dogodek/${w.id}`, text: [w.category, w.text, w.place].join(' '), date: '9999' })
  for (const s of series) list.push({ group: 'Serije', title: s.title, meta: s.category, to: `/dogodki/${s.slug}`, text: [s.lead, ...(s.body || []).map((b) => (typeof b === 'string' ? b : b.h || (b.list || []).join(' ')))].join(' ') })
  for (const n of news) list.push({ group: 'Novice', title: n.title, meta: `${n.category} · ${formatDate(n.date)}`, to: `/novice/${n.slug}`, text: [n.excerpt, n.lead, ...(n.facts || []).map((f) => `${f.label} ${f.value}`)].join(' '), date: n.date })
  for (const p of projects) {
    list.push({ group: 'Projekti', title: p.title, meta: `Projekt · ${p.years}`, to: `/projekti/${p.slug}`, text: [p.lead, ...(p.body || [])].join(' ') })
    for (const e of p.entries || []) if (e.post) list.push({ group: 'Projekti', title: e.title, meta: `${p.title} · ${formatDate(e.date)}`, to: `/projekti/${p.slug}/${e.post}`, text: p.title, date: e.date })
  }
  return list.map((x) => ({ ...x, ft: fold(x.title), fx: fold(x.text) }))
}

let index
export function search(query) {
  // Longer words lose their last vowel, so »skupščina« also finds »skupščino« and »skupščini«.
  const words = fold(query).split(/[^a-z0-9]+/).filter((w) => w.length > 1).map((w) => (w.length >= 5 ? w.replace(/[aeiou]$/, '') : w))
  if (!words.length) return []
  index ||= entries()
  return index
    .map((x) => {
      let score = 0
      for (const w of words) {
        if (x.ft.includes(w)) score += x.ft.startsWith(w) || x.ft.includes(' ' + w) ? 3 : 2
        else if (x.fx.includes(w)) score += 1
        else return null
      }
      return { ...x, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || String(b.date || '').localeCompare(String(a.date || '')))
}

export const GROUPS = ['Dogodki', 'Serije', 'Novice', 'Projekti', 'Že bilo']
