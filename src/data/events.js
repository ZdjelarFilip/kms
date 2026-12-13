// Dogodki. Datumi v obliki YYYY-MM-DD. Tone: 'red' | 'paper' | 'ink' določa barvo vstopnice.
// Dogodki z datumom so preverjeni (natečajni brief). Serije nimajo objavljenih terminov –
// ko KMŠ objavi datum, dodaj vnos v `events`.
import { photos as ph } from './series.js'

// Filtri: samo vrste, ki jih program ali arhiv res imata.
export const categories = ['Vse', 'Glasba', 'Zabava', 'Kultura', 'Dobrodelnost', 'Klub']

// Barva vstopnice pove vrsto dogodka: glasba je večerna (črna), zabava rdeča,
// kultura in dobrodelnost bela. Isto pravilo kažejo pike na filtrih.
export const toneFor = (category) => ({ Glasba: 'ink', Zabava: 'red' })[category] || 'paper'

// Decembrski napovednik 2026 (plakat »Kaj se dogaja v decembru?«, Instagram KMŠ, 1. 12. 2026).
// Opisi, cene in končne ure samo iz objav organizatorjev (Instagram @klubmariborskihstudentov,
// @pisarna_, @spankmaribor, stanje 3. 12. 2026). Kjer objave še ni, ostane oznaka s plakata.
// price: vstopnina ali prijavnina, kot jo navaja objava. end: konec, če ga objava navaja.
const PISARNA = 'Pisarna, Vetrinjska 30'
export const events = [
  {
    id: 'kvackanje', title: 'Praznično kvačkanje', date: '2026-12-02', time: '17.00', end: '20.00', place: PISARNA, category: 'Kultura', series: 'kms-kreativa',
    text: 'Delavnica kvačkanja okraskov za smrečico z Julijo iz Zwirka Studia, diplomirano oblikovalko tekstilij in oblačil. Nastale so bele omele.',
    price: 'Vstopnina 5 €, plačilo v Pisarni. Mesta so omejena.',
    photos: [ph.kvackanje1, ph.kvackanje2, ph.kvackanje3], post: 'https://www.instagram.com/p/DgiUQp4CKZj/',
  },
  {
    id: 'snops', title: 'Šnops² – turnir v šnopsu', date: '2026-12-03', time: '16.00', end: '21.00', place: PISARNA, category: 'Zabava',
    text: 'Najprej igre ena na ena, nato glavni del v dvojicah. Če prideš sam, soigralca najdeš na mestu. Za zmagovalce simbolične nagrade.',
    price: 'Prijavnina 3 € za člane, 5 € za nečlane, vključena dva šilca šnopsa. Prijava samo v Pisarni.',
  },
  {
    id: 'benjamin-king', title: 'Benjamin King Trio feat. Lenart De Bock', date: '2026-12-04', time: '21.00', place: PISARNA, category: 'Glasba', series: 'jazz-veceri',
    text: 'Benjamin King (klavir), Eren Kutlu (bas) in Bruno Domniter (bobni) z belgijsko-slovenskim saksofonistom Lenartom De Bockom. Avtorske skladbe Dukea Pearsona, Johna Hicksa, Sama Jonesa in Rona Carterja.',
    photos: [ph.king1, ph.king2, ph.king3], post: 'https://www.instagram.com/p/Dgm9h37hPLz/',
  },
  {
    id: 'sophy', title: 'Sophy & The Engineers', date: '2026-12-11', time: '21.00', place: PISARNA, category: 'Glasba', series: 'koncerti-v-pisarni',
    text: 'Petkov koncert. Zasedbo vodi Sophy, mlada avtorica, ki je leta 2024 izdala prvenec Che ratta, pred kratkim pa še skladbo Despret: mešanica jazza, popa in rocka. Z njo igrajo Blaž Avsenik (klaviature), Nejc Kunej (bas), Eva Ipavec (spremljevalni vokal), Maks Koren (bobni), Anže Kos (kitara) in Nino Fleischman (saksofon).',
  },
  // Opisi za Lamar Belina, Pub kviz in Mario Kart niso iz objave organizatorja: povedo le, kaj dogodek je, brez cen, nagrad in pravil.
  // Zamenjaj jih, ko KMŠ ali Pisarna objavi podrobnosti.
  {
    id: 'lamar-belina', title: 'Lamar Belina', date: '2026-12-12', time: '21.00', place: PISARNA, category: 'Glasba', series: 'koncerti-v-pisarni',
    text: 'Sobotni špil v Pisarni: Lamar Belina v živo na malem odru. Pridi na pijačo in poslušat.',
  },
  {
    id: 'pub-kviz', title: 'Pub kviz', date: '2026-12-15', time: '18.00', place: PISARNA, category: 'Zabava',
    text: 'Zberi ekipo in preveri, kdo za mizo res kaj ve. Vprašanja iz vsega malo, zmagovalcem pa slava do naslednjega kviza.',
  },
  {
    id: 'bozicna-trivia', title: 'Božična trivia', date: '2026-12-17', time: '19.00', place: PISARNA, category: 'Zabava',
    text: 'Kviz o vsem, kar spada k božiču. Ekipe imajo tri ali štiri člane, sodeluje lahko največ devet ekip, prve tri dobijo nagrade. Pridi praznično oblečen.',
    price: 'Vstop prost. Ekipe se prijavijo do 16. 12. prek obrazca, povezava je v opisu Instagram profila KMŠ.',
  },
  {
    id: 'utrinek-pravljice', title: 'Utrinek pravljice', date: '2026-12-18', time: '17.00', place: PISARNA, category: 'Dobrodelnost', series: 'dobrodelnost',
    text: 'Dobrodelni dogodek KMŠ. Na prejšnji izvedbi so izdelovali božične okraske in voščilnice ter jih podarjali v zameno za prispevke za otroka v stiski.',
  },
  {
    id: 'dzem-session', title: 'Džem session vol. 3', date: '2026-12-18', time: '20.00', place: PISARNA, category: 'Glasba', series: 'koncerti-v-pisarni',
    text: 'Odprt oder za vse, ki bi špilali, džemali ali peli. Na prejšnjem so inštrumente priskrbeli v Pisarni. Lahko prideš tudi samo poslušat.',
  },
  // Datum, ura in kraj iz razpisa za volitve (sklep upravnega odbora, novica 5. 12. 2026).
  {
    id: 'skupscina-december-2026', title: '4. redna skupščina KMŠ', date: '2026-12-19', time: '16.00', place: 'Vetrinjska ulica 30', category: 'Klub',
    text: 'Skupščino sestavljajo vsi redni člani kluba. Na tej volijo člane upravnega odbora in nadzorne komisije ter dva člana častnega razsodišča.',
    price: 'Za vse redne člane kluba.', priceLabel: 'Udeležba',
    news: { to: '/novice/razpis-volitve-organi-december-2026', label: 'Razpis za volitve' },
  },
  {
    id: 'blefiraj', title: 'Blefiraj za dnar', date: '2026-12-22', time: '17.00', end: '20.00', place: PISARNA, category: 'Zabava',
    text: 'Pokerski večer v Pisarni. Za denar se ne igra, najboljši pa domov odnesejo nagrade. Pripelji tudi kolege, ki pokra še ne znajo. Mest je 24.',
    price: '3 € za člane, 5 € za nečlane. Karte so vsak dan v Pisarni med 7.00 in 14.00, na dan dogodka pa, če jih še kaj ostane. Povezava do prijave je v opisu Instagram profila KMŠ.',
  },
  {
    id: 'mario-kart', title: 'Mario Kart turnir', date: '2026-12-23', time: '20.00', place: PISARNA, category: 'Zabava',
    text: 'Bananice, želve in zadnji krog, ki odloči vse. Pridi tekmovat ali pa samo navijat s kavča.',
  },
  {
    id: 'spank-xxx', title: 'KMŠ & Spank XXX / Rotormotor', date: '2026-12-26', time: '20.00', place: 'Spank, Ulica heroja Tomšiča 9', category: 'Glasba',
    text: 'Spank Maribor praznuje 30 let. Snowboard in freeski rail jam s cash for tricks se začne ob 17.00, zvečer afterparty z Rotor Motor. KMŠ je med partnerji.',
    price: 'Vstopnice so v prodaji prek Spank Maribor.',
  },
]

// Pretekli dogodki 2026 (vir: Facebook in Instagram KMŠ, stanje 7. 12. 2026).
// Pisarna: Instagram @pisarna_ (#pisarniškipetek, #jazzvpisarni, #sobotnišpil).
export const past = [
  {
    id: 'dzem-session-vol-2', title: 'Džem session vol. 2', date: '2026-11-27', time: '20.00', place: 'Pisarna, Vetrinjska 30', category: 'Glasba', series: 'koncerti-v-pisarni',
    text: 'Odprt oder za vse, ki so želeli špilati, džemati ali peti. Inštrumente so priskrbeli v Pisarni.',
    photos: [ph.dzem1, ph.dzem2, ph.dzem3], post: 'https://www.instagram.com/p/DgS-U3VwHAG/',
  },
  {
    id: 'anomalo', title: 'Anomalo', date: '2026-11-21', time: '21.00', place: 'Pisarna, Vetrinjska 30', category: 'Glasba', series: 'koncerti-v-pisarni',
    text: 'Sanja, Teodor, Jure, Marko in Gašper: peterica, ki pop prepleta s synthi, elektronskimi ritmi in atmosferično kitaro.',
    photos: [ph.anomalo], post: 'https://www.instagram.com/p/DgDSL9xQZIc/',
  },
  {
    id: 'after-2026', title: 'aFTeR 2026 | SK8 contest', date: '2026-11-20', time: '18.00', end: '4.00', place: 'Štuk', category: 'Zabava',
    text: 'Najprej SK8 contest, nato aFTeR do štirih zjutraj s 360° DJ seti: Zidane, Rotor Motor ter Minjas × Ajsi.',
    price: 'Karta za aFTeR 10 €, za člane KMŠ 8 € v Pisarni.',
    photos: [ph.sk8b, ph.sk8a], post: 'https://www.instagram.com/p/DgDTN1fCJMX/',
  },
  { id: 'kms-furez-na-stuku-2026', title: 'KMŠ Furež na Štuku', date: '2026-11-17', place: 'Štuk', category: 'Zabava' },
  {
    id: 'rene-grajfoner', title: 'Rene Grajfoner brings fellowship', date: '2026-11-14', place: 'Pisarna, Vetrinjska 30', category: 'Glasba', series: 'jazz-veceri',
    text: 'Mednarodna peterica z avtorskimi komadi, ki jazz prepletajo s progresivnimi in eksperimentalnimi elementi.',
    photos: [ph.jazzSax, ph.jazzCrowd], post: 'https://www.instagram.com/p/DfwwmJ5EWF4/',
  },
  {
    id: 'dmb-projekt', title: 'DmB Projekt', date: '2026-11-13', time: '21.00', place: 'Pisarna, Vetrinjska 30', category: 'Glasba', series: 'koncerti-v-pisarni',
    text: 'Vitja in Timotej mešata elektroniko z živimi bobni in kitaro, svoje komade pa s hiti, ki si jih že skoraj pozabil.',
  },
  { id: 'gusar-party-2026', title: 'Gusar party na Štuku', date: '2026-10-22', place: 'Štuk', category: 'Zabava' },
  { id: 'samo-bedak-kima', title: 'Samo bedak kima – skejt, čevapi & rap', date: '2026-10-17', place: 'Ulica Pohorskega odreda 15', category: 'Glasba' },
  { id: 'studentska-menjalnica-2026', title: 'Študentska menjalnica', date: '2026-10-06', place: 'Pisarna, Vetrinjska 30', category: 'Dobrodelnost' },
  { id: 'otvoritev-pisarne-2026', title: 'Otvoritev Pisarne z Lovro Mori Jazz Quintet', date: '2026-09-18', place: 'Pisarna, Vetrinjska 30', category: 'Glasba', series: 'jazz-veceri' },
  { id: 'kms-oder-2026', title: 'KMŠ oder', date: '2026-06-27', place: 'Glavni trg', category: 'Glasba', series: 'kms-oder' },
  { id: 'pune-ftrgan-splav-2026', title: 'Pune ftrgan splav', date: '2026-06-12', place: 'Lent', category: 'Zabava' },
]

export const weekly = [
  {
    id: 'koncerti-v-pisarni',
    title: 'Koncert v Pisarni',
    weekday: 5,
    when: 'Vsak petek',
    place: 'Pisarna, Vetrinjska 30',
    category: 'Glasba',
    text: 'Mladi glasbeniki na malem odru v Pisarni.',
    series: 'koncerti-v-pisarni',
  },
]

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec']
const WEEKDAYS = ['ned', 'pon', 'tor', 'sre', 'čet', 'pet', 'sob']

export function dateParts(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return { day: String(d), month: MONTHS[m - 1], weekday: WEEKDAYS[date.getDay()], year: y, rel: relativeDay(iso) }
}

const DAY = 86400000
const isoToDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d) }
function startOfToday() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()) }

// »danes« / »jutri« for the next two days, otherwise null.
export function relativeDay(iso) {
  const diff = Math.round((isoToDate(iso) - startOfToday()) / DAY)
  return diff === 0 ? 'danes' : diff === 1 ? 'jutri' : null
}

// Groups upcoming events by week (weeks start on Monday): this week, next week, later.
export function byWeek(list) {
  const today = startOfToday()
  const monday = new Date(today.getTime() - ((today.getDay() + 6) % 7) * DAY)
  const nextMonday = new Date(monday.getTime() + 7 * DAY)
  const afterNext = new Date(monday.getTime() + 14 * DAY)
  const groups = [
    { id: 'ta-teden', label: 'Ta teden', items: [] },
    { id: 'naslednji-teden', label: 'Naslednji teden', items: [] },
    { id: 'pozneje', label: 'Pozneje', items: [] },
  ]
  for (const e of list) {
    const d = isoToDate(e.date)
    groups[d < nextMonday ? 0 : d < afterNext ? 1 : 2].items.push(e)
  }
  return groups.filter((g) => g.items.length)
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
  const fromProgramme = events.filter((e) => e.date < today)
  return [...fromProgramme, ...past].sort((a, b) => b.date.localeCompare(a.date))
}

// En dogodek po id-ju: iz napovednika, iz arhiva ali tedenska stalnica z naslednjim terminom.
export function findEvent(id) {
  const one = events.find((e) => e.id === id) || past.find((e) => e.id === id)
  if (one) return one
  const w = weekly.find((e) => e.id === id)
  return w ? { ...w, date: nextWeekday(w.weekday), time: w.when } : null
}

export function isPast(event) {
  return event.date < todayIso()
}

// »četrtek, 3. december 2026«
export function longDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('sl-SI', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(y, m - 1, d))
}
