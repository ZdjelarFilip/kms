<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from './AppIcon.vue'
import { SWITCHES, THEMES, prefs, theme, setTheme, reset } from '../lib/a11y.js'

const open = ref(false)
const root = ref(null)

function onDoc(e) {
  if (open.value && root.value && !root.value.contains(e.target)) open.value = false
}
function onKey(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    root.value?.querySelector('.a11y-btn')?.focus()
  }
}
onMounted(() => {
  document.addEventListener('click', onDoc)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDoc)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div ref="root" class="a11y">
    <button
      type="button"
      class="a11y-btn"
      :aria-expanded="open"
      aria-controls="a11y-panel"
      @click="open = !open"
    >
      <AppIcon name="accessibility" :size="20" />
      <span class="sr-only">Prikaz in dostopnost</span>
    </button>
    <Transition name="pop">
      <div v-if="open" id="a11y-panel" class="panel" role="group" aria-label="Prikaz in dostopnost">
        <p class="title">Prikaz in dostopnost</p>
        <div class="themes" role="radiogroup" aria-label="Barve">
          <button
            v-for="t in THEMES"
            :key="t.id"
            type="button"
            role="radio"
            class="theme"
            :aria-checked="theme() === t.id"
            @click="setTheme(t.id)"
          >{{ t.label }}</button>
        </div>
        <button
          v-for="o in SWITCHES"
          :key="o.id"
          type="button"
          role="switch"
          class="opt"
          :aria-checked="prefs[o.id]"
          @click="prefs[o.id] = !prefs[o.id]"
        >
          <span>{{ o.label }}</span>
          <span class="switch" aria-hidden="true"><span class="knob"></span></span>
        </button>
        <button type="button" class="reset" @click="reset">Ponastavi</button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.a11y { position: relative; }
.a11y-btn {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  transition: background-color var(--t-fast) var(--ease);
}
.a11y-btn:hover { background: var(--raised); }
.a11y-btn[aria-expanded='true'] { background: var(--raised); }

.panel {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 60;
  width: 260px;
  padding: 8px;
  border-radius: var(--r-card);
  background: var(--card);
  border: 1px solid var(--line-strong);
  box-shadow: 0 12px 32px rgba(31, 27, 22, 0.16), 0 1px 2px rgba(31, 27, 22, 0.08);
  display: grid;
}
/* On phones the button sits mid-bar, so a panel anchored to it would run off the left edge:
   open it as a sheet under the header, inset from both edges instead. */
@media (max-width: 599px) {
  .panel { position: fixed; top: calc(var(--header-h) + 8px); left: 16px; right: 16px; width: auto; }
}
/* Colours: one of three, as a segmented control above the switches. */
.themes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; margin: 4px 4px 8px; border-radius: var(--r-pill); background: var(--raised); }
.theme {
  min-height: 36px; border: 0; border-radius: var(--r-pill); background: transparent;
  font: inherit; font-size: var(--fs-ui); font-weight: 500; color: var(--ink-2); cursor: pointer;
  transition: background-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease);
}
.theme:hover { color: var(--ink); }
.theme[aria-checked='true'] { background: var(--card); color: var(--ink); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12); }
.title { font-size: var(--fs-meta); font-weight: 500; color: var(--ink-3); padding: 8px 10px 4px; }
.opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 44px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--r-ctl);
  background: transparent;
  font-size: var(--fs-small);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
}
.opt:hover { background: var(--raised); }
.switch {
  position: relative;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: var(--line-strong);
  flex: none;
  transition: background-color var(--t-fast) var(--ease);
}
.knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  transition: transform var(--t-fast) var(--ease);
}
.opt[aria-checked='true'] .switch { background: var(--red-fill); }
.opt[aria-checked='true'] .knob { transform: translateX(16px); }
.reset {
  margin-top: 4px;
  min-height: 40px;
  border: 0;
  border-top: 1px solid var(--line);
  background: transparent;
  font-size: var(--fs-ui);
  color: var(--ink-2);
  cursor: pointer;
}
.reset:hover { color: var(--red); }

.pop-enter-active,
.pop-leave-active { transition: opacity 150ms var(--ease), transform 150ms var(--ease); }
.pop-enter-from,
.pop-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
