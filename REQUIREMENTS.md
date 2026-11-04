# KMŠ redesign — requirements

Source: *CTRL+CREATE natečajni brief* (Klub mariborskih študentov) plus content from the current site, https://www.klub-kms.si/.
Scope for this project: front-end only, Vue 3, deployable as a static site (GitHub Pages).

## Competition facts

| | |
| --- | --- |
| Submission deadline | 14. 12. 2026 |
| Prize | 500 € |
| Workshop (optional) | Mon 30. 11. 2026, 16:00–20:00, Pisarna, Vetrinjska ulica 30 (mentor Blendor Sefaj) |
| Judging | 17.–18. 12. 2026, results ~21. 12. 2026 |
| Jury | KMŠ president, vice-president, two IT experts |
| Questions | zala.gluk@klub-kms.si |

## Judging weights → what to optimise

| Criterion | Weight | What it means for us |
| --- | --- | --- |
| UX and navigation | 25 % | Short, obvious nav; every key action reachable in ≤ 2 clicks; clear page hierarchy |
| Visual identity and creativity | 25 % | A look only KMŠ could have; no template/AI look (unslop pass) |
| Content and fit with KMŠ identity | 20 % | Real KMŠ content, values, people, events; Slovenian, student tone |
| Functionality and technical quality | 20 % | Working forms/validation, routing, accessibility, performance, clean code |
| Mobile | 10 % | Mobile-first layouts, touch targets ≥ 44 px, collapsible nav |

## Must-have features (from brief §02)

### F1 — Home page (Domov)
- [ ] Explains in seconds what KMŠ is and what it offers young people
- [ ] Primary call to action: **Postani član** (join)
- [ ] Teasers: upcoming events, latest news, membership, opportunities
- [ ] Key numbers (members 753, activists 29, projects 45 — verify current figures with KMŠ)

### F2 — About the club (O nas)
- [ ] Mission and values (Povezanost, Druženje in zabava, Znanje in izkušnje, Solidarnost, Kreativnost)
- [ ] How the club works: skupščina → elected bodies; sections (kultura in izobraževanje, sociala in zdravstvo, šport in zabava, dijaška sekcija)
- [ ] Team / governing bodies (explicitly required):
  - **Upravni odbor** — Urban Kavkler (predsednik), Jan Ozvaldič (podpredsednik), Doroteja Plohl (blagajničarka), Gabriela Brodnjak, Jan Kolbič
  - **Nadzorna komisija** — Mai Štiglic, Katja Jarc, Lazar Marić
  - **Častno razsodišče** — Lara Bosnar (predsednica), Tilen Sotlar, Eva Polič
  - Section leads and Svetnik ŠOLS / Zveze ŠKIS (Jan Ozvaldič)
- [ ] Club documents list (statut, pravilniki, finančni načrt 2026 …)

### F3 — Events, projects, news (Dogodki, Projekti, Novice)
- [ ] Event listing with date, time, place, category; upcoming first
- [ ] Event series: Cantus, KMŠ Kreativa, Ftrgatev, Dobrodelnost, Stand UP, Jazz večeri, Koncerti v Pisarni, KMŠ ODER
- [ ] Projects: S KMŠ po svetu, Potuj s KMŠ: Naše tajne, Medgeneracijska (po)moč (+ quiz), Za medije
- [ ] News/posts list + article detail page
- [ ] Filtering by category

### F4 — Membership (Članstvo)
- [ ] Who can join (permanent residence in UE Maribor or UE Pesnica + proof of enrolment, students and high-school pupils)
- [ ] Benefits of membership
- [ ] **Attractive, prominent join link** → https://studentski-klubi.si/public-forms/jui1g3swbxz (explicitly required)
- [ ] Short "how it works" steps + FAQ

### F5 — Opportunities (Priložnosti / Sodeluj)
- [ ] Become an activist (event org, photo, video, marketing, web, PR, sales) — contact mai.stiglic@klub-kms.si
- [ ] **Suggest an idea** form (explicitly required: "predlaganje idej")
- [ ] Študentska svetovalnica (student counselling) → svetovalnica.com

### F6 — Contact (Kontakt)
- [ ] Address: Vetrinjska ulica 30, 2000 Maribor; map link
- [ ] Opening hours: Mon–Thu 7:00–14:00, Fri 6:00–12:00 (+ live "open now" indicator)
- [ ] Phone 040 985 088 (Urban Kavkler), email info@klub-kms.si
- [ ] Social links: Facebook, Instagram, YouTube
- [ ] Partners: Zveza ŠKIS, ŠOS, mjob.si, Zveza ŠKVS

### F7 — Newsletter
- [ ] Sign-up form (email + GDPR consent, EU 2016/679), validation, success state
- [ ] Available on every page (footer)

## Optional (brief: "po želji")
- [ ] **Pisarna** — co-working space at Vetrinjska 30 (since 2017), Tuesday lectures, Friday concerts by young musicians
- [ ] Other content from site/social media

## What must be submitted (brief §03)
1. Working website / interactive prototype with main subpages — screenshots alone are not accepted
2. Idea description, 150–300 words (what we improved, what the site offers)
3. List of tools used, including AI tools
4. Public link the jury can open (GitHub Pages); login instructions if needed

## Front-end-only notes
- Forms (newsletter, idea suggestion) validate and show success client-side; wiring to a real backend (e.g. Mailchimp, Formspree, KMŠ server) is a follow-up.
- Content lives in `src/data/*.js` so KMŠ can update it without touching components.
- Hash routing so deep links work on GitHub Pages without server rewrites.
- Accessibility: semantic HTML, visible focus, contrast ≥ 4.5:1, reduced-motion support (the current site has an a11y toolbar; we build accessibility in by default).
