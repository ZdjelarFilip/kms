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
  <article v-if="p" class="section detail">
    <div class="wrap">
      <RouterLink to="/dogodki#projekti" class="back"><AppIcon name="arrow-left" :size="16" /> Vsi projekti</RouterLink>
      <div class="split">
        <header>
          <h1>{{ p.title }}</h1>
          <p class="meta years">Projekt KMŠ · {{ p.years }}</p>
          <p class="lead">{{ p.lead }}</p>
          <div class="prose body">
            <p v-for="(b, i) in p.body" :key="i">{{ b }}</p>
          </div>
          <div v-if="p.cta" class="cta">
            <RouterLink v-if="p.cta.to" :to="p.cta.to" class="btn btn-primary">
              {{ p.cta.label }} <AppIcon name="arrow-right" />
            </RouterLink>
            <a v-else :href="p.cta.url" target="_blank" rel="noopener" class="btn btn-primary">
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
              <RouterLink v-if="e.post" :to="`/projekti/${p.slug}/${e.post}`" class="entry">
                <span class="e-title">{{ e.title }}</span>
                <span class="e-end">
                  <span class="meta num">{{ formatDate(e.date) }}</span>
                  <AppIcon name="arrow-right" :size="18" class="e-arrow" />
                </span>
              </RouterLink>
              <div v-else class="entry">
                <span class="e-title">{{ e.title }}</span>
                <span class="meta num">{{ formatDate(e.date) }}</span>
              </div>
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
  font-size: var(--fs-ui);
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  margin-bottom: 24px;
}
.back:hover { color: var(--ink); }
.split { display: grid; gap: 48px; }
@media (min-width: 960px) { .split { grid-template-columns: 1.1fr 1fr; gap: 80px; align-items: start; } }
h1 { font-size: var(--fs-h1); }
.years { margin: 12px 0 20px; }
.body { margin-top: 24px; }
.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin-top: 28px; width: fit-content; }
.list-title { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; color: var(--ink); margin-bottom: 12px; } /* as on Serije */
.entries { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.entries li { border-bottom: 1px solid var(--line); }
.entry {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  min-height: 56px;
  padding: 14px 0;
  color: var(--ink);
  text-decoration: none;
}
a.entry:hover .e-title { color: var(--red); }
a.entry:hover .e-arrow { transform: translateX(3px); color: var(--red); }
.e-title { font-family: var(--font-display); font-size: var(--fs-title); font-weight: 500; transition: color var(--t-fast) var(--ease); }
.e-end { display: inline-flex; align-items: center; gap: 10px; flex: none; }
.e-arrow { color: var(--ink-3); align-self: center; transition: transform var(--t-fast) var(--ease), color var(--t-fast) var(--ease); }
.entries .meta { flex: none; }
.others { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: var(--block); padding-top: 24px; border-top: 1px solid var(--line); }
.others .meta { margin-right: 8px; }
.other { display: inline-flex; align-items: center; text-decoration: none; }
</style>
