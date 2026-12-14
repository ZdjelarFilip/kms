<script setup>
import AppIcon from './AppIcon.vue'
import KmsLogo from './KmsLogo.vue'
import InstallApp from './InstallApp.vue'
import NewsletterForm from './NewsletterForm.vue'
import OpenStatus from './OpenStatus.vue'
import { contact, hours, socials } from '../data/site.js'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <section class="newsletter" aria-labelledby="nl-title">
        <div>
          <h2 id="nl-title">Novice iz kluba v tvoj nabiralnik</h2>
          <p>Napovedi dogodkov, razpisi in novice kluba. Odjava je možna kadarkoli.</p>
        </div>
        <NewsletterForm dark />
      </section>

      <div class="grid">
        <div class="col brand-col">
          <KmsLogo inverse />
          <div class="socials" aria-label="Družbena omrežja">
            <a v-for="s in socials" :key="s.id" :href="s.url" target="_blank" rel="noopener" class="social">
              <AppIcon :name="s.id" :size="20" />
              <span class="sr-only">{{ s.label }}</span>
            </a>
          </div>
        </div>
        <div class="col">
          <h3>Pisarna</h3>
          <p class="addr"><span>{{ contact.street }}</span><span>{{ contact.city }}</span></p>
          <dl class="hours desk-only">
            <template v-for="h in hours" :key="h.label">
              <dt><abbr :title="h.long">{{ h.short }}</abbr></dt>
              <dd class="num">{{ h.open }}–{{ h.close }}</dd>
            </template>
          </dl>
        </div>
        <div class="col">
          <h3>Kontakt</h3>
          <a :href="`mailto:${contact.email}`" class="flink">{{ contact.email }}</a>
          <a :href="contact.phoneHref" class="flink num">{{ contact.phone }}</a>
        </div>
        <!-- Phones: the office status and the link to all hours share one line under both columns,
             so neither has to wrap in a half-width column. -->
        <div class="foot-status phone-only">
          <OpenStatus compact />
          <RouterLink :to="{ path: '/kontakt', hash: '#ure' }" class="flink more">Vse uradne ure <AppIcon name="arrow-right" :size="14" /></RouterLink>
        </div>
        <div class="col klub-col">
          <h3>Klub</h3>
          <RouterLink to="/clanstvo" class="flink">Članstvo</RouterLink>
          <RouterLink to="/projekti" class="flink">Projekti</RouterLink>
          <RouterLink to="/o-nas#struktura" class="flink">Organi društva</RouterLink>
          <RouterLink to="/sodeluj#ideja" class="flink">Predlagaj idejo</RouterLink>
          <RouterLink :to="{ path: '/o-nas', hash: '#dokumenti' }" class="flink">Klubski dokumenti</RouterLink>
          <RouterLink :to="{ path: '/kontakt', hash: '#partnerji' }" class="flink">Partnerji</RouterLink>
        </div>
        <InstallApp class="install-col" />
      </div>
      <div class="bottom small">
        <p>© {{ year }} Klub mariborskih študentov</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: var(--night); color: var(--night-ink); padding-block: 64px 32px; }

.newsletter {
  display: grid;
  gap: 24px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(239, 233, 222, 0.1);
}
.newsletter h2 { font-size: var(--fs-h2); }
.newsletter p { color: var(--night-ink-2); margin-top: 8px; }
@media (min-width: 900px) {
  .newsletter { grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
}

.grid {
  display: grid;
  gap: 32px 24px;
  padding-block: 48px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
/* Phones: logo and social icons share one row, Pisarna and Kontakt sit side by side,
   the Klub links run in two columns and the install offer closes the block. */
.col.brand-col { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
.brand-col .socials { margin-top: 0; }
/* As in the header on a phone, the mark alone: the name would push the icons onto a second line. */
@media (max-width: 899px) { .brand-col :deep(.name) { display: none; } }
.klub-col, .install-col { grid-column: 1 / -1; }
.col.klub-col { grid-template-columns: 1fr 1fr; column-gap: 24px; }
.klub-col h3 { grid-column: 1 / -1; }
@media (max-width: 359px) { .grid { grid-template-columns: 1fr; } }
/* Desktop: each column is as wide as its content and the free space is shared equally between them,
   so logo → Pisarna → Kontakt → Klub are the same distance apart. */
@media (min-width: 900px) {
  .grid { grid-template-columns: repeat(4, auto); justify-content: space-between; column-gap: 48px; }
  .col.brand-col { grid-column: auto; display: grid; justify-content: start; align-content: start; gap: 6px; }
  /* The three icons span the logo exactly: first under the start of the mark, last under the end of
     »študentov«, so the row reads as part of the logo. */
  .brand-col .socials { margin-top: 20px; justify-content: space-between; }
  .col.klub-col { grid-column: auto; grid-template-columns: auto; }
  .klub-col h3 { grid-column: auto; }
  .install-col { display: none; }
}

/* One rhythm in every column: 24px lines, 6px between items, so the address, the hours and the links line up. */
.col { display: grid; align-content: start; gap: 6px; font-size: var(--fs-small); line-height: 1.6; color: var(--night-ink-2); }
.col h3 { font-family: var(--font-ui); font-size: var(--fs-ui); font-weight: 500; line-height: 1.6; color: var(--night-ink); margin-bottom: 8px; }
.col p { margin: 0; }

.flink { color: var(--night-ink-2); text-decoration: none; transition: color var(--t-fast) var(--ease); width: fit-content; }
.flink:hover { color: var(--night-ink); }

/* Address lines keep the column's 6px rhythm. */
.addr { display: grid; gap: 6px; }
.foot-status { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 16px; margin-top: -18px; font-size: var(--fs-small); line-height: 1.6; color: var(--night-ink-2); }
.more { display: inline-flex; align-items: center; gap: 4px; }
@media (min-width: 900px) { .phone-only { display: none; } }
@media (max-width: 899px) { .hours.desk-only { display: none; } }
/* Desktop: the hours skip one line after the address, so Pon–čet and Pet sit on the same lines as
   Klubski dokumenti and Partnerji in the Klub column (one line = 1.6em + the column's 6px gap). */
@media (min-width: 900px) { .hours.desk-only { margin-top: calc(1.6em + 6px); } }

.hours { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 6px 16px; margin: 8px 0 0; }
.hours abbr { text-decoration: none; }
.hours dt, .hours dd { white-space: nowrap; }
.hours dd { margin: 0; color: var(--night-ink); }

.socials { display: flex; gap: 8px; margin-top: 20px; }
.social {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(239, 233, 222, 0.14);
  color: var(--night-ink-2);
  transition: color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
}
.social:hover { color: var(--night-ink); background: rgba(239, 233, 222, 0.06); }

.small { font-size: var(--fs-meta); color: var(--night-ink-2); }

/* One quiet block of credits on the left; the right end stays free for the back-to-top button. */
.bottom {
  display: grid;
  gap: 2px;
  padding: 24px 64px 0 0;
  border-top: 1px solid rgba(239, 233, 222, 0.1);
}
.bottom p { margin: 0; }
</style>
