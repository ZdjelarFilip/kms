<script setup>
// All posts in one column of equal rows, newest first, grouped under month headings.
// Each row leads with the post's key date as a tile (red while it is ahead, grey once past)
// and a countdown, so the archive shows at a glance what still applies.
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import { news, newsCategories } from '../data/news.js'
import NewsRow from '../components/NewsRow.vue'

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
            <NewsRow v-for="n in m.items" :key="n.slug" :post="n" />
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

.month + .month { margin-top: var(--block); }
/* Months are this page's section titles, in the same size and typeface as section titles elsewhere. */
.month-title { font-size: var(--fs-h2); margin: 0 0 16px; }
.count + .month { margin-top: 24px; }
.list { border-top: 1px solid var(--line-strong); }

.list { list-style: none; margin: 0; padding: 0; }
</style>
