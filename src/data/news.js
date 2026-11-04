// Objave. Najnovejše na vrhu. `source` vodi na izvirno objavo na obstoječi strani.

export const news = [
  {
    slug: 'ctrl-create-natecaj',
    title: 'CTRL+CREATE: ustvari novo spletno podobo KMŠ',
    date: '2026-11-02',
    category: 'Natečaj',
    excerpt: 'Nena rabiš bit genij, da nardiš kaj genialnega. Zasnuj prototip nove spletne strani kluba in osvoji 500 €.',
    body: [
      'Kako bi bila spletna stran Kluba mariborskih študentov bolj pregledna, privlačna in uporabna za mlade? Na natečaju CTRL+CREATE iščemo tvojo idejo – v obliki delujočega spletnega prototipa.',
      'Predznanje programiranja ni potrebno, uporaba orodij umetne inteligence je dovoljena in dobrodošla. Šteje ideja, premišljena uporabniška izkušnja in to, da znaš rešitev predstaviti.',
      'V ponedeljek, 30. novembra, od 16:00 do 20:00 bo v Pisarni na Vetrinjski 30 praktična delavnica z mentorjem Blendorjem Sefajem. Udeležba ni pogoj za sodelovanje.',
      'Rok za oddajo je 14. december 2026. Oddaš prototip, kratek opis ideje (150–300 besed) in seznam uporabljenih orodij. Komisijo sestavljajo predsednik in podpredsednik KMŠ ter dva IT strokovnjaka, rezultati bodo predvidoma objavljeni 21. decembra.',
      'Vprašanja pošlji na zala.gluk@klub-kms.si.',
    ],
  },
  {
    slug: 'razpis-volitve-organi-2026',
    title: 'Razpis za volitve v organe Kluba mariborskih študentov – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Klub razpisuje volitve v upravni odbor, nadzorno komisijo in častno razsodišče.',
    body: [
      'Klub mariborskih študentov razpisuje volitve v organe društva. Kandidirajo lahko redni člani kluba.',
      'Pogoji, roki in obrazci so objavljeni v celotnem razpisu.',
    ],
    source: 'https://www.klub-kms.si/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2-2-2/',
  },
  {
    slug: 'razpis-svetnik-sols-2026',
    title: 'Razpis za volitve svetnika Sveta ŠOLS – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Iščemo kandidate za svetnika KMŠ v Svetu ŠOLS.',
    body: ['Pogoji, roki in obrazci so objavljeni v celotnem razpisu.'],
    source: 'https://www.klub-kms.si/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2-2/',
  },
  {
    slug: 'razpis-svetnik-skis-2026',
    title: 'Razpis za volitve svetnika Zveze ŠKIS – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Iščemo kandidate za svetnika KMŠ v Zvezi ŠKIS.',
    body: ['Pogoji, roki in obrazci so objavljeni v celotnem razpisu.'],
    source: 'https://www.klub-kms.si/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2/',
  },
  {
    slug: 'vabilo-3-skupscina-2026',
    title: 'Vabilo na 3. redno skupščino Kluba mariborskih študentov v letu 2026',
    date: '2026-09-04',
    category: 'Skupščina',
    author: 'Anja Hojsak',
    excerpt: 'Skupščina je najvišji organ kluba – sestavljajo jo vsi redni člani.',
    body: [
      'Vabimo vse redne člane na 3. redno skupščino kluba v letu 2026. Skupščina je najvišji organ društva in voli ostale organe.',
      'Dnevni red in gradivo sta objavljena v celotnem vabilu.',
    ],
    source: 'https://www.klub-kms.si/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026/',
  },
]

export const newsCategories = ['Vse', ...new Set(news.map((n) => n.category))]

export function findArticle(slug) {
  return news.find((n) => n.slug === slug)
}
