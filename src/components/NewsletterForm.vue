<script setup>
import { ref, nextTick } from 'vue'
import AppIcon from './AppIcon.vue'
import { submitForm } from '../lib/forms.js'
import { contact } from '../data/site.js'

defineProps({ dark: { type: Boolean, default: false } })

const email = ref('')
const consent = ref(false)
const trap = ref('')
const errors = ref({})
const formEl = ref(null)
const state = ref('idle') // idle | sending | done | failed
const demo = ref(false)
const id = `nl-${Math.random().toString(36).slice(2, 8)}`

async function submit() {
  const e = {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) e.email = 'Vpiši veljaven e-naslov'
  if (!consent.value) e.consent = 'Za prijavo potrebujemo tvoje soglasje'
  errors.value = e
  if (Object.keys(e).length) {
    // Take the reader to the first field that needs fixing; its message is read out with it.
    await nextTick()
    formEl.value?.querySelector('[aria-invalid="true"]')?.focus()
    return
  }

  state.value = 'sending'
  try {
    const res = await submitForm('newsletter', { email: email.value.trim(), soglasje_gdpr: true }, trap.value)
    demo.value = !!res.demo
    state.value = 'done'
  } catch {
    state.value = 'failed'
  }
}
</script>

<template>
  <div class="nl" :class="{ dark }">
    <div v-if="state === 'done' && demo" class="done demo" role="status">
      <AppIcon name="lightbulb" />
      <p><strong>To je prototip.</strong> Vnos je pravilen, a prijava še ni povezana s pošiljanjem, zato <strong>{{ email }}</strong> ni bil shranjen.</p>
    </div>
    <div v-else-if="state === 'done'" class="done" role="status">
      <AppIcon name="check" />
      <p>Prijava je uspela. Novice ti pošljemo na <strong>{{ email }}</strong></p>
    </div>
    <form v-else ref="formEl" novalidate @submit.prevent="submit">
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
        <button type="submit" class="btn btn-primary" :disabled="state === 'sending'">
          {{ state === 'sending' ? 'Pošiljam…' : 'Prijavi se' }}
        </button>
      </div>
      <!-- Spam trap: hidden from people and screen readers -->
      <input v-model="trap" class="trap" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <p v-if="errors.email" :id="`${id}-email-err`" class="err">{{ errors.email }}</p>
      <label class="check">
        <input v-model="consent" type="checkbox" :aria-invalid="!!errors.consent" />
        <span>Strinjam se, da KMŠ hrani moj e-naslov za pošiljanje novic.</span>
      </label>
      <p v-if="errors.consent" class="err">{{ errors.consent }}</p>
      <p v-if="state === 'failed'" class="err" role="alert">
        Prijava ni uspela. Poskusi znova ali piši na <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
      </p>
    </form>
  </div>
</template>

<style scoped>
form { display: grid; gap: 12px; }
.row { display: flex; gap: 8px; flex-wrap: wrap; }
.row .input { flex: 1 1 220px; }
.row .btn { flex: 0 0 auto; }
.btn:disabled { opacity: 0.7; cursor: progress; }
.err { font-size: var(--fs-meta); color: var(--err); }
.err a { color: inherit; }
.done { display: flex; gap: 10px; align-items: flex-start; color: var(--ok); }
.done p { color: var(--ink); }
.done.demo { color: var(--ink-2); }
.trap { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }

.dark .input { background: rgba(239, 233, 222, 0.06); border-color: rgba(239, 233, 222, 0.18); color: var(--night-ink); }
.dark .input::placeholder { color: var(--night-ink-2); }
.dark .check { color: var(--night-ink-2); }
.dark .err { color: #f19b8f; }
.dark .done { color: #8fd3a8; }
.dark .done p { color: var(--night-ink); }
.dark .done.demo { color: var(--night-ink-2); }
</style>
