# KMŠ – nova spletna podoba

Prototip prenove spletne strani [Kluba mariborskih študentov](https://www.klub-kms.si/) za natečaj **CTRL+CREATE** (rok 14. 12. 2026).
Samo front-end: Vue 3 + Vite + Vue Router, objava na GitHub Pages.

- `REQUIREMENTS.md` – zahteve iz natečajnega briefa in stanje izvedbe
- `DESIGN.md` – audit obstoječe strani in vizualna smer (metoda [unslop](https://github.com/heydamir/unslop))
- `SUBMISSION.md` – osnutek opisa ideje in seznam orodij za oddajo

## Zagon

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # statična stran v dist/
```

Potrebuješ Node 20.19+ ali 22+.

## Objava (repozitorij ostane zaseben)

Stran gostuje na **Cloudflare Pages**: https://kms-prenova.pages.dev
Projekt `kms-prenova` je povezan z GitHubom (aplikacija Cloudflare Workers and Pages, dostop samo do `kms`).
Vsak push na `main` sproži build (`npm run build` → `dist`) in objavo. Veje dobijo predogledne URL-je.

Rezervni ročni workflowi: `cloudflare.yml` (wrangler, potrebuje secrets), `deploy.yml` (GitHub Pages, zahteva Pro).
`Preview screenshots` (ročni workflow) posname vse strani in jih shrani v vejo `previews`.

## Struktura

```
src/
  data/        vsebina (kontakti, ure, ekipa, dogodki, novice) – urejaj tukaj
  components/  glava, noga, vstopnica (TicketCard), status Pisarne, obrazci
  views/       podstrani: Domov, Dogodki, Novice, Članek, O nas, Članstvo, Sodeluj, Pisarna, Kontakt
  styles/      tokeni in osnovni slogi
```

Čisti URL-ji (`/dogodki/kms-oder`). Cloudflare Pages za neznane poti vrne `index.html` (projekt nima `404.html`); stare povezave `/#/…` se samodejno preusmerijo.

## Kaj še manjka za produkcijo

- Obrazca (novice, ideje) pošiljata prek `src/lib/forms.js` na naslov iz `VITE_FORM_ENDPOINT` (npr. Formspree). Brez nastavitve delujeta v demo načinu – vnos preverita, a ne pošljeta ničesar. Primer v `.env.example`
- Datume serij dogodkov in fotografije mora dodati KMŠ
- Številke (člani, aktivisti, projekti) so z obstoječe strani; projekti so štetje za 2023

Ikone: [Lucide](https://lucide.dev) (ISC). Smer oblikovanja: unslop, Damir Sokolovsky, CC BY 4.0.
