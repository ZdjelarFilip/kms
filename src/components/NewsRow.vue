<script setup>
// One post in a list (the archive and the home page): its key date as a tile, red while it is
// ahead and grey once past, then category · countdown and the title. The whole row is the link.
import { computed } from 'vue'
import { keyInfo } from '../data/news.js'

const props = defineProps({ post: { type: Object, required: true } })
const k = computed(() => keyInfo(props.post))
</script>

<template>
  <li class="row">
    <RouterLink :to="`/novice/${post.slug}`" class="item" :class="{ past: k?.past }">
      <time v-if="k" class="tile num" :datetime="k.date">
        <span class="tile-day">{{ k.day }}</span>
        <span class="tile-month">{{ k.month }}</span>
        <span class="sr-only">{{ k.title }}</span>
      </time>
      <span class="body">
        <span class="meta"><span class="cat">{{ post.category }}</span><template v-if="k"> · <span class="left">{{ k.left }}</span></template></span>
        <span class="title">{{ post.title }}</span>
      </span>
    </RouterLink>
  </li>
</template>

<style scoped>
.row { border-bottom: 1px solid var(--line); }
.item { display: grid; grid-template-columns: 72px minmax(0, 1fr); align-items: center; gap: 20px; padding-block: 20px; text-decoration: none; color: var(--ink); }
.body { display: grid; gap: 4px; }
.meta { font-size: var(--fs-small); color: var(--ink-2); }
.cat { color: var(--red); font-weight: 600; }
.left { color: var(--ink); font-weight: 500; }
.past .left { color: var(--ink-3); font-weight: 400; }
.title { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; transition: color var(--t-fast) var(--ease); }
.item:hover .title { color: var(--red); }

/* The key date: red while it is ahead, grey once it has passed. */
.tile { display: grid; justify-items: center; align-content: center; height: 72px; border-radius: var(--r-card); background: var(--red-soft); color: var(--red); line-height: 1; }
.tile-day { font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; letter-spacing: -0.03em; }
.tile-month { margin-top: 4px; font-size: var(--fs-small); font-weight: 600; }
.past .tile { background: var(--raised); color: var(--ink-3); }
@media (max-width: 479px) { .item { grid-template-columns: 60px minmax(0, 1fr); gap: 16px; } .tile { height: 60px; } .tile-day { font-size: 1.35rem; } }
</style>
