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
      { name: 'Mai Štiglic', role: 'Članica' },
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

export const documents = [
  'Statut društva KMŠ',
  'Volilni pravilnik Kluba mariborskih študentov',
  'Volilni pravilnik o volitvah za svetnika Zveze ŠKIS',
  'Volilni pravilnik o volitvah za svetnika Sveta ŠOLS',
  'Pravilnik o izplačevanju honorarjev in povrnitvi potnih stroškov',
  'Pravilnik o nabavi',
  'Pravilnik o varovanju osebnih podatkov',
  'Pravilnik o finančnem načrtu',
  'Finančni načrt za leto 2026',
  'Pravilnik o namenski in gospodarni porabi sredstev ŠOS in njenih OO',
  'Akt o izvajanju posredovanja informacij javnega značaja',
  'Katalog informacij javnega značaja',
  'Študentska ustava',
  'Politika zasebnosti in pravna obvestila',
]

export const DOCUMENTS_URL = 'https://www.klub-kms.si/o-nas/#dokumenti'

export function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
}
