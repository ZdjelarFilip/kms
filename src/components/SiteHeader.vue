<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'
import KmsLogo from './KmsLogo.vue'
import A11yMenu from './A11yMenu.vue'

const links = [
  // In the order of the brief: the club, its events, projects and news, then (after Članstvo, the
  // red button) taking part, the office and contact.
  { to: '/o-nas', label: 'O nas' },
  { to: '/dogodki', label: 'Dogodki' },
  { to: '/projekti', label: 'Projekti' },
  { to: '/novice', label: 'Novice' },
  { to: '/sodeluj', label: 'Sodeluj' },
  { to: '/pisarna', label: 'Pisarna' },
  { to: '/kontakt', label: 'Kontakt' },
]

const open = ref(false)
const scrolled = ref(false)
const route = useRoute()
// Sub-pages (/dogodki/kms-oder, /projekti/…, /novice/…) keep their section lit in the menu.
const isActive = (l) => [l.to, ...(l.also || [])].some((p) => route.path === p || route.path.startsWith(p + '/'))

watch(() => route.fullPath, () => { open.value = false })
watch(open, (v) => { document.body.style.overflow = v ? 'hidden' : '' })

function onKey(e) { if (e.key === 'Escape') open.value = false }
function onScroll() { scrolled.value = window.scrollY > 8 }

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="header" :class="{ scrolled: scrolled || open }">
    <div class="wrap bar">
      <RouterLink to="/" class="brand" aria-label="Klub mariborskih študentov, domača stran">
        <KmsLogo />
      </RouterLink>

      <nav class="nav" aria-label="Glavna navigacija">
        <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link" :class="{ on: isActive(l) }" :aria-current="isActive(l) ? 'page' : undefined">{{ l.label }}</RouterLink>
      </nav>

      <div class="actions">
        <RouterLink to="/iskanje" class="search-btn" :class="{ on: route.path === '/iskanje' }">
          <AppIcon name="search" :size="18" />
          <span class="sr-only">Iskanje</span>
        </RouterLink>
        <A11yMenu />
        <RouterLink to="/clanstvo" class="btn btn-primary btn-sm">Postani član</RouterLink>
        <button
          class="menu-btn"
          type="button"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'x' : 'menu'" />
          <span class="sr-only">{{ open ? 'Zapri meni' : 'Odpri meni' }}</span>
        </button>
      </div>
    </div>

    <Transition name="sheet">
      <nav v-if="open" id="mobile-nav" class="sheet" aria-label="Mobilna navigacija">
        <div class="wrap sheet-inner">
          <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="sheet-link" :class="{ on: isActive(l) }">
            {{ l.label }}
            <AppIcon name="arrow-right" />
          </RouterLink>
          <RouterLink to="/iskanje" class="sheet-link">
            Iskanje
            <AppIcon name="search" />
          </RouterLink>
          <RouterLink to="/clanstvo" class="btn btn-primary sheet-cta">Postani član</RouterLink>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--bg);
  border-bottom: 1px solid transparent;
  transition: border-color var(--t-fast) var(--ease);
}
.header.scrolled { border-bottom-color: var(--line); }

.bar {
  height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 24px;
}

.brand { text-decoration: none; display: flex; align-items: center; flex-shrink: 0; }

.nav { display: none; gap: 4px; margin-left: auto; }

.nav-link {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 14px;
  border-radius: var(--r-pill);
  font-size: var(--fs-small);
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease);
}
/* Seven links: a little tighter on small laptops so they stay on one line beside the logo. */
@media (max-width: 1179px) { .nav { gap: 0; } .nav-link { padding: 0 10px; } }
/* Search: a round button like the accessibility one beside it; on phones it is in the menu. */
.search-btn {
  display: none; place-items: center; width: 44px; height: 44px; border-radius: 50%;
  border: 1px solid var(--line-strong); color: var(--ink); text-decoration: none;
  transition: background-color var(--t-fast) var(--ease);
}
.search-btn:hover, .search-btn.on { background: var(--raised); }
@media (min-width: 600px) { .search-btn { display: inline-grid; } }
.nav-link:hover { color: var(--ink); background: var(--raised); }
.nav-link.on { color: var(--ink); background: var(--raised); }

.actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
/* Very narrow phones: the logo keeps its size; »Postani član« stays in the hero and in the menu. */
@media (max-width: 379px) {
  .actions .btn-primary { display: none; }
}

.menu-btn {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: transparent;
  cursor: pointer;
}

@media (min-width: 1000px) {
  .nav { display: flex; }
  .actions { margin-left: 8px; }
  .menu-btn { display: none; }
}

.sheet {
  position: fixed;
  inset: var(--header-h) 0 0 0;
  background: var(--bg);
  overflow-y: auto;
}
.sheet-inner { display: grid; padding-block: 16px 32px; }
.sheet-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  border-bottom: 1px solid var(--line);
  font-family: var(--font-display);
  font-size: var(--fs-h3);
  font-weight: 500;
  text-decoration: none;
  color: var(--ink);
}
.sheet-link svg { color: var(--ink-3); }
.sheet-link.on { color: var(--red); }
.sheet-cta { margin-top: 24px; }

.sheet-enter-active,
.sheet-leave-active { transition: opacity 200ms var(--ease), transform 200ms var(--ease); }
.sheet-enter-from,
.sheet-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
