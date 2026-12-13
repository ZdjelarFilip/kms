// Objave. Najnovejše na vrhu.
// `lead` je uvodni odstavek, `key` datum, ki ga bralec išče (pokaže se v rdeči kartici z odštevanjem;
// vrstica podatkov z istim imenom se zato skrije), `facts` ostali ključni podatki (datumi, roki, kraj),
// `body` so odstavki, { h } podnaslovi in { list } seznami (e-naslovi v besedilu postanejo povezave),
// `links` neposredne povezave na dokumente in obrazce. Vir: objave na klub-kms.si/novice.

export const news = [
  {
    slug: 'razpis-volitve-organi-december-2026',
    title: 'Razpis za volitve v organe Kluba mariborskih študentov – december 2026',
    date: '2026-12-05',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Volimo člane upravnega odbora, nadzorne komisije in dva člana častnega razsodišča. Volitve bodo na 4. redni skupščini 19. decembra.',
    lead: 'Upravni odbor KMŠ razpisuje volitve v upravni odbor, nadzorno komisijo in častno razsodišče. Kandidira lahko vsak član kluba, volitve pa bodo na 4. redni skupščini.',
    key: { label: 'Volitve', date: '2026-12-19', title: 'Volitve na 4. redni skupščini', detail: 'Sobota ob 16.00, Vetrinjska ulica 30' },
    facts: [
      { label: 'Volimo', value: 'Člane upravnega odbora in nadzorne komisije ter dva člana častnega razsodišča' },
      { label: 'Rok za kandidature', value: '5. december 2026 (prispele na naslov kluba)' },
      { label: 'Volitve', value: 'Sobota, 19. december 2026, ob 16.00, Vetrinjska ulica 30' },
    ],
    body: [
      { h: 'Kdo lahko kandidira' },
      'Vsak član Kluba mariborskih študentov. Za vsak organ oddaš ločeno kandidaturo.',
      { h: 'Kaj mora vsebovati kandidatura' },
      { list: ['ime in priimek,', 'naslov stalnega prebivališča,', 'datum in kraj rojstva,', 'potrdilo o vpisu,', 'kratek življenjepis,', 'kratko vizijo razvoja kluba.'] },
      { h: 'Kako jo oddaš' },
      'Kandidaturo pošlješ priporočeno po pošti na naslov Klub mariborskih študentov, Vetrinjska ulica 30, 2000 Maribor, s pripisom »Ne odpiraj – za volilno komisijo«. Uporabi standardizirani obrazec, ki je priložen spodaj.',
      { h: 'Pravila' },
      'Razpis je upravni odbor sprejel na 12. redni seji 1. decembra 2026 (sklep št. 3), na podlagi 53., 75. in 76. člena statuta.',
      'Statut in volilni pravilnik si lahko ogledaš v Pisarni med uradnimi urami (ponedeljek–četrtek 7.00–14.00, petek 6.00–12.00), izven njih pa po dogovoru na 040 985 088. Vprašanja pošlji na info@klub-kms.si.',
    ],
    links: [{ label: 'Obrazec za kandidaturo (Word)', url: 'https://www.klub-kms.si/wp-content/uploads/2026/09/Obrazec-2023-KMS%CC%8C-2.docx' }, { label: 'Volilni pravilnik KMŠ (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2020/11/Volilni-Pravilnik-KMS%CC%8C-2020-PDF.pdf' }, { label: 'Statut društva (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2021/02/Statut-Klub-mariborskih-s%CC%8Ctudentov.pdf' }],
  },
  {
    slug: 'ctrl-create-natecaj',
    title: 'CTRL+CREATE: ustvari novo spletno podobo KMŠ',
    date: '2026-11-02',
    category: 'Natečaj',
    excerpt: 'Nena rabiš bit genij, da nardiš kaj genialnega. Zasnuj prototip nove spletne strani kluba in osvoji 500 €.',
    lead: 'Kako bi bila spletna stran Kluba mariborskih študentov bolj pregledna, privlačna in uporabna za mlade? Na natečaju CTRL+CREATE iščemo tvojo idejo v obliki delujočega spletnega prototipa.',
    key: { label: 'Rok za oddajo', date: '2026-12-14', title: 'Rok za oddajo prototipa', detail: 'Ponedeljek · prototip, opis ideje in seznam orodij' },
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
      { h: 'Ocenjevanje' },
      'Komisijo sestavljajo predsednik in podpredsednik KMŠ ter dva IT strokovnjaka. Rezultati bodo predvidoma objavljeni 21. decembra.',
      'Vprašanja pošlji na zala.gluk@klub-kms.si.',
    ],
  },
  {
    slug: 'razpis-volitve-organi-2026',
    title: 'Razpis za volitve v organe Kluba mariborskih študentov – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Volimo podpredsednika in dva člana upravnega odbora. Volitve bodo na 3. redni skupščini 26. septembra.',
    lead: 'Upravni odbor KMŠ razpisuje volitve za podpredsednika in dva člana upravnega odbora. Kandidira lahko vsak član kluba, volitve pa bodo na 3. redni skupščini.',
    key: { label: 'Volitve', date: '2026-09-26', title: 'Volitve na 3. redni skupščini', detail: 'Sobota ob 16.00, Vetrinjska ulica 30' },
    facts: [
      { label: 'Volimo', value: 'Podpredsednika in dva člana upravnega odbora' },
      { label: 'Rok za kandidature', value: '12. september 2026 (prispele na naslov kluba)' },
      { label: 'Volitve', value: 'Sobota, 26. september 2026, ob 16.00, Vetrinjska ulica 30' },
    ],
    body: [
      { h: 'Kdo lahko kandidira' },
      'Vsak član Kluba mariborskih študentov.',
      { h: 'Kaj mora vsebovati kandidatura' },
      { list: ['ime in priimek,', 'naslov stalnega prebivališča,', 'datum in kraj rojstva,', 'potrdilo o vpisu,', 'kratek življenjepis,', 'kratko vizijo razvoja kluba.'] },
      { h: 'Kako jo oddaš' },
      'Kandidaturo pošlješ priporočeno po pošti na naslov Klub mariborskih študentov, Vetrinjska ulica 30, 2000 Maribor, s pripisom »Ne odpiraj – za volilno komisijo«. Uporabi standardizirani obrazec, ki je priložen spodaj.',
      { h: 'Pravila' },
      'Razpis je upravni odbor sprejel na 9. redni seji 3. septembra 2026 (sklep št. 7), na podlagi 53., 75. in 76. člena statuta.',
      'Statut in volilni pravilnik si lahko ogledaš v Pisarni med uradnimi urami (ponedeljek–četrtek 7.00–14.00, petek 6.00–12.00), izven njih pa po dogovoru na 040 985 088. Vprašanja pošlji na info@klub-kms.si.',
    ],
    links: [{ label: 'Obrazec za kandidaturo (Word)', url: 'https://www.klub-kms.si/wp-content/uploads/2026/09/Obrazec-2023-KMS%CC%8C-2.docx' }, { label: 'Volilni pravilnik KMŠ (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2020/11/Volilni-Pravilnik-KMS%CC%8C-2020-PDF.pdf' }, { label: 'Statut društva (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2021/02/Statut-Klub-mariborskih-s%CC%8Ctudentov.pdf' }],
  },
  {
    slug: 'razpis-svetnik-sols-2026',
    title: 'Razpis za volitve svetnika Sveta ŠOLS – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Iščemo kandidate za svetnika KMŠ v Svetu ŠOLS. Volitve bodo na 3. redni skupščini 26. septembra.',
    lead: 'KMŠ voli svojega svetnika v Svetu ŠOLS, kjer se srečujejo predstavniki lokalnih študentskih klubov iz vse Slovenije. Kandidira lahko vsak član kluba s statusom študenta.',
    key: { label: 'Volitve', date: '2026-09-26', title: 'Volitve na 3. redni skupščini', detail: 'Sobota ob 16.00, Vetrinjska ulica 30' },
    facts: [
      { label: 'Volimo', value: 'Svetnika KMŠ v Svetu ŠOLS' },
      { label: 'Rok za kandidature', value: '12. september 2026 (prispele na naslov kluba)' },
      { label: 'Volitve', value: 'Sobota, 26. september 2026, ob 16.00, Vetrinjska ulica 30' },
    ],
    body: [
      { h: 'Kdo lahko kandidira' },
      { list: ['član Kluba mariborskih študentov,', 's statusom študenta,', 'ki ni član izvršnega organa politične stranke ali njenega podmladka (to potrdiš s podpisano izjavo).'] },
      { h: 'Kaj mora vsebovati kandidatura' },
      { list: ['ime in priimek ter rojstne podatke,', 'naslov stalnega prebivališča,', 'telefonsko številko in e-naslov,', 'letnik in smer študija,', 'potrdilo o statusu študenta,', 'podpisano izjavo o nečlanstvu v organih politične stranke,', 'lastnoročni podpis.'] },
      { h: 'Kako jo oddaš' },
      'Kandidaturo pošlješ priporočeno po pošti na naslov Klub mariborskih študentov, Vetrinjska ulica 30, 2000 Maribor, s pripisom »Ne odpiraj – za volilno komisijo«. Uporabi standardizirani obrazec, ki je priložen spodaj.',
      { h: 'Pravila' },
      'Volitve so na dnevnem redu 3. redne skupščine. Razpis je upravni odbor sprejel na 9. redni seji 3. septembra 2026 (sklep št. 7).',
      'Statut in volilni pravilnik si lahko ogledaš v Pisarni med uradnimi urami (ponedeljek–četrtek 7.00–14.00, petek 6.00–12.00), izven njih pa po dogovoru na 040 985 088. Vprašanja pošlji na info@klub-kms.si.',
    ],
    links: [{ label: 'Obrazec za kandidaturo (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2020/11/Kandidatura_svetnik-Sveta-Zveze-S%CC%8CKIS20-1.pdf' }, { label: 'Volilni pravilnik za svetnike Sveta ŠOLS (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2024/01/Volilni-pravilnik-za-volitve-svetnikov-Sveta-SOLS.pdf' }],
  },
  {
    slug: 'razpis-svetnik-skis-2026',
    title: 'Razpis za volitve svetnika Zveze ŠKIS – september 2026',
    date: '2026-09-04',
    category: 'Razpis',
    author: 'Anja Hojsak',
    excerpt: 'Iščemo kandidate za svetnika KMŠ v Zvezi ŠKIS. Volitve bodo na 3. redni skupščini 26. septembra.',
    lead: 'KMŠ voli svojega svetnika v Zvezi ŠKIS, zvezi študentskih klubov Slovenije. Kandidira lahko vsak član kluba s statusom študenta.',
    key: { label: 'Volitve', date: '2026-09-26', title: 'Volitve na 3. redni skupščini', detail: 'Sobota ob 16.00, Vetrinjska ulica 30' },
    facts: [
      { label: 'Volimo', value: 'Svetnika KMŠ v Zvezi ŠKIS' },
      { label: 'Rok za kandidature', value: '12. september 2026 (prispele na naslov kluba)' },
      { label: 'Volitve', value: 'Sobota, 26. september 2026, ob 16.00, Vetrinjska ulica 30' },
    ],
    body: [
      { h: 'Kdo lahko kandidira' },
      { list: ['član Kluba mariborskih študentov,', 's statusom študenta,', 'ki ni član izvršnega organa politične stranke ali njenega podmladka (to potrdiš s podpisano izjavo).'] },
      { h: 'Kaj mora vsebovati kandidatura' },
      { list: ['ime in priimek ter rojstne podatke,', 'naslov stalnega prebivališča,', 'telefonsko številko in e-naslov,', 'letnik in smer študija,', 'potrdilo o statusu študenta,', 'podpisano izjavo o nečlanstvu v organih politične stranke,', 'lastnoročni podpis.'] },
      { h: 'Kako jo oddaš' },
      'Kandidaturo pošlješ priporočeno po pošti na naslov Klub mariborskih študentov, Vetrinjska ulica 30, 2000 Maribor, s pripisom »Ne odpiraj – za volilno komisijo«. Uporabi standardizirani obrazec, ki je priložen spodaj.',
      { h: 'Pravila' },
      'Volitve so na dnevnem redu 3. redne skupščine. Razpis je upravni odbor sprejel na 9. redni seji 3. septembra 2026 (sklep št. 7).',
      'Statut in volilni pravilnik si lahko ogledaš v Pisarni med uradnimi urami (ponedeljek–četrtek 7.00–14.00, petek 6.00–12.00), izven njih pa po dogovoru na 040 985 088. Vprašanja pošlji na info@klub-kms.si.',
    ],
    links: [{ label: 'Obrazec za kandidaturo (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2020/11/Kandidatura_svetnik-Sveta-Zveze-S%CC%8CKIS20-1.pdf' }],
  },
  {
    slug: 'vabilo-3-skupscina-2026',
    title: 'Vabilo na 3. redno skupščino Kluba mariborskih študentov v letu 2026',
    date: '2026-09-04',
    category: 'Skupščina',
    author: 'Anja Hojsak',
    excerpt: 'Skupščina je najvišji organ kluba. Sestavljajo jo vsi redni člani. Tokrat volimo tudi svetnika Zveze ŠKIS, svetnika Sveta ŠOLS in organe kluba.',
    lead: 'Upravni odbor vabi vse redne člane na 3. redno skupščino kluba v letu 2026. Skupščina je najvišji organ društva: sestavljajo jo vsi redni člani in voli ostale organe.',
    key: { label: 'Kdaj', date: '2026-09-26', title: '3. redna skupščina', detail: 'Sobota ob 16.00' },
    facts: [
      { label: 'Kdaj', value: 'Sobota, 26. september 2026, ob 16.00' },
      { label: 'Kje', value: 'Vetrinjska ulica 30, Maribor' },
      { label: 'Kdo', value: 'Vsi redni člani kluba' },
    ],
    body: [
      { h: 'Predlagani dnevni red' },
      { list: [
        'Otvoritev skupščine, izvolitev delovnega predsedstva in potrditev dnevnega reda',
        'Potrditev zapisnika 2. redne skupščine v letu 2026',
        'Volitve svetnika Zveze ŠKIS: poročilo volilne komisije, predstavitev kandidatov, vprašanja volivcev, volitve in razglasitev rezultatov',
        'Volitve svetnika Sveta ŠOLS, po enakem vrstnem redu',
        'Volitve v organe KMŠ in razglasitev rezultatov',
        'Imenovanje častnih članov',
        'Razno',
      ] },
      'Vabilo je podpisal predsednik Urban Kavkler, upravni odbor pa ga je sprejel na 9. redni seji 3. septembra 2026 (sklep št. 7).',
      'Gradivo in dnevni red dobiš v Pisarni, vprašanja pa pošlji na info@klub-kms.si.',
    ],
    links: [{ label: 'Statut društva (PDF)', url: 'https://www.klub-kms.si/wp-content/uploads/2021/02/Statut-Klub-mariborskih-s%CC%8Ctudentov.pdf' }],
  },
]

export const newsCategories = ['Vse', ...new Set(news.map((n) => n.category))]

export function findArticle(slug) {
  return news.find((n) => n.slug === slug)
}

// The key date of a post as the page shows it: day, short month and a countdown
// (Še 6 dni, Jutri, Danes) or Končano once it has passed. Used by the archive and the article.
const MONTHS_SHORT = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec']
export function keyInfo(post, now = new Date()) {
  const k = post?.key
  if (!k) return null
  const [y, m, d] = k.date.split('-').map(Number)
  const days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000)
  const left = days < 0 ? 'Končano' : days === 0 ? 'Danes' : days === 1 ? 'Jutri' : days === 2 ? 'Še 2 dneva' : `Še ${days} dni`
  return { ...k, day: `${d}.`, month: MONTHS_SHORT[m - 1], left, past: days < 0 }
}
