<script setup>
// All posts in one column of equal rows, newest first, grouped under month headings,
// so the page reads as one archive rather than a highlight plus "the rest".
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import { news, newsCategories } from '../data/news.js'
import { formatDate } from '../data/events.js'

const active = ref('Vse')
const shown = computed(() => (active.value === 'Vse' ? news : news.filter((n) => n.category === active.value)))

const monthName = (iso) => {
  const [y, m] = iso.split('-').map(Number)
  const name = new Intl.DateTimeFormat('sl-SI', { month: 'long' }).format(new Date(y, m - 1, 1))
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${y}`
}
const months = computed(() => {
  const groups = []
  for (const n of [...shown.value].sort((a, b) => b.date.localeCompare(a.date))) {
    const key = n.date.slice(0, 7)
    const last = groups[groups.length - 1]
    if (last && last.key === key) last.items.push(n)
    else groups.push({ key, label: monthName(n.date), items: [n] })
  }
  return groups
})
</script>

<template>
  <div>
    <PageHeader title="Iz kluba" lead="Razpisi, vabila na skupščino, natečaji in vse, kar se dogaja v KMŠ.">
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
      <div class="wrap archive">
        <p class="count" aria-live="polite">{{ shown.length }} {{ shown.length === 1 ? 'objava' : shown.length === 2 ? 'objavi' : shown.length < 5 ? 'objave' : 'objav' }}</p>
        <section v-for="m in months" :key="m.key" class="month" :aria-labelledby="`m-${m.key}`">
          <h2 :id="`m-${m.key}`" class="month-title">{{ m.label }}</h2>
          <ul class="list">
            <li v-for="n in m.items" :key="n.slug">
              <RouterLink :to="`/novice/${n.slug}`" class="item">
                <span class="meta num"><span class="cat">{{ n.category }}</span> · {{ formatDate(n.date) }}</span>
                <span class="title">{{ n.title }}</span>
                <span class="excerpt">{{ n.excerpt }}</span>
                <span class="more">Preberi <AppIcon name="arrow-right" :size="16" /></span>
              </RouterLink>
            </li>
          </ul>
        </section>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* One reading column, the same measure as an article, starting at the page's left edge like the header. */
.archive > * { max-width: 760px; }
.count { font-size: var(--fs-small); color: var(--ink-3); margin-bottom: 8px; }

.month + .month { margin-top: 72px; }
/* Months are this page's section titles, in the same size and typeface as section titles elsewhere. */
.month-title { font-size: var(--fs-h2); margin: 0 0 16px; }
.count + .month { margin-top: 24px; }
.list { border-top: 1px solid var(--line-strong); }

.list { list-style: none; margin: 0; padding: 0; }
.list li { border-bottom: 1px solid var(--line); }
.item { display: grid; gap: 6px; padding-block: 24px; text-decoration: none; color: var(--ink); }
.item .title { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; transition: color var(--t-fast) var(--ease); }
.item .excerpt { color: var(--ink-2); max-width: 38em; }
.item .more { display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; font-size: var(--fs-ui); font-weight: 500; }
.item .more :deep(svg) { color: var(--red); transition: transform var(--t-fast) var(--ease); }
.item:hover .title { color: var(--red); }
.item:hover .more :deep(svg) { transform: translateX(2px); }
.cat { color: var(--red); font-weight: 600; }
</style>
