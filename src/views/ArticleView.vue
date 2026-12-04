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
      <div class="prose body">
        <p v-for="(para, i) in article.body" :key="i">{{ para }}</p>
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
h1 { font-size: var(--fs-h2); letter-spacing: -0.03em; line-height: 1.06; margin: 12px 0 32px; }
.body { max-width: none; }
.docs { list-style: none; margin: 32px 0 0; padding: 0; display: grid; gap: 4px; }
.docs li { min-height: 44px; display: flex; align-items: center; }
.missing { margin: 16px 0 24px; }

.more { margin-top: 64px; padding-top: 32px; border-top: 1px solid var(--line); display: grid; gap: 4px; }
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
