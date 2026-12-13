// Accessibility preferences: toggled from the header menu, stored per browser.
// Applied as classes on <html> before the app mounts, so there is no flash.
import { reactive, watch } from 'vue'

const KEY = 'kms-a11y'

export const OPTIONS = [
  { id: 'large', label: 'Večja pisava' },
  { id: 'contrast', label: 'Visok kontrast' },
  { id: 'underline', label: 'Podčrtane povezave' },
  { id: 'still', label: 'Brez animacij' },
  { id: 'dark', label: 'Temni način' },
]

function load() {
  if (typeof localStorage === 'undefined') return {}
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

export const prefs = reactive(Object.fromEntries(OPTIONS.map((o) => [o.id, !!load()[o.id]])))

export function apply() {
  const root = document.documentElement
  for (const o of OPTIONS) root.classList.toggle(`a11y-${o.id}`, prefs[o.id])
}

export function reset() {
  for (const o of OPTIONS) prefs[o.id] = false
}

watch(prefs, () => {
  apply()
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs))
  } catch {
    /* storage unavailable (private mode): preferences last for this visit */
  }
})
