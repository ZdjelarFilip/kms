<script setup>
import { ref, nextTick, reactive } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import { contact } from '../data/site.js'
import { submitForm } from '../lib/forms.js'

const roles = 'Organizacija dogodkov, fotografija, video, marketing, spletne vsebine, odnosi z javnostmi, prodaja in sponzorstva'

const topics = ['Dogodek', 'Projekt', 'Izboljšava kluba', 'Partnerstvo', 'Drugo']

// Idea form – sent through src/lib/forms.js (demo mode until VITE_FORM_ENDPOINT is set).
const form = reactive({ name: '', email: '', topic: 'Dogodek', idea: '', member: false })
const trap = ref('')
const errors = ref({})
const formEl = ref(null)
const state = ref('idle') // idle | sending | done | failed
const demo = ref(false)

async function submit() {
  const e = {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Vpiši veljaven e-naslov, da ti lahko odgovorimo'
  if (form.idea.trim().length < 20) e.idea = 'Opiši idejo v vsaj nekaj stavkih (najmanj 20 znakov)'
  errors.value = e
  if (Object.keys(e).length) {
    // Take the reader to the first field that needs fixing; its message is read out with it.
    await nextTick()
    formEl.value?.querySelector('[aria-invalid="true"]')?.focus()
    return
  }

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
      title="Program kluba delajo člani"
      lead="Članstvo je tvoj vpis v klub. Tukaj začneš v klubu tudi kaj narediti: kot aktivist, s svojo idejo ali z vprašanjem za študentsko svetovalnico."
    >
      <RouterLink to="/clanstvo" class="member-link">Še nisi član? Kako se včlaniš <AppIcon name="arrow-right" :size="16" /></RouterLink>
    </PageHeader>

    <section class="section">
      <div class="wrap two">
        <article id="aktivist" class="card block">
          <h2>Postani aktivist</h2>
          <p>Aktivisti pripravljajo dogodke in projekte kluba. V zameno dobiš izkušnje, reference, spodbudno delovno okolje in ekipo.</p>
          <p class="areas"><span class="areas-label">Področja</span>{{ roles }}</p>
          <a :href="`mailto:${contact.activistEmail}?subject=Rad%20bi%20postal%20aktivist`" class="btn btn-secondary">
            <AppIcon name="mail" /> Piši na {{ contact.activistEmail }}
          </a>
        </article>

        <article id="svetovalnica" class="card block">
          <h2>Študentska svetovalnica</h2>
          <p>Svetovalci odgovarjajo na vprašanja o pravicah in dolžnostih študentov, svetujejo in te usmerijo na prave naslove.</p>
          <p class="areas"><span class="areas-label">Pogosta vprašanja</span>Prepis na drug program, ponavljanje letnika, pavziranje, vpis v višji letnik z manjkajočimi KT, podaljšanje statusa, absolventski staž, plačilo izpitov</p>
          <a href="https://www.svetovalnica.com/kontakt" target="_blank" rel="noopener" class="btn btn-secondary">
            Postavi vprašanje <AppIcon name="arrow-up-right" />
          </a>
        </article>
      </div>
    </section>

    <section id="ideja" class="section tinted">
      <!-- Title, what happens to an idea, then the form; on computers the form sits beside them. -->
      <div class="wrap idea">
        <div class="section-head">
          <div>
            <h2>Kaj manjka v Mariboru?</h2>
            <p>Koncert, izlet, delavnica, dobrodelna akcija ali nekaj, česar še nihče ni naredil.</p>
          </div>
        </div>
        <ol class="flow" aria-label="Kaj se zgodi z idejo">
          <li><span class="flow-n num">1</span> Opišeš idejo</li>
          <li><span class="flow-n num">2</span> Upravni odbor jo pregleda</li>
          <li><span class="flow-n num">3</span> Oglasi se ti po e-pošti</li>
        </ol>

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

          <form v-else ref="formEl" novalidate class="form" @submit.prevent="submit">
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

.block { display: grid; gap: 16px; align-content: start; padding: 32px; border-radius: var(--r-panel); }
.areas { font-size: var(--fs-small); color: var(--ink-2); line-height: 1.6; padding-top: 16px; border-top: 1px solid var(--line); }
.areas-label { display: block; font-size: var(--fs-meta); font-weight: 500; color: var(--ink-3); margin-bottom: 4px; }
.block h2 { font-size: var(--fs-h3); font-weight: 500; letter-spacing: -0.01em; } /* as the same cards on the home page */
.block p { color: var(--ink-2); }
.block .btn { justify-self: start; margin-top: 8px; white-space: normal; text-align: left; }

.tinted { background: var(--raised); }
.idea > * { max-width: 760px; }
.idea .section-head { margin-bottom: 24px; }
/* The three steps span the form card's width: the first starts at its left edge, the last ends at its
   right edge, and a hairline runs between them. On narrow screens they stack. */
.flow { list-style: none; margin: 0 0 32px; padding: 0; display: grid; gap: 12px; }
.flow li { display: flex; align-items: center; gap: 10px; font-weight: 500; color: var(--ink); }
@media (min-width: 800px) {
  .flow { display: flex; align-items: center; }
  .flow li { flex: 1 1 auto; white-space: nowrap; }
  .flow li:last-child { flex: 0 0 auto; }
  .flow li:not(:last-child)::after { content: ''; flex: 1; min-width: 24px; height: 1px; margin: 0 16px 0 6px; background: var(--line-strong); }
}
.flow-n {
  display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%;
  background: var(--red-soft); color: var(--red); font-size: var(--fs-ui); font-weight: 600;
}

.form-card { padding: 24px; border-radius: var(--r-panel); }
@media (min-width: 700px) { .form-card { padding: 32px; } }

/* Computers: the title, the lead and the three steps on the left, one under another; the form on
   the right, beside them from the title down, on the same two columns as the cards above.
   From 1120px, where the form's column is wide enough for the five kinds of idea on one line. */
@media (min-width: 1120px) {
  .idea { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto 1fr; column-gap: 24px; align-items: start; } /* the columns of the two cards above, so the form starts where Študentska svetovalnica does */
  .idea > * { max-width: none; }
  .idea .section-head, .idea .flow { grid-column: 1; }
  .idea .form-card { grid-column: 2; grid-row: 1 / 3; }
  .flow { display: grid; gap: 16px; margin-bottom: 0; }
  .flow li { white-space: normal; }
  .flow li:not(:last-child)::after { content: none; }
}
.form { display: grid; gap: 20px; }
.row2 { display: grid; gap: 20px; }
@media (min-width: 700px) { .row2 { grid-template-columns: 1fr 1fr; } }
.opt { color: var(--ink-3); font-weight: 400; }

.topics { border: 0; padding: 0; margin: 0; }
.topics legend { font-size: var(--fs-ui); font-weight: 500; margin-bottom: 8px; padding: 0; }
.topic { cursor: pointer; }
.topic .chip { display: inline-flex; align-items: center; }
/* The five kinds of idea on one line whenever the form is wide enough for them: they share the
   width, each a little tighter. On a narrow phone they wrap as before. */
.topics { container-type: inline-size; }
@container (min-width: 436px) {
  .topics .chip-row { flex-wrap: nowrap; gap: 4px; }
  .topic { flex: 1 1 auto; min-width: 0; }
  .topic .chip { width: 100%; justify-content: center; padding: 0 8px; white-space: nowrap; }
}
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
  background: var(--raised);
  color: var(--ok);
}
.sent h3 { font-size: var(--fs-h3); }
.sent p { color: var(--ink-2); }
.member-link { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: var(--fs-ui); font-weight: 500; color: var(--ink-2); }
.member-link:hover { color: var(--ink); }
#aktivist, #svetovalnica { scroll-margin-top: calc(var(--header-h) + 16px); }
</style>
