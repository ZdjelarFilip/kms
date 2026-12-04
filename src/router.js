import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Klub mariborskih študentov', description: 'Klub dijakov in študentov iz UE Maribor in Pesnica: Ftrgatev, KMŠ ODER, koncerti v Pisarni na Vetrinjski 30 in članstvo na enem mestu.' } },
  { path: '/dogodki', name: 'events', component: () => import('./views/EventsView.vue'), meta: { title: 'Dogodki in projekti', description: 'Decembrski napovednik KMŠ, serije dogodkov od Ftrgatve do KMŠ ODRA in dolgoročni projekti kluba.' } },
  { path: '/dogodek/:id', name: 'event', component: () => import('./views/EventView.vue'), props: true, meta: { title: 'Dogodki' } },
  { path: '/dogodki/:slug', name: 'series', component: () => import('./views/SeriesView.vue'), props: true, meta: { title: 'Dogodki' } },
  { path: '/projekti/medgeneracijska-pomoc/kviz', name: 'quiz', component: () => import('./views/QuizView.vue'), meta: { title: 'Kviz o staranju', description: 'Osem trditev o starejših in staranju iz projekta Medgeneracijska (po)moč. Preveri, katere držijo.' } },
  { path: '/projekti/:slug/:post', name: 'story', component: () => import('./views/StoryView.vue'), props: true, meta: { title: 'Projekti' } },
  { path: '/projekti/:slug', name: 'project', component: () => import('./views/ProjectView.vue'), props: true, meta: { title: 'Projekti' } },
  { path: '/novice', name: 'news', component: () => import('./views/NewsView.vue'), meta: { title: 'Novice', description: 'Razpisi, vabila na skupščino in novice Kluba mariborskih študentov.' } },
  { path: '/novice/:slug', name: 'article', component: () => import('./views/ArticleView.vue'), props: true, meta: { title: 'Novice', description: 'Razpisi, vabila na skupščino in novice Kluba mariborskih študentov.' } },
  { path: '/o-nas', name: 'about', component: () => import('./views/AboutView.vue'), meta: { title: 'O nas', description: 'Poslanstvo, vrednote, upravni odbor, nadzorna komisija, častno razsodišče in dokumenti KMŠ.' } },
  { path: '/clanstvo', name: 'membership', component: () => import('./views/MembershipView.vue'), meta: { title: 'Članstvo', description: 'Kdo se lahko včlani v KMŠ, kako poteka včlanitev in kaj dobiš kot član. Spletna pristopnica.' } },
  { path: '/sodeluj', name: 'opportunities', component: () => import('./views/OpportunitiesView.vue'), meta: { title: 'Sodeluj', description: 'Postani aktivist KMŠ, predlagaj idejo za dogodek ali vprašaj študentsko svetovalnico.' } },
  { path: '/pisarna', name: 'office', component: () => import('./views/OfficeView.vue'), meta: { title: 'Pisarna', description: 'Pisarna na Vetrinjski 30: prostor za učenje in delo, kvizi, delavnice in koncerti. Odpiralni čas.' } },
  { path: '/kontakt', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Kontakt', description: 'Naslov, odpiralni čas, telefon, e-pošta in družbena omrežja Kluba mariborskih študentov.' } },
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

const DEFAULT_DESCRIPTION = routes[0].meta.description

router.afterEach((to) => {
  const title = to.meta.title
  document.title = to.name === 'home' ? 'KMŠ – Klub mariborskih študentov' : `${title} – KMŠ`
  document.querySelector('meta[name="description"]')?.setAttribute('content', to.meta.description || DEFAULT_DESCRIPTION)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://kms-prenova.pages.dev${to.path}`)
})

export default router
