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

Objava teče prek **Cloudflare Pages** (brezplačno, repozitorij ostane zaseben): `.github/workflows/cloudflare.yml` ob vsakem pushu na `main` zgradi stran in jo naloži na `kms-prenova.pages.dev`.
Potrebna sta repo secreta `CLOUDFLARE_API_TOKEN` (Account › Cloudflare Pages › Edit) in `CLOUDFLARE_ACCOUNT_ID`.

Alternativa brez GitHub Actions – Git integracija v nadzorni plošči:
*Workers & Pages → Create → Pages → Connect to Git →* izberi `kms`.
Framework preset: Vue/Vite · Build command: `npm run build` · Output: `dist`.
Vsak push na `main` se objavi samodejno na `<ime>.pages.dev`.

Alternativa: GitHub Pages (`.github/workflows/deploy.yml`, zdaj samo ročno) – na zasebnem repozitoriju zahteva GitHub Pro.

`Preview screenshots` (ročni workflow) posname vse strani in jih shrani v vejo `previews`.

## Struktura

```
src/
  data/        vsebina (kontakti, ure, ekipa, dogodki, novice) – urejaj tukaj
  components/  glava, noga, vstopnica (TicketCard), status Pisarne, obrazci
  views/       podstrani: Domov, Dogodki, Novice, Članek, O nas, Članstvo, Sodeluj, Pisarna, Kontakt
  styles/      tokeni in osnovni slogi
```

Usmerjanje uporablja hash (`/#/dogodki`), da povezave delujejo na GitHub Pages brez nastavitev strežnika.

## Kaj še manjka za produkcijo

- Obrazca (novice, ideje) trenutno samo preverita vnos in pokažeta potrditev – povezati ju je treba z Mailchimp/Brevo ali strežnikom KMŠ
- Datume serij dogodkov in fotografije mora dodati KMŠ
- Številke (člani, aktivisti, projekti) so z obstoječe strani; projekti so štetje za 2023

Ikone: [Lucide](https://lucide.dev) (ISC). Smer oblikovanja: unslop, Damir Sokolovsky, CC BY 4.0.
