import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Klub mariborskih študentov' } },
  { path: '/dogodki', name: 'events', component: () => import('./views/EventsView.vue'), meta: { title: 'Dogodki in projekti' } },
  { path: '/dogodki/:slug', name: 'series', component: () => import('./views/SeriesView.vue'), props: true, meta: { title: 'Dogodki' } },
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

router.afterEach((to) => {
  const title = to.meta.title
  document.title = to.name === 'home' ? 'KMŠ – Klub mariborskih študentov' : `${title} – KMŠ`
})

export default router
