<script setup>
import AppIcon from './AppIcon.vue'
import KmsLogo from './KmsLogo.vue'
import InstallApp from './InstallApp.vue'
import NewsletterForm from './NewsletterForm.vue'
import { contact, hours, socials, partners } from '../data/site.js'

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
          <InstallApp />
        </div>

        <div class="col office-col">
          <h3>Pisarna</h3>
          <p>{{ contact.street }}<br />{{ contact.city }}</p>
          <dl class="hours">
            <template v-for="h in hours" :key="h.label">
              <dt>{{ h.long }}</dt>
              <dd class="num">{{ h.open }}–{{ h.close }}</dd>
            </template>
          </dl>
        </div>

        <div class="col">
          <h3>Kontakt</h3>
          <a :href="`mailto:${contact.email}`" class="flink">{{ contact.email }}</a>
          <a :href="contact.phoneHref" class="flink num">{{ contact.phone }}</a>
          <span class="small">{{ contact.phonePerson }}</span>
          <div class="socials" aria-label="Družbena omrežja">
            <a v-for="s in socials" :key="s.id" :href="s.url" target="_blank" rel="noopener" class="social">
              <AppIcon :name="s.id" :size="20" />
              <span class="sr-only">{{ s.label }}</span>
            </a>
          </div>
        </div>

        <div class="col">
          <h3>Klub</h3>
          <RouterLink to="/clanstvo" class="flink">Članstvo</RouterLink>
          <RouterLink to="/o-nas" class="flink">Organi društva</RouterLink>
          <RouterLink to="/sodeluj" class="flink">Predlagaj idejo</RouterLink>
          <RouterLink :to="{ path: '/o-nas', hash: '#dokumenti' }" class="flink">Klubski dokumenti</RouterLink>
        </div>
      </div>

      <div class="bottom">
        <div class="partners">
          <span>Partnerji</span>
          <a v-for="p in partners" :key="p.label" :href="p.url" target="_blank" rel="noopener">{{ p.label }}</a>
        </div>
        <div class="credits small">
          <p>© {{ year }} Klub mariborskih študentov</p>
          <p>Prototip za natečaj CTRL+CREATE, izdelal Filip Zdjelar</p>
        </div>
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
  gap: 32px;
  padding-block: 48px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.brand-col, .office-col { grid-column: 1 / -1; }
/* Desktop: each column is as wide as its content and the free space is shared equally between them,
   so logo → Pisarna → Kontakt → Klub are the same distance apart. */
@media (min-width: 900px) {
  .grid { grid-template-columns: repeat(4, auto); justify-content: space-between; column-gap: 48px; }
  .brand-col, .office-col { grid-column: auto; }
}

/* One rhythm in every column: 24px lines, 6px between items, so the address, the hours and the links line up. */
.col { display: grid; align-content: start; gap: 6px; font-size: var(--fs-small); line-height: 1.6; color: var(--night-ink-2); }
.col h3 { font-family: var(--font-ui); font-size: var(--fs-ui); font-weight: 500; line-height: 1.6; color: var(--night-ink); margin-bottom: 8px; }
.col p { margin: 0; }

.flink { color: var(--night-ink-2); text-decoration: none; transition: color var(--t-fast) var(--ease); width: fit-content; }
.flink:hover { color: var(--night-ink); }

.hours { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 6px 20px; margin: 14px 0 0; }
.hours dt, .hours dd { white-space: nowrap; }
.hours dd { margin: 0; color: var(--night-ink); }

.socials { display: flex; gap: 8px; margin-top: 14px; }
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

.bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding-top: 24px;
  border-top: 1px solid rgba(239, 233, 222, 0.1);
}
.credits { display: grid; gap: 2px; }
.credits p { margin: 0; }
@media (min-width: 900px) { .credits { text-align: right; } }
.partners { display: flex; flex-wrap: wrap; gap: 8px 20px; font-size: var(--fs-ui); color: var(--night-ink-2); }
.partners span { color: var(--night-ink); font-weight: 500; }
.partners a { color: var(--night-ink-2); text-decoration: none; }
.partners a:hover { color: var(--night-ink); }
</style>
