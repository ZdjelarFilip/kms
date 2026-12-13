<script setup>
// Projects on their own page (until now the last part of Dogodki): every long-running project of
// the club with its photo, years and lead, opening its own page with the stories.
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import { projects } from '../data/projects.js'
import { img } from '../data/series.js'

// Story photos have WebP variants at 480 and 960 px plus their own width (image-variants workflow).
const coverSrcset = (ph) => {
  const stem = ph.src.replace(/^stories\//, '').replace(/\.jpg$/, '')
  return [...new Set([480, 960].filter((w) => w < ph.w).concat(ph.w))]
    .map((w) => `${import.meta.env.BASE_URL}img/w/stories/${stem}-${w}.webp ${w}w`).join(', ')
}
</script>

<template>
  <div>
    <PageHeader
      title="Projekti kluba"
      lead="Potovanja s člani, medgeneracijska pomoč in sporočila za javnost: kar KMŠ dela poleg dogodkov, z zgodbami tistih, ki so sodelovali."
    />

    <section class="section">
      <div class="wrap">
        <div class="projects">
          <RouterLink v-for="p in projects" :key="p.slug" :to="`/projekti/${p.slug}`" class="card project">
            <img
              v-if="p.cover"
              class="project-photo"
              :src="img(p.cover.src)"
              :srcset="coverSrcset(p.cover)"
              sizes="(min-width: 800px) 600px, 100vw"
              :width="p.cover.w"
              :height="p.cover.h"
              :alt="p.cover.alt"
              :style="p.cover.pos ? { objectPosition: p.cover.pos } : null"
              decoding="async"
            />
            <span class="meta">{{ p.years }}<template v-if="p.entries?.length"> · {{ p.entries.length }} {{ p.entries.length === 1 ? 'zgodba' : p.entries.length === 2 ? 'zgodbi' : p.entries.length < 5 ? 'zgodbe' : 'zgodb' }}</template></span>
            <h2>{{ p.title }}</h2>
            <p>{{ p.lead }}</p>
            <span class="link">Več o projektu <AppIcon name="arrow-right" :size="16" /></span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.projects { display: grid; gap: 16px; }
@media (min-width: 800px) { .projects { grid-template-columns: 1fr 1fr; gap: 24px; } }
.project { display: grid; gap: 8px; align-content: start; text-decoration: none; color: var(--ink); transition: border-color var(--t-fast) var(--ease); }
/* Each project opens with a photo from one of its posts, edge to edge at the top of the card. */
.project-photo { display: block; width: calc(100% + 2 * var(--card-pad, 28px)); max-width: none; aspect-ratio: 16 / 9; height: auto; object-fit: cover; margin: calc(-1 * var(--card-pad, 28px)) calc(-1 * var(--card-pad, 28px)) 12px; border-radius: calc(var(--r-card) - 1px) calc(var(--r-card) - 1px) 0 0; }
.project:hover { border-color: var(--line-strong); }
.project:hover h2 { color: var(--red); }
.project h2 { font-size: var(--fs-h3); font-weight: 500; letter-spacing: -0.01em; }
.project p { color: var(--ink-2); margin-bottom: 8px; }
</style>
