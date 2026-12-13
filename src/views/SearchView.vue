<script setup>
// Search page: one field, results grouped by kind, the query kept in the address (?q=) so a
// search can be shared and the back button returns to it.
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import { search, GROUPS } from '../lib/search.js'

const route = useRoute()
const router = useRouter()
const q = ref(typeof route.query.q === 'string' ? route.query.q : '')
const input = ref(null)

const results = computed(() => search(q.value))
const groups = computed(() =>
  GROUPS.map((g) => ({ name: g, items: results.value.filter((r) => r.group === g) })).filter((g) => g.items.length),
)
const ideas = ['kviz', 'koncert', 'Ftrgatev', 'skupščina', 'Miami', 'stand-up']

let t
watch(q, (v) => {
  clearTimeout(t)
  t = setTimeout(() => router.replace({ query: v.trim() ? { q: v.trim() } : {} }), 250)
})
onMounted(() => input.value?.focus())

const count = (n) => `${n} ${n === 1 ? 'zadetek' : n === 2 ? 'zadetka' : n === 3 || n === 4 ? 'zadetki' : 'zadetkov'}`
</script>

<template>
  <section class="section detail">
    <div class="wrap">
      <h1>Iskanje</h1>
      <form class="box" role="search" @submit.prevent>
        <label for="q" class="sr-only">Išči po dogodkih, novicah in projektih</label>
        <AppIcon name="search" :size="20" class="box-icon" />
        <input id="q" ref="input" v-model="q" type="search" class="box-input" placeholder="Dogodki, novice, projekti …" autocomplete="off" enterkeyhint="search" />
      </form>

      <p v-if="q.trim()" class="count" aria-live="polite">{{ count(results.length) }}</p>
      <div v-else class="ideas">
        <span class="meta">Na primer</span>
        <button v-for="i in ideas" :key="i" type="button" class="chip" @click="q = i">{{ i }}</button>
      </div>

      <div v-for="g in groups" :key="g.name" class="group">
        <h2 class="group-title">{{ g.name }} <span class="n">{{ g.items.length }}</span></h2>
        <ul class="list">
          <li v-for="r in g.items.slice(0, 20)" :key="r.to">
            <RouterLink :to="r.to" class="hit">
              <span class="hit-title">{{ r.title }}</span>
              <span class="meta">{{ r.meta }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>

      <p v-if="q.trim() && !results.length" class="none">
        Za »{{ q.trim() }}« ni zadetkov. Poskusi z eno besedo ali poglej <RouterLink to="/dogodki">vse dogodke</RouterLink>.
      </p>
    </div>
  </section>
</template>

<style scoped>
h1 { font-size: var(--fs-h1); margin-bottom: 32px; }
.box { position: relative; max-width: 760px; }
.box-icon { position: absolute; left: 20px; top: 50%; transform: translateY(-50%); color: var(--ink-3); pointer-events: none; }
.box-input {
  width: 100%; height: 60px; padding: 0 20px 0 54px;
  border: 1px solid var(--line-strong); border-radius: var(--r-pill);
  background: var(--card); color: var(--ink); font: inherit; font-size: var(--fs-body);
}
.box-input::-webkit-search-cancel-button { -webkit-appearance: none; }
.box-input:focus { outline: 2px solid var(--red); outline-offset: 2px; }
.count { margin-top: 16px; font-size: var(--fs-small); color: var(--ink-3); }
.ideas { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 20px; }
.ideas .meta { margin-right: 4px; }
.group { margin-top: var(--block); max-width: 760px; }
@media (min-width: 900px) {
  .group { display: grid; grid-template-columns: 240px minmax(0, 1fr); column-gap: 48px; max-width: none; border-top: 1px solid var(--line-strong); }
  .group-title { padding-top: 20px; }
  .group .list { border-top: 0; }
  .group + .group { margin-top: -1px; }
  .group:first-of-type { margin-top: var(--block); }
}
.group-title { font-family: var(--font-ui); font-size: 1.25rem; font-weight: 600; letter-spacing: 0; margin-bottom: 12px; }
.n { font-size: var(--fs-small); font-weight: 500; color: var(--ink-3); margin-left: 6px; }
.list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line-strong); }
.list li { border-bottom: 1px solid var(--line); }
.hit { display: grid; gap: 2px; padding: 16px 0; text-decoration: none; color: var(--ink); }
.hit-title { font-family: var(--font-display); font-size: var(--fs-title); font-weight: 500; transition: color var(--t-fast) var(--ease); }
.hit:hover .hit-title { color: var(--red); }
.none { margin-top: 32px; color: var(--ink-2); }
.none a { color: var(--red); }
</style>
