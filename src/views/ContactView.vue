<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import OpenStatus from '../components/OpenStatus.vue'
import { contact, hours, socials, partners } from '../data/site.js'
</script>

<template>
  <div>
    <PageHeader title="Piši, pokliči ali pridi v Pisarno">
      <OpenStatus />
    </PageHeader>

    <section class="section">
      <div class="wrap grid">
        <a :href="`mailto:${contact.email}`" class="card tile">
          <AppIcon name="mail" />
          <span class="label">E-pošta</span>
          <span class="value">{{ contact.email }}</span>
          <span class="action">Napiši e-pošto <AppIcon name="arrow-right" :size="16" /></span>
        </a>
        <a :href="contact.phoneHref" class="card tile">
          <AppIcon name="phone" />
          <span class="label">Telefon · {{ contact.phonePerson }}</span>
          <span class="value num">{{ contact.phone }}</span>
          <span class="action">Pokliči <AppIcon name="arrow-right" :size="16" /></span>
        </a>
        <a :href="contact.mapUrl" target="_blank" rel="noopener" class="card tile">
          <AppIcon name="map-pin" />
          <span class="label">Naslov</span>
          <span class="value">{{ contact.street }}, {{ contact.city }}</span>
          <span class="action">Odpri v zemljevidu <AppIcon name="arrow-up-right" :size="16" /></span>
        </a>
      </div>

      <div class="wrap lower">
        <div>
          <h2 class="h3">Uradne ure</h2>
          <dl class="hours">
            <div v-for="h in hours" :key="h.label" class="hrow">
              <dt>{{ h.long }}</dt>
              <dd class="num">{{ h.open }}–{{ h.close }}</dd>
            </div>
            <div class="hrow">
              <dt>Sobota in nedelja</dt>
              <dd>zaprto</dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 class="h3">Družbena omrežja</h2>
          <ul class="list">
            <li v-for="s in socials" :key="s.id">
              <a :href="s.url" target="_blank" rel="noopener" class="row">
                <AppIcon :name="s.id" /> {{ s.label }}
                <AppIcon name="arrow-up-right" :size="16" class="end" />
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 id="partnerji" class="h3">Partnerji</h2>
          <ul class="list">
            <li v-for="p in partners" :key="p.label">
              <a :href="p.url" target="_blank" rel="noopener" class="row">
                <AppIcon name="globe" /> {{ p.label }}
                <AppIcon name="arrow-up-right" :size="16" class="end" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.grid { display: grid; gap: 16px; }
@media (min-width: 900px) { .grid { grid-template-columns: repeat(3, 1fr); } }
.tile {
  display: grid;
  gap: 4px;
  text-decoration: none;
  color: var(--ink);
  padding: 24px;
  transition: border-color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
}
.tile > svg { color: var(--ink-3); margin-bottom: 16px; }
/* Each card says what a tap does: write, call, or open the map (Google Maps opens the Maps app on a phone). */
.action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  font-size: var(--fs-ui);
  font-weight: 500;
  color: var(--ink);
}
.action :deep(svg) { margin: 0; color: currentColor; transition: transform var(--t-fast) var(--ease); }
.tile:hover { border-color: var(--line-strong); }
.tile:hover .action { color: var(--red); }
.tile:hover .action :deep(svg) { transform: translateX(3px); }
.label { font-size: var(--fs-ui); color: var(--ink-3); }
.value { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; letter-spacing: -0.01em; overflow-wrap: anywhere; }

.lower { display: grid; gap: 40px; margin-top: 64px; }
/* Same columns and the same 16px gutter as the cards above, so each block starts under a card. */
@media (min-width: 900px) { .lower { grid-template-columns: repeat(3, 1fr); column-gap: 16px; row-gap: 48px; } }
.h3 { font-size: var(--fs-h3); margin-bottom: 16px; }
/* Hours use the same 48px rows and hairlines as the two lists beside them: day at the start, time at the end. */
.hours { margin: 0; border-top: 1px solid var(--line); }
.hrow { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 48px; border-bottom: 1px solid var(--line); }
.hrow dt { color: var(--ink-2); }
.hrow dd { margin: 0; font-weight: 500; white-space: nowrap; }
.list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.row {
  display: grid;
  grid-template-columns: 18px 1fr 16px;
  gap: 10px;
  align-items: center;
  min-height: 48px;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--ink);
  font-weight: 500;
}
.row svg { color: var(--ink-3); }
.row:hover { color: var(--red); }
.end { justify-self: end; }
</style>
