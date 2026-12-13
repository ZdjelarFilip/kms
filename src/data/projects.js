// Dolgoročni projekti KMŠ. Vsebina povzeta po klub-kms.si/novice (dec. 2026).
// `post` je slug izvirne objave; besedilo in fotografije so v stories.json (assets/fetch_stories.py).
// `cover` je fotografija iz ene od objav projekta za kartico na strani Dogodki.

export const projects = [
  {
    slug: 's-kms-po-svetu',
    title: 'S KMŠ po svetu',
    years: '2020–2021',
    cover: { src: 'stories/s-kms-po-svetu-porto-1.jpg', w: 1400, h: 1050, alt: 'Razgled na rdeče strehe Porta' },
    lead: 'Člani na izmenjavah in potovanjih pišejo, kako je živeti in študirati drugje.',
    body: [
      'Člani KMŠ so delili izkušnje z izmenjav in bivanja v tujini: kako je študirati in živeti v drugem mestu.',
    ],
    entriesTitle: 'Zgodbe',
    entries: [
      { title: 'Miami, Florida', date: '2021-05-24', post: 's-kms-po-svetu-miami' },
      { title: 'Aachen, Nemčija', date: '2021-04-30', post: 's-kms-po-svetu-aachen' },
      { title: 'Porto, Portugalska', date: '2021-04-16', post: 's-kms-po-svetu-porto' },
      { title: 'Lizbona, Portugalska', date: '2021-02-26', post: 'lizbona-portugalska' },
      { title: 'Tenerife, Kanarski otoki', date: '2021-02-04', post: 'tenerife-kanarski-otoki' },
      { title: 'Pariz, Francija', date: '2021-01-12', post: 's-kms-po-svetu-pariz' },
      { title: 'Valencija, Španija', date: '2020-12-19', post: 's-kms-po-svetu-valencija' },
      { title: 'Exeter, Anglija', date: '2020-11-23', post: 's-kms-po-svetu-exeter' },
    ],
  },
  {
    slug: 'nase-tajne',
    title: 'Potuj s KMŠ: Naše tajne',
    years: '2019',
    cover: { src: 'stories/nase-tajne-otok-krf-2.jpg', w: 1000, h: 662, alt: 'Turkizen zaliv in plaža na Krfu' },
    lead: 'Skriti kotički, ki jih priporočajo naši člani.',
    body: ['Poletna serija priporočil za potovanja. Kam iti in kaj videti, iz prve roke.'],
    entriesTitle: 'Destinacije',
    entries: [
      { title: 'Libanon', date: '2019-09-12', post: 'nase-tajne-libanon' },
      { title: 'Verona', date: '2019-09-05', post: 'nase-tajne-verona' },
      { title: 'Sardinija', date: '2019-08-26', post: 'nase-tajne-sardinija' },
      { title: 'Ohridsko jezero', date: '2019-08-16', post: 'nase-tajne-ohridsko-jezero' },
      { title: 'Otok Krf', date: '2019-08-09', post: 'nase-tajne-otok-krf' },
      { title: 'Biograd na Moru', date: '2019-08-01', post: 'nase-tajne-biograd-na-moru' },
      { title: 'Lizbona', date: '2019-07-25', post: 'nase-tajne-lizbona' },
    ],
  },
  {
    slug: 'medgeneracijska-pomoc',
    title: 'Medgeneracijska (po)moč',
    years: '2021–2022',
    cover: { src: 'stories/sodelovanje-z-up-ornikom-2.jpg', w: 1000, h: 1194, alt: 'Prostovoljke s paketki presenečenja za društvo UP-ornik', pos: 'center 8%' },
    lead: 'Projekt, ki povezuje mlade in starejše v Mariboru.',
    body: [
      'Mladi so s starejšimi sodelovali v prostovoljnih aktivnostih, pisali pisma, igrali Božička in skupaj spoznavali terapevtskega psa. Projekt je podiral stereotipe o staranju, tudi s kvizom, ki ga lahko rešiš še danes.',
    ],
    entriesTitle: 'Aktivnosti',
    entries: [
      { title: 'Kviz o staranju', date: '2022-02-27', post: 'ko-leta-niso-ovira-2-2' },
      { title: 'Prostovoljne aktivnosti s starejšimi v Mariboru', date: '2022-02-27', post: 'ko-leta-niso-ovira-2' },
      { title: 'Pisma babici in dedku', date: '2022-01-20', post: 'pisma-babici-in-dedku' },
      { title: 'Utrinek pravljice in Božiček za en dan', date: '2022-01-15', post: 'utrinek-pravljice-in-bozicek-za-en-dan' },
      { title: 'Sodelovanje z UP-ornikom', date: '2021-12-28', post: 'sodelovanje-z-up-ornikom' },
      { title: 'Kosmate uhe – spoznaj terapevtskega psa', date: '2021-11-08', post: 'spoznaj-terapevtskega-psa' },
      { title: 'Ko leta niso ovira', date: '2021-04-27', post: 'ko-leta-niso-ovira' },
      { title: 'Solidarnostni projekt', date: '2021-02-13', post: 'solidarnostni-projekt' },
    ],
    cta: { label: 'Reši kviz o staranju', to: '/projekti/medgeneracijska-pomoc/kviz', note: 'Osem trditev, dve minuti' },
  },
  {
    slug: 'za-medije',
    title: 'Za medije',
    years: 'Arhiv',
    cover: { src: 'stories/kms-oder-se-seli-na-postno-2.jpg', w: 1000, h: 667, alt: 'Skupina nastopa na KMŠ ODRU na Poštni ulici' },
    lead: 'Sporočila za javnost in kontakt za novinarje.',
    body: ['Za izjave, fotografije in informacije o dogodkih piši na info@klub-kms.si ali pokliči predsednika kluba.'],
    entriesTitle: 'Sporočila za javnost',
    entries: [
      { title: 'KMŠ oder se seli na Poštno!', date: '2022-06-22', post: 'kms-oder-se-seli-na-postno' },
      { title: 'Klub mariborskih študentov ne odobrava početja Zveze ŠKIS', date: '2019-05-07', post: 'klub-mariborskih-studentov-ne-odobrava-pocetja-zveze-skis' },
      { title: 'Topla večerja in udobje tudi za brezdomce', date: '2018-12-24', post: 'topla-vecerja-in-udobje-tudi-za-brezdomce' },
      { title: 'KMŠTech gre v temačne strani spleta', date: '2018-11-15', post: 'kmstech-gre-v-temacne-strani-spleta' },
      { title: 'Pisarna praznuje eno leto', date: '2018-10-06', post: 'pisarna-praznuje-eno-leto' },
      { title: 'Severna Koreja z druge perspektive', date: '2018-09-19', post: 'severna-koreja-z-druge-perspektive' },
      { title: 'Pune ftrgane igre', date: '2018-09-11', post: 'pune-ftrgane-igre' },
      { title: 'Vzpodbuda mladim glasbenikom na Festivalu Lent', date: '2018-06-22', post: 'vzpodbuda-mladim-glasbenikom-na-festivalu-lent' },
    ],
  },
]

export function findProject(slug) {
  return projects.find((p) => p.slug === slug)
}
