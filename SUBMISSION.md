# Oddaja na natečaj CTRL+CREATE – osnutek

## Opis ideje (≈ 220 besed)

Obstoječa stran KMŠ ima vsebino, a je skrita: včlanitev zahteva tiskanje izjave, ugodnosti za člane so prazen razdelek, napovednik nima datumov, številka projektov je iz leta 2023. Mlad obiskovalec v nekaj sekundah ne izve, zakaj bi se včlanil.

Nova stran govori v glasu kluba – »Čuj, ti! V Mariboru si.« – in pokaže ljudi: polne dvorane, KMŠ ODER na Lentu, Ftrgatev, Pisarno novembra 2026. Vse fotografije in vsebine so od KMŠ, s podpisi fotografov. Dogodki so papirnate vstopnice z datumom na odtrgljivem delu, ki se ob »Dodaj v koledar« preluknjajo. Program je razdeljen po tednih, vsak dogodek ima svojo stran, pretekli pa fotografije.

Navigacija ima šest jasnih točk. Pot do spletne pristopnice je en klik z naslovnice, pred njo pa dve vprašanji povesta, ali izpolnjuješ pogoje (tudi to, da Ruše spadajo pod drugo upravno enoto). O nas predstavi vse tri organe društva, dokumenti se odprejo kot PDF. Sodeluj združi aktiviste, svetovalnico in obrazec za ideje. Pisarna pokaže, ali je trenutno odprta. Kviz o staranju iz projekta Medgeneracijska (po)moč je zdaj na strani, z odgovori sledilcev iz leta 2021.

Stran je narejena za telefone: namestiš jo na domači zaslon, program se odpre tudi brez povezave. Dostopna je s tipkovnico, ima meni za večjo pisavo, visok kontrast in podčrtane povezave. Deljena povezava na dogodek pokaže njegovo vstopnico. Noben klik ne vodi nazaj na staro stran.

## Orodja

- Vue 3, Vue Router, Vite
- GitHub (zasebni repozitorij), GitHub Actions (gradnja, posnetki zaslona, Lighthouse, video)
- Cloudflare Pages (gostovanje), Formspree (obrazca za novice in ideje)
- Claude (Anthropic) – analiza briefa, raziskava vsebine, zasnova in koda
- unslop (Claude skill, Damir Sokolovsky) – audit in vizualna smer
- Lucide – ikone; Fontsource – Bricolage Grotesque, Instrument Sans (gostovano na strani)
- Playwright, axe-core, Lighthouse, ImageMagick, ffmpeg – testi, preverjanje dostopnosti, optimizacija slik, slike predogleda, video

## Dostop in gradivo

- Stran: https://kms-prenova.pages.dev – prijava ni potrebna
- Video (63 s) in primerjava prej/potem: veja `submission` v repozitoriju (`walkthrough.mp4`, `prej-potem-racunalnik.jpg`, `prej-potem-telefon.jpg`)
- Lighthouse (mobilno, 3. 12. 2026): zmogljivost 93, dostopnost 100, dobre prakse 100, SEO 100

Vse fotografije, logotip in vsebine so z obstoječe strani in družbenih omrežij KMŠ in Pisarne, kot dovoljuje brief; fotografi so podpisani pod fotografijami ali na njih. Decembrski program je s plakata »Kaj se dogaja v decembru?« (Instagram KMŠ, 1. 12. 2026).
