<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import OpenStatus from '../components/OpenStatus.vue'
import TicketCard from '../components/TicketCard.vue'
import { contact, hours } from '../data/site.js'
import { upcoming } from '../data/events.js'
import { img, srcset, photos } from '../data/series.js'
import PhotoCredit from '../components/PhotoCredit.vue'

// Pisarna novembra 2026: jazz večer, kavč in oder na Džem sessionu.
const room = { ...photos.jazzCrowd, alt: 'Pisarna polna poslušalcev na jazz večeru, november 2026' }
const sofa = photos.dzem3
const stage = photos.dzem1

const atOffice = upcoming().filter((e) => e.place.startsWith('Pisarna')).slice(0, 2)

const uses = [
  { title: 'Delo in učenje', text: 'Prostor, kjer vsak najde svoje mesto za delo. V centru mesta in v dobri družbi.' },
  { title: 'Kvizi in delavnice', text: 'Pub kviz, božična trivia, kvačkanje in Mario Kart turnir so na decembrskem programu.' },
  { title: 'Koncerti in džemi', text: 'Pisarniški petki, sobotni špili in jazz v Pisarni. Novembra DmB Projekt, Anomalo in Rene Grajfoner brings fellowship, na džem sessionih pa oder za vse.' },
  { title: 'Praznična Pisarna', text: 'Decembra lučke, smreka in praznična ponudba pijač: kuhanček, za bolj nežne pa vroča čokolada.' },
]
</script>

<template>
  <div>
    <PageHeader
      title="Pisarna na Vetrinjski 30"
      lead="Od leta 2017 ima klub svoj prostor sredi Maribora. Čez dan delovni prostor, zvečer kvizi, delavnice in koncerti."
    >
      <OpenStatus />
    </PageHeader>

    <section class="photos-section">
      <div class="wrap photos" data-gallery>
        <img v-zoom :src="img(room.src)" :srcset="srcset(room.src)" sizes="(min-width: 900px) 66vw, 100vw" :width="room.w" :height="room.h" :alt="room.alt" fetchpriority="high" />
        <img v-zoom :src="img(sofa.src)" :srcset="srcset(sofa.src)" sizes="(min-width: 900px) 33vw, 50vw" :width="sofa.w" :height="sofa.h" :alt="sofa.alt" loading="lazy" decoding="async" />
        <img v-zoom :src="img(stage.src)" :srcset="srcset(stage.src)" sizes="(min-width: 900px) 33vw, 50vw" :width="stage.w" :height="stage.h" :alt="stage.alt" loading="lazy" decoding="async" />
      </div>
      <div class="wrap">
        <PhotoCredit :photos="[room, sofa, stage]" />
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <ul class="uses">
          <li v-for="u in uses" :key="u.title">
            <h2>{{ u.title }}</h2>
            <p>{{ u.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section tinted">
      <div class="wrap">
        <div class="section-head">
          <h2>Pridi mimo</h2>
        </div>
        <div class="split">
          <div class="col">
            <h3 class="label">Kje in kdaj</h3>
            <div class="card visit">
              <p class="addr">{{ contact.street }}<br />{{ contact.city }}</p>
              <dl class="hours">
                <template v-for="h in hours" :key="h.label">
                  <dt>{{ h.long }}</dt>
                  <dd class="num">{{ h.open }}–{{ h.close }}</dd>
                </template>
                <dt>Sobota in nedelja</dt>
                <dd>zaprto</dd>
              </dl>
              <a :href="contact.mapUrl" target="_blank" rel="noopener" class="map-row">
                <AppIcon name="map-pin" /> Odpri v zemljevidu
                <AppIcon name="arrow-up-right" :size="16" class="go" />
              </a>
            </div>
          </div>
          <div v-if="atOffice.length" class="col">
            <h3 class="label">Naslednje v Pisarni</h3>
            <div class="soon">
              <TicketCard v-for="e in atOffice" :key="e.id" :event="e" compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.photos-section { padding-top: 0; }
.photos { display: grid; gap: 12px; grid-template-columns: 1fr 1fr; }
.photos img { width: 100%; height: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: var(--r-card); }
.photos img:first-child { grid-column: 1 / -1; aspect-ratio: 16 / 9; }
@media (min-width: 900px) {
  .photos { grid-template-columns: 2fr 1fr; grid-template-rows: 220px 220px; }
  .photos img, .photos img:first-child { aspect-ratio: auto; }
  .photos img:first-child { grid-column: 1; grid-row: 1 / 3; }
}
.uses { list-style: none; margin: 0; padding: 0; display: grid; border-top: 1px solid var(--line-strong); }
@media (min-width: 800px) { .uses { grid-template-columns: 1fr 1fr; column-gap: 48px; } }
.uses li { display: grid; gap: 6px; align-content: start; padding: 24px 0; border-bottom: 1px solid var(--line-strong); }
.uses h2 { font-size: var(--fs-h3); font-weight: 500; letter-spacing: -0.01em; }
.uses p { color: var(--ink-2); font-size: var(--fs-small); }

.tinted { background: var(--raised); }
.split { display: grid; gap: 40px; }
@media (min-width: 900px) { .split { grid-template-columns: 1fr 1fr; gap: 64px; } }
/* Both columns open with the same small label, so the card and the tickets start on one line
   and, being the same height, end on one line too. */
.col { display: grid; grid-template-rows: auto 1fr; gap: 20px; align-content: start; }
.label { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; color: var(--ink); } /* as the parts of Kontakt */
.visit { display: flex; flex-direction: column; gap: 20px; }
/* The address is the card's title, in the same type as the ticket titles beside it. */
.addr { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; letter-spacing: -0.01em; line-height: 1.25; }
.hours { display: grid; grid-template-columns: auto 1fr; gap: 6px 24px; margin: 0; }
.hours dt { color: var(--ink-2); }
.hours dd { margin: 0; font-weight: 500; }
.hours dt, .hours dd { white-space: nowrap; }
/* The map link is the card's last row, like the rows on the Kontakt page. */
.map-row {
  display: flex; align-items: center; gap: 10px;
  min-height: 52px; margin: auto -28px -28px; padding: 0 28px;
  border-top: 1px solid var(--line);
  border-radius: 0 0 var(--r-card) var(--r-card);
  font-weight: 500; color: var(--ink); text-decoration: none;
}
.map-row :deep(svg) { color: var(--ink-3); flex: none; }
.map-row .go { margin-left: auto; transition: transform 0.2s; }
.map-row:hover { background: var(--raised); color: var(--red); }
.map-row:hover .go { transform: translate(2px, -2px); }
/* The tickets share the column's height, so their bottom edge meets the card's bottom edge exactly. */
.soon { display: grid; gap: 12px; grid-auto-rows: 1fr; }
@media (max-width: 400px) {
  .card.visit { padding: 20px; }
  .map-row { margin: auto -20px -20px; padding: 0 20px; }
  .hours { gap: 6px 16px; font-size: var(--fs-small); }
}
</style>
