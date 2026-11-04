<script setup>
// Front-end only: validates and confirms. Wire `submit()` to Mailchimp/Brevo/KMŠ API later.
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'

defineProps({ dark: { type: Boolean, default: false } })

const email = ref('')
const consent = ref(false)
const errors = ref({})
const done = ref(false)
const id = `nl-${Math.random().toString(36).slice(2, 8)}`

function submit() {
  const e = {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) e.email = 'Vpiši veljaven e-naslov'
  if (!consent.value) e.consent = 'Za prijavo potrebujemo tvoje soglasje'
  errors.value = e
  if (Object.keys(e).length === 0) done.value = true
}
</script>

<template>
  <div class="nl" :class="{ dark }">
    <div v-if="done" class="done" role="status">
      <AppIcon name="check" />
      <p>Prijava je uspela. Novice ti pošljemo na <strong>{{ email }}</strong></p>
    </div>
    <form v-else novalidate @submit.prevent="submit">
      <div class="row">
        <label :for="`${id}-email`" class="sr-only">E-naslov</label>
        <input
          :id="`${id}-email`"
          v-model="email"
          class="input"
          type="email"
          autocomplete="email"
          placeholder="tvoj@email.si"
          :aria-invalid="!!errors.email"
          :aria-describedby="errors.email ? `${id}-email-err` : undefined"
        />
        <button type="submit" class="btn btn-primary">Prijavi se</button>
      </div>
      <p v-if="errors.email" :id="`${id}-email-err`" class="err">{{ errors.email }}</p>
      <label class="check">
        <input v-model="consent" type="checkbox" :aria-invalid="!!errors.consent" />
        <span>Strinjam se, da KMŠ hrani moj e-naslov za pošiljanje novic v skladu z Uredbo (EU) 2016/679</span>
      </label>
      <p v-if="errors.consent" class="err">{{ errors.consent }}</p>
    </form>
  </div>
</template>

<style scoped>
form { display: grid; gap: 12px; }
.row { display: flex; gap: 8px; flex-wrap: wrap; }
.row .input { flex: 1 1 220px; }
.row .btn { flex: 0 0 auto; }
.err { font-size: 13px; color: var(--err); }
.done { display: flex; gap: 10px; align-items: flex-start; color: var(--ok); }
.done p { color: var(--ink); }

.dark .input { background: rgba(239, 233, 222, 0.06); border-color: rgba(239, 233, 222, 0.18); color: var(--night-ink); }
.dark .input::placeholder { color: var(--night-ink-2); }
.dark .check { color: var(--night-ink-2); }
.dark .err { color: #f19b8f; }
.dark .done { color: #8fd3a8; }
.dark .done p { color: var(--night-ink); }
</style>
