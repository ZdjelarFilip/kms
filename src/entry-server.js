// Build-time rendering: scripts/prerender.mjs calls render(path) for every address and writes the
// HTML into that page's index.html, so the content is there before any JavaScript runs. In the
// browser src/main.js then takes the page over (hydration) instead of drawing it again.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createAppRouter } from './router.js'

export async function render(path) {
  const router = createAppRouter()
  // v-zoom only adds behaviour in the browser.
  const app = createSSRApp(App).use(router).directive('zoom', { getSSRProps: () => ({}) })
  await router.push(path)
  await router.isReady()
  return renderToString(app)
}
