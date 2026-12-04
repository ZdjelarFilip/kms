import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import { metaFor, SITE } from './data/pages.js'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Klub mariborskih študentov' } },
  { path: '/dogodki', name: 'events', component: () => import('./views/EventsView.vue'), meta: { title: 'Dogodki in projekti' } },
  { path: '/dogodek/:id', name: 'event', component: () => import('./views/EventView.vue'), props: true, meta: { title: 'Dogodki' } },
  { path: '/dogodki/:slug', name: 'series', component: () => import('./views/SeriesView.vue'), props: true, meta: { title: 'Dogodki' } },
  { path: '/projekti/medgeneracijska-pomoc/kviz', name: 'quiz', component: () => import('./views/QuizView.vue'), meta: { title: 'Kviz o staranju' } },
  { path: '/projekti/:slug/:post', name: 'story', component: () => import('./views/StoryView.vue'), props: true, meta: { title: 'Projekti' } },
  { path: '/projekti/:slug', name: 'project', component: () => import('./views/ProjectView.vue'), props: true, meta: { title: 'Projekti' } },
  { path: '/novice', name: 'news', component: () => import('./views/NewsView.vue'), meta: { title: 'Novice' } },
  { path: '/novice/:slug', name: 'article', component: () => import('./views/ArticleView.vue'), props: true, meta: { title: 'Novice' } },
  { path: '/o-nas', name: 'about', component: () => import('./views/AboutView.vue'), meta: { title: 'O nas' } },
  { path: '/clanstvo', name: 'membership', component: () => import('./views/MembershipView.vue'), meta: { title: 'Članstvo' } },
  { path: '/sodeluj', name: 'opportunities', component: () => import('./views/OpportunitiesView.vue'), meta: { title: 'Sodeluj' } },
  { path: '/pisarna', name: 'office', component: () => import('./views/OfficeView.vue'), meta: { title: 'Pisarna' } },
  { path: '/kontakt', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Kontakt' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./views/NotFoundView.vue'), meta: { title: 'Stran ne obstaja' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    // Wait for the page transition and lazy view before scrolling to an anchor.
    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ el: to.hash, behavior: 'smooth' }), from.path === to.path ? 0 : 450)
      })
    }
    return { top: 0 }
  },
})

// Tab title, description and canonical address from the same table the prerendered pages use.
router.afterEach((to) => {
  const m = metaFor(to.path)
  document.title = m ? m.title : `${to.meta.title} – KMŠ`
  if (m) document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE}${to.path}`)
})

export default router
