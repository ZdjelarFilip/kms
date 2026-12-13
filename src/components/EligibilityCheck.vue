<script setup>
// "Lahko postanem član?" before the join form, so fewer applications come back rejected.
// Občine po upravnih enotah (gov.si, Občine in naselja UE Maribor / UE Pesnica / UE Ruše, dec. 2026).
// Pet naselij Občine Pesnica spada pod UE Maribor, preostala pod UE Pesnica: obe sta pogoj, zato
// je Pesnica ena izbira. Ruše, Selnica ob Dravi in Lovrenc na Pohorju so blizu, a spadajo pod UE Ruše.
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { JOIN_URL } from '../data/site.js'

const groups = [
  { label: 'Upravna enota Maribor', ok: true, places: ['Maribor', 'Duplek', 'Hoče - Slivnica', 'Miklavž na Dravskem polju', 'Rače - Fram', 'Starše'] },
  { label: 'Upravna enota Pesnica', ok: true, places: ['Pesnica', 'Kungota', 'Šentilj'] },
  { label: 'Upravna enota Ruše', ok: false, places: ['Ruše', 'Selnica ob Dravi', 'Lovrenc na Pohorju'] },
]
const OTHER = 'Druga občina'

const place = ref('')
const status = ref('')

const placeOk = computed(() => {
  if (!place.value) return null
  if (place.value === OTHER) return false
  return groups.find((g) => g.places.includes(place.value)).ok
})
// "spada pod Upravno enoto Ruše"
const unit = computed(() => (groups.find((g) => g.places.includes(place.value))?.label || '').replace('Upravna enota', 'Upravno enoto'))

const result = computed(() => {
  if (placeOk.value === null || !status.value) return null
  if (status.value === 'none') return 'not-student'
  return placeOk.value ? 'yes' : 'place'
})
</script>

<template>
  <div id="pogoji" class="check">
    <div class="intro">
      <h3>Lahko postanem član?</h3>
      <p>Dve vprašanji, preden odpreš pristopnico.</p>
    </div>

    <div class="panel">
    <div class="fields">
      <label class="field">
        <span class="label">Občina stalnega prebivališča</span>
        <select v-model="place" class="input">
          <option value="" disabled>Izberi občino</option>
          <optgroup v-for="g in groups" :key="g.label" :label="g.label">
            <option v-for="p in g.places" :key="p" :value="p">{{ p }}</option>
          </optgroup>
          <option :value="OTHER">{{ OTHER }}</option>
        </select>
      </label>

      <fieldset class="field">
        <legend class="label">Šolanje v tem letu</legend>
        <div class="options">
          <label v-for="o in [{ v: 'school', l: 'Srednja šola' }, { v: 'uni', l: 'Fakulteta' }, { v: 'none', l: 'Ne šolam se' }]" :key="o.v" class="option" :class="{ on: status === o.v }">
            <input v-model="status" type="radio" name="status" :value="o.v" />
            {{ o.l }}
          </label>
        </div>
      </fieldset>
    </div>

    <div class="result" aria-live="polite">
      <div v-if="result === 'yes'" class="answer ok">
        <p class="verdict"><AppIcon name="check" :size="18" /> Lahko se včlaniš.</p>
        <p>Pripravi potrdilo o vpisu za tekoče {{ status === 'uni' ? 'študijsko' : 'šolsko' }} leto, obrazec ga zahteva.</p>
        <a :href="JOIN_URL" target="_blank" rel="noopener" class="btn btn-primary">Izpolni pristopnico <AppIcon name="arrow-up-right" /></a>
      </div>
      <div v-else-if="result === 'place'" class="answer no">
        <p class="verdict">V KMŠ se žal ne moreš včlaniti.</p>
        <p>
          <template v-if="unit">Občina {{ place }} spada pod {{ unit }}.</template>
          KMŠ združuje dijake in študente s stalnim prebivališčem v UE Maribor ali UE Pesnica. Na dogodke lahko vseeno prideš, le brez članskih cen.
        </p>
        <RouterLink to="/dogodki" class="link">Dogodki <AppIcon name="arrow-right" :size="16" /></RouterLink>
      </div>
      <div v-else-if="result === 'not-student'" class="answer no">
        <p class="verdict">Članstvo je za dijake in študente.</p>
        <p>Ko se vpišeš v srednjo šolo ali na fakulteto, te čakamo. Na dogodke lahko prideš že zdaj, le brez članskih cen.</p>
        <RouterLink to="/dogodki" class="link">Dogodki <AppIcon name="arrow-right" :size="16" /></RouterLink>
      </div>
    </div>
    </div>
  </div>
</template>

<style scoped>
/* Same grid as the three steps above: the question sits under step 1 at the page edge, the form
   (a white card) spans steps 2 and 3. No panel of its own, so nothing is indented. */
.check {
  display: grid;
  gap: 20px;
  margin-top: var(--block);
  scroll-margin-top: calc(var(--header-h) + 16px);
}
@media (min-width: 900px) {
  .check { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
  .panel { grid-column: 2 / span 2; }
}
.panel { display: grid; gap: 24px; padding: 28px; border-radius: var(--r-card); background: var(--card); }
@media (max-width: 479px) { .panel { padding: 20px; } }
h3 { font-size: var(--fs-h3); }
.intro p { margin-top: 8px; color: var(--ink-2); }

.fields { display: grid; gap: 20px; }
.field { display: grid; gap: 8px; border: 0; margin: 0; padding: 0; min-width: 0; }
/* A legend takes no part in the grid gap, so it keeps the same 8px below it by itself. */
legend.label { padding: 0; margin-bottom: 8px; }
.label { font-size: var(--fs-ui); font-weight: 600; padding: 0; }
.input {
  min-height: 48px;
  padding: 0 14px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-ctl);
  background: var(--card);
  font-size: var(--fs-body);
}
.options { display: flex; flex-wrap: wrap; gap: 8px; }
.option {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-pill);
  background: var(--card);
  font-size: var(--fs-ui);
  font-weight: 500;
  cursor: pointer;
}
.option input { accent-color: var(--red); margin: 0; }
.option.on { border-color: var(--ink); }
.option:has(input:focus-visible) { outline: 2px solid var(--red); outline-offset: 2px; }

.result:empty { display: none; }
.answer {
  display: grid;
  gap: 10px;
  justify-items: start;
  padding: 20px;
  border-radius: var(--r-card);
  background: var(--raised);
  border-left: 4px solid var(--ok);
}
.answer.no { border-left-color: var(--ink-3); }
.answer p { color: var(--ink-2); }
.verdict { display: inline-flex; align-items: center; gap: 8px; font-weight: 600; color: var(--ink) !important; }
.ok .verdict :deep(svg) { color: var(--ok); }
.answer .btn { margin-top: 6px; }
.answer .link { display: inline-flex; align-items: center; gap: 4px; min-height: 32px; font-size: var(--fs-small); }
</style>
