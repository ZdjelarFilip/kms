<script setup>
// Full-screen photo viewer for v-zoom photos. A native <dialog>: focus stays inside, Esc closes it,
// and focus goes back to the photo that opened it. Arrows (keys, buttons or a swipe) browse the gallery.
import { computed, nextTick, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import { viewer } from '../lib/zoom.js'

const dialog = ref(null)
const current = computed(() => viewer.items[viewer.index] || null)
const many = computed(() => viewer.items.length > 1)

watch(
  () => viewer.open,
  async (open) => {
    await nextTick()
    const d = dialog.value
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  },
)

function close() { viewer.open = false }
function go(step) {
  const n = viewer.items.length
  viewer.index = (viewer.index + step + n) % n
}
function onKey(e) {
  if (!many.value) return
  if (e.key === 'ArrowRight') go(1)
  if (e.key === 'ArrowLeft') go(-1)
}
// A click on the dark area (the dialog itself, not the photo or a button) closes it.
function onClick(e) {
  if (e.target === dialog.value || e.target.classList.contains('stage')) close()
}

let startX = null
function onTouchStart(e) { startX = e.touches[0].clientX }
function onTouchEnd(e) {
  if (startX === null || !many.value) return
  const dx = e.changedTouches[0].clientX - startX
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  startX = null
}
</script>

<template>
  <dialog
    ref="dialog"
    class="viewer"
    aria-label="Fotografija"
    @close="close"
    @click="onClick"
    @keydown="onKey"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <div v-if="current" class="stage">
      <img :key="current.src" :src="current.src" :alt="current.alt" class="photo" />
    </div>

    <button type="button" class="ctl close" @click="close">
      <AppIcon name="x" :size="22" />
      <span class="sr-only">Zapri</span>
    </button>

    <template v-if="many">
      <button type="button" class="ctl prev" @click="go(-1)">
        <AppIcon name="arrow-left" :size="22" />
        <span class="sr-only">Prejšnja fotografija</span>
      </button>
      <button type="button" class="ctl next" @click="go(1)">
        <AppIcon name="arrow-right" :size="22" />
        <span class="sr-only">Naslednja fotografija</span>
      </button>
      <p class="count num" aria-live="polite">{{ viewer.index + 1 }} / {{ viewer.items.length }}</p>
    </template>
    <p v-if="current?.alt" class="caption">{{ current.alt }}</p>
  </dialog>
</template>

<style scoped>
/* Pinned to the window edges instead of sized in vw/dvh: with "Večje besedilo" the page is zoomed by
   1.15, which also scales vw and dvh, and the viewer used to run past the right and bottom edges. */
.viewer {
  position: fixed;
  inset: 0;
  width: auto;
  height: auto;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: #14120f;
  color: #f2eee7;
  overflow: hidden;
}
.viewer::backdrop { background: #14120f; }
.viewer[open] { animation: fade-in 180ms var(--ease); }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }

/* Flex, not grid: in a grid cell the photo's max-height: 100% had nothing definite to measure against,
   so tall (portrait) photos ran below the window and under the caption. */
.stage {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 64px 16px 88px;
}
@media (min-width: 900px) { .stage { padding: 72px 96px 96px; } }
.photo {
  display: block;
  min-width: 0;
  min-height: 0;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  user-select: none;
}

.ctl {
  position: absolute;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(242, 238, 231, 0.24);
  background: rgba(20, 18, 15, 0.6);
  color: inherit;
  cursor: pointer;
  transition: background-color var(--t-fast) var(--ease);
}
.ctl:hover { background: rgba(242, 238, 231, 0.14); }
.ctl:focus-visible { outline: 2px solid #f2eee7; outline-offset: 2px; }
.close { top: 12px; right: 12px; }
.prev, .next { bottom: 20px; }
.prev { left: 16px; }
.next { right: 16px; }
@media (min-width: 900px) {
  .close { top: 20px; right: 24px; }
  .prev, .next { top: 50%; bottom: auto; transform: translateY(-50%); }
  .prev { left: 24px; }
  .next { right: 24px; }
}
.count { position: absolute; left: 50%; bottom: 32px; transform: translateX(-50%); margin: 0; font-size: var(--fs-ui); }
.caption {
  position: absolute;
  left: 50%;
  bottom: 56px;
  transform: translateX(-50%);
  width: min(640px, calc(100% - 140px));
  margin: 0;
  text-align: center;
  font-size: var(--fs-small);
  color: rgba(242, 238, 231, 0.8);
}
@media (max-width: 899px) { .caption { bottom: 76px; width: calc(100% - 32px); } }
</style>
