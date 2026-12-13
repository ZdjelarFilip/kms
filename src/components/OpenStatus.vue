<script setup>
// "Is the office open right now?" computed in Maribor time, refreshed every minute.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { hours } from '../data/site.js'

// compact: short wording that inherits the surrounding text style (footer column).
const props = defineProps({ compact: Boolean })

const DAY_NAMES = ['', 'ponedeljek', 'torek', 'sredo', 'četrtek', 'petek', 'soboto', 'nedeljo']
const DAY_SHORT = ['', 'pon', 'tor', 'sre', 'čet', 'pet', 'sob', 'ned']
const now = ref(new Date())
let timer

onMounted(() => { timer = setInterval(() => { now.value = new Date() }, 60_000) })
onBeforeUnmount(() => clearInterval(timer))

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(/[.:]/).map(Number)
  return h * 60 + m
}

function mariborNow(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Ljubljana',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t)?.value
  const wd = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }[get('weekday')]
  return { day: wd, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

function slotFor(day) {
  return hours.find((h) => h.days.includes(day))
}

const status = computed(() => {
  const { day, minutes } = mariborNow(now.value)
  const today = slotFor(day)
  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, text: props.compact ? `Odprta do ${today.close}` : `Pisarna je odprta do ${today.close}` }
  }
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, text: props.compact ? `Zaprta · danes od ${today.open}` : `Zaprto · odpremo danes ob ${today.open}` }
  }
  for (let i = 1; i <= 7; i++) {
    const next = ((day - 1 + i) % 7) + 1
    const slot = slotFor(next)
    if (slot) {
      const when = i === 1 ? 'jutri' : `v ${DAY_NAMES[next]}`
      return { open: false, text: props.compact ? `Zaprta · ${i === 1 ? 'jutri' : DAY_SHORT[next]} od ${slot.open}` : `Zaprto · odpremo ${when} ob ${slot.open}` }
    }
  }
  return { open: false, text: 'Zaprto' }
})
</script>

<template>
  <span class="status" :class="{ open: status.open, compact }" role="status">
    <span class="dot" aria-hidden="true"></span>
    {{ status.text }}
  </span>
</template>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: var(--fs-ui);
  font-weight: 500;
  color: var(--ink-2);
}
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ink-3); flex: none; }
.open .dot { background: var(--ok); }
.compact { font-size: inherit; font-weight: inherit; color: inherit; align-items: baseline; }
.compact .dot { transform: translateY(-1px); }
</style>
