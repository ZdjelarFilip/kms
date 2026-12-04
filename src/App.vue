<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import BackToTop from './components/BackToTop.vue'
import PhotoViewer from './components/PhotoViewer.vue'
import OfflineNote from './components/OfflineNote.vue'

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
      <Transition name="page" mode="out-in">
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
main { outline: none; min-height: 60vh; }
</style>
