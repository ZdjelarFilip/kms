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

// In the menu the colours are one choice (light, dark or high contrast, never two at once);
// the other options are switches.
export const THEMES = [
  { id: 'light', label: 'Svetlo' },
  { id: 'dark', label: 'Temno' },
  { id: 'contrast', label: 'Kontrast' },
]
export const SWITCHES = OPTIONS.filter((o) => !['dark', 'contrast'].includes(o.id))
export const theme = () => (prefs.contrast ? 'contrast' : prefs.dark ? 'dark' : 'light')
export function setTheme(id) {
  prefs.dark = id === 'dark'
  prefs.contrast = id === 'contrast'
}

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
