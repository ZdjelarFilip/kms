// Serije dogodkov KMŠ. Vsebina povzeta po klub-kms.si/dogodki in Facebooku KMŠ (dec. 2026).
// Fotografije: public/img (vir in avtorji v public/img/SOURCES.txt; podpisi fotografov so na slikah).

export const img = (path) => `${import.meta.env.BASE_URL}img/${path}`

// Responsive WebP variants (public/img/w, made by the image-variants workflow) for photos in public/img.
export const srcset = (path) => {
  if (!/^[^/]+\.jpg$/.test(path)) return undefined
  const stem = path.replace(/\.jpg$/, '')
  return [480, 960, 1440, 2048].map((w) => `${import.meta.env.BASE_URL}img/w/${stem}-${w}.webp ${w}w`).join(', ')
}

// Fotografi novejših fotografij (podpisani v objavah KMŠ in Pisarne na Instagramu, november 2026).
export const photographers = {
  '@mg_sound_visuals': 'https://www.instagram.com/mg_sound_visuals/',
  '@larameolic_creative': 'https://www.instagram.com/larameolic_creative/',
}

// Photos from recent Instagram posts, shared by the series pages and the event pages.
export const photos = {
  dzem1: { src: 'pisarna-dzem-1.jpg', w: 2048, h: 1367, alt: 'Pevec s kitaro na Džem sessionu v Pisarni', by: '@mg_sound_visuals' },
  dzem2: { src: 'pisarna-dzem-2.jpg', w: 2048, h: 1367, alt: 'Pevka v krznenem klobuku in kitarist na Džem sessionu', by: '@mg_sound_visuals' },
  dzem3: { src: 'pisarna-2026.jpg', w: 2048, h: 1367, alt: 'Obiskovalci na kavču v Pisarni med Džem sessionom', by: '@mg_sound_visuals' },
  anomalo: { src: 'pisarna-anomalo.jpg', w: 1200, h: 800, alt: 'Zasedba Anomalo igra pred publiko v Pisarni', by: '@larameolic_creative' },
  sk8a: { src: 'after-sk8-1.jpg', w: 2048, h: 1367, alt: 'Skejter v skoku na SK8 contestu na Štuku', by: '@mg_sound_visuals' },
  sk8b: { src: 'after-sk8-2.jpg', w: 2048, h: 1367, alt: 'Skejter drsi po ograji na SK8 contestu pod transparentom Štuk 40 let', by: '@mg_sound_visuals' },
  jazzSax: { src: 'pisarna-jazz-saksofon.jpg', w: 2048, h: 1536, alt: 'Saksofonist na jazz večeru v Pisarni', by: '@mg_sound_visuals' },
  jazzCrowd: { src: 'pisarna-jazz-publika.jpg', w: 2048, h: 1536, alt: 'Publika na jazz večeru v Pisarni', by: '@mg_sound_visuals' },
  kvackanje1: { src: 'pisarna-kvackanje-1.jpg', w: 1800, h: 1350, alt: 'Udeleženke kvačkajo za mizo z rdečo in zeleno prejo v Pisarni', by: '@mg_sound_visuals' },
  kvackanje2: { src: 'pisarna-kvackanje-2.jpg', w: 1800, h: 1350, alt: 'Praznično kvačkanje v Pisarni, na zaslonu gori kamin', by: '@mg_sound_visuals' },
  kvackanje3: { src: 'pisarna-kvackanje-3.jpg', w: 1800, h: 1350, alt: 'Tri udeleženke kvačkajo okraske za smrečico', by: '@mg_sound_visuals' },
  // Stand UP v Pisarni, marec 2018 (klub-kms.si, članek »Stand Up v Pisarni – intervju z Arminom Čulićem in Rokom Škrlepom«).
  suOder: { src: 'standup-2018-oder.jpg', w: 1800, h: 1200, alt: 'Polna Pisarna na večeru Stand UP, komik z ukulele na odru', by: 'arhiv KMŠ, 2018' },
  suArmin: { src: 'standup-2018-armin.jpg', w: 1800, h: 1200, alt: 'Armin Čulić nastopa na Stand UP v Pisarni', by: 'arhiv KMŠ, 2018' },
  suSkupina: { src: 'standup-2018-skupina.jpg', w: 1800, h: 1200, alt: 'Anton Pevc, Rok Škrlep, Braco, David Gorinšek in Armin Čulić po nastopu', by: 'arhiv KMŠ, 2018' },
  king1: { src: 'pisarna-benjamin-king-1.jpg', w: 1800, h: 1271, alt: 'Benjamin King Trio z Lenartom De Bockom igra pred publiko v Pisarni', by: '@mg_sound_visuals' },
  king2: { src: 'pisarna-benjamin-king-2.jpg', w: 1800, h: 1271, alt: 'Saksofonist Lenart De Bock na jazz večeru v Pisarni', by: '@mg_sound_visuals' },
  king3: { src: 'pisarna-benjamin-king-3.jpg', w: 1800, h: 1271, alt: 'Kontrabasist na jazz večeru z Benjamin King Triom', by: '@mg_sound_visuals' },
  // Facebook KMŠ, albuma Crazy Circus Cantus 2026 in Krofeq 2026 (fotografije z vodnim znakom KMŠ).
  cantus1: { src: 'cantus-2026-1.jpg', w: 1800, h: 1200, alt: 'Crazy Circus Cantus 2026: dolge mize, zastavice in baloni', by: 'KMŠ' },
  cantus2: { src: 'cantus-2026-2.jpg', w: 1800, h: 1245, alt: 'Klovn vodi petje na Crazy Circus Cantusu', by: 'KMŠ' },
  cantus3: { src: 'cantus-2026-3.jpg', w: 1800, h: 1200, alt: 'Udeleženca Cantusa v maskah in z nalepkama z imenom', by: 'KMŠ' },
  cantus4: { src: 'cantus-2026-4.jpg', w: 1229, h: 1800, alt: 'Udeleženci v klobukih nazdravljajo s pivom', by: 'KMŠ' },
  krofeq1: { src: 'krofeq-2026-1.jpg', w: 1800, h: 1198, alt: 'Tovorno kolo s krofi pred Pisarno na pustni torek', by: 'KMŠ' },
  krofeq2: { src: 'krofeq-2026-2.jpg', w: 1198, h: 1800, alt: 'Škatla pustnih krofov s sladkorjem v prahu', by: 'KMŠ' },
  krofeq3: { src: 'krofeq-2026-3.jpg', w: 1800, h: 1198, alt: 'Aktivistka KMŠ podarja krof mimoidoči v centru Maribora', by: 'KMŠ' },
}

// Vsaka serija: `lead` je podnaslov v glavi, `body` odstavki, { h } podnaslovi in { list } seznami,
// `facts` kartica »Na kratko«, `stories` objave iz arhiva (projekti), dogodki serije pa se poberejo iz events.js (polje `series`).
export const series = [
  {
    slug: 'koncerti-v-pisarni',
    title: 'Koncerti v Pisarni',
    category: 'Glasba',
    image: { src: 'koncerti-pisarna.jpg', w: 2048, h: 1365, alt: 'Akustični koncert mlade zasedbe v Pisarni' },
    gallery: [photos.anomalo, photos.dzem1, photos.dzem2],
    lead: 'Petkovi in sobotni koncerti na malem odru v Pisarni.',
    body: [
      'Že ko je nastajala ideja za Pisarno, smo želeli, da del njene zgodbe pišejo mladi glasbeniki. Zato ob petkih in sobotah zvečer oder v Pisarni pripada zasedbam, ki šele gradijo svojo publiko, in tistim, ki so jo že našli.',
      { h: 'Kaj se dogaja' },
      { list: [
        'Pisarniški petki: koncert zasedbe v živo, letos med drugim DmB Projekt in Sophy & The Engineers.',
        'Sobotni špili: krajši nastop za večer na pijači, na primer Anomalo in Lamar Belina.',
        'Džem sessioni: odprt oder za vse, ki bi igrali, džemali ali peli. Inštrumente priskrbimo v Pisarni.',
      ] },
      { h: 'Za obiskovalce' },
      'Sproščen večer z glasbo v centru mesta. Pridi na pijačo in poslušat, Pisarna je odprta za vse.',
      { h: 'Za glasbenike' },
      'Igraš v zasedbi in bi rad nastopil v Pisarni? Piši nam na info@klub-kms.si.',
    ],
    facts: [
      { icon: 'calendar', label: 'Kdaj', value: 'Petki in sobote zvečer' },
      { icon: 'map-pin', label: 'Kje', value: 'Pisarna, Vetrinjska 30' },
      { icon: 'music', label: 'Za koga', value: 'Mlade zasedbe in vse, ki radi poslušajo' },
    ],
  },
  {
    slug: 'kms-oder',
    title: 'KMŠ ODER',
    category: 'Glasba',
    image: { src: 'oder.jpg', w: 2048, h: 1365, alt: 'KMŠ ODER zvečer na Festivalu Lent' },
    gallery: [
      { src: 'oder-2.jpg', w: 2048, h: 1365, alt: 'Pevka in kitaristi na KMŠ ODRU' },
      { src: 'oder-3.jpg', w: 2048, h: 1365, alt: 'Polna publika pred odrom' },
    ],
    lead: 'Naš oder na Festivalu Lent. Od leta 2015 za mlade, manj znane glasbenike.',
    body: [
      'KMŠ ODER je eno od prizorišč Festivala Lent. Teden poletnih večerov je odskočna deska za mlade glasbenike, zasedbe, akustične izvajalce in DJ-je, ki šele gradijo kariero in bi radi igrali pred širšo publiko.',
      { h: 'Kako je rasel' },
      'Prvo leto je bil na odru en nastop, leto pozneje devet, leta 2017 že 26. Oder je stal na Dravski ulici, leta 2022 se je preselil na Poštno ulico, junija 2026 pa je bil na Glavnem trgu.',
      { h: 'Tekmovanje in gosti' },
      'Med KMŠ odrom poteka tudi tekmovanje mladih izvajalcev za denarno nagrado. Ob njih nastopijo uveljavljeni gostje: na KMŠ odru so igrali Bilbi, Adi Smolar, Gal Gjurin, Emkej, Žan Serčič, Joker Out in Batista Cadillac.',
      { h: 'Bi nastopil?' },
      'Vprašanja o nastopu pošlji na info@klub-kms.si.',
    ],
    facts: [
      { icon: 'calendar', label: 'Kdaj', value: 'Vsako poletje, med Festivalom Lent' },
      { icon: 'map-pin', label: 'Zadnji', value: '27. 6. 2026, Glavni trg' },
      { icon: 'award', label: 'Tekmovanje', value: 'Denarna nagrada za mlade izvajalce' },
    ],
    stories: [
      { project: 'za-medije', post: 'kms-oder-se-seli-na-postno', title: 'KMŠ oder se seli na Poštno!', date: '2022-06-22' },
      { project: 'za-medije', post: 'vzpodbuda-mladim-glasbenikom-na-festivalu-lent', title: 'Vzpodbuda mladim glasbenikom na Festivalu Lent', date: '2018-06-22' },
    ],
  },
  {
    slug: 'ftrgatev',
    title: 'Ftrgatev',
    category: 'Zabava',
    image: { src: 'ftrgatev-1.jpg', w: 2048, h: 1365, alt: 'Nastop na Ftrgatvi v dimu in rdeči luči' },
    gallery: [
      { src: 'hero-ftrgatev.jpg', w: 2048, h: 1366, alt: 'Publika pred odrom med nastopom skupine S.A.R.S. na Ftrgatvi' },
      { src: 'ftrgatev-2.jpg', w: 2048, h: 1365, alt: 'Vlado Kreslin na Ftrgatvi' },
      { src: 'ftrgatev-3.jpg', w: 2048, h: 1365, alt: 'Pevec z mikrofonom v siluetah' },
    ],
    lead: 'Jesenski koncert in žur kluba, po štajersko.',
    body: [
      'Ftrgatev je vsakoletni jesenski koncert in zabava KMŠ na Štuku.',
      { h: 'Kdo je igral' },
      'Na odru Ftrgatve so med drugim stali Vlado Kreslin in S.A.R.S. Deveta izvedba je bila 4. novembra 2025.',
      { h: 'Utrinki' },
      'Fotografije in posnetke od leta 2022 naprej najdeš v izpostavljenih zgodbah na našem Instagramu.',
    ],
    facts: [
      { icon: 'calendar', label: 'Kdaj', value: 'Vsako jesen' },
      { icon: 'map-pin', label: 'Kje', value: 'Štuk, Maribor' },
      { icon: 'music', label: 'Zadnja', value: '9. Ftrgatev, 4. 11. 2025' },
    ],
  },
  {
    slug: 'jazz-veceri',
    title: 'Jazz večeri',
    category: 'Glasba',
    image: { src: 'jazz.jpg', w: 2048, h: 1153, alt: 'Jazz trio igra v Pisarni' },
    gallery: [photos.king1, photos.jazzSax, photos.king2],
    lead: 'Jazz za mlade, v živo in od blizu.',
    body: [
      'Z Jazz večeri želimo jazz približati mladim. Večer v Pisarni združuje koncert, poslušanje od blizu in pogovor z glasbeniki, ki povedo, od kod ta glasba prihaja in kako jo igrajo.',
      { h: 'Jeseni 2026' },
      { list: [
        'Lovro Mori Jazz Quintet je 18. septembra igral na otvoritvi Pisarne.',
        'Novembra je igrala zasedba Rene Grajfoner brings fellowship.',
        'Decembra je Benjamin King Trio (Bruno Domniter, Eren Kutlu, Benjamin King) z belgijsko-slovenskim saksofonistom Lenartom De Bockom igral skladbe Dukea Pearsona, Johna Hicksa, Sama Jonesa in Rona Carterja.',
      ] },
      { h: 'Za koga' },
      'Za vse, ki jih jazz zanima, tudi če ga še ne poznajo. Predznanje ni potrebno, dovolj je, da prideš poslušat.',
    ],
    facts: [
      { icon: 'calendar', label: 'Kdaj', value: 'Večkrat na leto, zvečer' },
      { icon: 'map-pin', label: 'Kje', value: 'Pisarna, Vetrinjska 30' },
      { icon: 'message', label: 'Posebnost', value: 'Pogovor z glasbeniki' },
    ],
  },
  {
    slug: 'stand-up',
    title: 'Stand UP',
    category: 'Zabava',
    image: { src: 'standup.jpg', w: 2048, h: 1153, alt: 'Publika se smeji na Stand UP večeru' },
    gallery: [photos.suOder, photos.suArmin, photos.suSkupina],
    lead: 'Stand-up komedija v Pisarni, večkrat na leto.',
    body: [
      'Stand UP smo začeli leta 2018 z idejo, da petkove večere v Pisarni poleg dobre glasbe napolnimo še s humorjem.',
      { h: 'Kako se je začelo' },
      'Na prvi večer smo povabili obetavne komike s slovenske stand-up scene, ki širši publiki še niso bili znani. Obisk je bil tako dober, da je Stand UP postal stalnica in se vrača večkrat na leto.',
      { h: 'Kdo je že nastopil' },
      'Marca 2018 so v Pisarni nastopili Anton Pevc, Rok Škrlep, Braco, David Gorinšek in Armin Čulić.',
      { h: 'Kaj te čaka' },
      'Večer stand-up komedije na malem odru v Pisarni, od blizu in v sproščenem vzdušju. Termine in nastopajoče objavimo na Instagramu.',
    ],
    facts: [
      { icon: 'calendar', label: 'Od', value: 'Leta 2018, večkrat na leto' },
      { icon: 'map-pin', label: 'Kje', value: 'Pisarna, Vetrinjska 30' },
      { icon: 'users', label: 'Na odru', value: 'Mladi komiki slovenske stand-up scene' },
    ],
  },
  {
    slug: 'cantus',
    title: 'Cantus',
    category: 'Zabava',
    image: { src: 'cantus-2026-1.jpg', w: 1800, h: 1200, alt: 'Crazy Circus Cantus 2026: dolge mize, zastavice in baloni' },
    gallery: [photos.cantus2, photos.cantus3, photos.cantus4],
    lead: 'Štiri ure tradicionalnih študentskih pesmi, piva in izzivov.',
    body: [
      'Cantus (latinsko »petje«) je stara študentska tradicija, doma predvsem v Belgiji in na Nizozemskem: večer, ko za dolgimi mizami skupaj pojemo študentske pesmi iz pesmarice, med pesmimi pa nazdravljamo.',
      { h: 'Kako poteka' },
      { list: [
        'Traja štiri ure.',
        'Pojemo tradicionalne študentske pesmi, pivo teče brez omejitev.',
        'Vmes so zabavni izzivi, vse pa po strogih tradicionalnih pravilih.',
      ] },
      { h: 'Vsako leto druga tema' },
      'KMŠ Cantus prirejamo od leta 2013 in je postal letna tradicija kluba. Vsako leto ima svojo temo: junija 2026 je bil Crazy Circus Cantus, v kostumih, maskah in s klovnom.',
    ],
    facts: [
      { icon: 'clock', label: 'Traja', value: '4 ure' },
      { icon: 'calendar', label: 'Od', value: 'Leta 2013, enkrat na leto' },
      { icon: 'music', label: 'Zadnji', value: 'Crazy Circus Cantus, junij 2026' },
    ],
  },
  {
    slug: 'kms-kreativa',
    title: 'KMŠ Kreativa',
    category: 'Kultura',
    image: { src: 'kreativa.jpg', w: 2048, h: 1367, alt: 'Risanje na delavnici KMŠ Kreativa' },
    gallery: [photos.kvackanje1, photos.kvackanje2, photos.kvackanje3],
    lead: 'Delavnice znanja, ki ga v šoli ne dobiš.',
    body: [
      'KMŠ Kreativa so delavnice, ki jih pripravimo večkrat na leto. Na vsaki se naučiš nečesa praktičnega, česar v šoli ne dobiš.',
      { h: 'Kaj smo že delali' },
      { list: [
        'Ročno izdelana čokolada',
        'Majhne videoigre',
        'Izdelki iz epoksidne smole',
        'Oblikovanje gline',
        'Praznično kvačkanje okraskov z Julijo iz Zwirka Studia (december 2026), nastale so bele omele',
      ] },
      { h: 'Zakaj pridi' },
      'Delavnice so tudi priložnost, da spoznaš ljudi s podobnimi interesi. Mesta so pogosto omejena, zato spremljaj objave.',
    ],
    facts: [
      { icon: 'calendar', label: 'Kdaj', value: 'Večkrat na leto' },
      { icon: 'map-pin', label: 'Kje', value: 'Pisarna, Vetrinjska 30' },
      { icon: 'lightbulb', label: 'Zadnja', value: 'Praznično kvačkanje, 2. 12. 2026' },
    ],
  },
  {
    slug: 'dobrodelnost',
    title: 'Dobrodelnost',
    category: 'Dobrodelnost',
    image: { src: 'dobrodelnost.jpg', w: 2048, h: 1366, alt: 'Aktivisti KMŠ s stojnico KrofeQ' },
    gallery: [photos.krofeq1, photos.krofeq2, photos.krofeq3],
    lead: 'Kot največje mladinsko društvo v Mariboru imamo moč in odgovornost.',
    body: [
      'Z dobrodelnimi dogodki želimo mlade opozoriti na stiske v našem mestu in jih povabiti, da pri reševanju sodelujejo.',
      { h: 'KrofeQ' },
      'Vsak pustni torek po centru Maribora delimo krofe v zameno za prostovoljne prispevke. Izkupiček gre Zavetišču za živali Maribor.',
      { h: 'Dražbe dresov' },
      'S projekti Roka Černica dražimo športne drese, zbrani denar pa gre ljudem v stiski. Rok je s prvo dražbo svoje zbirke dresov NK Maribor začel leta 2015, pri 18 letih.',
      { h: 'Utrinek pravljice' },
      'Decembra izdelujemo božične okraske in voščilnice ter jih podarjamo v zameno za prispevke. Leta 2021 smo s pomočjo starostnikov iz Večgeneracijskega centra Hoče-Slivnica zbrali 300 € za zdravljenje dečka Urbana.',
      { h: 'Še več' },
      { list: [
        'Krvodajalske akcije',
        'Topla praznična večerja v zavetišču za brezdomce na Šentiljski cesti',
        'Pisma in paketki za stanovalce Doma za starejše občane Tezno',
      ] },
    ],
    facts: [
      { icon: 'calendar', label: 'KrofeQ', value: 'Vsak pustni torek' },
      { icon: 'award', label: 'Za koga', value: 'Zavetišče za živali, ljudje v stiski' },
      { icon: 'users', label: 'Pridruži se', value: 'Kot aktivist ali krvodajalec' },
    ],
    stories: [
      { project: 'medgeneracijska-pomoc', post: 'utrinek-pravljice-in-bozicek-za-en-dan', title: 'Utrinek pravljice in Božiček za en dan', date: '2022-01-15' },
      { project: 'medgeneracijska-pomoc', post: 'pisma-babici-in-dedku', title: 'Pisma babici in dedku', date: '2022-01-20' },
      { project: 'za-medije', post: 'topla-vecerja-in-udobje-tudi-za-brezdomce', title: 'Topla večerja in udobje tudi za brezdomce', date: '2018-12-24' },
    ],
  },
]

export function findSeries(slug) {
  return series.find((s) => s.slug === slug)
}
