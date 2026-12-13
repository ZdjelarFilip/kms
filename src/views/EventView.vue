<script setup>
// One event: everything a ticket holds, plus calendar, map and sharing. Reached by tapping a ticket.
import { computed, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import TicketCard from '../components/TicketCard.vue'
import PhotoCredit from '../components/PhotoCredit.vue'
import { findEvent, isPast, longDate, upcoming } from '../data/events.js'
import { series, img, srcset } from '../data/series.js'
import { contact } from '../data/site.js'
import { downloadIcs } from '../lib/ics.js'

// »Dodaj v koledar« downloads the event and punches the ticket above, as on the Dogodki page.
const heroTicket = ref(null)
function addToCalendar() {
  downloadIcs(event.value)
  heroTicket.value?.punch()
}

const props = defineProps({ id: { type: String, required: true } })

const event = computed(() => findEvent(props.id))
const past = computed(() => event.value && isPast(event.value))
const inSeries = computed(() => series.find((s) => s.slug === event.value?.series) || null)
const others = computed(() => upcoming().filter((e) => e.id !== props.id).slice(0, 3))

const when = computed(() => {
  const e = event.value
  if (!e || !e.time) return ''
  return e.end ? `${e.time}–${e.end}` : e.time
})

const mapUrl = computed(() => {
  const place = event.value?.place || ''
  if (/Vetrinjska/.test(place)) return contact.mapUrl
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, Maribor`)}`
})

// Share sheet on phones, copy the link elsewhere.
const copied = ref(false)
async function share() {
  const url = window.location.href
  const e = event.value
  if (navigator.share) {
    try { await navigator.share({ title: e.title, text: `${e.title}, ${longDate(e.date)} ob ${e.time}`, url }) } catch { /* closed */ }
    return
  }
  try {
    await navigator.clipboard.writeText(url)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch { /* no clipboard */ }
}
</script>

<template>
  <article v-if="event" class="section">
    <div class="wrap narrow">
      <RouterLink to="/dogodki" class="back"><AppIcon name="arrow-left" :size="16" /> Vsi dogodki</RouterLink>

      <!-- The price stands in the facts below, so the ticket leaves it out. -->
      <TicketCard ref="heroTicket" :event="{ ...event, price: null }" title-tag="h1" :link="false" class="hero-ticket" />

      <p v-if="past" class="past-note">
        <AppIcon name="calendar" :size="18" />
        {{ event.photos?.length ? 'Ta dogodek je že mimo. Spodaj so fotografije in naslednji dogodki.' : 'Ta dogodek je že mimo. Spodaj so naslednji.' }}
      </p>

      <dl class="facts">
        <div>
          <dt><AppIcon name="calendar" :size="18" /> Kdaj</dt>
          <dd><span class="cap">{{ longDate(event.date) }}</span><template v-if="when"><br /><span class="num">{{ when }}</span></template></dd>
        </div>
        <div>
          <dt><AppIcon name="map-pin" :size="18" /> Kje</dt>
          <dd>
            {{ event.place }}<br />
            <a :href="mapUrl" target="_blank" rel="noopener" class="link">Zemljevid <AppIcon name="arrow-up-right" :size="14" /></a>
          </dd>
        </div>
        <div v-if="event.price">
          <dt><AppIcon name="users" :size="18" /> {{ event.priceLabel || 'Vstopnina' }}</dt>
          <dd>{{ event.price }}</dd>
        </div>
        <div v-if="event.news">
          <dt><AppIcon name="file-text" :size="18" /> Več</dt>
          <dd><RouterLink :to="event.news.to" class="link">{{ event.news.label }} <AppIcon name="arrow-right" :size="14" /></RouterLink></dd>
        </div>
        <div v-if="inSeries">
          <dt><AppIcon name="music" :size="18" /> Serija</dt>
          <dd><RouterLink :to="`/dogodki/${inSeries.slug}`" class="link">{{ inSeries.title }} <AppIcon name="arrow-right" :size="14" /></RouterLink></dd>
        </div>
      </dl>

      <section v-if="event.photos?.length" class="photos" aria-labelledby="photos-title">
        <h2 id="photos-title">Fotografije</h2>
        <div class="photo-grid" :class="`n${event.photos.length}`" data-gallery>
          <img
            v-for="(p, i) in event.photos"
            :key="p.src"
            v-zoom
            :src="img(p.src)" :srcset="srcset(p.src)"
            :sizes="event.photos.length === 1 || (event.photos.length === 3 && i === 0) ? '(min-width: 840px) 760px, 100vw' : '(min-width: 840px) 374px, 50vw'"
            :width="p.w" :height="p.h" :alt="p.alt" loading="lazy" decoding="async"
          />
        </div>
        <PhotoCredit :photos="event.photos" :post="event.post" />
      </section>

      <div v-if="!past" class="actions">
        <button type="button" class="btn btn-primary" @click="addToCalendar">
          <AppIcon name="calendar" /> Dodaj v koledar
        </button>
        <button type="button" class="btn btn-secondary" @click="share">
          {{ copied ? 'Povezava kopirana' : 'Pošlji prijatelju' }}
        </button>
      </div>
      <p v-if="!past && !event.price" class="hint">
        Cene in prijave objavimo na Instagramu
        <a href="https://www.instagram.com/klubmariborskihstudentov/" target="_blank" rel="noopener" class="link">@klubmariborskihstudentov</a>.
      </p>

      <section v-if="others.length" class="more" aria-labelledby="more-title">
        <h2 id="more-title">Še prihaja</h2>
        <div class="more-list">
          <TicketCard v-for="e in others" :key="e.id" :event="e" compact />
        </div>
      </section>
    </div>
  </article>

  <section v-else class="section">
    <div class="wrap narrow">
      <h1>Tega dogodka ni</h1>
      <p class="lead missing">Morda je povezava napačna ali pa je dogodek odpovedan.</p>
      <RouterLink to="/dogodki" class="btn btn-secondary">Vsi dogodki</RouterLink>
    </div>
  </section>
</template>

<style scoped>
/* The reading column starts at the page's left edge, like every other page, and keeps an article's measure. */
.narrow > * { max-width: 760px; }
.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: var(--fs-ui);
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  margin-bottom: 16px;
}
.back:hover { color: var(--ink); }

.hero-ticket :deep(.title) { font-size: var(--fs-h2); line-height: 1.08; }
.hero-ticket :deep(.text) { font-size: var(--fs-body); max-width: none; }

/* Same 32px step under the ticket as the facts below it; a quiet notice, not a loose line of text. */
.past-note {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 32px;
  padding: 14px 18px;
  border-radius: var(--r-ctl);
  background: var(--raised);
  font-weight: 500;
  color: var(--ink-2);
}
.past-note :deep(svg) { flex: none; color: var(--ink-3); }

.facts { display: grid; gap: 0; margin: 32px 0 0; border-top: 1px solid var(--line); }
.facts > div {
  display: grid;
  grid-template-columns: 132px 1fr;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
}
.facts dt { display: inline-flex; align-items: flex-start; gap: 8px; font-size: var(--fs-small); font-weight: 500; color: var(--ink-2); }
.facts dt :deep(svg) { margin-top: 2px; flex: none; }
.facts dd { margin: 0; font-size: var(--fs-body); line-height: 1.5; }
.facts .link { display: inline-flex; align-items: center; gap: 4px; min-height: 32px; font-size: var(--fs-small); }
.cap::first-letter { text-transform: uppercase; }
/* Phones: label above value, so the value gets the full width. */
@media (max-width: 599px) {
  .facts > div { grid-template-columns: 1fr; gap: 4px; }
}

.photos { margin-top: 48px; }
.photos h2 { font-size: var(--fs-h3); margin-bottom: 16px; }
.photo-grid { display: grid; gap: 12px; grid-template-columns: 1fr 1fr; }
.photo-grid img { width: 100%; height: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: var(--r-card); }
.photo-grid.n1 img, .photo-grid.n3 img:first-child { grid-column: 1 / -1; }

.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
@media (max-width: 599px) { .actions .btn { flex: 1 1 100%; justify-content: center; } }
.hint { margin-top: 16px; font-size: var(--fs-small); color: var(--ink-2); }

.more { margin-top: 64px; }
.more h2 { font-size: var(--fs-h3); margin-bottom: 16px; }
.more-list { display: grid; gap: 12px; }
.missing { margin: 16px 0 24px; }
</style>
