// Dogodki. Datumi v obliki YYYY-MM-DD. Tone: 'red' | 'paper' | 'ink' določa barvo vstopnice.
// Dogodki z datumom so preverjeni (natečajni brief). Serije nimajo objavljenih terminov –
// ko KMŠ objavi datum, dodaj vnos v `events`.

export const categories = ['Vse', 'Glasba', 'Izobraževanje', 'Zabava', 'Kultura', 'Dobrodelnost']

export const events = [
  {
    id: 'ctrl-create-delavnica',
    title: 'Delavnica CTRL+CREATE',
    date: '2026-11-30',
    time: '16:00–20:00',
    place: 'Pisarna, Vetrinjska 30',
    category: 'Izobraževanje',
    tone: 'red',
    text: 'Mentor Blendor Sefaj pokaže, kako z AI-orodji narediš spletni prototip. Primerno tudi za začetnike.',
  },
  {
    id: 'ctrl-create-rok',
    title: 'Rok za oddajo na natečaj CTRL+CREATE',
    date: '2026-12-14',
    time: 'Zadnji dan oddaje',
    place: 'Na spletu',
    category: 'Izobraževanje',
    tone: 'paper',
    text: 'Oddaj prototip nove spletne strani KMŠ in se poteguj za 500 €.',
  },
]

export const weekly = [
  {
    id: 'torkova-predavanja',
    title: 'Torkovo predavanje',
    weekday: 2,
    when: 'Vsak torek',
    place: 'Pisarna, Vetrinjska 30',
    category: 'Izobraževanje',
    tone: 'paper',
  },
  {
    id: 'koncerti-v-pisarni',
    title: 'Koncert v Pisarni',
    weekday: 5,
    when: 'Vsak petek',
    place: 'Pisarna, Vetrinjska 30',
    category: 'Glasba',
    tone: 'ink',
    text: 'Mladi glasbeniki na odru v Pisarni.',
  },
]

export const series = [
  { title: 'Cantus', category: 'Glasba' },
  { title: 'Jazz večeri', category: 'Glasba' },
  { title: 'Koncerti v Pisarni', category: 'Glasba' },
  { title: 'Stand UP', category: 'Zabava' },
  { title: 'Ftrgatev', category: 'Zabava' },
  { title: 'KMŠ ODER', category: 'Kultura' },
  { title: 'KMŠ Kreativa', category: 'Kultura' },
  { title: 'Dobrodelnost', category: 'Dobrodelnost' },
]

export const projects = [
  {
    title: 'S KMŠ po svetu',
    text: 'Potovanja s klubom in zgodbe članov z izmenjav in poti.',
    url: 'https://www.klub-kms.si/novice/#svet',
  },
  {
    title: 'Potuj s KMŠ: Naše tajne',
    text: 'Skriti kotički, ki jih priporočajo naši člani.',
    url: 'https://www.klub-kms.si/novice/#nase-tajne',
  },
  {
    title: 'Medgeneracijska (po)moč',
    text: 'Projekt, ki povezuje mlade in starejše. Preveri se v kvizu o stereotipih.',
    url: 'https://www.klub-kms.si/kviz-stereotipi-o-starostnikih/',
    linkLabel: 'Reši kviz',
  },
  {
    title: 'Za medije',
    text: 'Sporočila za javnost in gradiva o klubu.',
    url: 'https://www.klub-kms.si/novice/#za',
  },
]

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec']
const WEEKDAYS = ['ned', 'pon', 'tor', 'sre', 'čet', 'pet', 'sob']

export function dateParts(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return { day: String(d), month: MONTHS[m - 1], weekday: WEEKDAYS[date.getDay()], year: y }
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}. ${m}. ${y}`
}

// Naslednji termin tedenskega dogodka (weekday: 1 = pon … 7 = ned).
export function nextWeekday(weekday, from = new Date()) {
  const target = weekday % 7
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const diff = (target - date.getDay() + 7) % 7
  date.setDate(date.getDate() + diff)
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function todayIso() {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// Vsi prihajajoči dogodki: enkratni + naslednji termin tedenskih, urejeno po datumu.
export function upcoming() {
  const today = todayIso()
  const oneOff = events.filter((e) => e.date >= today)
  const recurring = weekly.map((w) => ({ ...w, date: nextWeekday(w.weekday), time: w.when }))
  return [...oneOff, ...recurring].sort((a, b) => a.date.localeCompare(b.date))
}
