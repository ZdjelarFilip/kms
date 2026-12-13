<script setup>
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import TicketCard from '../components/TicketCard.vue'
import AppIcon from '../components/AppIcon.vue'
import { categories, upcoming, pastEvents, formatDate, toneFor, byWeek } from '../data/events.js'
import { series, img, srcset } from '../data/series.js'
import { projects } from '../data/projects.js'

// Jump links under the page title, as on O nas.
const anchors = [
  { hash: '#program', label: 'Program' },
  { hash: '#arhiv', label: 'Že bilo' },
  { hash: '#serije', label: 'Serije' },
  { hash: '#projekti', label: 'Projekti' },
]
// Story photos have WebP variants at 480 and 960 px plus their own width (image-variants workflow).
const coverSrcset = (ph) => {
  const stem = ph.src.replace(/^stories\//, '').replace(/\.jpg$/, '')
  return [...new Set([480, 960].filter((w) => w < ph.w).concat(ph.w))]
    .map((w) => `${import.meta.env.BASE_URL}img/w/stories/${stem}-${w}.webp ${w}w`).join(', ')
}

const active = ref('Vse')
const all = upcoming()

const shownEvents = computed(() =>
  active.value === 'Vse' ? all : all.filter((e) => e.category === active.value),
)
const groups = computed(() => byWeek(shownEvents.value))
const past = pastEvents()
const shownPast = computed(() =>
  active.value === 'Vse' ? past : past.filter((e) => e.category === active.value),
)
const shownSeries = computed(() =>
  active.value === 'Vse' ? series : series.filter((s) => s.category === active.value),
)
</script>

<template>
  <div>
    <PageHeader
      title="Kaj se dogaja v klubu"
      lead="Koncerti, kvizi, stand-up in delavnice v Pisarni na Vetrinjski 30, na Štuku in na Lentu."
    >
      <nav class="anchors" aria-label="Na tej strani">
        <RouterLink v-for="a in anchors" :key="a.hash" :to="{ hash: a.hash }" class="chip anchor">{{ a.label }}</RouterLink>
      </nav>
    </PageHeader>

    <section id="program" class="section">
      <div class="wrap">
        <div class="toolbar">
          <h2 class="h">December v klubu</h2>
          <div class="chip-row" role="group" aria-label="Filtriraj po kategoriji">
            <button
              v-for="c in categories"
              :key="c"
              type="button"
              class="chip"
              :aria-pressed="active === c"
              @click="active = c"
            >
              <span v-if="c !== 'Vse'" class="dot" :class="`dot-${toneFor(c)}`" aria-hidden="true"></span>
              {{ c }}
            </button>
          </div>
        </div>

        <!-- Grouped by week, so this week is on top and the list reads in steps, not one long run -->
        <div v-if="shownEvents.length" class="weeks">
          <section v-for="g in groups" :key="g.id" class="week" :aria-labelledby="`wk-${g.id}`">
            <h3 :id="`wk-${g.id}`" class="week-title">{{ g.label }} <span class="week-count num">{{ g.items.length }}</span></h3>
            <div class="tickets">
              <TicketCard v-for="e in g.items" :key="e.id" :event="e" calendar brief />
            </div>
          </section>
        </div>
        <p v-else class="empty">
          V tej kategoriji trenutno ni napovedanih dogodkov.
          <button type="button" class="link" @click="active = 'Vse'">Prikaži vse</button>
        </p>
      </div>
    </section>

    <section v-if="shownPast.length" id="arhiv" class="section past-section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Že bilo v 2026</h2>
            <p>Da ne bo spet »ja nisem vedo, da je blo to«</p>
          </div>
        </div>
        <ol class="past">
          <li v-for="e in shownPast" :key="e.id">
            <RouterLink :to="`/dogodek/${e.id}`" class="past-row">
              <span class="past-date num">{{ formatDate(e.date) }}</span>
              <span class="past-title">{{ e.title }}<span v-if="e.photos" class="has-photos"><AppIcon name="camera" :size="14" /> fotografije</span></span>
              <span class="meta">{{ e.place }}</span>
              <AppIcon name="arrow-right" :size="18" class="past-arrow" />
            </RouterLink>
          </li>
        </ol>
      </div>
    </section>

    <section id="serije" class="section tinted">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Serije dogodkov</h2>
            <p>Dogodki, ki se vračajo vsako leto</p>
          </div>
        </div>
        <ul class="series">
          <li v-for="s in shownSeries" :key="s.slug">
            <RouterLink :to="`/dogodki/${s.slug}`" class="series-card">
              <img :src="img(s.image.src)" :srcset="srcset(s.image.src)" sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw" :width="s.image.w" :height="s.image.h" :alt="s.image.alt" loading="lazy" decoding="async" />
              <span class="meta">{{ s.category }}</span>
              <span class="series-title">{{ s.title }}</span>
              <span class="series-lead">{{ s.lead }}</span>
            </RouterLink>
          </li>
        </ul>
        <p v-if="!shownSeries.length" class="empty">Ni serij v tej kategoriji.</p>
      </div>
    </section>

    <section id="projekti" class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Projekti</h2>
          </div>
        </div>
        <div class="projects">
          <RouterLink v-for="p in projects" :key="p.slug" :to="`/projekti/${p.slug}`" class="card project">
            <img
              v-if="p.cover"
              class="project-photo"
              :src="img(p.cover.src)"
              :srcset="coverSrcset(p.cover)"
              sizes="(min-width: 800px) 560px, 100vw"
              :width="p.cover.w"
              :height="p.cover.h"
              :alt="p.cover.alt"
              :style="p.cover.pos ? { objectPosition: p.cover.pos } : null"
              loading="lazy"
              decoding="async"
            />
            <span class="meta">{{ p.years }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.lead }}</p>
            <span class="link">Več o projektu <AppIcon name="arrow-right" :size="16" /></span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}
.h { font-size: var(--fs-h2); }

.weeks { display: grid; gap: 40px; }
.week-title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-title); margin-bottom: 16px; }
.week-count {
  display: inline-grid;
  place-items: center;
  min-width: 26px;
  height: 26px;
  padding: 0 8px;
  border-radius: var(--r-pill);
  background: var(--raised);
  font-family: var(--font-ui);
  font-size: var(--fs-meta);
  font-weight: 500;
  color: var(--ink-2);
}
.tickets { display: grid; gap: 16px; }
@media (min-width: 800px) { .tickets { grid-template-columns: 1fr 1fr; } }

.empty { color: var(--ink-2); display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.empty .link { background: none; border: 0; padding: 0; cursor: pointer; }

.tinted { background: var(--raised); }
.past-section { padding-top: 0; }
.past { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
/* Every row is one link to the event's page, with an arrow so it reads as one. */
.past li { border-bottom: 1px solid var(--line); }
.past-row {
  display: grid;
  grid-template-columns: 110px 1fr 18px;
  gap: 2px 16px;
  padding: 14px 0;
  align-items: baseline;
  color: var(--ink);
  text-decoration: none;
}
.past .meta { grid-column: 2; grid-row: 2; }
.past-arrow { grid-column: 3; grid-row: 1 / span 2; align-self: center; color: var(--ink-3); transition: transform var(--t-fast) var(--ease), color var(--t-fast) var(--ease); }
@media (min-width: 800px) {
  .past-row { grid-template-columns: 120px 1fr 260px 18px; }
  .past .meta { grid-column: 3; grid-row: 1; text-align: right; }
  .past-arrow { grid-column: 4; grid-row: 1; }
}
.past-date { font-size: var(--fs-ui); color: var(--ink-2); }
.past-title { font-family: var(--font-display); font-size: var(--fs-title); font-weight: 500; transition: color var(--t-fast) var(--ease); }
.past-row:hover .past-title { color: var(--red); }
.has-photos {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 10px;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--raised);
  font-family: var(--font-body);
  font-size: var(--fs-meta);
  font-weight: 500;
  color: var(--ink-2);
  vertical-align: 2px;
  white-space: nowrap;
}
.past-row:hover .past-arrow { color: var(--red); transform: translateX(3px); }

.series {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 24px 16px;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}
.series-card { display: grid; gap: 4px; text-decoration: none; color: var(--ink); }
.series-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--r-card);
  margin-bottom: 10px;
  transition: opacity var(--t-fast) var(--ease);
}
.series-card:hover img { opacity: 0.9; }
.series-title { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; letter-spacing: -0.01em; transition: color var(--t-fast) var(--ease); }
.series-card:hover .series-title { color: var(--red); }
.series-lead { font-size: var(--fs-small); color: var(--ink-2); }

.projects { display: grid; gap: 16px; }
@media (min-width: 800px) { .projects { grid-template-columns: 1fr 1fr; } }
.anchors { display: flex; flex-wrap: wrap; gap: 8px; }
.anchor { display: inline-flex; align-items: center; text-decoration: none; }

.project { display: grid; gap: 8px; align-content: start; text-decoration: none; color: var(--ink); transition: border-color var(--t-fast) var(--ease); }
/* Each project opens with a photo from one of its posts, edge to edge at the top of the card. */
.project-photo { display: block; width: calc(100% + 2 * var(--card-pad, 28px)); max-width: none; aspect-ratio: 16 / 9; height: auto; object-fit: cover; margin: calc(-1 * var(--card-pad, 28px)) calc(-1 * var(--card-pad, 28px)) 12px; border-radius: calc(var(--r-card) - 1px) calc(var(--r-card) - 1px) 0 0; }
.project:hover { border-color: var(--line-strong); }
.project:hover h3 { color: var(--red); }
.project h3 { font-size: var(--fs-h3); }
.project p { color: var(--ink-2); margin-bottom: 8px; }
/* The dot on each filter is the colour of that category's tickets. */
.chip { display: inline-flex; align-items: center; gap: 8px; }
.dot { width: 10px; height: 10px; border-radius: 50%; flex: none; }
.dot-ink { background: var(--night); }
.dot-red { background: var(--red); }
.dot-paper { background: var(--card); box-shadow: inset 0 0 0 1.5px var(--line-strong); }
/* On the red chosen filter every dot gets a light ring, so the red Zabava dot stays visible too. */
.chip[aria-pressed='true'] .dot { box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.85); }
</style>
