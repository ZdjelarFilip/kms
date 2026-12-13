<script setup>
// Contact in the site's calm reading style: a sentence on how to reach us, the details as plain rows,
// a short guide to who answers what, and the social and partner links as sentences.
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import OpenStatus from '../components/OpenStatus.vue'
import { contact, hours, socials, partners } from '../data/site.js'

const who = [
  { topic: 'Članstvo', text: 'Pristopnica, pogoji in ugodnosti.', to: '/clanstvo', link: 'Postani član' },
  { topic: 'Ideja za dogodek', text: 'Pregleda jo upravni odbor.', to: '/sodeluj#ideja', link: 'Predlagaj idejo' },
  { topic: 'Postati aktivist', text: 'Piši Mai Štiglic.', mail: contact.activistEmail },
  { topic: 'Mediji in vse ostalo', text: 'Piši na splošni naslov kluba.', mail: contact.email },
]

// "Instagram, Facebook in YouTube": a list read as a sentence.
const joined = (n, i) => (i === n - 1 ? '' : i === n - 2 ? ' in ' : ', ')
</script>

<template>
  <div>
    <PageHeader
      title="Piši, pokliči ali pridi v Pisarno"
      lead="Najhitreje nas ujameš v Pisarni na Vetrinjski 30 med uradnimi urami. Kadar te ni v bližini, piši ali pokliči."
    >
      <OpenStatus class="pill" />
    </PageHeader>

    <section class="section">
      <div class="wrap column">
        <div class="group first">
        <h2 class="sub-title">Kje in kdaj</h2>
        <dl class="rows" aria-label="Kontaktni podatki">
          <div>
            <dt>E-pošta</dt>
            <dd><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></dd>
          </div>
          <div>
            <dt>Telefon</dt>
            <dd>
              <a :href="contact.phoneHref" class="num">{{ contact.phone }}</a>
              <span class="aside">{{ contact.phonePerson }}</span>
            </dd>
          </div>
          <div>
            <dt>Naslov</dt>
            <dd>{{ contact.street }}, {{ contact.city }}</dd>
            <dd class="act">
              <a :href="contact.mapUrl" target="_blank" rel="noopener">Zemljevid <AppIcon name="arrow-up-right" :size="14" /></a>
            </dd>
          </div>
          <div id="ure">
            <dt>Uradne ure</dt>
            <dd>
              <span v-for="h in hours" :key="h.label" class="line"><span class="day">{{ h.long }}</span> <span class="num">{{ h.open }}–{{ h.close }}</span></span>
              <span class="line"><span class="day">Sobota in nedelja</span> zaprto</span>
            </dd>
          </div>
        </dl>
        </div>

        <div class="group">
        <h2 class="sub-title">Komu pisati</h2>
        <dl class="rows">
          <div v-for="w in who" :key="w.topic">
            <dt>{{ w.topic }}</dt>
            <dd>{{ w.text }}</dd>
            <dd class="act">
              <RouterLink v-if="w.to" :to="w.to">{{ w.link }} <AppIcon name="arrow-right" :size="14" /></RouterLink>
              <a v-else :href="`mailto:${w.mail}`">{{ w.mail }}</a>
            </dd>
          </div>
        </dl>
        </div>

        <div class="group">
        <h2 class="sub-title">Družbena omrežja in partnerji</h2>
        <div class="sentences">
        <p class="sentence">
          Sledi nam na
          <template v-for="(s, i) in socials" :key="s.id"><a :href="s.url" target="_blank" rel="noopener">{{ s.label }}</a>{{ joined(socials.length, i) }}</template>.
        </p>
        <p id="partnerji" class="sentence">
          Sodelujemo s partnerji
          <template v-for="(p, i) in partners" :key="p.label"><a :href="p.url" target="_blank" rel="noopener">{{ p.label }}</a>{{ joined(partners.length, i) }}</template>.
        </p>
        </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Anchors from the footer land below the sticky header. */
#ure, #partnerji { scroll-margin-top: calc(var(--header-h) + 16px); }

/* One column at an article's measure, starting at the page's left edge. */
.column > * { max-width: 760px; }

/* Every row is label | text | action. The actions share one column on the right in both lists,
   so each starts at the same place and no text has to wrap around a link. A row without an
   action lets its text run across both columns. */
.rows { margin: 0; border-top: 1px solid var(--line-strong); }
.rows > div { display: grid; grid-template-columns: 10em minmax(0, 1fr) 11em; gap: 16px; align-items: baseline; padding: 22px 0; border-bottom: 1px solid var(--line); }
.rows dt { color: var(--ink-3); }
.rows dd { margin: 0; color: var(--ink); }
.rows dd:last-child:not(.act) { grid-column: 2 / -1; }
.act { font-size: var(--fs-small); white-space: nowrap; }
.act a { display: inline-flex; align-items: center; gap: 4px; }
@media (max-width: 639px) {
  .rows > div { grid-template-columns: 1fr; gap: 4px; }
  .rows dd:last-child:not(.act) { grid-column: auto; }
}

.rows a, .sentence a { color: var(--red); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.rows a:hover, .sentence a:hover { color: var(--red-hover); }
.aside { display: block; font-size: var(--fs-small); color: var(--ink-3); }
.line { display: block; }
.line + .line { margin-top: 10px; } /* the office hours read as three separate lines, not one block */
.day { display: inline-block; min-width: 11em; color: var(--ink-2); }
@media (max-width: 639px) { .day { min-width: 0; margin-right: 8px; } .line + .line { margin-top: 8px; } }

/* Three parts, each with its own title and plenty of space between them. */
.sub-title { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; margin: var(--block) 0 20px; }
.first .sub-title { margin-top: calc(var(--section) - var(--head-gap)); } /* with the header's gap: one section gap, as on O nas and Članstvo */
.sentence { margin: 0; color: var(--ink); line-height: 1.7; }
.sentence + .sentence { margin-top: 10px; }
@media (max-width: 639px) { .rows > div { padding: 18px 0; } }

/* The office status as a label under the stand-first, not a small line of text. */
/* Computers: as on Novice, each part's title in a 240px column on the left and its rows across
   the rest of the page. The parts follow one another as one table with a full-width line
   between them, and each title stays in view while its rows scroll past. */
@media (min-width: 900px) {
  .column > * { max-width: none; }
  .group { display: grid; grid-template-columns: 240px minmax(0, 1fr); column-gap: 48px; border-top: 1px solid var(--line-strong); }
  .group.first { margin-top: calc(var(--section) - var(--head-gap)); }
  .group + .group { margin-top: -1px; }
  .group .sub-title, .first .sub-title { position: sticky; top: calc(var(--header-h) + 24px); align-self: start; margin: 0; padding-top: 26px; } /* text on the line of the first row's label */
  .group .rows { border-top: 0; }
  /* Inside the rows the same step again: a 240px label column and a 48px gap, so the text column
     starts close to the middle of the page and sits nearer its link on the right. */
  .rows > div { grid-template-columns: 240px minmax(0, 1fr) 11em; column-gap: 48px; }
  .sentences { padding: 22px 0; }
}

.pill { padding: 8px 16px; border-radius: var(--r-pill); background: var(--raised); color: var(--ink); }
</style>
