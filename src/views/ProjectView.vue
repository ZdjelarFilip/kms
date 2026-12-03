<script setup>
import { computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { findProject, projects } from '../data/projects.js'
import { formatDate } from '../data/events.js'
import { contact } from '../data/site.js'

const props = defineProps({ slug: { type: String, required: true } })
const p = computed(() => findProject(props.slug))
const others = computed(() => projects.filter((x) => x.slug !== props.slug))
</script>

<template>
  <article v-if="p" class="section">
    <div class="wrap">
      <RouterLink to="/dogodki#projekti" class="back"><AppIcon name="arrow-left" :size="16" /> Vsi projekti</RouterLink>
      <div class="split">
        <header>
          <span class="eyebrow">Projekt · {{ p.years }}</span>
          <h1>{{ p.title }}</h1>
          <p class="lead">{{ p.lead }}</p>
          <div class="prose body">
            <p v-for="(b, i) in p.body" :key="i">{{ b }}</p>
          </div>
          <div v-if="p.cta" class="cta">
            <a :href="p.cta.url" target="_blank" rel="noopener" class="btn btn-primary">
              {{ p.cta.label }} <AppIcon name="arrow-up-right" />
            </a>
            <span class="meta">{{ p.cta.note }}</span>
          </div>
          <a v-if="p.slug === 'za-medije'" :href="`mailto:${contact.email}`" class="btn btn-primary cta">
            <AppIcon name="mail" /> {{ contact.email }}
          </a>
        </header>

        <section :aria-label="p.entriesTitle">
          <h2 class="list-title">{{ p.entriesTitle }}</h2>
          <ol class="entries">
            <li v-for="e in p.entries" :key="e.title">
              <span class="e-title">{{ e.title }}</span>
              <span class="meta num">{{ formatDate(e.date) }}</span>
            </li>
          </ol>
        </section>
      </div>

      <nav class="others" aria-label="Drugi projekti">
        <span class="meta">Drugi projekti</span>
        <RouterLink v-for="o in others" :key="o.slug" :to="`/projekti/${o.slug}`" class="chip other">{{ o.title }}</RouterLink>
      </nav>
    </div>
  </article>

  <section v-else class="section">
    <div class="wrap">
      <h1>Tega projekta ni</h1>
      <RouterLink to="/dogodki" class="btn btn-secondary">Dogodki in projekti</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  margin-bottom: 24px;
}
.back:hover { color: var(--ink); }
.split { display: grid; gap: 48px; }
@media (min-width: 960px) { .split { grid-template-columns: 1.1fr 1fr; gap: 80px; align-items: start; } }
h1 { font-size: clamp(36px, 5.5vw, 60px); letter-spacing: -0.03em; line-height: 1.04; margin-bottom: 20px; }
.body { margin-top: 24px; }
.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin-top: 28px; width: fit-content; }
.list-title { font-family: var(--font-ui); font-size: 14px; font-weight: 500; color: var(--ink-2); margin-bottom: 8px; }
.entries { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.entries li {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}
.e-title { font-family: var(--font-display); font-size: 19px; font-weight: 500; }
.entries .meta { flex: none; }
.others { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 64px; padding-top: 24px; border-top: 1px solid var(--line); }
.others .meta { margin-right: 8px; }
.other { display: inline-flex; align-items: center; text-decoration: none; }
</style>
