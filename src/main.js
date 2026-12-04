import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
// Fonts are served from this site (Fontsource), not from Google: no third-party request, faster first paint.
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource/instrument-sans/400.css'
import '@fontsource/instrument-sans/500.css'
import '@fontsource/instrument-sans/600.css'
import './styles/main.css'
import { apply as applyA11y } from './lib/a11y.js'
import { zoom } from './lib/zoom.js'

applyA11y()

// Old hash links (/#/clanstvo) keep working: turn them into clean paths before the router starts.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1))
}

createApp(App).use(router).directive('zoom', zoom).mount('#app')

// Links that open a new tab say so to screen readers (the ↗ arrow says it to everyone else).
const markNewTabLinks = () =>
  document.querySelectorAll('a[target="_blank"]:not([aria-describedby])').forEach((a) => a.setAttribute('aria-describedby', 'new-tab-note'))
new MutationObserver(markNewTabLinks).observe(document.getElementById('app'), { childList: true, subtree: true })
markNewTabLinks()

// Installable app with the programme available offline (public/sw.js). Not in development,
// where a cached build would hide changes.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
}
