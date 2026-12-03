<script setup>
import { ref, reactive } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import { contact } from '../data/site.js'
import { submitForm } from '../lib/forms.js'

const roles = ['Organizacija dogodkov', 'Fotografija', 'Video', 'Marketing', 'Spletne vsebine', 'Odnosi z javnostmi', 'Prodaja in sponzorstva']

const topics = ['Dogodek', 'Projekt', 'Izboljšava kluba', 'Partnerstvo', 'Drugo']

// Idea form – sent through src/lib/forms.js (demo mode until VITE_FORM_ENDPOINT is set).
const form = reactive({ name: '', email: '', topic: 'Dogodek', idea: '', member: false })
const trap = ref('')
const errors = ref({})
const state = ref('idle') // idle | sending | done | failed
const demo = ref(false)

async function submit() {
  const e = {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Vpiši veljaven e-naslov, da ti lahko odgovorimo'
  if (form.idea.trim().length < 20) e.idea = 'Opiši idejo v vsaj nekaj stavkih (najmanj 20 znakov)'
  errors.value = e
  if (Object.keys(e).length) return

  state.value = 'sending'
  try {
    const res = await submitForm(
      'ideja',
      {
        ime: form.name.trim(),
        email: form.email.trim(),
        vrsta: form.topic,
        ideja: form.idea.trim(),
        clan_kms: form.member ? 'da' : 'ne',
      },
      trap.value,
    )
    demo.value = !!res.demo
    state.value = 'done'
  } catch {
    state.value = 'failed'
  }
}

function reset() {
  Object.assign(form, { name: '', email: '', topic: 'Dogodek', idea: '', member: false })
  state.value = 'idle'
}
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Sodeluj"
      title="Program kluba delajo člani"
      lead="Imaš idejo za dogodek, bi rad pridobil izkušnje ali potrebuješ nasvet glede študija? Tukaj začneš."
    />

    <section class="section">
      <div class="wrap two">
        <article class="card block">
          <span class="icon"><AppIcon name="users" /></span>
          <h2>Postani aktivist</h2>
          <p>Aktivisti pripravljajo dogodke in projekte kluba. V zameno dobiš izkušnje, reference, spodbudno delovno okolje in ekipo.</p>
          <ul class="roles">
            <li v-for="r in roles" :key="r">{{ r }}</li>
          </ul>
          <a :href="`mailto:${contact.activistEmail}?subject=Rad%20bi%20postal%20aktivist`" class="btn btn-secondary">
            <AppIcon name="mail" /> Piši na {{ contact.activistEmail }}
          </a>
        </article>

        <article class="card block">
          <span class="icon"><AppIcon name="message" /></span>
          <h2>Študentska svetovalnica</h2>
          <p>Svetovalci odgovarjajo na vprašanja o pravicah in dolžnostih študentov, svetujejo in te usmerijo na prave naslove.</p>
          <ul class="roles">
            <li>Prepis na drug program</li>
            <li>Ponavljanje letnika</li>
            <li>Pavziranje</li>
            <li>Vpis v višji letnik z manjkajočimi KT</li>
            <li>Podaljšanje statusa</li>
            <li>Absolventski staž</li>
            <li>Plačilo izpitov</li>
          </ul>
          <a href="https://www.svetovalnica.com/kontakt" target="_blank" rel="noopener" class="btn btn-secondary">
            Postavi vprašanje <AppIcon name="arrow-up-right" />
          </a>
        </article>
      </div>
    </section>

    <section id="ideja" class="section tinted">
      <div class="wrap split">
        <div>
          <span class="eyebrow">Predlagaj idejo</span>
          <h2 class="h2">Kaj manjka v Mariboru?</h2>
          <p class="sub">
            Koncert, izlet, delavnica, dobrodelna akcija ali nekaj, česar še nihče ni naredil. Ideje pregleda
            upravni odbor in se ti oglasi po e-pošti.
          </p>
        </div>

        <div class="card form-card">
          <div v-if="state === 'done'" class="sent" role="status">
            <span class="sent-icon"><AppIcon name="check" :size="20" /></span>
            <template v-if="demo">
              <h3>Ideja je pripravljena za oddajo</h3>
              <p><strong>To je prototip:</strong> obrazec še ni povezan s pošiljanjem, zato ideja ni bila poslana. Na pravi strani bi prišla upravnemu odboru, odgovor pa na <strong>{{ form.email }}</strong>.</p>
              <a :href="`mailto:${contact.email}?subject=${encodeURIComponent('Ideja: ' + form.topic)}&body=${encodeURIComponent(form.idea)}`" class="btn btn-primary">
                <AppIcon name="mail" /> Pošlji idejo po e-pošti
              </a>
            </template>
            <template v-else>
              <h3>Hvala, ideja je oddana</h3>
              <p>Odgovor dobiš na <strong>{{ form.email }}</strong>.</p>
            </template>
            <button type="button" class="btn btn-secondary" @click="reset">Oddaj še eno idejo</button>
          </div>

          <form v-else novalidate class="form" @submit.prevent="submit">
            <div class="row2">
              <div class="field">
                <label for="idea-name">Ime <span class="opt">(neobvezno)</span></label>
                <input id="idea-name" v-model="form.name" class="input" autocomplete="name" />
              </div>
              <div class="field">
                <label for="idea-email">E-naslov</label>
                <input
                  id="idea-email"
                  v-model="form.email"
                  class="input"
                  type="email"
                  autocomplete="email"
                  :aria-invalid="!!errors.email"
                  aria-describedby="idea-email-err"
                />
                <span v-if="errors.email" id="idea-email-err" class="error">{{ errors.email }}</span>
              </div>
            </div>

            <fieldset class="field topics">
              <legend>Vrsta ideje</legend>
              <div class="chip-row">
                <label v-for="t in topics" :key="t" class="topic">
                  <input v-model="form.topic" type="radio" name="topic" :value="t" class="sr-only" />
                  <span class="chip" :class="{ on: form.topic === t }">{{ t }}</span>
                </label>
              </div>
            </fieldset>

            <div class="field">
              <label for="idea-text">Tvoja ideja</label>
              <textarea
                id="idea-text"
                v-model="form.idea"
                class="input"
                :aria-invalid="!!errors.idea"
                aria-describedby="idea-text-hint idea-text-err"
              ></textarea>
              <span id="idea-text-hint" class="hint">Kaj, za koga, kdaj in kje. Podrobnosti dodamo skupaj.</span>
              <span v-if="errors.idea" id="idea-text-err" class="error">{{ errors.idea }}</span>
            </div>

            <label class="check">
              <input v-model="form.member" type="checkbox" />
              <span>Sem član KMŠ</span>
            </label>

            <!-- Spam trap: hidden from people and screen readers -->
            <input v-model="trap" class="trap" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" />

            <p v-if="state === 'failed'" class="error" role="alert">
              Pošiljanje ni uspelo. Poskusi znova ali idejo pošlji na
              <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
            </p>

            <button type="submit" class="btn btn-primary submit" :disabled="state === 'sending'">
              <AppIcon name="lightbulb" /> {{ state === 'sending' ? 'Pošiljam…' : 'Oddaj idejo' }}
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.two { display: grid; gap: 16px; }
@media (min-width: 900px) { .two { grid-template-columns: 1fr 1fr; gap: 24px; } }

.block { display: grid; gap: 12px; align-content: start; padding: 32px; border-radius: var(--r-panel); }
.icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--r-ctl);
  background: var(--raised);
  color: var(--ink-2);
  margin-bottom: 4px;
}
.block h2 { font-size: 28px; letter-spacing: -0.02em; }
.block p { color: var(--ink-2); }
.block .btn { justify-self: start; margin-top: 8px; white-space: normal; text-align: left; }
.roles { list-style: none; margin: 4px 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.roles li {
  font-size: 14px;
  padding: 4px 10px;
  border-radius: var(--r-sm);
  background: var(--raised);
  color: var(--ink-2);
}

.tinted { background: var(--raised); }
.split { display: grid; gap: 32px; }
@media (min-width: 960px) { .split { grid-template-columns: 1fr 1.3fr; gap: 64px; align-items: start; } }
.h2 { font-size: clamp(32px, 4.6vw, 48px); letter-spacing: -0.03em; }
.sub { color: var(--ink-2); margin-top: 16px; max-width: 30rem; font-size: 17px; }

.form-card { padding: 24px; border-radius: var(--r-panel); }
@media (min-width: 700px) { .form-card { padding: 32px; } }
.form { display: grid; gap: 20px; }
.row2 { display: grid; gap: 20px; }
@media (min-width: 700px) { .row2 { grid-template-columns: 1fr 1fr; } }
.opt { color: var(--ink-3); font-weight: 400; }

.topics { border: 0; padding: 0; margin: 0; }
.topics legend { font-size: 14px; font-weight: 500; margin-bottom: 8px; padding: 0; }
.topic { cursor: pointer; }
.topic .chip { display: inline-flex; align-items: center; }
.topic input:focus-visible + .chip { outline: 2px solid var(--red); outline-offset: 2px; }

.submit { justify-self: start; }
.submit:disabled { opacity: 0.7; cursor: progress; }
.error a { color: inherit; }
.trap { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }

.sent { display: grid; gap: 12px; justify-items: start; }
.sent-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--red-soft);
  color: var(--red);
}
.sent h3 { font-size: 26px; }
.sent p { color: var(--ink-2); }
</style>
