<script setup>
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import TicketCard from '../components/TicketCard.vue'
import AppIcon from '../components/AppIcon.vue'
import { categories, upcoming, series, projects } from '../data/events.js'

const active = ref('Vse')
const all = upcoming()

const shownEvents = computed(() =>
  active.value === 'Vse' ? all : all.filter((e) => e.category === active.value),
)
const shownSeries = computed(() =>
  active.value === 'Vse' ? series : series.filter((s) => s.category === active.value),
)
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Dogodki in projekti"
      title="Kaj se dogaja v klubu"
      lead="Koncerti, predavanja, stand-up in gledališče – večinoma v Pisarni na Vetrinjski 30. Za novosti se prijavi na novice ali nas spremljaj na Instagramu."
    />

    <section class="section">
      <div class="wrap">
        <div class="toolbar">
          <h2 class="h">Prihajajoče</h2>
          <div class="chip-row" role="group" aria-label="Filtriraj po kategoriji">
            <button
              v-for="c in categories"
              :key="c"
              type="button"
              class="chip"
              :aria-pressed="active === c"
              @click="active = c"
            >
              {{ c }}
            </button>
          </div>
        </div>

        <div v-if="shownEvents.length" class="tickets">
          <TicketCard v-for="e in shownEvents" :key="e.id" :event="e" />
        </div>
        <p v-else class="empty">
          V tej kategoriji trenutno ni napovedanih dogodkov.
          <button type="button" class="link" @click="active = 'Vse'">Prikaži vse</button>
        </p>
      </div>
    </section>

    <section class="section tinted">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Serije dogodkov</h2>
            <p>Dogodki, ki se vračajo vsako leto. Termine objavimo v napovedniku in na družbenih omrežjih.</p>
          </div>
        </div>
        <ul class="series">
          <li v-for="s in shownSeries" :key="s.title">
            <span class="series-title">{{ s.title }}</span>
            <span class="meta">{{ s.category }}</span>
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
            <p>Dolgoročni projekti kluba, ki presegajo en večer.</p>
          </div>
        </div>
        <div class="projects">
          <article v-for="p in projects" :key="p.title" class="card project">
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
            <a :href="p.url" target="_blank" rel="noopener" class="link">
              {{ p.linkLabel || 'Več o projektu' }} <AppIcon name="arrow-up-right" :size="16" />
            </a>
          </article>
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
.h { font-size: clamp(28px, 4vw, 40px); letter-spacing: -0.02em; }

.tickets { display: grid; gap: 16px; }
@media (min-width: 800px) { .tickets { grid-template-columns: 1fr 1fr; } }

.empty { color: var(--ink-2); display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.empty .link { background: none; border: 0; padding: 0; cursor: pointer; }

.tinted { background: var(--raised); }

.series {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  border-top: 1px solid var(--line-strong);
}
.series li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 4px;
  border-bottom: 1px solid var(--line-strong);
}
@media (min-width: 800px) { .series { column-gap: 32px; } }
.series-title { font-family: var(--font-display); font-size: 22px; font-weight: 500; letter-spacing: -0.01em; }

.projects { display: grid; gap: 16px; }
@media (min-width: 800px) { .projects { grid-template-columns: 1fr 1fr; } }
.project { display: grid; gap: 8px; align-content: start; }
.project h3 { font-size: 22px; letter-spacing: -0.01em; }
.project p { color: var(--ink-2); margin-bottom: 8px; }
</style>
