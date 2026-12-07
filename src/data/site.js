// Osnovni podatki kluba. Ko se kaj spremeni, uredi samo to datoteko.

export const JOIN_URL = 'https://studentski-klubi.si/public-forms/jui1g3swbxz'

export const contact = {
  name: 'Klub mariborskih študentov',
  street: 'Vetrinjska ulica 30',
  city: '2000 Maribor',
  email: 'info@klub-kms.si',
  phone: '040 985 088',
  phoneHref: 'tel:+38640985088',
  phonePerson: 'Urban Kavkler, predsednik',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vetrinjska+ulica+30%2C+2000+Maribor',
  activistEmail: 'mai.stiglic@klub-kms.si',
}

// 1 = ponedeljek … 7 = nedelja. Ure v lokalnem času (Europe/Ljubljana).
// Ure v slovenskem zapisu (7.00), kot pri dogodkih.
export const hours = [
  { days: [1, 2, 3, 4], label: 'Ponedeljek–četrtek', long: 'Ponedeljek–četrtek', short: 'Pon–čet', open: '7.00', close: '14.00' },
  { days: [5], label: 'Petek', long: 'Petek', short: 'Pet', open: '6.00', close: '12.00' },
]

export const socials = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/klubmariborskihstudentov/' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/KlubMariborskihStudentov' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UC2d1WdMgAftMEOMJWur_iBg' },
]

export const partners = [
  { label: 'Zveza ŠKIS', url: 'https://skis-zveza.si/' },
  { label: 'ŠOS', url: 'http://www.studentska-org.si/' },
  { label: 'mjob.si', url: 'https://www.mjob.si/' },
  { label: 'Zveza ŠKVS', url: 'https://www.facebook.com/ZvezaSKVS' },
]

// Številke: člani in aktivisti s klub-kms.si; sledilci s Facebooka (9,1 tis.) in Instagrama (4,5 tis.), stanje 3. 12. 2026.
// Števec projektov (»v 2023«) je zastarel, zato ga ne prikazujemo.
// »30 let KMŠ« je na decembrskem plakatu kluba (2026).
export const stats = [
  { value: '30', label: 'let kluba' },
  // Števec s klub-kms.si; tam stoji ob »projektih v 2023«, zato je podpis previden. KMŠ naj potrdi aktualno število.
  { value: '753', label: 'članov po zadnjem štetju' },
  { value: '13.000+', label: 'sledilcev na Facebooku in Instagramu' },
]

// Vrednote v glasu kluba: vsaka s primeri, ki jih stran res pokaže (serije, projekti, Pisarna).
export const values = [
  { title: 'Povezanost', text: 'Smo iz Maribora in Pesnice, šolamo pa se po vsej Sloveniji. V Pisarni in na dogodkih se najdemo in si pomagamo.' },
  { title: 'Druženje in zabava', text: 'Ftrgatev, Cantus, Stand UP in petkovi koncerti v Pisarni. Da teden ni samo učenje.' },
  { title: 'Znanje in izkušnje', text: 'Delavnice KMŠ Kreativa, študentska svetovalnica in delo na pravih projektih, ki ostane v življenjepisu.' },
  { title: 'Solidarnost', text: 'KrofeQ za zavetišče za živali, krvodajalske akcije in Medgeneracijska (po)moč. Kjer lahko pomagamo, pomagamo.' },
  { title: 'Kreativnost', text: 'Tvoja ideja je lahko naslednji dogodek v programu. Od plakata do odra na Festivalu Lent.' },
]
