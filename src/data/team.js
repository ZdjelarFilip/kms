// Organi društva in vodje sekcij (vir: klub-kms.si/o-nas, november 2026).

export const bodies = [
  {
    id: 'upravni-odbor',
    title: 'Upravni odbor',
    text: 'Vodi klub med skupščinami, pripravlja program in skrbi za finance.',
    members: [
      { name: 'Urban Kavkler', role: 'Predsednik', email: 'urban.kavkler@klub-kms.si' },
      { name: 'Jan Ozvaldič', role: 'Podpredsednik', email: 'jan.ozvaldic@klub-kms.si' },
      { name: 'Doroteja Plohl', role: 'Blagajničarka' },
      { name: 'Gabriela Brodnjak', role: 'Članica' },
      { name: 'Jan Kolbič', role: 'Član' },
    ],
  },
  {
    id: 'nadzorna-komisija',
    title: 'Nadzorna komisija',
    text: 'Nadzoruje delo upravnega odbora in porabo sredstev.',
    members: [
      { name: 'Mai Štiglic', role: 'Član' },
      { name: 'Katja Jarc', role: 'Članica' },
      { name: 'Lazar Marić', role: 'Član' },
    ],
  },
  {
    id: 'castno-razsodisce',
    title: 'Častno razsodišče',
    text: 'Odloča o sporih in kršitvah pravil društva.',
    members: [
      { name: 'Lara Bosnar', role: 'Predsednica' },
      { name: 'Tilen Sotlar', role: 'Član' },
      { name: 'Eva Polič', role: 'Članica' },
    ],
  },
]

export const sections = [
  { name: 'Enej Polanec', role: 'Sekcija za kulturo in izobraževanje' },
  { name: 'Eva Polič', role: 'Sekcija za socialo in zdravstvo' },
  { name: 'Doroteja Plohl', role: 'Sekcija za šport in zabavo' },
  { name: 'Zala Gluk', role: 'Dijaška sekcija' },
  { name: 'Gabriela Brodnjak', role: 'Marketing' },
  { name: 'Jan Ozvaldič', role: 'Svetnik Sveta ŠOLS in Zveze ŠKIS' },
]

// Neposredne povezave na PDF-je (vir: klub-kms.si/o-nas in knjižnica datotek kluba, dec. 2026).
// Strežnik hrani šumnike v imenih datotek razstavljene (S + strešica, %CC%8C), zato so tako zapisani tudi tu;
// zapis z enim znakom (Š, č) vrne 404. Vse povezave preverjene 8. 12. 2026 (workflow link-check).
const UP = 'https://www.klub-kms.si/wp-content/uploads/'
export const documents = [
  { title: 'Statut društva KMŠ', url: UP + '2021/02/Statut-Klub-mariborskih-s%CC%8Ctudentov.pdf' },
  { title: 'Volilni pravilnik Kluba mariborskih študentov', url: UP + '2020/11/Volilni-Pravilnik-KMS%CC%8C-2020-PDF.pdf' },
  { title: 'Volilni pravilnik o volitvah za svetnika Zveze ŠKIS', url: UP + '2021/01/Volilni_pravilnik_za_volitve_svetnikov_Sveta_Zveze_S%CC%8CKIS_2020_c%CC%8Cistopis.pdf' },
  { title: 'Volilni pravilnik o volitvah za svetnika Sveta ŠOLS', url: UP + '2024/01/Volilni-pravilnik-za-volitve-svetnikov-Sveta-SOLS.pdf' },
  { title: 'Pravilnik o izplačevanju honorarjev in povrnitvi potnih stroškov', url: UP + '2024/12/Pravilnik-o-izplac%CC%8Cilu-honorarjev-in-povrnitvi-stros%CC%8Ckov.pdf' },
  { title: 'Pravilnik o nabavi', url: UP + '2024/01/Pravilnik-o-nabavi.pdf' },
  { title: 'Pravilnik o varovanju osebnih podatkov', url: UP + '2024/12/Pravilnik-o-varovanju-osebnih-podatkov.pdf' },
  { title: 'Pravilnik o finančnem načrtu', url: UP + '2025/01/Pravilnik-o-financ%CC%8Cnem-nac%CC%8Crtu.pdf' },
  { title: 'Finančni načrt za leto 2026', url: UP + '2026/07/Financni-nacrt-2026-koncni.pdf' },
  { title: 'Pravilnik o namenski in gospodarni porabi sredstev ŠOS in njenih OO', url: UP + '2021/01/Pravilnik-o-namenski-in-gospodarni-porabi-sredstev-S%CC%8COS-in-OO-scan.pdf' },
  { title: 'Akt o izvajanju posredovanja informacij javnega značaja', url: UP + '2020/05/Akt-o-posredovanju-inforamcij-javnega-znac%CC%8Caja-2019.pdf' },
  { title: 'Katalog informacij javnega značaja', url: UP + '2026/07/Katalog-informacij-javnega-znacaja_Urban.pdf' },
  { title: 'Študentska ustava', url: UP + '2023/04/s__u-4-upb-1.pdf' },
  { title: 'Politika zasebnosti in pravna obvestila', url: UP + '2024/12/Politika-zasebnosti-in-pravna-obvestila.pdf' },
]


// Portreti z obstoječe strani (public/img/team). Kdor nima fotografije, dobi začetnice
// (tudi namesto sive silhuete, ki jo ima stara stran pri Janu Kolbiču, in namesto slike iz
// animiranega filma Rango, ki jo ima pri Urbanu Kavklerju: ni portret in ni last kluba).
const PHOTOS = {"Jan Ozvaldič": "jan-ozvaldic", "Doroteja Plohl": "doroteja-plohl", "Gabriela Brodnjak": "gabriela-brodnjak", "Enej Polanec": "enej-polanec", "Eva Polič": "eva-polic", "Zala Gluk": "zala-gluk", "Mai Štiglic": "mai-stiglic"}

export function photoFor(name) {
  const slug = PHOTOS[name]
  return slug ? `${import.meta.env.BASE_URL}img/team/${slug}.jpg` : null
}

export function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
}
