// Dogodki. Datumi v obliki YYYY-MM-DD. Tone: 'red' | 'paper' | 'ink' določa barvo vstopnice.
// Dogodki z datumom so preverjeni (natečajni brief). Serije nimajo objavljenih terminov –
// ko KMŠ objavi datum, dodaj vnos v `events`.

// Filtri: samo vrste, ki jih program ali arhiv res imata.
export const categories = ['Vse', 'Glasba', 'Zabava', 'Kultura', 'Dobrodelnost']

// Decembrski napovednik 2026 (plakat »Kaj se dogaja v decembru?«, Instagram KMŠ, 1. 12. 2026).
// Opisi so le oznake s plakata; brez izmišljenih podrobnosti.
const PISARNA = 'Pisarna, Vetrinjska 30'
export const events = [
  { id: 'kvackanje', title: 'Praznično kvačkanje', date: '2026-12-02', time: '17.00', place: PISARNA, category: 'Kultura', tone: 'paper' },
  { id: 'snops', title: 'Šnops na kvadrat (²)', date: '2026-12-03', time: '16.00', place: PISARNA, category: 'Zabava', tone: 'red' },
  { id: 'benjamin-king', title: 'Benjamin King Trio feat. Lenart de Bok', date: '2026-12-04', time: '21.00', place: PISARNA, category: 'Glasba', tone: 'ink', text: 'Jazz v Pisarni', series: 'jazz-veceri' },
  { id: 'sophy', title: 'Sophy & The Engineers', date: '2026-12-11', time: '21.00', place: PISARNA, category: 'Glasba', tone: 'ink', text: 'Petkov koncert', series: 'koncerti-v-pisarni' },
  { id: 'lamar-belina', title: 'Lamar Belina', date: '2026-12-12', time: '21.00', place: PISARNA, category: 'Glasba', tone: 'paper', text: 'Sobotni špil' },
  { id: 'pub-kviz', title: 'Pub kviz', date: '2026-12-15', time: '18.00', place: PISARNA, category: 'Zabava', tone: 'paper' },
  { id: 'bozicna-trivia', title: 'Božična trivia', date: '2026-12-17', time: '19.00', place: PISARNA, category: 'Zabava', tone: 'red' },
  { id: 'utrinek-pravljice', title: 'Utrinek pravljice', date: '2026-12-18', time: '17.00', place: PISARNA, category: 'Kultura', tone: 'paper' },
  { id: 'dzem-session', title: 'Džem session vol. 3', date: '2026-12-18', time: '20.00', place: PISARNA, category: 'Glasba', tone: 'ink' },
  { id: 'blefiraj', title: 'Blefiraj za dnar', date: '2026-12-22', time: '18.00', place: PISARNA, category: 'Zabava', tone: 'paper' },
  { id: 'mario-kart', title: 'Mario Kart turnir', date: '2026-12-23', time: '20.00', place: PISARNA, category: 'Zabava', tone: 'red' },
  { id: 'spank-xxx', title: 'KMŠ & Spank XXX / Rotormotor', date: '2026-12-26', time: '20.00', place: 'Ulica heroja Tomšiča 9', category: 'Glasba', tone: 'ink' },
]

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
  const oneOff = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  if (oneOff.length) return oneOff
  // Ko napovednik zmanjka, pokaži tedenske stalnice.
  return weekly.map((w) => ({ ...w, date: nextWeekday(w.weekday), time: w.when }))
}

// Pretekli dogodki: že minuli iz napovednika + arhiv, najnovejši najprej.
export function pastEvents() {
  const today = todayIso()
  const fromProgramme = events.filter((e) => e.date < today).map(({ title, date, place, category, series }) => ({ title, date, place, category, series }))
  return [...fromProgramme, ...past].sort((a, b) => b.date.localeCompare(a.date))
}
