<script setup>
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import { news, newsCategories } from '../data/news.js'
import { formatDate } from '../data/events.js'

const active = ref('Vse')
const shown = computed(() => (active.value === 'Vse' ? news : news.filter((n) => n.category === active.value)))
const featured = computed(() => shown.value[0])
const rest = computed(() => shown.value.slice(1))
</script>

<template>
  <div>
    <PageHeader eyebrow="Novice" title="Iz kluba" lead="Razpisi, vabila na skupščino, natečaji in vse, kar se dogaja v KMŠ.">
      <div class="chip-row" role="group" aria-label="Filtriraj novice">
        <button
          v-for="c in newsCategories"
          :key="c"
          type="button"
          class="chip"
          :aria-pressed="active === c"
          @click="active = c"
        >
          {{ c }}
        </button>
      </div>
    </PageHeader>

    <section class="section">
      <div class="wrap">
        <RouterLink v-if="featured" :to="`/novice/${featured.slug}`" class="featured">
          <span class="meta num">{{ formatDate(featured.date) }} · {{ featured.category }}</span>
          <h2>{{ featured.title }}</h2>
          <p>{{ featured.excerpt }}</p>
          <span class="link">Preberi <AppIcon name="arrow-right" :size="16" /></span>
        </RouterLink>

        <div class="list">
          <RouterLink v-for="n in rest" :key="n.slug" :to="`/novice/${n.slug}`" class="item">
            <span class="meta num">{{ formatDate(n.date) }} · {{ n.category }}</span>
            <h3>{{ n.title }}</h3>
            <p>{{ n.excerpt }}</p>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.featured {
  display: grid;
  gap: 12px;
  padding: 32px;
  border-radius: var(--r-panel);
  background: var(--card);
  border: 1px solid var(--line);
  text-decoration: none;
  color: var(--ink);
  margin-bottom: 32px;
  transition: border-color var(--t-fast) var(--ease);
}
@media (min-width: 900px) { .featured { padding: 48px; } }
.featured:hover { border-color: var(--line-strong); }
.featured h2 { font-size: clamp(28px, 4vw, 44px); letter-spacing: -0.02em; max-width: 22ch; }
.featured p { color: var(--ink-2); font-size: 18px; max-width: 40rem; }

.list { display: grid; border-top: 1px solid var(--line); }
@media (min-width: 900px) { .list { grid-template-columns: 1fr 1fr; column-gap: 48px; } }
.item {
  display: grid;
  gap: 8px;
  padding-block: 24px;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--ink);
}
.item h3 { font-size: 21px; line-height: 1.25; letter-spacing: -0.01em; transition: color var(--t-fast) var(--ease); }
.item p { color: var(--ink-2); }
.item:hover h3 { color: var(--red); }
</style>
