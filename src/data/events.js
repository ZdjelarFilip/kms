// Dogodki. Datumi v obliki YYYY-MM-DD. Tone: 'red' | 'paper' | 'ink' določa barvo vstopnice.
// Dogodki z datumom so preverjeni (natečajni brief). Serije nimajo objavljenih terminov –
// ko KMŠ objavi datum, dodaj vnos v `events`.

export const categories = ['Vse', 'Glasba', 'Izobraževanje', 'Zabava', 'Kultura', 'Dobrodelnost']

// Enkratni prihajajoči dogodki (decembrski napovednik – dopolni po plakatu z Instagrama KMŠ, 1. 12. 2026).
export const events = []

// Pretekli dogodki 2026 (vir: Facebook KMŠ, dogodki – stanje 3. 12. 2026).
export const past = [
  { title: 'aFTeR 2026 | SK8 contest', date: '2026-11-20', place: 'Štuk', category: 'Zabava' },
  { title: 'KMŠ Furež na Štuku', date: '2026-11-17', place: 'Štuk', category: 'Zabava' },
  { title: 'Gusar party na Štuku', date: '2026-10-22', place: 'Štuk', category: 'Zabava' },
  { title: 'Samo bedak kima – skejt, čevapi & rap', date: '2026-10-17', place: 'Ulica Pohorskega odreda 15', category: 'Glasba' },
  { title: 'Študentska menjalnica', date: '2026-10-06', place: 'Pisarna, Vetrinjska 30', category: 'Dobrodelnost' },
  { title: 'Otvoritev Pisarne z Lovro Mori Jazz Quintet', date: '2026-09-18', place: 'Pisarna, Vetrinjska 30', category: 'Glasba', series: 'jazz-veceri' },
  { title: 'KMŠ oder', date: '2026-06-27', place: 'Glavni trg', category: 'Glasba', series: 'kms-oder' },
  { title: 'Pune ftrgan splav', date: '2026-06-12', place: 'Lent', category: 'Zabava' },
]

export const weekly = [
  {
    id: 'torkova-predavanja',
    title: 'Torkovo predavanje v Pisarni',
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
    text: 'Mladi glasbeniki na malem odru v Pisarni.',
    series: 'koncerti-v-pisarni',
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
