<script setup>
// "Namesti KMŠ": the browser's install offer where there is one (Chrome, Edge, Android),
// a one-line hint on iPhone, nothing once the site already runs as an app.
import { onMounted, ref } from 'vue'

const offer = ref(null)
const ios = ref(false)
const done = ref(false)

onMounted(() => {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone
  if (standalone) return
  ios.value = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent)
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer.value = e })
  window.addEventListener('appinstalled', () => { offer.value = null; done.value = true })
})

async function install() {
  const e = offer.value
  if (!e) return
  e.prompt()
  const { outcome } = await e.userChoice
  if (outcome === 'accepted') done.value = true
  offer.value = null
}
</script>

<template>
  <div v-if="offer || ios || done" class="install">
    <button v-if="offer" type="button" class="btn-install" @click="install">Namesti KMŠ na telefon</button>
    <p v-else-if="done" class="note">KMŠ je nameščen. Program se odpre tudi brez povezave.</p>
    <p v-else class="note">Na iPhonu: Deli, nato Dodaj na začetni zaslon. Program se odpre tudi brez povezave.</p>
  </div>
</template>

<style scoped>
.install { margin-top: 8px; }
/* Installing the club as an app is a phone thing; on a computer the offer is left out. */
@media (min-width: 900px) { .install { display: none; } }
/* A quiet text button under the social icons: still a 44px tap target, but no second outlined pill in the footer. */
.btn-install {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--night-ink-2);
  font-size: var(--fs-ui);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgba(239, 233, 222, 0.3);
  text-underline-offset: 4px;
  cursor: pointer;
}
.btn-install:hover { color: var(--night-ink); text-decoration-color: currentColor; }
.note { max-width: 18rem; font-size: var(--fs-meta); line-height: 1.5; color: var(--night-ink-2); }
</style>
