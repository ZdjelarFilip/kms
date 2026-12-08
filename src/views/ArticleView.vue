<script setup>
import { computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { findArticle, news } from '../data/news.js'
import { formatDate } from '../data/events.js'

const props = defineProps({ slug: { type: String, required: true } })
const article = computed(() => findArticle(props.slug))
const more = computed(() => news.filter((n) => n.slug !== props.slug).slice(0, 3))

// Plain text with e-mail addresses made into links, so a question can be sent straight from the sentence.
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const linked = (t) => esc(t).replace(/[\w.+-]+@[\w-]+\.[\w.]+[a-z]/gi, (m) => `<a href="mailto:${m}">${m}</a>`)

// The one date a reader comes for (a deadline, the vote) in a red card, with a countdown.
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec']
const keyDate = computed(() => {
  const k = article.value?.key
  if (!k) return null
  const [y, m, d] = k.date.split('-').map(Number)
  const now = new Date()
  const days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000)
  const left = days < 0 ? 'Končano' : days === 0 ? 'Danes' : days === 1 ? 'Jutri' : days === 2 ? 'Še 2 dneva' : `Še ${days} dni`
  return { ...k, day: `${d}.`, month: MONTHS[m - 1], left, past: days < 0 }
})
const facts = computed(() => (article.value?.facts || []).filter((f) => f.label !== article.value?.key?.label))
</script>

<template>
  <article v-if="article" class="section">
    <div class="wrap narrow">
      <RouterLink to="/novice" class="back"><AppIcon name="arrow-left" :size="16" /> Vse novice</RouterLink>
      <p class="meta num">
        <span class="cat">{{ article.category }}</span> · {{ formatDate(article.date) }}<template v-if="article.author"> · {{ article.author }}</template>
      </p>
      <h1>{{ article.title }}</h1>
      <p v-if="article.lead" class="intro" v-html="linked(article.lead)"></p>

      <div v-if="keyDate" class="key" :class="{ past: keyDate.past }">
        <time class="key-date" :datetime="keyDate.date"><span class="key-day">{{ keyDate.day }}</span><span class="key-month">{{ keyDate.month }}</span></time>
        <div class="key-text">
          <p class="key-title">{{ keyDate.title }}</p>
          <p class="key-detail">{{ keyDate.detail }}</p>
          <span class="key-left">{{ keyDate.left }}</span>
        </div>
      </div>

      <!-- The other dates and numbers as quiet rows: no card, no icons, the text's own size. -->
      <dl v-if="facts.length" class="facts" aria-label="Ključni podatki">
        <div v-for="f in facts" :key="f.label">
          <dt>{{ f.label }}</dt>
          <dd>{{ f.value }}</dd>
        </div>
      </dl>

      <div v-if="article.body?.length" class="body">
        <template v-for="(b, i) in article.body" :key="i">
          <h2 v-if="b.h">{{ b.h }}</h2>
          <ul v-else-if="b.list">
            <li v-for="item in b.list" :key="item">{{ item }}</li>
          </ul>
          <p v-else v-html="linked(b)"></p>
        </template>
      </div>

      <ul v-if="article.links?.length" class="docs">
        <li v-for="l in article.links" :key="l.url">
          <a :href="l.url" target="_blank" rel="noopener" class="link"><AppIcon name="file-text" :size="16" /> {{ l.label }}</a>
        </li>
      </ul>

      <aside class="more" aria-labelledby="more-title">
        <h2 id="more-title">Več novic</h2>
        <RouterLink v-for="n in more" :key="n.slug" :to="`/novice/${n.slug}`" class="more-row">
          <span class="meta num">{{ formatDate(n.date) }}</span>
          <span>{{ n.title }}</span>
        </RouterLink>
      </aside>
    </div>
  </article>

  <section v-else class="section">
    <div class="wrap narrow">
      <h1>Te objave ni</h1>
      <p class="lead missing">Morda je bila odstranjena ali pa je povezava napačna.</p>
      <RouterLink to="/novice" class="btn btn-secondary">Vse novice</RouterLink>
    </div>
  </section>
</template>

<style scoped>
/* The reading column starts at the page's left edge, like every other page, and keeps an article's measure. */
.narrow > * { max-width: 760px; }
.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-ui);
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  margin-bottom: 40px;
}
.back:hover { color: var(--ink); }
.cat { color: var(--red); font-weight: 600; }
h1 { font-size: var(--fs-h2); letter-spacing: -0.03em; line-height: 1.06; margin: 16px 0 32px; }
/* Reading: one voice. Text a step larger and in full ink, lines kept to a comfortable length,
   subheadings in the text's own typeface. Colour only where it guides: the category, the key date,
   list markers and links. */
.intro { font-size: var(--fs-lead); line-height: 1.55; color: var(--ink); max-width: 38em; }

/* Key date: the page's one coloured block. A date that has passed turns grey. */
.key { display: flex; align-items: center; gap: 24px; margin-top: 48px; max-width: 38em; padding: 24px 28px; border-radius: var(--r-card); background: var(--red-soft); }
.key-date { display: grid; justify-items: center; min-width: 72px; color: var(--red); line-height: 1; }
.key-day { font-family: var(--font-display); font-size: var(--fs-num); font-weight: 700; letter-spacing: -0.03em; }
.key-month { margin-top: 6px; font-size: var(--fs-ui); font-weight: 600; }
.key-text p { margin: 0; }
.key-title { font-weight: 600; color: var(--red-hover); }
.key-detail { margin-top: 2px; color: var(--ink-2); }
.key-left { display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: var(--r-pill); background: var(--red); color: #fff; font-size: var(--fs-meta); font-weight: 600; }
.key.past { background: var(--raised); }
.key.past .key-date, .key.past .key-title { color: var(--ink-2); }
.key.past .key-left { background: transparent; color: var(--ink-2); box-shadow: inset 0 0 0 1px var(--line-strong); }
@media (max-width: 479px) { .key { gap: 16px; padding: 20px; } .key-date { min-width: 56px; } }

.facts { margin: 40px 0 0; max-width: 38em; border-top: 1px solid var(--line); }
.facts > div { display: grid; grid-template-columns: 9.5em 1fr; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--line); }
.facts dt { color: var(--ink-3); }
.facts dd { margin: 0; color: var(--ink); }
@media (max-width: 479px) { .facts > div { grid-template-columns: 1fr; gap: 2px; } }

.body { margin-top: 64px; max-width: 38em; font-size: var(--fs-body); line-height: 1.7; color: var(--ink); }
.body p { margin: 0 0 1.25em; }
.body h2 { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; line-height: 1.35; color: var(--ink); margin: 2.6em 0 0.75em; }
.body > h2:first-child { margin-top: 0; }
.body ul { margin: 0 0 1.25em; padding-left: 1.2em; }
.body li { margin-bottom: 0.5em; padding-left: 0.2em; }
.body li::marker { color: var(--red); }
.intro :deep(a), .body :deep(a) { color: var(--red); text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.intro :deep(a):hover, .body :deep(a):hover { color: var(--red-hover); }
.docs { list-style: none; margin: 48px 0 0; padding: 0; display: grid; gap: 8px; }
.docs li { min-height: 44px; display: flex; align-items: center; }
.missing { margin: 16px 0 24px; }

.more { margin-top: 80px; padding-top: 40px; border-top: 1px solid var(--line); display: grid; gap: 4px; }
.more h2 { font-size: var(--fs-h3); margin-bottom: 12px; }
.more-row {
  display: grid;
  gap: 2px;
  padding: 12px 0;
  text-decoration: none;
  color: var(--ink);
  font-weight: 500;
}
.more-row:hover span:last-child { color: var(--red); }
</style>
