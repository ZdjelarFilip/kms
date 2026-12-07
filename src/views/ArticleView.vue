<script setup>
import { computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { findArticle, news } from '../data/news.js'
import { formatDate } from '../data/events.js'

const props = defineProps({ slug: { type: String, required: true } })
const article = computed(() => findArticle(props.slug))
const more = computed(() => news.filter((n) => n.slug !== props.slug).slice(0, 3))
</script>

<template>
  <article v-if="article" class="section">
    <div class="wrap narrow">
      <RouterLink to="/novice" class="back"><AppIcon name="arrow-left" :size="16" /> Vse novice</RouterLink>
      <p class="meta num">
        {{ formatDate(article.date) }} · {{ article.category }}<template v-if="article.author"> · {{ article.author }}</template>
      </p>
      <h1>{{ article.title }}</h1>
      <p v-if="article.lead" class="intro">{{ article.lead }}</p>

      <section v-if="article.facts?.length" class="card glance" aria-labelledby="glance-title">
        <h2 id="glance-title" class="glance-title">Na kratko</h2>
        <dl>
          <div v-for="f in article.facts" :key="f.label">
            <dt><AppIcon :name="f.icon" :size="18" /> {{ f.label }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>
      </section>

      <div v-if="article.body?.length" class="prose body">
        <template v-for="(b, i) in article.body" :key="i">
          <h2 v-if="b.h">{{ b.h }}</h2>
          <ul v-else-if="b.list">
            <li v-for="item in b.list" :key="item">{{ item }}</li>
          </ul>
          <p v-else>{{ b }}</p>
        </template>
      </div>

      <div v-if="article.contact" class="ask">
        <a :href="`mailto:${article.contact.email}`" class="btn btn-secondary">
          <AppIcon name="mail" :size="18" /> {{ article.contact.label }}
        </a>
        <span class="ask-mail">{{ article.contact.email }}</span>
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
.narrow { max-width: calc(760px + var(--gutter) * 2); }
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
/* The opening paragraph reads as the stand-first: larger and in full ink. */
.intro { font-size: var(--fs-lead); line-height: 1.5; color: var(--ink); max-width: 40rem; }

/* "Na kratko": the dates and numbers someone skimming came for, in the rows used on event pages. */
.glance { margin-top: 32px; padding: 8px 28px; }
/* The card's title in club red and a step above the row labels, so it reads as the heading it is. */
.glance-title { font-family: var(--font-ui); font-size: var(--fs-body); font-weight: 600; color: var(--red); padding: 18px 0 10px; }
.glance dl { margin: 0; }
.glance dl > div {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 16px;
  padding: 14px 0;
  border-top: 1px solid var(--line);
}
.glance dt { display: inline-flex; align-items: flex-start; gap: 10px; font-size: var(--fs-small); font-weight: 500; color: var(--ink-2); }
.glance dt :deep(svg) { margin-top: 2px; flex: none; color: var(--ink-3); }
.glance dd { margin: 0; font-weight: 500; }
@media (max-width: 599px) {
  .glance { padding: 8px 20px; }
  .glance dl > div { grid-template-columns: 1fr; gap: 4px; }
}

/* One step between the blocks of an article: 32px after the stand-first, the card, the text and the button. */
.body { max-width: none; margin-top: 32px; }
.body > h2:first-child { margin-top: 0; }
.body h2 { font-size: var(--fs-h3); color: var(--ink); margin: 40px 0 12px; }
.body h2 + p, .body h2 + ul { margin-top: 0; }
.body ul { margin: 0; padding-left: 0; list-style: none; display: grid; gap: 6px; }
.body ul + p { margin-top: 12px; }
.body li { position: relative; padding-left: 20px; }
.body li::before { content: ''; position: absolute; left: 2px; top: 0.7em; width: 6px; height: 6px; border-radius: 50%; background: var(--red); }

.ask { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 20px; margin-top: 32px; }
.ask .btn { gap: 8px; }
.ask-mail { font-size: var(--fs-small); color: var(--ink-2); }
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
