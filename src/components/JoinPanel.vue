<script setup>
// The one place the online join form is promoted. Brief: "atraktiven dostop do povezave za včlanitev".
import AppIcon from './AppIcon.vue'
import { JOIN_URL } from '../data/site.js'

defineProps({
  title: { type: String, default: 'Včlani se prek spletne pristopnice' },
})
</script>

<template>
  <section class="join" aria-labelledby="join-title">
    <div class="copy">
      <h2 id="join-title">{{ title }}</h2>
      <p>Če imaš stalno prebivališče v UE Maribor ali UE Pesnica in si vpisan na fakulteto ali srednjo šolo, izpolni spletno pristopnico. Potrdilo o vpisu imej pri roki.</p>
    </div>
    <div class="cta">
      <a :href="JOIN_URL" target="_blank" rel="noopener" class="btn btn-light">
        Izpolni pristopnico
        <AppIcon name="arrow-up-right" />
      </a>
      <RouterLink to="/clanstvo" class="more">Kaj dobim kot član</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.join {
  display: grid;
  gap: 24px;
  padding: 32px 24px;
  border-radius: var(--r-panel);
  background: var(--red);
  color: #fdfbf7;
}
@media (min-width: 900px) {
  .join { grid-template-columns: 1fr auto; align-items: center; gap: 48px; padding: 48px; }
}
h2 { font-size: clamp(28px, 4vw, 40px); letter-spacing: -0.02em; }
p { margin-top: 12px; color: rgba(253, 251, 247, 0.82); max-width: 40rem; }

.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; }
.btn-light { background: #fdfbf7; color: var(--red); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12); }
.btn-light:hover { background: #f3e4e0; }
.more {
  color: #fdfbf7;
  font-weight: 500;
  font-size: 15px;
  text-decoration: underline;
  text-decoration-color: rgba(253, 251, 247, 0.4);
  text-underline-offset: 4px;
}
.more:hover { text-decoration-color: #fdfbf7; }
</style>
