// Dolgoročni projekti KMŠ. Vsebina povzeta po klub-kms.si/novice (dec. 2026).

export const projects = [
  {
    slug: 's-kms-po-svetu',
    title: 'S KMŠ po svetu',
    years: '2020–2021',
    lead: 'Člani na izmenjavah in potovanjih pišejo, kako je živeti in študirati drugje.',
    body: [
      'Člani KMŠ so delili izkušnje z izmenjav in bivanja v tujini – kako je študirati in živeti v drugem mestu.',
    ],
    entriesTitle: 'Zgodbe',
    entries: [
      { title: 'Miami, Florida', date: '2021-05-24' },
      { title: 'Aachen, Nemčija', date: '2021-04-30' },
      { title: 'Porto, Portugalska', date: '2021-04-16' },
      { title: 'Lizbona, Portugalska', date: '2021-02-26' },
      { title: 'Tenerife, Kanarski otoki', date: '2021-02-04' },
      { title: 'Pariz, Francija', date: '2021-01-12' },
      { title: 'Valencija, Španija', date: '2020-12-19' },
      { title: 'Exeter, Anglija', date: '2020-11-23' },
    ],
  },
  {
    slug: 'nase-tajne',
    title: 'Potuj s KMŠ: Naše tajne',
    years: '2019',
    lead: 'Skriti kotički, ki jih priporočajo naši člani.',
    body: ['Poletna serija priporočil za potovanja – kam iti in kaj videti, iz prve roke.'],
    entriesTitle: 'Destinacije',
    entries: [
      { title: 'Libanon', date: '2019-09-12' },
      { title: 'Verona', date: '2019-09-05' },
      { title: 'Sardinija', date: '2019-08-26' },
      { title: 'Ohridsko jezero', date: '2019-08-16' },
      { title: 'Otok Krf', date: '2019-08-09' },
      { title: 'Biograd na Moru', date: '2019-08-01' },
      { title: 'Lizbona', date: '2019-07-25' },
    ],
  },
  {
    slug: 'medgeneracijska-pomoc',
    title: 'Medgeneracijska (po)moč',
    years: '2021–2022',
    lead: 'Projekt, ki povezuje mlade in starejše v Mariboru.',
    body: [
      'Mladi so s starejšimi sodelovali v prostovoljnih aktivnostih, pisali pisma, igrali Božička in skupaj spoznavali terapevtskega psa. Projekt je podiral stereotipe o staranju – tudi s kvizom, ki ga lahko rešiš še danes.',
    ],
    entriesTitle: 'Aktivnosti',
    entries: [
      { title: 'Kviz o staranju', date: '2022-02-27' },
      { title: 'Prostovoljne aktivnosti s starejšimi v Mariboru', date: '2022-02-27' },
      { title: 'Pisma babici in dedku', date: '2022-01-20' },
      { title: 'Utrinek pravljice in Božiček za en dan', date: '2022-01-15' },
      { title: 'Sodelovanje z UP-ornikom', date: '2021-12-28' },
      { title: 'Kosmate uhe – spoznaj terapevtskega psa', date: '2021-11-08' },
      { title: 'Ko leta niso ovira', date: '2021-04-27' },
      { title: 'Solidarnostni projekt', date: '2021-02-13' },
    ],
    cta: { label: 'Reši kviz o staranju', url: 'https://www.klub-kms.si/kviz-stereotipi-o-starostnikih/', note: 'Kviz je na obstoječi strani kluba' },
  },
  {
    slug: 'za-medije',
    title: 'Za medije',
    years: 'Arhiv',
    lead: 'Sporočila za javnost in kontakt za novinarje.',
    body: ['Za izjave, fotografije in informacije o dogodkih piši na info@klub-kms.si ali pokliči predsednika kluba.'],
    entriesTitle: 'Sporočila za javnost',
    entries: [
      { title: 'KMŠ oder se seli na Poštno!', date: '2022-06-22' },
      { title: 'Klub mariborskih študentov ne odobrava početja Zveze ŠKIS', date: '2019-05-07' },
      { title: 'Topla večerja in udobje tudi za brezdomce', date: '2018-12-24' },
      { title: 'KMŠTech gre v temačne strani spleta', date: '2018-11-15' },
      { title: 'Pisarna praznuje eno leto', date: '2018-10-06' },
      { title: 'Severna Koreja z druge perspektive', date: '2018-09-19' },
      { title: 'Pune ftrgane igre', date: '2018-09-11' },
      { title: 'Vzpodbuda mladim glasbenikom na Festivalu Lent', date: '2018-06-22' },
    ],
  },
]

export function findProject(slug) {
  return projects.find((p) => p.slug === slug)
}
