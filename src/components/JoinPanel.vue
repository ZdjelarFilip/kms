<script setup>
// The one place the online join form is promoted. Brief: "atraktiven dostop do povezave za včlanitev".
// A calm tile: the red is the button, not the background.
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
      <p>Za dijake in študente s stalnim prebivališčem v UE Maribor ali UE Pesnica. Potrebuješ le potrdilo o vpisu.</p>
    </div>
    <div class="cta">
      <a :href="JOIN_URL" target="_blank" rel="noopener" class="btn btn-primary">
        Izpolni pristopnico
        <AppIcon name="arrow-up-right" />
      </a>
      <RouterLink to="/clanstvo" class="btn btn-secondary">Kaj dobim kot član <AppIcon name="arrow-right" :size="18" /></RouterLink>
    </div>
  </section>
</template>

<style scoped>
.join {
  display: grid;
  gap: 28px;
  padding: 40px 28px;
  border-radius: var(--r-panel);
  background: var(--raised);
}
@media (min-width: 900px) {
  .join { grid-template-columns: 1fr auto; align-items: center; gap: 48px; padding: 56px; }
}
h2 { font-size: var(--fs-h2); max-width: 16ch; }
p { margin-top: 16px; color: var(--ink-2); max-width: 36rem; }
.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.cta .btn-secondary:hover { background: var(--card); } /* the panel is already the raised tone */
</style>
