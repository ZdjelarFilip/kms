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
  { days: [1, 2, 3, 4], label: 'Ponedeljek–četrtek', long: 'Ponedeljek–četrtek', open: '7.00', close: '14.00' },
  { days: [5], label: 'Petek', long: 'Petek', open: '6.00', close: '12.00' },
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
  { value: '753', label: 'članov' },
  { value: '13.000+', label: 'sledilcev na Facebooku in Instagramu' },
]

export const values = [
  { title: 'Povezanost', text: 'Mreža mladih iz Maribora in Pesnice, ki se poznajo in si pomagajo.' },
  { title: 'Druženje in zabava', text: 'Koncerti, stand-up, gledališče in večeri, ki popestrijo teden.' },
  { title: 'Znanje in izkušnje', text: 'Predavanja, delavnice in delo na projektih, ki gre v življenjepis.' },
  { title: 'Solidarnost', text: 'Dobrodelne akcije in medgeneracijsko sodelovanje.' },
  { title: 'Kreativnost', text: 'Prostor za tvoje ideje, od plakata do celega festivala.' },
]
