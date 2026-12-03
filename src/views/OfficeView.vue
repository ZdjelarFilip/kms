<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import OpenStatus from '../components/OpenStatus.vue'
import TicketCard from '../components/TicketCard.vue'
import { contact, hours } from '../data/site.js'
import { upcoming } from '../data/events.js'

const atOffice = upcoming().filter((e) => e.place.startsWith('Pisarna')).slice(0, 2)

const uses = [
  { icon: 'desk', title: 'Delo in učenje', text: 'Prostor, kjer vsak najde svoje mesto za delo – v centru mesta, z dobro družbo.' },
  { icon: 'lightbulb', title: 'Kvizi in delavnice', text: 'Pub kviz, božična trivia, kvačkanje, Mario Kart turnir – decembrski program je poln.' },
  { icon: 'music', title: 'Petkovi koncerti', text: 'Mladi glasbeniki na malem odru v Pisarni – decembra Sophy & The Engineers.' },
  { icon: 'users', title: 'Mreženje', text: 'Spoznaj ljudi, s katerimi lahko zaženeš naslednji projekt.' },
]
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Pisarna"
      title="Pisarna na Vetrinjski 30"
      lead="Od leta 2017 ima klub svoj prostor sredi Maribora. Čez dan delovni prostor, zvečer kvizi, delavnice in koncerti."
    >
      <OpenStatus />
    </PageHeader>

    <section class="section">
      <div class="wrap">
        <ul class="uses">
          <li v-for="u in uses" :key="u.title">
            <AppIcon :name="u.icon" />
            <h2>{{ u.title }}</h2>
            <p>{{ u.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section tinted">
      <div class="wrap split">
        <div class="visit">
          <h2 class="h2">Pridi mimo</h2>
          <p class="addr">{{ contact.street }}<br />{{ contact.city }}</p>
          <dl class="hours">
            <template v-for="h in hours" :key="h.label">
              <dt>{{ h.label }}</dt>
              <dd class="num">{{ h.open }}–{{ h.close }}</dd>
            </template>
            <dt>Sobota in nedelja</dt>
            <dd>zaprto</dd>
          </dl>
          <a :href="contact.mapUrl" target="_blank" rel="noopener" class="btn btn-secondary">
            <AppIcon name="map-pin" /> Odpri v zemljevidu
          </a>
        </div>
        <div class="soon">
          <h3>Naslednje v Pisarni</h3>
          <TicketCard v-for="e in atOffice" :key="e.id" :event="e" compact />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.uses { list-style: none; margin: 0; padding: 0; display: grid; gap: 32px; }
@media (min-width: 700px) { .uses { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1000px) { .uses { grid-template-columns: repeat(4, 1fr); } }
.uses li { display: grid; gap: 8px; align-content: start; }
.uses svg { color: var(--red); margin-bottom: 8px; }
.uses h2 { font-size: 22px; letter-spacing: -0.01em; }
.uses p { color: var(--ink-2); font-size: 15px; }

.tinted { background: var(--raised); }
.split { display: grid; gap: 40px; }
@media (min-width: 900px) { .split { grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; } }
.h2 { font-size: clamp(28px, 4vw, 40px); letter-spacing: -0.02em; }
.visit { display: grid; gap: 20px; justify-items: start; }
.addr { font-size: 20px; line-height: 1.4; }
.hours { display: grid; grid-template-columns: auto auto; gap: 6px 24px; margin: 0; }
.hours dt { color: var(--ink-2); }
.hours dd { margin: 0; font-weight: 500; }
.soon { display: grid; gap: 12px; }
.soon h3 { font-family: var(--font-ui); font-size: 14px; font-weight: 500; color: var(--ink-2); }
</style>
