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
import { keyInfo } from '../data/news.js'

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

// Date and time on one line: »Torek, 15. december 2026 ob 18.00« (or »od 17.00 do 20.00«).
const whenLine = computed(() => {
  const e = event.value
  if (!e) return ''
  const day = longDate(e.date)
  const date = day.charAt(0).toUpperCase() + day.slice(1)
  if (!e.time) return date
  return e.end ? `${date} od ${e.time} do ${e.end}` : `${date} ob ${e.time}`
})
// The same countdown as the news: Še 2 dni, Jutri, Danes, Končano.
const countdown = computed(() => (event.value ? keyInfo({ key: { date: event.value.date } }) : null))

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
  <article v-if="event" class="section detail">
    <div class="wrap narrow">
      <RouterLink to="/dogodki" class="back"><AppIcon name="arrow-left" :size="16" /> Vsi dogodki</RouterLink>

      <!-- The price stands in the facts below, so the ticket leaves it out. -->
      <TicketCard ref="heroTicket" :event="{ ...event, price: null }" title-tag="h1" :link="false" class="hero-ticket" />

      <p v-if="past" class="past-note">
        <AppIcon name="calendar" :size="18" />
        {{ event.photos?.length ? 'Ta dogodek je že mimo. Spodaj so fotografije in naslednji dogodki.' : 'Ta dogodek je že mimo. Spodaj so naslednji.' }}
      </p>

      <!-- Quiet rows as on Kontakt and in the news: label | value | action, no icons. -->
      <dl class="facts">
        <div>
          <dt>Kdaj</dt>
          <dd class="num">{{ whenLine }}</dd>
          <dd class="act" :class="{ done: countdown?.past }">{{ countdown?.left }}</dd>
        </div>
        <div>
          <dt>Kje</dt>
          <dd>{{ event.place }}</dd>
          <dd class="act"><a :href="mapUrl" target="_blank" rel="noopener">Zemljevid <AppIcon name="arrow-up-right" :size="14" /></a></dd>
        </div>
        <div v-if="event.price">
          <dt>{{ event.priceLabel || 'Vstopnina' }}</dt>
          <dd>{{ event.price }}</dd>
        </div>
        <div v-if="event.news">
          <dt>Več</dt>
          <dd><RouterLink :to="event.news.to">{{ event.news.label }}</RouterLink></dd>
        </div>
        <div v-if="inSeries">
          <dt>Serija</dt>
          <dd><RouterLink :to="`/dogodki/${inSeries.slug}`">{{ inSeries.title }}</RouterLink></dd>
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
            :sizes="event.photos.length === 1 ? '(min-width: 1260px) 1200px, 100vw' : `(min-width: 900px) min(34vw, 400px), ${event.photos.length === 3 && i === 0 ? '100vw' : '50vw'}`"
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
        Cene in prijave objavimo na
        <a href="https://www.instagram.com/klubmariborskihstudentov/" target="_blank" rel="noopener">Instagramu</a>.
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
/* Phones and tablets: one column at an article's measure. From 900px the page uses its full width
   (see the end of this block). */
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

/* Same rows as Kontakt: label | value | action, hairlines, no icons. A row without an action lets
   its value run across both columns. */
.facts { margin: 40px 0 0; border-top: 1px solid var(--line-strong); }
.facts > div { display: grid; grid-template-columns: 10em minmax(0, 1fr) auto; gap: 16px; align-items: baseline; padding: 22px 0; border-bottom: 1px solid var(--line); }
.facts dt { color: var(--ink-3); }
.facts dd { margin: 0; color: var(--ink); }
.facts dd:last-child:not(.act) { grid-column: 2 / -1; }
.facts .act { font-size: var(--fs-small); white-space: nowrap; color: var(--red); font-weight: 600; }
.facts .act.done { color: var(--ink-3); font-weight: 400; }
.facts .act a { display: inline-flex; align-items: center; gap: 4px; font-weight: 400; }
.facts a, .hint a { color: var(--red); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.facts a:hover, .hint a:hover { color: var(--red-hover); }
/* Phones: label above value, the action under it. */
@media (max-width: 639px) {
  .facts > div { grid-template-columns: 1fr; gap: 4px; padding: 18px 0; }
  .facts dd:last-child:not(.act) { grid-column: auto; }
}

.photos { margin-top: var(--block); }
/* Subtitles in the text's own typeface, as on Kontakt and in articles. */
.photos h2, .more h2 { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; margin-bottom: 20px; }
.photo-grid { display: grid; gap: 12px; grid-template-columns: 1fr 1fr; }
.photo-grid img { width: 100%; height: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: var(--r-card); }
.photo-grid.n1 img, .photo-grid.n3 img:first-child { grid-column: 1 / -1; }

.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
@media (max-width: 599px) { .actions .btn { flex: 1 1 100%; justify-content: center; } }
.hint { margin-top: 16px; font-size: var(--fs-small); color: var(--ink-2); }

.more { margin-top: var(--block); }
.more-list { display: grid; gap: 12px; }
@media (min-width: 800px) { .more-list { grid-template-columns: 1fr 1fr; gap: 16px; } }

/* Computers: the whole page across the page width. The ticket runs edge to edge with its text kept
   to a reading length; the facts are rows with the label in a 240px column, as the titles on Novice
   and Kontakt; three photos sit in one row; »Še prihaja« in two columns as on Dogodki. */
@media (min-width: 900px) {
  .narrow > * { max-width: none; }
  .hero-ticket :deep(.text) { max-width: 65ch; }
  .facts > div { grid-template-columns: 240px minmax(0, 1fr) auto; column-gap: 48px; }
  .photo-grid.n3 { grid-template-columns: repeat(3, 1fr); }
  .photo-grid.n3 img:first-child { grid-column: auto; }
  .photo-grid.n1 img { aspect-ratio: 21 / 9; }
}
.missing { margin: 16px 0 24px; }
</style>
