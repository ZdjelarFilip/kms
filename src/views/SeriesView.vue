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
      <!-- Quiet fact rows, the text, then dates and archive posts; full width on computers. -->
      <div class="wrap column">
        <dl class="facts" aria-label="Ključni podatki">
          <div v-for="f in item.facts" :key="f.label">
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>

        <div class="body">
          <template v-for="(b, i) in item.body" :key="i">
            <h2 v-if="b.h">{{ b.h }}</h2>
            <ul v-else-if="b.list">
              <li v-for="x in b.list" :key="x">{{ x }}</li>
            </ul>
            <p v-else>{{ b }}</p>
          </template>
        </div>

        <section v-if="next.length || before.length" class="dates" aria-labelledby="dates-title">
          <h2 id="dates-title" class="list-title">{{ next.length ? 'Naslednji termini' : 'Zadnji termini' }}</h2>
          <ul class="date-list">
            <li v-for="e in next.length ? next : before" :key="e.id">
              <RouterLink :to="`/dogodek/${e.id}`" class="date-row" :class="{ was: !next.length }">
                <span class="d-date num">{{ dated(e) }}</span>
                <span class="d-title">{{ e.title }}</span>
              </RouterLink>
            </li>
          </ul>
        </section>

        <section v-if="item.stories?.length" class="dates" aria-labelledby="stories-title">
          <h2 id="stories-title" class="list-title">Iz arhiva</h2>
          <ul class="date-list">
            <li v-for="st in item.stories" :key="st.post">
              <RouterLink :to="`/projekti/${st.project}/${st.post}`" class="date-row was">
                <span class="d-date num">{{ dated(st) }}</span>
                <span class="d-title">{{ st.title }}</span>
              </RouterLink>
            </li>
          </ul>
        </section>

        <p class="ig">
          Nove termine objavljamo na
          <a href="https://www.instagram.com/klubmariborskihstudentov/" target="_blank" rel="noopener">Instagramu</a>.
        </p>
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
.cat { font-size: var(--fs-meta); font-weight: 500; color: rgba(255, 255, 255, 0.8); }
h1 { font-size: var(--fs-hero); letter-spacing: -0.03em; line-height: 1; }
.lead-l { font-size: var(--fs-lead); max-width: 36rem; color: rgba(253, 251, 247, 0.88); }

/* Reading column at an article's measure, starting at the page's left edge. */
.column > * { max-width: 760px; }

.facts { margin: 0; border-top: 1px solid var(--line-strong); }
.facts > div { display: grid; grid-template-columns: 9.5em 1fr; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--line); }
.facts dt { color: var(--ink-3); }
.facts dd { margin: 0; color: var(--ink); }
@media (max-width: 479px) { .facts > div { grid-template-columns: 1fr; gap: 2px; } }

.body { margin-top: 48px; font-size: var(--fs-body); line-height: 1.7; color: var(--ink); }
.body p { margin: 0 0 1em; }
.body h2 { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; line-height: 1.35; color: var(--ink); margin: 2em 0 0.5em; }
.body > h2:first-child { margin-top: 0; }
.body ul { margin: 0 0 1em; padding-left: 1.2em; }
.body li { margin-bottom: 0.35em; }
.body li::marker { color: var(--ink-3); }

.dates { margin-top: var(--block); }
.list-title { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; margin-bottom: 12px; }
.date-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line-strong); }
.date-list li { border-bottom: 1px solid var(--line); }
.date-row { display: grid; grid-template-columns: 11em 1fr; gap: 4px 16px; padding: 14px 0; color: var(--ink); text-decoration: none; }
.date-row .d-date { color: var(--red); white-space: nowrap; }
.date-row.was .d-date { color: var(--ink-3); }
.date-row:hover .d-title { color: var(--red); }
@media (max-width: 479px) { .date-row { grid-template-columns: 1fr; } }

.ig { margin-top: 32px; color: var(--ink-2); }
.ig a { color: var(--red); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }

.gallery { display: grid; gap: 12px; margin-top: var(--block); grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
.gallery img { width: 100%; height: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: var(--r-card); }

/* Computers: the page across its full width on the same grid as Dogodek, Novice and Kontakt:
   labels and dates in a 240px column, and the values, the text and the event titles in one
   column 48px to its right, the text kept to a reading length. */
@media (min-width: 900px) {
  .column > * { max-width: none; }
  .facts > div { grid-template-columns: 240px minmax(0, 1fr); column-gap: 48px; padding: 22px 0; }
  .body { margin-left: 288px; max-width: 65ch; }
  .date-row { grid-template-columns: 240px minmax(0, 1fr); column-gap: 48px; padding: 18px 0; }
  .ig { margin-left: 288px; }
}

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
