# Izboljšave pred oddajo (rok 14. 12. 2026)

Kritika »kot član komisije« z dne 3. 12. 2026 in navodila za vsako točko. Vsaka točka = svoj commit.

## Viri vsebine (raziskano 3. 12. 2026)
Brief izrecno dovoli črpanje vsebine z obstoječe strani in družbenih omrežij KMŠ.

- **klub-kms.si** – logotip (`2025/09/KMŠ_logo-obris-6`), portreti organov in vodij sekcij (O nas), fotografije Pisarne (`2019/01/PisarnaPromo-*`), Ftrgatev, Cantus, Stand UP, Jazz večeri, Koncerti v Pisarni, KMŠ ODER (galerija), KMŠ Kreativa, Dobrodelnost; opisi serij; neposredne povezave na PDF dokumente.
- **Instagram @klubmariborskihstudentov** – bio »Čuj, ti! V Mariboru si! Še raje pa v @pisarna_«, objava »DECEMBRSKI NAPOVEDNIK« (1. 12. 2026), v Pisarni kuhančki in vroča čokolada.
- **Facebook /KlubMariborskihStudentov/events** – Pune Ftrgan splav (12. 6.), KMŠ oder (27. 6.), Otvoritev Pisarne z Lovro Mori Jazz Quintet (18. 9.), Študentska menjalnica (6. 10.), Samo bedak kima (17. 10.), Gusar party (22. 10.), KMŠ Furež na Štuku (17. 11.), aFTeR 2026 SK8 contest (20. 11.).

Slike prenese workflow `.github/workflows/fetch-images.yml` po seznamu `assets/image-sources.txt` v `public/img/` (pomanjšane, brez metapodatkov).

## P1 – Na strani ni ljudi
**Problem:** nič fotografij, besedilni logotip. **Naredi:** pravi logotip v glavi in nogi; fotografija množice v uvodu (Ftrgatev); vsaka serija dogodkov s fotografijo; galerija Pisarne; portreti pri organih društva. Fotografije z `loading="lazy"`, `width/height` za stabilen layout, smiselni `alt`.

## P2 – Dogodki so prazni
**Problem:** generični tedenski vnosi, rok natečaja kot »dogodek«, serije brez vsebine. **Naredi:** decembrski program iz napovednika (ko je prebran); arhiv preteklih dogodkov 2026 s Facebooka; rok natečaja odstrani iz dogodkov; serije postanejo kartice s fotografijo, ki vodijo na lastno podstran.

## P3 – Klik vrže na staro stran
**Problem:** projekti, novice in serije vodijo na klub-kms.si. **Naredi:** podstrani `/dogodki/:serija` in `/projekti/:projekt` z opisom in galerijo; novice brez »celotna objava na klub-kms.si«; zunaj vodijo le PDF dokumenti (neposredno na datoteko), pristopnica, svetovalnica in družbena omrežja.

## P4 – Obrazca »lažeta«
**Problem:** potrditev brez pošiljanja. **Naredi:** v demo načinu jasno napiši, da gre za prototip in da sporočilo ni bilo poslano; ko je nastavljen `VITE_FORM_ENDPOINT` (Formspree), pošiljata zares.

## P5 – Številka iz 2023
**Naredi:** odstrani »45 projektov v 2023«; ostanejo člani, aktivisti in leta delovanja oz. sledilci na družbenih omrežjih (preverljivo).

## P6 – Kalup naslovnice in brezoseben naslov
**Naredi:** naslov v glasu kluba (»Čuj, ti! V Mariboru si!«); uvod s fotografijo; ukinjena mreža štirih ikon – namesto nje trak serij s fotografijami; manj »sekcija za sekcijo« ritma.

## P7 – Megla pri ugodnostih
**Problem:** ugodnosti so splošne, tudi stara stran ne navaja nobene konkretne. **Naredi:** konkretno, preverljivo: cenejše/prednostne vstopnice za dogodke (kjer KMŠ to oglašuje), Pisarna, svetovalnica, izleti, volilna pravica; jasno označeno, kaj mora potrditi KMŠ. V opisu ideje predlagaj, da KMŠ objavi seznam ugodnosti.

## P8 – Tehnični detajli
**Naredi:** čisti URL-ji (history mode + `public/_redirects` za Cloudflare Pages); Open Graph slika in meta; gumb za dostopnost (večja pisava, visok kontrast, shranjeno v localStorage).

## Oddaja
60 s posnetek zaslona + primerjava prej/potem; pregled `SUBMISSION.md`; prijava na natečajni obrazec.

## Stanje (3. 12. 2026, popoldne)
| Točka | Stanje |
|---|---|
| P1 Ljudje, logotip | ✅ pravi logotip, 18 fotografij, portreti organov, »30 let KMŠ« |
| P2 Dogodki | ✅ 12 dogodkov decembrskega napovednika + arhiv 2026, »Dodaj v koledar« |
| P3 Vse ostane v prototipu | ✅ podstrani serij in projektov, PDF-ji neposredno; izjema le kviz |
| P4 Obrazca | ✅ pošiljata prek Formspree (preverjeno na živi strani) |
| P5 Številka 2023 | ✅ odstranjena |
| P6 Naslovnica | ✅ »Čuj, ti! V Mariboru si.«, fotografija, trak serij, Pisarna |
| P7 Ugodnosti | ✅ konkretne, z virom |
| P8 Tehnika | ✅ čisti URL-ji, OG slika, meni za dostopnost, sitemap, Lighthouse 93/100/100/100 |
| Oddaja | ✅ video 63 s, primerjava prej/potem (veja `submission`); ⏳ prijava na natečaj (Filip) |
