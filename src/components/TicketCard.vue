<script setup>
// Signature: every event is a paper ticket with a perforated date stub.
import { computed, ref } from 'vue'
import { dateParts, toneFor } from '../data/events.js'
import { downloadIcs } from '../lib/ics.js'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  event: { type: Object, required: true },
  compact: { type: Boolean, default: false },
  calendar: { type: Boolean, default: false },
  // Heading level of the title: a ticket in the hero sits before any h2, so it is no heading there.
  titleTag: { type: String, default: 'h3' },
  // The whole ticket opens the event page (the title link stretches over the card).
  link: { type: Boolean, default: true },
  // In lists: the description stops after two lines; the event page has all of it.
  brief: { type: Boolean, default: false },
})

const d = computed(() => dateParts(props.event.date))

// »Dodaj v koledar« punches the ticket like a conductor would: a hole appears in the stub
// and the button says it is done. The .ics file downloads at the same moment.
const punched = ref(false)
let punchTimer
function punch() {
  punched.value = true
  clearTimeout(punchTimer)
  punchTimer = setTimeout(() => { punched.value = false }, 2600)
}
function addToCalendar() {
  downloadIcs(props.event)
  punch()
}
// The event page has its own »Dodaj v koledar« button under the ticket; it punches this ticket too.
defineExpose({ punch })
const to = computed(() => (props.link && props.event.id ? `/dogodek/${props.event.id}` : null))
</script>

<template>
  <!-- The wrapper carries the hover shadow: the ticket's notches are a mask, which would cut off
       a shadow on the ticket itself, while a drop-shadow on the wrapper follows the notched shape. -->
  <div class="ticket-wrap" :class="{ lift: to }">
  <article class="ticket" :class="[`tone-${toneFor(event.category)}`, { compact, brief, linked: to, punched }]">
    <div class="main">
      <span class="cat">{{ event.category }}</span>
      <component :is="titleTag" class="title">
        <RouterLink v-if="to" :to="to" class="title-link">{{ event.title }}</RouterLink>
        <template v-else>{{ event.title }}</template>
      </component>
      <p v-if="event.text && !compact" class="text">{{ event.text }}</p>
      <p v-if="event.price && !compact" class="price">{{ event.price }}</p>
      <p class="where">
        <template v-if="event.time">
          <span class="num">{{ event.time }}<template v-if="event.end">–{{ event.end }}</template></span>
          <span class="sep" aria-hidden="true">·</span>
        </template>
        <span>{{ event.place }}</span>
      </p>
      <button v-if="calendar && event.id" type="button" class="cal" @click="addToCalendar">
        <AppIcon :name="punched ? 'check' : 'calendar'" :size="16" />
        <span aria-live="polite">{{ punched ? 'V koledarju' : 'Dodaj v koledar' }}</span>
      </button>
    </div>
    <div class="stub" :aria-label="`${d.rel ? d.rel + ', ' : ''}${d.weekday}, ${d.day}. ${d.month}`">
      <span class="wd" :class="{ rel: d.rel }">{{ d.rel || d.weekday }}</span>
      <span class="day num">{{ d.day }}</span>
      <span class="mo">{{ d.month }}</span>
    </div>
  </article>
  </div>
</template>

<style scoped>
.ticket-wrap { display: grid; transition: filter var(--t-fast) var(--ease); }
.ticket {
  --stub: 88px;
  --notch: 9px;
  --paper: var(--card);
  --fg: var(--ink);
  --fg-2: var(--ink-2);
  --perf: var(--line-strong);
  --stub-fg: var(--red);

  position: relative;
  container-type: inline-size;
  display: grid;
  grid-template-columns: 1fr var(--stub);
  min-height: 144px;
  background: var(--paper);
  color: var(--fg);
  border-radius: var(--r-card);
  /* Two half-height masks punch the notches at the perforation line. */
  -webkit-mask:
    radial-gradient(circle at calc(100% - var(--stub)) 0, transparent var(--notch), #000 calc(var(--notch) + 0.5px)) top / 100% 51% no-repeat,
    radial-gradient(circle at calc(100% - var(--stub)) 100%, transparent var(--notch), #000 calc(var(--notch) + 0.5px)) bottom / 100% 51% no-repeat;
  mask:
    radial-gradient(circle at calc(100% - var(--stub)) 0, transparent var(--notch), #000 calc(var(--notch) + 0.5px)) top / 100% 51% no-repeat,
    radial-gradient(circle at calc(100% - var(--stub)) 100%, transparent var(--notch), #000 calc(var(--notch) + 0.5px)) bottom / 100% 51% no-repeat;
}

.tone-paper { box-shadow: inset 0 0 0 1px var(--line); }
.tone-red { --paper: var(--red-fill); --fg: #fdfbf7; --fg-2: rgba(253, 251, 247, 0.78); --perf: rgba(253, 251, 247, 0.35); --stub-fg: #fdfbf7; }
.tone-ink { --paper: var(--night); --fg: var(--night-ink); --fg-2: var(--night-ink-2); --perf: rgba(239, 233, 222, 0.25); --stub-fg: #e7b8ad; }

.main { display: grid; align-content: start; gap: 8px; padding: 20px 20px 20px 24px; min-width: 0; }

.cat { font-size: var(--fs-meta); font-weight: 500; color: var(--fg-2); }

.title {
  font-family: var(--font-display);
  font-variation-settings: 'opsz' 96;
  font-size: var(--fs-h3);
  line-height: 1.15;
  letter-spacing: -0.01em;
  font-weight: 500;
}

/* Stretched link: the title's link covers the whole ticket; the calendar button sits above it. */
.title-link { color: inherit; text-decoration: none; }
.title-link::after { content: ''; position: absolute; inset: 0; border-radius: inherit; z-index: 0; }
.title-link:focus-visible { outline: none; }
.title-link:focus-visible::after { outline: 2px solid var(--fg); outline-offset: -5px; border-radius: var(--r-card); }
.linked { cursor: pointer; transition: transform var(--t-fast) var(--ease), box-shadow var(--t-fast) var(--ease); }
.linked .title { transition: opacity var(--t-fast) var(--ease); }
/* On hover the ticket lifts: a soft shadow under it and a thin edge in its perforation colour. */
@media (hover: hover) {
  .lift:hover { filter: drop-shadow(0 12px 18px rgb(40 24 16 / 0.184)) drop-shadow(0 2px 4px rgb(40 24 16 / 0.115)); }
  .lift:hover .linked { transform: translateY(-2px); box-shadow: inset 0 0 0 1px var(--perf); }
  .linked:hover .title-link { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
}
.linked:active { transform: scale(0.99); }
.cal { position: relative; z-index: 1; }

.text { font-size: var(--fs-small); line-height: 1.5; color: var(--fg-2); max-width: 32rem; }
.brief .text { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.wd.rel { font-weight: 600; color: var(--fg); }
.price { font-size: var(--fs-ui); line-height: 1.45; font-weight: 500; color: var(--fg); max-width: 32rem; }

.where {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 8px;
  font-size: var(--fs-ui);
  color: var(--fg-2);
}

/* Narrow tickets (phones, the hero): time and place on their own lines instead of a dot left hanging at a wrap. */
@container (max-width: 420px) {
  .where { flex-direction: column; gap: 2px; }
  .where .sep { display: none; }
}

/* The punch: a hole bites into the stub above the date (stays inside the ticket's mask). */
.stub { position: relative; }
.stub::before {
  content: '';
  position: absolute;
  top: 14px;
  left: 50%;
  width: 14px;
  height: 14px;
  margin-left: -7px;
  border-radius: 50%;
  background: var(--bg);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25);
  transform: scale(0);
  transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.punched .stub::before { transform: scale(1); }
.punched .day { animation: punch-day 420ms var(--ease); }
@keyframes punch-day { 30% { transform: scale(0.9) rotate(-4deg); } 100% { transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .stub::before { transition: none; }
  .punched .day { animation: none; }
}
:global(.a11y-still) .stub::before { transition: none; }
:global(.a11y-still) .punched .day { animation: none; }

.stub {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 2px;
  border-left: 2px dashed var(--perf);
  color: var(--stub-fg);
  padding: 16px 8px;
}
.wd, .mo { font-size: var(--fs-meta); font-weight: 500; }
.wd { color: var(--fg-2); }
.day {
  font-family: var(--font-display);
  font-size: var(--fs-num);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
}

.cal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  justify-self: start;
  min-height: 36px;
  margin-top: 4px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--perf);
  background: transparent;
  color: var(--fg);
  font-size: var(--fs-meta);
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--t-fast) var(--ease);
}
.cal:hover { background: color-mix(in srgb, var(--fg) 10%, transparent); }
@media (max-width: 999px) { .cal { min-height: 44px; } }
.compact { min-height: 120px; }
.compact .title { font-size: var(--fs-title); }
.compact .day { font-size: var(--fs-num-s); }
</style>
