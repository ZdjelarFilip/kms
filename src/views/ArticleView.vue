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
</script>

<template>
  <article v-if="article" class="section">
    <div class="wrap narrow">
      <RouterLink to="/novice" class="back"><AppIcon name="arrow-left" :size="16" /> Vse novice</RouterLink>
      <p class="meta num">
        {{ formatDate(article.date) }} · {{ article.category }}<template v-if="article.author"> · {{ article.author }}</template>
      </p>
      <h1>{{ article.title }}</h1>
      <p v-if="article.lead" class="intro" v-html="linked(article.lead)"></p>

      <!-- The key dates and numbers as quiet rows under the stand-first: no card, no icons, the text's own size. -->
      <dl v-if="article.facts?.length" class="facts" aria-label="Ključni podatki">
        <div v-for="f in article.facts" :key="f.label">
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
  margin-bottom: 32px;
}
.back:hover { color: var(--ink); }
h1 { font-size: var(--fs-h2); letter-spacing: -0.03em; line-height: 1.06; margin: 12px 0 24px; }
/* Reading: one voice. Text a step larger and in full ink, lines kept to a comfortable length,
   subheadings in the text's own typeface, nothing in colour but the links. */
.intro { font-size: var(--fs-lead); line-height: 1.55; color: var(--ink); max-width: 38em; }

.facts { margin: 32px 0 0; max-width: 38em; border-top: 1px solid var(--line); }
.facts > div { display: grid; grid-template-columns: 9.5em 1fr; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--line); }
.facts dt { color: var(--ink-3); }
.facts dd { margin: 0; color: var(--ink); }
@media (max-width: 479px) { .facts > div { grid-template-columns: 1fr; gap: 2px; } }

.body { margin-top: 40px; max-width: 38em; font-size: var(--fs-body); line-height: 1.7; color: var(--ink); }
.body p { margin: 0 0 1em; }
.body h2 { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; line-height: 1.35; color: var(--ink); margin: 2em 0 0.5em; }
.body > h2:first-child { margin-top: 0; }
.body ul { margin: 0 0 1em; padding-left: 1.2em; }
.body li { margin-bottom: 0.35em; }
.body li::marker { color: var(--ink-3); }
.intro :deep(a), .body :deep(a) { color: var(--red); text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.intro :deep(a):hover, .body :deep(a):hover { color: var(--red-hover); }
.docs { list-style: none; margin: 32px 0 0; padding: 0; display: grid; gap: 4px; }
.docs li { min-height: 44px; display: flex; align-items: center; }
.missing { margin: 16px 0 24px; }

.more { margin-top: 48px; padding-top: 32px; border-top: 1px solid var(--line); display: grid; gap: 4px; }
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
