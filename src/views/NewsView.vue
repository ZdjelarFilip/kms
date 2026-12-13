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
/* Phones and tablets: each month's name above its posts, one reading column. */
.archive > * { max-width: 760px; }
.count { font-size: var(--fs-small); color: var(--ink-3); margin-bottom: 8px; }

.month + .month { margin-top: var(--block); }
.month-title { font-size: var(--fs-h2); margin: 0 0 16px; }
.count + .month { margin-top: 24px; }
.list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line-strong); }

/* Computers: the month in a narrow column on the left, its posts across the rest of the page,
   like the label | value rows on Kontakt. Months follow one another as one table, each opening
   with a full-width line, and the name stays in view while its posts scroll past. */
@media (min-width: 900px) {
  .archive > * { max-width: none; }
  .month { display: grid; grid-template-columns: 240px minmax(0, 1fr); column-gap: 48px; border-top: 1px solid var(--line-strong); }
  .month + .month { margin-top: -1px; }
  .month-title {
    position: sticky; top: calc(var(--header-h) + 24px); align-self: start;
    margin: 0; padding-top: 20px;
    font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0;
  }
  .list { border-top: 0; }
}
</style>
