# KMŠ – nova spletna podoba

Prototip prenove spletne strani [Kluba mariborskih študentov](https://www.klub-kms.si/) za natečaj **CTRL+CREATE** (2026).

**Stran:** https://kms-prenova.pages.dev

Samo front-end: Vue 3, Vue Router in Vite. Stran gostuje na Cloudflare Pages, ki ob vsakem pushu na `main` zgradi in objavi novo različico.

## Kaj je kje

```
src/
  data/        vsa vsebina: dogodki, serije, novice, projekti, ekipa, kontakti, uradne ure
  views/       podstrani: Domov, O nas, Dogodki, Projekti, Novice, Sodeluj, Pisarna, Kontakt, Članstvo, Iskanje …
  components/  glava, noga, vstopnica dogodka, meni Prikaz in dostopnost, obrazca, preverjevalnik pogojev
  lib/         iskanje, dostopnost (teme in stikala), koledar (.ics), pošiljanje obrazcev
  styles/      barvni in prostorski tokeni ter osnovni slogi
  entry-server.js  izris strani v HTML ob gradnji
scripts/prerender.mjs  vsako stran zapiše kot HTML z njenim naslovom, opisom in sliko predogleda; ustvari sitemap in 404.html
tests/smoke.mjs        obišče vse strani, preveri povezave in dostopnost (axe-core)
```

Vsebino ureja KMŠ v `src/data/` (navadni JavaScript in JSON), brez spreminjanja oblikovanja.

## Zagon

Potrebuješ Node 20.19+ ali 22+.

```bash
npm install
npm run dev      # razvojni strežnik, http://localhost:5173
npm run build    # statična stran v dist/ (z vnaprej izrisanim HTML za vsako stran)
npm test         # smoke test in preverjanje dostopnosti
```

Obrazca (novice, ideje) pošiljata na Formspree prek `VITE_FORM_ENDPOINT` v `.env.production`. Brez te nastavitve delujeta v demo načinu: vnos preverita, ne pošljeta pa ničesar.

## Značilnosti

- Vsaka stran je ob gradnji zapisana kot pravi HTML, zato je vsebina vidna, še preden se naloži JavaScript; deljena povezava pokaže sliko predogleda dogodka ali zgodbe.
- Namestitev na domači zaslon in delovanje brez povezave (service worker).
- Meni Prikaz in dostopnost: svetla, temna ali kontrastna tema, večja pisava, podčrtane povezave, brez animacij.
- Uporaba s tipkovnico, povezava »Preskoči na vsebino«, fokus na prvo napako v obrazcih.
- Iskanje brez šumnikov in sklonov (»skupscina« najde »skupščino«).

## Avtorstvo in viri

Avtor: Filip Zdjelar. Avtorstvo ostane pri avtorju, kot določa natečajni brief.

Vsebine, fotografije in vizualna identiteta so last KMŠ in Pisarne (javno objavljene na njihovi strani in družbenih omrežjih); fotografi so navedeni, kjer so znani.
Ikone: [Lucide](https://lucide.dev) (ISC). Pisavi: Bricolage Grotesque in Instrument Sans (Fontsource, OFL).
Smer oblikovanja: [unslop](https://github.com/heydamir/unslop), Damir Sokolovsky (CC BY 4.0).
Pri razvoju je bil uporabljen Claude (Anthropic).

Delovni dokumenti: `REQUIREMENTS.md` (zahteve iz briefa), `DESIGN.md` (pregled obstoječe strani in vizualna smer), `SUBMISSION.md` (oddano besedilo).
