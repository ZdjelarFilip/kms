<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import BackToTop from './components/BackToTop.vue'
import PhotoViewer from './components/PhotoViewer.vue'
import OfflineNote from './components/OfflineNote.vue'

// The fade between pages is for moving around the site. On the first page the content appears at
// once: fading it in only delayed the largest paint (the hero photo) by about 0.6 s.
const router = useRouter()
const first = ref(true)
// A timer, not requestAnimationFrame: a page opened in a background tab gets no animation frames.
if (!import.meta.env.SSR) router.isReady().then(() => setTimeout(() => { first.value = false }, 100))

// Move focus to the main content, not just the scroll position.
function skipToMain() {
  const main = document.getElementById('main')
  main?.focus()
  main?.scrollIntoView()
}
</script>

<template>
  <a class="skip" href="#main" @click.prevent="skipToMain">Preskoči na vsebino</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <RouterView v-slot="{ Component, route }">
      <Transition :name="first ? 'none' : 'page'" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <SiteFooter />
  <BackToTop />
  <PhotoViewer />
  <OfflineNote />
  <span id="new-tab-note" hidden>Odpre se v novem zavihku.</span>
</template>

<style scoped>
.skip {
  position: absolute;
  left: 16px;
  top: 12px;
  z-index: 100;
  padding: 8px 14px;
  border-radius: var(--r-ctl);
  background: var(--ink);
  color: var(--card);
  text-decoration: none;
  transform: translateY(-64px);
  transition: transform var(--t-fast) var(--ease);
}
.skip:focus { transform: none; }
/* At least a screen tall: while a page's code is still loading (first visit, or between pages)
   the footer stays below the fold instead of showing and then being pushed down. */
main { outline: none; min-height: calc(100vh - var(--header-h)); min-height: calc(100svh - var(--header-h)); }
</style>
