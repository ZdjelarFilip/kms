import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import { metaFor, SITE } from './data/pages.js'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Klub mariborskih študentov' } },
  { path: '/dogodki', name: 'events', component: () => import('./views/EventsView.vue'), meta: { title: 'Dogodki' } },
  { path: '/dogodek/:id', name: 'event', component: () => import('./views/EventView.vue'), props: true, meta: { title: 'Dogodki' } },
  { path: '/dogodki/:slug', name: 'series', component: () => import('./views/SeriesView.vue'), props: true, meta: { title: 'Dogodki' } },
  { path: '/projekti', name: 'projects', component: () => import('./views/ProjectsView.vue'), meta: { title: 'Projekti' } },
  { path: '/projekti/medgeneracijska-pomoc/kviz', name: 'quiz', component: () => import('./views/QuizView.vue'), meta: { title: 'Kviz o staranju' } },
  { path: '/projekti/:slug/:post', name: 'story', component: () => import('./views/StoryView.vue'), props: true, meta: { title: 'Projekti' } },
  { path: '/projekti/:slug', name: 'project', component: () => import('./views/ProjectView.vue'), props: true, meta: { title: 'Projekti' } },
  { path: '/novice', name: 'news', component: () => import('./views/NewsView.vue'), meta: { title: 'Novice' } },
  { path: '/novice/:slug', name: 'article', component: () => import('./views/ArticleView.vue'), props: true, meta: { title: 'Novice' } },
  { path: '/o-nas', name: 'about', component: () => import('./views/AboutView.vue'), meta: { title: 'O nas' } },
  { path: '/clanstvo', name: 'membership', component: () => import('./views/MembershipView.vue'), meta: { title: 'Članstvo' } },
  { path: '/sodeluj', name: 'opportunities', component: () => import('./views/OpportunitiesView.vue'), meta: { title: 'Sodeluj' } },
  { path: '/pisarna', name: 'office', component: () => import('./views/OfficeView.vue'), meta: { title: 'Pisarna' } },
  { path: '/iskanje', name: 'search', component: () => import('./views/SearchView.vue'), meta: { title: 'Iskanje' } },
  { path: '/kontakt', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Kontakt' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./views/NotFoundView.vue'), meta: { title: 'Stran ne obstaja' } },
]

// One router per app: in the browser with the address bar, at build time (src/entry-server.js,
// every page rendered to HTML) in memory.
export function createAppRouter() {
const router = createRouter({
  history: import.meta.env.SSR ? createMemoryHistory(import.meta.env.BASE_URL) : createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) {
      // Back or forward: the old page fades out first, so wait for the returning page to be in place
      // and tall enough before going back to where the reader was.
      return new Promise((resolve) => {
        const start = Date.now()
        const check = () => {
          const tall = document.documentElement.scrollHeight >= saved.top + innerHeight - 1
          if ((!document.querySelector('.page-leave-active') && tall) || Date.now() - start > 2000) resolve(saved)
          else setTimeout(check, 40)
        }
        check()
      })
    }
    if (to.hash) {
      // An anchor on another page (Članstvo → /sodeluj#aktivist): the new page is lazy-loaded and
      // only mounts after the old one has faded out, so wait until its target is in the page and no
      // page is leaving, then jump there while the new page is still fading in. On the same page, glide. The offset keeps the target clear
      // of the sticky header. If the target never turns up, open the page at the top.
      const samePage = from.path === to.path
      const sel = '#' + CSS.escape(decodeURIComponent(to.hash.slice(1)))
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64
      return new Promise((resolve) => {
        const start = Date.now()
        const check = () => {
          const ready = document.querySelector(sel) && !document.querySelector('.page-leave-active')
          if (ready) resolve({ el: sel, top: header + 16, behavior: samePage ? 'smooth' : 'auto' })
          else if (Date.now() - start > 4000) resolve({ top: 0 })
          else setTimeout(check, 40)
        }
        check()
      })
    }
    return { top: 0 }
  },
})

// Tab title, description and canonical address from the same table the prerendered pages use.
router.afterEach((to) => {
  if (import.meta.env.SSR) return
  const m = metaFor(to.path)
  document.title = m ? m.title : `${to.meta.title} – KMŠ`
  if (m) document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE}${to.path}`)
})
return router
}
