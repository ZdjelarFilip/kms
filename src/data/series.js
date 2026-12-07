// Serije dogodkov KMŠ. Vsebina povzeta po klub-kms.si/dogodki in Facebooku KMŠ (dec. 2026).
// Fotografije: public/img (vir in avtorji v public/img/SOURCES.txt; podpisi fotografov so na slikah).

export const img = (path) => `${import.meta.env.BASE_URL}img/${path}`

// Responsive WebP variants (public/img/w, made by the image-variants workflow) for photos in public/img.
export const srcset = (path) => {
  if (!/^[^/]+\.jpg$/.test(path)) return undefined
  const stem = path.replace(/\.jpg$/, '')
  return [480, 960, 1440].map((w) => `${import.meta.env.BASE_URL}img/w/${stem}-${w}.webp ${w}w`).join(', ')
}

// Fotografi novejših fotografij (podpisani v objavah KMŠ in Pisarne na Instagramu, november 2026).
export const photographers = {
  '@mg_sound_visuals': 'https://www.instagram.com/mg_sound_visuals/',
  '@larameolic_creative': 'https://www.instagram.com/larameolic_creative/',
}

// Photos from recent Instagram posts, shared by the series pages and the event pages.
export const photos = {
  dzem1: { src: 'pisarna-dzem-1.jpg', w: 1206, h: 812, alt: 'Pevec s kitaro na Džem sessionu v Pisarni', by: '@mg_sound_visuals' },
  dzem2: { src: 'pisarna-dzem-2.jpg', w: 1217, h: 812, alt: 'Pevka v krznenem klobuku in kitarist na Džem sessionu', by: '@mg_sound_visuals' },
  dzem3: { src: 'pisarna-2026.jpg', w: 1217, h: 812, alt: 'Obiskovalci na kavču v Pisarni med Džem sessionom', by: '@mg_sound_visuals' },
  anomalo: { src: 'pisarna-anomalo.jpg', w: 946, h: 632, alt: 'Zasedba Anomalo igra pred publiko v Pisarni', by: '@larameolic_creative' },
  sk8a: { src: 'after-sk8-1.jpg', w: 1218, h: 812, alt: 'Skejter v skoku na SK8 contestu na Štuku', by: '@mg_sound_visuals' },
  sk8b: { src: 'after-sk8-2.jpg', w: 1218, h: 812, alt: 'SK8 contest na Štuku pod transparentom Čuj ti, v Mariboru si', by: '@mg_sound_visuals' },
  jazzSax: { src: 'pisarna-jazz-saksofon.jpg', w: 1083, h: 812, alt: 'Saksofonist na jazz večeru v Pisarni', by: '@mg_sound_visuals' },
  jazzCrowd: { src: 'pisarna-jazz-publika.jpg', w: 1085, h: 812, alt: 'Publika na jazz večeru v Pisarni', by: '@mg_sound_visuals' },
  kvackanje1: { src: 'pisarna-kvackanje-1.jpg', w: 1083, h: 812, alt: 'Udeleženke kvačkajo za mizo z rdečo in zeleno prejo v Pisarni', by: '@mg_sound_visuals' },
  kvackanje2: { src: 'pisarna-kvackanje-2.jpg', w: 1083, h: 812, alt: 'Praznično kvačkanje v Pisarni, na zaslonu gori kamin', by: '@mg_sound_visuals' },
  kvackanje3: { src: 'pisarna-kvackanje-3.jpg', w: 1083, h: 812, alt: 'Tri udeleženke kvačkajo okraske za smrečico', by: '@mg_sound_visuals' },
  king1: { src: 'pisarna-benjamin-king-1.jpg', w: 1150, h: 812, alt: 'Benjamin King Trio z Lenartom De Bockom igra pred publiko v Pisarni', by: '@mg_sound_visuals' },
  king2: { src: 'pisarna-benjamin-king-2.jpg', w: 1150, h: 812, alt: 'Saksofonist Lenart De Bock na jazz večeru v Pisarni', by: '@mg_sound_visuals' },
  king3: { src: 'pisarna-benjamin-king-3.jpg', w: 1150, h: 812, alt: 'Kontrabasist na jazz večeru z Benjamin King Triom', by: '@mg_sound_visuals' },
}

export const series = [
  {
    slug: 'koncerti-v-pisarni',
    title: 'Koncerti v Pisarni',
    category: 'Glasba',
    image: { src: 'koncerti-pisarna.jpg', w: 1030, h: 687, alt: 'Akustični koncert mlade zasedbe v Pisarni' },
    gallery: [photos.anomalo, photos.dzem1, photos.dzem2],
    lead: 'Vsak petek zvečer mali oder v Pisarni za mlade glasbenike.',
    body: [
      'Že ko je nastajala ideja za Pisarno, smo želeli, da del njene zgodbe pišejo mladi glasbeniki. Zato ob petkih zvečer oder v Pisarni pripada tistim, ki šele začenjajo.',
      'Za izvajalce je to priložnost, da pridejo do publike, za obiskovalce pa sproščen večer z glasbo v centru mesta.',
    ],
    facts: ['Vsak petek zvečer', 'Pisarna, Vetrinjska 30'],
  },
  {
    slug: 'kms-oder',
    title: 'KMŠ ODER',
    category: 'Glasba',
    image: { src: 'oder.jpg', w: 1400, h: 933, alt: 'KMŠ ODER zvečer na Festivalu Lent' },
    gallery: [
      { src: 'oder-2.jpg', w: 1030, h: 686, alt: 'Pevka in kitaristi na KMŠ ODRU' },
      { src: 'oder-3.jpg', w: 1030, h: 686, alt: 'Polna publika pred odrom' },
    ],
    lead: 'Naš oder na Festivalu Lent. Od leta 2015 za mlade, manj znane glasbenike.',
    body: [
      'KMŠ ODER je eno od prizorišč Festivala Lent. Teden večernih nastopov je odskočna deska za mlade glasbenike, ki šele gradijo kariero.',
      'Prvo leto je na odru nastopil en izvajalec, leto pozneje devet, leta 2017 že 26. Med gosti so bili tudi Bilbi, Adi Smolar, Žan Serčič, Joker Out in Batista Cadillac.',
    ],
    facts: ['Vsako poletje na Festivalu Lent', 'Zadnji: 27. 6. 2026, Glavni trg'],
  },
  {
    slug: 'ftrgatev',
    title: 'Ftrgatev',
    category: 'Zabava',
    image: { src: 'ftrgatev-1.jpg', w: 1030, h: 687, alt: 'Nastop na Ftrgatvi v dimu in rdeči luči' },
    gallery: [
      { src: 'hero-ftrgatev.jpg', w: 1800, h: 1200, alt: 'Publika pred odrom med nastopom skupine S.A.R.S. na Ftrgatvi' },
      { src: 'ftrgatev-2.jpg', w: 1030, h: 687, alt: 'Vlado Kreslin na Ftrgatvi' },
      { src: 'ftrgatev-3.jpg', w: 1030, h: 686, alt: 'Pevec z mikrofonom v siluetah' },
    ],
    lead: 'Jesenski koncert in žur kluba, po štajersko.',
    body: [
      'Ftrgatev je vsakoletni jesenski koncert in zabava KMŠ. Deveta izvedba je bila 4. novembra 2025 na Štuku.',
      'Fotografije z vseh let najdeš v izpostavljenih zgodbah na našem Instagramu.',
    ],
    facts: ['Vsako jesen', 'Štuk, Maribor'],
  },
  {
    slug: 'jazz-veceri',
    title: 'Jazz večeri',
    category: 'Glasba',
    image: { src: 'jazz.jpg', w: 1400, h: 788, alt: 'Jazz trio igra v Pisarni' },
    gallery: [photos.jazzSax, photos.jazzCrowd],
    lead: 'Jazz za mlade, v živo in od blizu.',
    body: [
      'Z Jazz večeri želimo jazz približati mladim. Večeri združujejo koncert, poslušanje in pogovor z glasbeniki ter pokažejo, od kod ta glasba prihaja.',
      'Septembra 2026 smo z Lovro Mori Jazz Quintetom odprli Pisarno, novembra je v njej igrala zasedba Rene Grajfoner brings fellowship.',
    ],
    facts: ['Večkrat letno', 'Pisarna, Vetrinjska 30'],
  },
  {
    slug: 'stand-up',
    title: 'Stand UP',
    category: 'Zabava',
    image: { src: 'standup.jpg', w: 1400, h: 788, alt: 'Publika se smeji na Stand UP večeru' },
    lead: 'Stand-up komedija v Pisarni, večkrat na leto.',
    body: [
      'Prvi stand-up večer v Pisarni je bil tako dobro obiskan, da je Stand UP postal stalnica in se vrača večkrat na leto.',
    ],
    facts: ['Večkrat letno', 'Pisarna, Vetrinjska 30'],
  },
  {
    slug: 'cantus',
    title: 'Cantus',
    category: 'Zabava',
    image: { src: 'cantus.jpg', w: 1400, h: 1255, alt: 'Udeleženci Cantusa nazdravljajo za mizami' },
    gallery: [{ src: 'cantus-2.jpg', w: 960, h: 630, alt: 'Cantus pod napisom Čuj ti, v Mariboru si' }],
    lead: 'Štiri ure tradicionalnih študentskih pesmi in piva.',
    body: [
      'Cantus je štiriurni večer, kjer se pojejo tradicionalne študentske pesmi, pivo pa teče brez omejitev.',
    ],
    facts: ['4 ure', 'Tradicionalne študentske pesmi'],
  },
  {
    slug: 'kms-kreativa',
    title: 'KMŠ Kreativa',
    category: 'Kultura',
    image: { src: 'kreativa.jpg', w: 1400, h: 935, alt: 'Risanje na delavnici KMŠ Kreativa' },
    lead: 'Delavnice znanja, ki ga v šoli ne dobiš.',
    body: [
      'KMŠ Kreativa so delavnice, ki jih pripravimo večkrat na leto. Izdelovali smo že čokolado in majhne videoigre ter ustvarjali z epoksijem in glino.',
      'Poleg novega znanja so delavnice priložnost za spoznavanje ljudi s podobnimi interesi.',
    ],
    facts: ['Večkrat letno', 'Pisarna, Vetrinjska 30'],
  },
  {
    slug: 'dobrodelnost',
    title: 'Dobrodelnost',
    category: 'Dobrodelnost',
    image: { src: 'dobrodelnost.jpg', w: 1400, h: 934, alt: 'Aktivisti KMŠ s stojnico KrofeQ' },
    lead: 'Kot največje mladinsko društvo v Mariboru imamo moč in odgovornost.',
    body: [
      'Na pustni torek s projektom KrofeQ zbiramo prostovoljne prispevke za krofe; izkupiček gre mariborskemu zavetišču za živali.',
      'Z dražbami športnih dresov v projektu Roka Černica zbiramo sredstva za pomoč, organiziramo pa tudi krvodajalske akcije in delavnice.',
    ],
    facts: ['KrofeQ na pustni torek', 'Krvodajalske akcije'],
  },
]

export function findSeries(slug) {
  return series.find((s) => s.slug === slug)
}
