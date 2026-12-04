<script setup>
import { computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { findSeries, series, img, srcset } from '../data/series.js'
import PhotoCredit from '../components/PhotoCredit.vue'

const props = defineProps({ slug: { type: String, required: true } })
const item = computed(() => findSeries(props.slug))
const others = computed(() => series.filter((s) => s.slug !== props.slug).slice(0, 3))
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
        <div class="prose">
          <p v-for="(p, i) in item.body" :key="i">{{ p }}</p>
        </div>
        <ul class="facts">
          <li v-for="f in item.facts" :key="f"><AppIcon name="calendar" /> {{ f }}</li>
          <li>
            <a href="https://www.instagram.com/klubmariborskihstudentov/" target="_blank" rel="noopener" class="link">
              Termine objavljamo na Instagramu <AppIcon name="arrow-up-right" :size="16" />
            </a>
          </li>
        </ul>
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

.split { display: grid; gap: 32px; }
@media (min-width: 900px) { .split { grid-template-columns: 1.6fr 1fr; gap: 64px; } }
.facts { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.facts li { display: flex; align-items: center; gap: 10px; min-height: 52px; border-bottom: 1px solid var(--line); font-weight: 500; }
.facts svg { color: var(--ink-3); flex: none; }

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
