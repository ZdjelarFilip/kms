<script setup>
// All posts in one column of equal rows, newest first, grouped under month headings.
// Each row leads with the post's key date as a tile (red while it is ahead, grey once past)
// and a countdown, so the archive shows at a glance what still applies.
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import { news, newsCategories, keyInfo } from '../data/news.js'

const active = ref('Vse')
const keys = new Map(news.map((n) => [n.slug, keyInfo(n)]))
const keyOf = (n) => keys.get(n.slug)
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
              <RouterLink :to="`/novice/${n.slug}`" class="item" :class="{ past: keyOf(n)?.past }">
                <time v-if="keyOf(n)" class="tile num" :datetime="keyOf(n).date">
                  <span class="tile-day">{{ keyOf(n).day }}</span>
                  <span class="tile-month">{{ keyOf(n).month }}</span>
                  <span class="sr-only">{{ keyOf(n).title }}</span>
                </time>
                <span class="body">
                  <span class="meta"><span class="cat">{{ n.category }}</span><template v-if="keyOf(n)"> · <span class="left">{{ keyOf(n).left }}</span></template></span>
                  <span class="title">{{ n.title }}</span>
                </span>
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

.month + .month { margin-top: var(--block); }
/* Months are this page's section titles, in the same size and typeface as section titles elsewhere. */
.month-title { font-size: var(--fs-h2); margin: 0 0 16px; }
.count + .month { margin-top: 24px; }
.list { border-top: 1px solid var(--line-strong); }

.list { list-style: none; margin: 0; padding: 0; }
.list li { border-bottom: 1px solid var(--line); }
.item { display: grid; grid-template-columns: 72px minmax(0, 1fr); align-items: center; gap: 20px; padding-block: 20px; text-decoration: none; color: var(--ink); }
.body { display: grid; gap: 4px; }
.meta { font-size: var(--fs-small); color: var(--ink-2); }
.left { color: var(--ink); font-weight: 500; }
.past .left { color: var(--ink-3); font-weight: 400; }
.item .title { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; transition: color var(--t-fast) var(--ease); }
.item:hover .title { color: var(--red); }

/* The key date: red while it is ahead, grey once it has passed. */
.tile { display: grid; justify-items: center; align-content: center; height: 72px; border-radius: var(--r-card); background: var(--red-soft); color: var(--red); line-height: 1; }
.tile-day { font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; letter-spacing: -0.03em; }
.tile-month { margin-top: 4px; font-size: var(--fs-small); font-weight: 600; }
.past .tile { background: var(--raised); color: var(--ink-3); }
@media (max-width: 479px) { .item { grid-template-columns: 60px minmax(0, 1fr); gap: 16px; } .tile { height: 60px; } .tile-day { font-size: 1.35rem; } }
.cat { color: var(--red); font-weight: 600; }
</style>
