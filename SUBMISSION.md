# Oddaja na natečaj CTRL+CREATE

## Opis ideje (≈ 280 besed)

### Kaj sem želel izboljšati

Obstoječa stran KMŠ ima vsebino, a je skrita:

- včlanitev zahteva tiskanje izjave,
- ugodnosti za člane so prazen razdelek,
- napovednik nima datumov,
- številka projektov je iz leta 2023.

Mlad obiskovalec v nekaj sekundah ne izve, zakaj bi se včlanil.

### Kaj ponuja nova stran

Govori v glasu kluba – »Čuj, ti! V Mariboru si.« – in pokaže ljudi: polne dvorane, KMŠ ODER na Lentu, Ftrgatev, Pisarno. Vse fotografije in vsebine so od KMŠ, z navedbo fotografov.

- Navigacija: šest jasnih točk, do spletne pristopnice en klik z naslovnice.
- Članstvo: pred pristopnico dve vprašanji povesta, ali izpolnjuješ pogoje (tudi to, da Ruše spadajo pod drugo upravno enoto).
- Dogodki: papirnate vstopnice z datumom na odtrgljivem delu, ki se ob »Dodaj v koledar« preluknjajo. Program je razdeljen po tednih, vsak dogodek ima svojo stran, pretekli pa fotografije.
- Serije in projekti: vsaka od osmih serij ima opis, termine in galerijo, projekti pa svojo stran z zgodbami.
- Iskanje: eno polje najde dogodke, serije, novice in projekte.
- Novice: berejo se kot članek, datum, ki ga bralec išče (rok, volitve), pa stoji na vrhu z odštevanjem.
- Sodelovanje: naslovnica povabi med aktiviste ali k predlogu ideje.
- O nas: vsi trije organi društva in vsi klubski dokumenti.
- Pisarna: pokaže, ali je trenutno odprta.
- Kviz o staranju iz projekta Medgeneracijska (po)moč je zdaj na strani, z odgovori sledilcev iz leta 2021.

### Telefon in dostopnost

- Stran je narejena tudi za telefone: namestiš jo lahko na domači zaslon, program se odpre tudi brez povezave.
- Dostopna je s tipkovnico, ima meni za večjo pisavo, visok kontrast, podčrtane povezave in temni način.
- Deljena povezava na dogodek pokaže njegovo vstopnico.
- Vsaka stran je vnaprej zapisana kot HTML, zato je vsebina vidna, še preden se naloži JavaScript.
- Obrazca za novice in ideje res pošljeta sporočilo. Noben klik ne vodi nazaj na staro stran.

## Orodja

- Vue 3, Vue Router, Vite
- GitHub (zasebni repozitorij), GitHub Actions (gradnja, posnetki zaslona, Lighthouse, video)
- Cloudflare Pages (gostovanje), Formspree (obrazca za novice in ideje)
- Claude (Anthropic) – analiza briefa, raziskava vsebine, zasnova, koda in pregledi
- unslop (Claude skill, Damir Sokolovsky) – audit in vizualna smer
- Lucide – ikone; Fontsource – Bricolage Grotesque, Instrument Sans (gostovano na strani)
- Playwright, axe-core, Lighthouse, ImageMagick, ffmpeg – testi, preverjanje dostopnosti in povezav, optimizacija slik, slike predogleda, video

## Dostop in gradivo

- Stran: https://kms-prenova.pages.dev – prijava ni potrebna, deluje na računalniku in telefonu
- Video sprehoda po strani in primerjava prej/potem (računalnik, telefon): priloženo k prijavi
- Lighthouse (mobilno, objavljena stran): dostopnost 100, dobre prakse 100, SEO 100, zmogljivost 77–81 v treh meritvah (14. 12. 2026, mediana 80)

Vse fotografije, logotip in vsebine so z obstoječe strani in družbenih omrežij KMŠ in Pisarne, kot dovoljuje brief; fotografi so podpisani pod fotografijami ali na njih. Decembrski program je s plakata »Kaj se dogaja v decembru?« (Instagram KMŠ, 1. 12. 2026).
