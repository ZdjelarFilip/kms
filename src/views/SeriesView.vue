<script setup>
import { computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { findSeries, series, img, srcset } from '../data/series.js'
import PhotoCredit from '../components/PhotoCredit.vue'
import { upcoming, pastEvents, longDate } from '../data/events.js'

const props = defineProps({ slug: { type: String, required: true } })
const item = computed(() => findSeries(props.slug))
const others = computed(() => series.filter((s) => s.slug !== props.slug).slice(0, 3))
// The series' own dates, taken from the programme and the archive by their `series` field.
const next = computed(() => upcoming().filter((e) => e.series === props.slug))
const before = computed(() => pastEvents().filter((e) => e.series === props.slug).slice(0, 4))
const dated = (e) => longDate(e.date).replace(/^\p{L}+, /u, '')
</script>

<template>
  <article v-if="item">
    <header class="hero">
      <img
        class="hero-img"
        :src="img(item.image.src)" :srcset="srcset(item.image.src)" sizes="100vw"
        :width="item.image.w"
        :height="item.image.h"
        :alt="item.image.alt"
        fetchpriority="high"
      />
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="wrap hero-copy">
        <RouterLink to="/dogodki" class="back"><AppIcon name="arrow-left" :size="16" /> Vsi dogodki</RouterLink>
        <span class="cat">{{ item.category }}</span>
        <h1>{{ item.title }}</h1>
        <p class="lead-l">{{ item.lead }}</p>
      </div>
    </header>

    <section class="section">
      <div class="wrap split">
        <div class="prose body">
          <template v-for="(b, i) in item.body" :key="i">
            <h2 v-if="b.h">{{ b.h }}</h2>
            <ul v-else-if="b.list">
              <li v-for="x in b.list" :key="x">{{ x }}</li>
            </ul>
            <p v-else>{{ b }}</p>
          </template>
        </div>
        <aside class="side">
          <section class="card glance" aria-labelledby="glance-title">
            <h2 id="glance-title" class="glance-title">Na kratko</h2>
            <dl>
              <div v-for="f in item.facts" :key="f.label">
                <dt><AppIcon :name="f.icon" :size="18" /> {{ f.label }}</dt>
                <dd>{{ f.value }}</dd>
              </div>
            </dl>
            <a href="https://www.instagram.com/klubmariborskihstudentov/" target="_blank" rel="noopener" class="glance-link">
              <AppIcon name="instagram" :size="18" /> Termini na Instagramu
              <AppIcon name="arrow-up-right" :size="16" class="go" />
            </a>
          </section>

          <section v-if="next.length || before.length" class="dates" aria-labelledby="dates-title">
            <h2 id="dates-title" class="side-title">{{ next.length ? 'Naslednji termini' : 'Zadnji termini' }}</h2>
            <ul class="rule-list">
              <li v-for="e in next" :key="e.id">
                <RouterLink :to="`/dogodek/${e.id}`" class="date-row">
                  <span class="d-date num">{{ dated(e) }}</span>
                  <span class="d-title">{{ e.title }}</span>
                  <AppIcon name="arrow-right" :size="16" class="go" />
                </RouterLink>
              </li>
              <li v-for="e in next.length ? [] : before" :key="e.id">
                <RouterLink :to="`/dogodek/${e.id}`" class="date-row was">
                  <span class="d-date num">{{ dated(e) }}</span>
                  <span class="d-title">{{ e.title }}</span>
                  <AppIcon name="arrow-right" :size="16" class="go" />
                </RouterLink>
              </li>
            </ul>
          </section>

          <section v-if="item.stories?.length" class="dates" aria-labelledby="stories-title">
            <h2 id="stories-title" class="side-title">Iz arhiva</h2>
            <ul class="rule-list">
              <li v-for="st in item.stories" :key="st.post">
                <RouterLink :to="`/projekti/${st.project}/${st.post}`" class="date-row was">
                  <span class="d-date num">{{ dated(st) }}</span>
                  <span class="d-title">{{ st.title }}</span>
                  <AppIcon name="arrow-right" :size="16" class="go" />
                </RouterLink>
              </li>
            </ul>
          </section>
        </aside>
      </div>
      <div v-if="item.gallery?.length" class="wrap gallery" data-gallery>
        <img
          v-for="g in item.gallery"
          :key="g.src"
          v-zoom
          :src="img(g.src)" :srcset="srcset(g.src)" sizes="(min-width: 900px) 33vw, 100vw"
          :width="g.w"
          :height="g.h"
          :alt="g.alt"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div v-if="item.gallery?.some((g) => g.by)" class="wrap">
        <PhotoCredit :photos="item.gallery" />
      </div>
    </section>

    <section class="section tinted">
      <div class="wrap">
        <h2 class="h2">Še več iz kluba</h2>
        <div class="more">
          <RouterLink v-for="o in others" :key="o.slug" :to="`/dogodki/${o.slug}`" class="more-card">
            <img :src="img(o.image.src)" :srcset="srcset(o.image.src)" sizes="(min-width: 800px) 33vw, 100vw" :width="o.image.w" :height="o.image.h" :alt="''" loading="lazy" decoding="async" />
            <span class="more-cat">{{ o.category }}</span>
            <span class="more-title">{{ o.title }}</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </article>

  <section v-else class="section">
    <div class="wrap">
      <h1>Tega dogodka ni</h1>
      <p class="lead missing">Morda je povezava napačna.</p>
      <RouterLink to="/dogodki" class="btn btn-secondary">Vsi dogodki</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; min-height: 420px; display: grid; align-items: end; overflow: hidden; background: var(--night); }
@media (min-width: 900px) { .hero { min-height: 520px; } }
.hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(31, 27, 22, 0.15) 0%, rgba(31, 27, 22, 0.82) 100%); }
.hero-copy { position: relative; padding-block: 32px 40px; color: #fdfbf7; display: grid; gap: 10px; justify-items: start; }
.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: var(--fs-ui);
  font-weight: 500;
  color: rgba(253, 251, 247, 0.85);
  text-decoration: none;
}
.back:hover { color: #fdfbf7; }
.cat { font-size: var(--fs-ui); font-weight: 500; color: rgba(255, 255, 255, 0.8); }
h1 { font-size: var(--fs-hero); letter-spacing: -0.03em; line-height: 1; }
.lead-l { font-size: var(--fs-lead); max-width: 36rem; color: rgba(253, 251, 247, 0.88); }

.split { display: grid; gap: 40px; }
@media (min-width: 900px) { .split { grid-template-columns: 1.5fr 1fr; gap: 64px; align-items: start; } }

/* The text: paragraphs, subheadings and lists, as in a news article. */
.body h2 { font-size: var(--fs-h3); color: var(--ink); margin: 40px 0 12px; }
.body > h2:first-child { margin-top: 0; }
.body h2 + p, .body h2 + ul { margin-top: 0; }
.body ul { margin: 0; padding-left: 0; list-style: none; display: grid; gap: 8px; }
.body li { position: relative; padding-left: 20px; }
.body li::before { content: ''; position: absolute; left: 2px; top: 0.7em; width: 6px; height: 6px; border-radius: 50%; background: var(--red); }

/* Beside it: the "Na kratko" card as on news, then the series' dates and archive posts. */
.side { display: grid; gap: 32px; align-content: start; }
@media (min-width: 900px) { .side { position: sticky; top: 96px; } }
.glance { padding: 8px 28px 0; overflow: hidden; }
.glance-title { font-family: var(--font-ui); font-size: var(--fs-body); font-weight: 600; color: var(--red); padding: 18px 0 10px; }
.glance dl { margin: 0; }
.glance dl > div { display: grid; grid-template-columns: 130px 1fr; gap: 16px; padding: 14px 0; border-top: 1px solid var(--line); }
.glance dt { display: inline-flex; align-items: flex-start; gap: 10px; font-size: var(--fs-small); font-weight: 500; color: var(--ink-2); }
.glance dt :deep(svg) { margin-top: 2px; flex: none; color: var(--ink-3); }
.glance dd { margin: 0; font-weight: 500; }
.glance-link {
  display: flex; align-items: center; gap: 10px; min-height: 52px;
  margin: 0 -28px; padding: 0 28px; border-top: 1px solid var(--line);
  font-weight: 500; color: var(--ink); text-decoration: none;
}
.glance-link :deep(svg) { color: var(--ink-3); flex: none; }
.glance-link .go { margin-left: auto; color: var(--red); }
.glance-link:hover { background: var(--raised); color: var(--red); }
@media (max-width: 599px) {
  .glance { padding: 8px 20px 0; }
  .glance-link { margin: 0 -20px; padding: 0 20px; }
  .glance dl > div { grid-template-columns: 1fr; gap: 4px; }
}
.side-title { font-family: var(--font-ui); font-size: var(--fs-body); font-weight: 600; color: var(--ink); margin-bottom: 12px; }
.date-row { display: grid; grid-template-columns: auto 1fr auto; align-items: baseline; gap: 4px 16px; color: var(--ink); text-decoration: none; }
.date-row .d-date { font-size: var(--fs-small); color: var(--red); font-weight: 500; white-space: nowrap; }
.date-row.was .d-date { color: var(--ink-3); }
.date-row .d-title { font-weight: 500; }
.date-row .go { color: var(--red); align-self: center; }
.date-row:hover .d-title { color: var(--red); }
@media (max-width: 420px) { .date-row { grid-template-columns: 1fr auto; } .date-row .d-date { grid-column: 1 / -1; } }

.gallery { display: grid; gap: 12px; margin-top: 48px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
.gallery img { width: 100%; height: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: var(--r-card); }

.tinted { background: var(--raised); }
.h2 { margin-bottom: 32px; }
.more { display: grid; gap: 16px; }
@media (min-width: 800px) { .more { grid-template-columns: repeat(3, 1fr); } }
.more-card { display: grid; gap: 4px; text-decoration: none; color: var(--ink); }
.more-card img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: var(--r-card); margin-bottom: 8px; transition: opacity var(--t-fast) var(--ease); }
.more-card:hover img { opacity: 0.9; }
.more-cat { font-size: var(--fs-meta); color: var(--ink-3); }
.more-title { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; letter-spacing: -0.01em; }
.more-card:hover .more-title { color: var(--red); }
.missing { margin: 16px 0 24px; }
</style>
