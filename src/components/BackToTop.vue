<script setup>
// "Na vrh": appears once you are two screens down a long page (the events page on a phone is
// ten screens), so getting back to the menu is one tap. Focus goes to the top of the content.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'

const shown = ref(false)
let ticking = false

function check() {
  shown.value = window.scrollY > window.innerHeight * 2
  ticking = false
}
function onScroll() {
  if (!ticking) {
    ticking = true
    requestAnimationFrame(check)
  }
}
function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-still')
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  document.getElementById('main')?.focus({ preventScroll: true })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  check()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition name="fade">
    <button v-if="shown" type="button" class="to-top" @click="toTop">
      <AppIcon name="arrow-up" :size="20" />
      <span class="sr-only">Na vrh strani</span>
    </button>
  </Transition>
</template>

<style scoped>
.to-top {
  position: fixed;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  z-index: 40;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: var(--card);
  color: var(--ink);
  box-shadow: 0 6px 18px rgba(31, 27, 22, 0.14);
  cursor: pointer;
  transition: background-color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease);
}
.to-top:hover { background: var(--raised); }
.to-top:active { transform: scale(0.96); }
@media (min-width: 900px) {
  .to-top { right: 32px; bottom: 32px; }
}
.fade-enter-active, .fade-leave-active { transition: opacity var(--t-fast) var(--ease), transform var(--t-fast) var(--ease); }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(8px); }
</style>
