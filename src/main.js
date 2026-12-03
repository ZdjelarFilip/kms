import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import './styles/main.css'

// Old hash links (/#/clanstvo) keep working: turn them into clean paths before the router starts.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1))
}

createApp(App).use(router).mount('#app')
