<script setup>
// "Foto: @author" under a set of photos, each author linked to their Instagram profile.
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { photographers } from '../data/series.js'

const props = defineProps({
  photos: { type: Array, required: true },
  post: { type: String, default: '' },
})

const authors = computed(() => [...new Set(props.photos.map((p) => p.by).filter(Boolean))])
</script>

<template>
  <p v-if="authors.length || post" class="credit">
    <AppIcon name="camera" :size="16" />
    <span v-if="authors.length">
      Foto:
      <template v-for="(a, i) in authors" :key="a">
        <a :href="photographers[a]" target="_blank" rel="noopener" class="link">{{ a }}</a><template v-if="i < authors.length - 1">, </template>
      </template>
    </span>
    <a v-if="post" :href="post" target="_blank" rel="noopener" class="link">Vse fotografije na Instagramu</a>
  </p>
</template>

<style scoped>
.credit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 16px;
  margin-top: 12px;
  font-size: var(--fs-small);
  color: var(--ink-2);
}
.credit > :deep(svg) { color: var(--ink-3); margin-right: -8px; }
.credit a { display: inline-flex; align-items: center; min-height: 32px; }
</style>
