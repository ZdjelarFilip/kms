<script setup>
// One story of a long-running project (S KMŠ po svetu, Naše tajne …), moved over from klub-kms.si.
import { computed, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { findProject } from '../data/projects.js'
import { formatDate } from '../data/events.js'

const props = defineProps({
  slug: { type: String, required: true },
  post: { type: String, required: true },
})

const project = computed(() => findProject(props.slug))
const index = computed(() => project.value?.entries.findIndex((e) => e.post === props.post) ?? -1)
const entry = computed(() => (index.value >= 0 ? project.value.entries[index.value] : null))

// The texts are only needed here, so they load with this page and not with the rest of the site.
const stories = ref(null)
import('../data/stories.json').then((m) => { stories.value = m.default })
const story = computed(() => stories.value?.[props.post] || null)

// The old posts mark sections with short paragraphs in capitals (POTOVANJE, BIVANJE):
// those become headings in sentence case. Consecutive list items become one list.
const isCapsLabel = (t) => t.length > 4 && t.length <= 40 && !/[.!?:]$/.test(t) && /\p{L}/u.test(t) && t === t.toLocaleUpperCase('sl')
const sentenceCase = (t) => t.charAt(0) + t.slice(1).toLocaleLowerCase('sl')

// Links in the old posts that pointed at pages now on this site (the text kept "TUKAJ" without its link).
const INTERNAL = {
  'ko-leta-niso-ovira-2-2': { match: 'Kviz je namreč dostopen tudi TUKAJ.', label: 'Reši kviz o staranju', to: '/projekti/medgeneracijska-pomoc/kviz' },
}
const internal = computed(() => INTERNAL[props.post] || null)

const blocks = computed(() => {
  const out = []
  for (const src of story.value?.blocks || []) {
    const raw = internal.value && src.text?.includes(internal.value.match)
      ? { ...src, text: src.text.replace(internal.value.match, 'Kviz lahko rešiš tudi tukaj na strani.').trim() }
      : src
    const b = raw.type === 'p' && isCapsLabel(raw.text) ? { type: 'h', text: sentenceCase(raw.text) } : raw
    if (b.type === 'li') {
      const last = out[out.length - 1]
      if (last?.type === 'ul') last.items.push(b.text)
      else out.push({ type: 'ul', items: [b.text] })
    } else out.push(b)
  }
  return out
})

const cover = computed(() => story.value?.photos?.[0] || null)
const gallery = computed(() => story.value?.photos?.slice(1) || [])
const img = (src) => `${import.meta.env.BASE_URL}img/${src}`
// WebP variants from the image-variants workflow: 480 and 960 px where smaller, plus the photo's own width.
const srcset = (ph) => {
  const stem = ph.src.replace(/^stories\//, '').replace(/\.jpg$/, '')
  const widths = [...new Set([480, 960].filter((w) => w < ph.w).concat(ph.w))]
  return widths.map((w) => `${import.meta.env.BASE_URL}img/w/stories/${stem}-${w}.webp ${w}w`).join(', ')
}

const prev = computed(() => (index.value > 0 ? project.value.entries[index.value - 1] : null))
const next = computed(() => (index.value >= 0 && index.value < project.value.entries.length - 1 ? project.value.entries[index.value + 1] : null))
</script>

<template>
  <article v-if="entry" class="section detail" data-gallery>
    <div class="wrap narrow">
      <RouterLink :to="`/projekti/${project.slug}`" class="back"><AppIcon name="arrow-left" :size="16" /> {{ project.title }}</RouterLink>
      <p class="meta num">{{ formatDate(entry.date) }} · {{ project.entriesTitle }}</p>
      <h1>{{ entry.title }}</h1>

      <!-- Computers: the text on the left, the photos in a column on the right, as a news article's
           key date and facts. Phones: photo, text, then the other photos. -->
      <div class="layout">
      <figure v-if="cover" class="cover">
        <img v-zoom :src="img(cover.src)" :srcset="srcset(cover)" sizes="(min-width: 1024px) 360px, (min-width: 840px) 760px, calc(100vw - 32px)" :width="cover.w" :height="cover.h" :alt="entry.title" fetchpriority="high" />
      </figure>

      <div v-if="story" class="prose body">
        <template v-for="(b, i) in blocks" :key="i">
          <h2 v-if="b.type === 'h'">{{ b.text }}</h2>
          <ul v-else-if="b.type === 'ul'"><li v-for="(t, j) in b.items" :key="j">{{ t }}</li></ul>
          <blockquote v-else-if="b.type === 'quote'">{{ b.text }}</blockquote>
          <p v-else>{{ b.text }}</p>
        </template>
      </div>
      <p v-else-if="stories" class="lead missing">
        Besedilo te zgodbe še ni preneseno.
        <a :href="`https://www.klub-kms.si/${post}/`" target="_blank" rel="noopener" class="link">Preberi jo na klub-kms.si <AppIcon name="arrow-up-right" :size="16" /></a>
      </p>
      <div v-else class="loading" aria-busy="true"><span></span><span></span><span></span></div>

      <RouterLink v-if="story && internal" :to="internal.to" class="btn btn-primary internal-cta">
        {{ internal.label }} <AppIcon name="arrow-right" />
      </RouterLink>

      <div v-if="gallery.length" class="gallery" :class="`n${gallery.length}`">
        <img v-for="ph in gallery" v-zoom :key="ph.src" :style="gallery.length === 1 && ph.w ? { aspectRatio: `${ph.w} / ${ph.h}` } : null" :src="img(ph.src)" :srcset="srcset(ph)" :sizes="gallery.length === 1 ? '(min-width: 1024px) 360px, (min-width: 840px) 760px, calc(100vw - 32px)' : '(min-width: 1024px) 180px, (min-width: 840px) 374px, calc(50vw - 22px)'" :width="ph.w" :height="ph.h" alt="" loading="lazy" decoding="async" />
      </div>

      <p v-if="story" class="source meta">
        Prvič objavljeno na klub-kms.si, {{ formatDate(story.date) }}.
      </p>
      </div>

      <nav class="pager" aria-label="Druge zgodbe">
        <RouterLink v-if="prev" :to="`/projekti/${project.slug}/${prev.post}`" class="pg prev">
          <span class="meta">Novejša</span>
          <span class="pg-title">{{ prev.title }}</span>
        </RouterLink>
        <span v-else></span>
        <RouterLink v-if="next" :to="`/projekti/${project.slug}/${next.post}`" class="pg next">
          <span class="meta">Starejša</span>
          <span class="pg-title">{{ next.title }}</span>
        </RouterLink>
      </nav>
    </div>
  </article>

  <section v-else class="section">
    <div class="wrap narrow">
      <h1>Te zgodbe ni</h1>
      <p class="lead missing">Morda je povezava napačna.</p>
      <RouterLink :to="project ? `/projekti/${project.slug}` : '/dogodki#projekti'" class="btn btn-secondary">
        {{ project ? project.title : 'Vsi projekti' }}
      </RouterLink>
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
  min-height: 44px;
  font-size: var(--fs-ui);
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  margin-bottom: 16px;
}
.back:hover { color: var(--ink); }
h1 { font-size: var(--fs-h2); letter-spacing: -0.03em; line-height: 1.06; margin: 12px 0 32px; }

.cover { margin: 0 0 40px; }
.cover img, .gallery img { width: 100%; height: auto; border-radius: var(--r-card); background: var(--raised); }
.cover img { aspect-ratio: auto; max-height: 70vh; object-fit: cover; }

.body { max-width: none; }
.body h2 { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; color: var(--ink); margin: 40px 0 12px; } /* as the subheadings in news */
.body ul { padding-left: 1.2em; }
.body blockquote { margin: 24px 0; padding-left: 20px; border-left: 3px solid var(--red); color: var(--ink-2); font-style: italic; }

.gallery { display: grid; gap: 12px; margin-top: var(--block); grid-template-columns: repeat(2, minmax(0, 1fr)); }
.gallery img { aspect-ratio: 4 / 3; object-fit: cover; }
.gallery img:only-child { grid-column: 1 / -1; aspect-ratio: auto; max-height: 70vh; object-fit: cover; } /* as tall as the cover photo at most */

.source { margin-top: 32px; }
.missing { margin: 0 0 24px; display: grid; gap: 12px; }

.loading { display: grid; gap: 12px; }
.loading span { height: 18px; border-radius: 6px; background: var(--raised); }
.loading span:last-child { width: 60%; }

.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: var(--block);
  padding-top: 24px;
  border-top: 1px solid var(--line);
}
.pg { display: grid; gap: 2px; min-height: 44px; text-decoration: none; color: var(--ink); }
.pg.next { text-align: right; }
.pg-title { font-family: var(--font-display); font-size: var(--fs-title); font-weight: 500; }
.pg:hover .pg-title { color: var(--red); }
.internal-cta { margin-top: 28px; }

/* Computers: two columns as on a news article. The text keeps a reading length on the left; the
   cover photo and the other photos sit in a 360px column on the right, the others in a grid of two. */
@media (min-width: 1024px) {
  .narrow > .layout, .narrow > .pager { max-width: none; }
  .layout { display: grid; grid-template-columns: minmax(0, 1fr) 360px; grid-template-rows: auto auto 1fr; column-gap: 64px; align-items: start; }
  .layout > * { grid-column: 1; }
  .layout > .body, .layout > .missing, .layout > .loading { grid-row: 1 / 4; }
  .layout > .cover { grid-column: 2; grid-row: 1; margin: 0; }
  .layout > .gallery { grid-column: 2; grid-row: 2; margin-top: 8px; gap: 8px; grid-template-columns: 1fr 1fr; }
  .cover img { max-height: none; }
  .gallery.n3 img:first-child { grid-column: 1 / -1; }
  .gallery img:only-child { max-height: none; }
}
</style>
