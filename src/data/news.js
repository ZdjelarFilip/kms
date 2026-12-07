// Objave. Najnovejše na vrhu.
// `lead` je uvodni odstavek, `facts` ključni podatki v kartici »Na kratko« (samo kjer so datumi ali številke),
// `body` so odstavki, { h } podnaslovi in { list } seznami, `contact` gumb za e-pošto,
// `links` neposredne povezave na dokumente (PDF).

export const news = [
  {
    slug: 'ctrl-create-natecaj',
    title: 'CTRL+CREATE: ustvari novo spletno podobo KMŠ',
    date: '2026-11-02',
    category: 'Natečaj',
    excerpt: 'Nena rabiš bit genij, da nardiš kaj genialnega. Zasnuj prototip nove spletne strani kluba in osvoji 500 €.',
    lead: 'Kako bi bila spletna stran Kluba mariborskih študentov bolj pregledna, privlačna in uporabna za mlade? Na natečaju CTRL+CREATE iščemo tvojo idejo v obliki delujočega spletnega prototipa.',
    facts: [
      { icon: 'calendar', label: 'Rok za oddajo', value: '14. december 2026' },
      { icon: 'award', label: 'Nagrada', value: '500 €' },
      { icon: 'users', label: 'Delavnica', value: 'Ponedeljek, 30. november, 16.00–20.00, Pisarna' },
      { icon: 'clock', label: 'Rezultati', value: 'Predvidoma 21. decembra' },
    ],
    body: [
      { h: 'Kdo lahko sodeluje' },
      'Predznanje programiranja ni potrebno, uporaba orodij umetne inteligence je dovoljena in dobrodošla. Šteje ideja, premišljena uporabniška izkušnja in to, da znaš rešitev predstaviti.',
      { h: 'Delavnica' },
      'V ponedeljek, 30. novembra, od 16.00 do 20.00 bo v Pisarni na Vetrinjski 30 praktična delavnica z mentorjem Blendorjem Sefajem. Udeležba ni pogoj za sodelovanje.',
      { h: 'Kaj oddaš' },
      { list: ['delujoč spletni prototip,', 'kratek opis ideje (150–300 besed),', 'seznam uporabljenih orodij.'] },
      'Rok za oddajo je 14. december 2026.',
      { h: 'Ocenjevanje' },
      'Komisijo sestavljajo predsednik in podpredsednik KMŠ ter dva IT strokovnjaka. Rezultati bodo predvidoma objavljeni 21. decembra.',
    ],
    contact: { email: 'zala.gluk@klub-kms.si', label: 'Pošlji vprašanje' },
  },
  {
    slug: 'razpis-volitve-organi-2026',
    title: 'Razpis za volitve v organe Kluba mariborskih študentov – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Klub razpisuje volitve v upravni odbor, nadzorno komisijo in častno razsodišče.',
    lead: 'Klub mariborskih študentov razpisuje volitve v organe društva. Kandidirajo lahko redni člani kluba.',
    body: ['Pogoji, roki in obrazci so na voljo v Pisarni in na info@klub-kms.si.'],
    contact: { email: 'info@klub-kms.si', label: 'Vprašaj za pogoje in obrazce' },
    links: [{ label: 'Volilni pravilnik KMŠ (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2020/11/Volilni-Pravilnik-KMŠ-2020-PDF.pdf' }, { label: 'Statut društva (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2021/02/Statut-Klub-mariborskih-študentov.pdf' }],
  },
  {
    slug: 'razpis-svetnik-sols-2026',
    title: 'Razpis za volitve svetnika Sveta ŠOLS – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Iščemo kandidate za svetnika KMŠ v Svetu ŠOLS.',
    lead: 'Iščemo kandidate za svetnika KMŠ v Svetu ŠOLS. Pogoji, roki in obrazci so na voljo v Pisarni in na info@klub-kms.si.',
    body: [],
    contact: { email: 'info@klub-kms.si', label: 'Vprašaj za pogoje in obrazce' },
    links: [{ label: 'Volilni pravilnik za svetnike Sveta ŠOLS (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2024/01/Volilni-pravilnik-za-volitve-svetnikov-Sveta-SOLS.pdf' }],
  },
  {
    slug: 'razpis-svetnik-skis-2026',
    title: 'Razpis za volitve svetnika Zveze ŠKIS – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Iščemo kandidate za svetnika KMŠ v Zvezi ŠKIS.',
    lead: 'Iščemo kandidate za svetnika KMŠ v Zvezi ŠKIS. Pogoji, roki in obrazci so na voljo v Pisarni in na info@klub-kms.si.',
    body: [],
    contact: { email: 'info@klub-kms.si', label: 'Vprašaj za pogoje in obrazce' },
    links: [],
  },
  {
    slug: 'vabilo-3-skupscina-2026',
    title: 'Vabilo na 3. redno skupščino Kluba mariborskih študentov v letu 2026',
    date: '2026-09-04',
    category: 'Skupščina',
    author: 'Anja Hojsak',
    excerpt: 'Skupščina je najvišji organ kluba. Sestavljajo jo vsi redni člani.',
    lead: 'Vabimo vse redne člane na 3. redno skupščino kluba v letu 2026. Skupščina je najvišji organ društva in voli ostale organe.',
    body: ['Dnevni red in gradivo dobiš v Pisarni ali na info@klub-kms.si.'],
    contact: { email: 'info@klub-kms.si', label: 'Prosi za dnevni red in gradivo' },
    links: [{ label: 'Statut društva (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2021/02/Statut-Klub-mariborskih-študentov.pdf' }],
  },
]

export const newsCategories = ['Vse', ...new Set(news.map((n) => n.category))]

export function findArticle(slug) {
  return news.find((n) => n.slug === slug)
}
