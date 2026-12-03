# Oddaja na natečaj CTRL+CREATE – osnutek

## Opis ideje (≈ 190 besed)

Obstoječa stran KMŠ ima vsebino, a je skrita: včlanitev zahteva tiskanje izjave, ugodnosti za člane so prazen razdelek, napovednik nima datumov, številka projektov je iz leta 2023. Mlad obiskovalec v nekaj sekundah ne izve, zakaj bi se včlanil.

Nova stran govori v glasu kluba – »Čuj, ti! V Mariboru si.« – in pokaže ljudi: polne dvorane, KMŠ ODER na Lentu, Ftrgatev, Pisarno. Vse fotografije in vsebine so iz arhiva KMŠ. Prihajajoči dogodki so papirnate vstopnice z datumom na odtrgljivem delu, vsaka serija dogodkov ima svojo stran s fotografijami, arhiv 2026 pa pokaže, da se v klubu ves čas nekaj dogaja.

Navigacija ima šest jasnih točk. Pot do spletne pristopnice je en klik z naslovnice. Stran Članstvo razloži pogoje, korake in konkretne ugodnosti. O nas predstavi vse tri organe društva s fotografijami, klubski dokumenti se odprejo neposredno kot PDF. Sodeluj združi poziv za aktiviste, svetovalnico in obrazec za ideje. Pisarna ima svojo stran in prikaz, ali je trenutno odprta.

Stran je narejena za telefone, dostopna s tipkovnico, ima meni za večjo pisavo, visok kontrast in podčrtane povezave, čiste URL-je in sliko za predogled povezave. Noben klik ne vodi nazaj na staro stran.

## Orodja

- Vue 3, Vue Router, Vite
- GitHub (zasebni repozitorij), GitHub Actions (gradnja, posnetki zaslona, Lighthouse, video)
- Cloudflare Pages (gostovanje), Formspree (obrazca za novice in ideje)
- Claude (Anthropic) – analiza briefa, raziskava vsebine, zasnova in koda
- unslop (Claude skill, Damir Sokolovsky) – audit in vizualna smer
- Lucide – ikone; Google Fonts – Bricolage Grotesque, Instrument Sans
- Playwright, Lighthouse, ImageMagick, ffmpeg – preverjanje, optimizacija slik, video

## Dostop in gradivo

- Stran: https://kms-prenova.pages.dev – prijava ni potrebna
- Video (63 s) in primerjava prej/potem: veja `submission` v repozitoriju (`walkthrough.mp4`, `prej-potem-racunalnik.jpg`, `prej-potem-telefon.jpg`)
- Lighthouse (mobilno, 3. 12. 2026): zmogljivost 93, dostopnost 100, dobre prakse 100, SEO 100

Vse fotografije, logotip in vsebine so z obstoječe strani in družbenih omrežij KMŠ, kot dovoljuje brief (podpisi fotografov ostanejo na slikah). Decembrski program je s plakata »Kaj se dogaja v decembru?« (Instagram KMŠ, 1. 12. 2026).
