# Design direction

Made with the [unslop](https://github.com/heydamir/unslop) method by Damir Sokolovsky (CC BY 4.0).

## Audit of the current site (klub-kms.si)

Not AI slop. It's a dated WordPress theme, and its problems are about structure more than decoration:

- Nav is split across two levels (partner links above the logo, anchors hidden in dropdowns). Key actions like joining, contact and the newsletter take several clicks to reach
- The join flow says "print the declaration and bring it to the office", while the online form the brief requires is hard to find
- The "Posebne ugodnosti za člane" (special member benefits) section is empty, and the events page lists series with no dates
- The counters are a stock theme widget ("Števec projektov v 2023" means the numbers are three years old)
- The a11y toolbar is a plugin bolted on, rather than accessibility being built in

## Direction

- **Product.** The club for secondary-school and university students from UE Maribor and UE Pesnica: events, a workspace in the centre of town, student counselling and ways to get involved
- **Character.** Homegrown, a bit loud, straight-talking, like the brief's slogan written in Štajerska dialect: *"Nena rabiš bit genij"*
- **World.** Vetrinjska street on a Friday evening: gig posters, paper tickets, the club's brick red, warm paper
- **Moments.** (1) The hero is a fan of real paper tickets for what's actually coming up at Pisarna. (2) Key numbers set big like a gig poster, on one dark band
- **Signature.** The ticket stub: every event is a ticket with a perforated stub that carries the date. It's used for events only

## Tokens

- Neutrals: warm ramp. Page `#f7f4ee`, card `#fdfbf7`, raised `#efe9df`, text `#1f1b16` / `#5e554a` / `#6b6256`, hairline at 10%
- Accent: KMŠ red `#912e2e` (from the current site's brand). Used for the primary action, the date stubs and one key figure
- Type: Bricolage Grotesque for headlines (500–600), Instrument Sans for the interface (400–500). Tabular figures for dates and numbers
- Radius: controls 10, cards 16, panels 20. Spacing on a 4px grid
- Motion: one curve `cubic-bezier(0.22, 1, 0.36, 1)`, 150ms hover, 400ms page fade-rise, off under `prefers-reduced-motion`
- Icons: inline lucide paths (ISC), 18px, 1.5 stroke, in the text colour

## Polish pass, 3. 12. 2026 (unslop + Apple principles)

Audit found light slop: eyebrow labels over every page title, one section-head formula with filler subheads, red on everything (eyebrows, icons, checks, step numbers, a full red panel), icon tiles, tag-pill clouds, decorative dashes in nearly every sentence, six different radii, a pill badge above the headline, zoom on hover.

Apple principles, applied on the KMŠ base:
- **Clarity**: one type scale (body 17, small 15, meta 13, h3 22, h2 30–44, h1 40–64, hero 48–96), headings 600 with tight tracking, body 400
- **Deference**: the photos and tickets carry the color; chrome is ink, paper and hairlines; red marks the primary action and the ticket dates only
- **Consistency**: radius 12 controls / 18 cards and photos / 24 large tiles, pill buttons and filters, round icon buttons, one link style with an arrow, one list style with hairlines
- **Space**: 64 px between sections on phones, 112 px on desktop

Kept on purpose: »Čuj, ti!« keeps its exclamation mark (the club's own slogan from Instagram), the tilted tickets in the hero (signature), the dark stats band with one pink figure (a moment).
