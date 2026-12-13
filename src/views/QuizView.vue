<script setup>
// The aging quiz from Medgeneracijska (po)moč, moved over from the old site's Jotform.
// One statement at a time; after each answer the explanation and how Instagram answered in 2021.
import { computed, nextTick, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { quiz } from '../data/quiz.js'

const step = ref(0)              // index of the current statement; questions.length = results
const picked = ref(null)         // true / false once answered
const score = ref(0)
const feedback = ref(null)
const statement = ref(null)

const total = quiz.questions.length
const q = computed(() => quiz.questions[step.value])
const done = computed(() => step.value >= total)
const correct = computed(() => picked.value === q.value?.answer)

// "9 od 87 sledilcev je odgovorilo pravilno" for the statement just answered.
const then = computed(() => {
  const t = q.value?.then
  if (!t) return null
  const right = q.value.answer ? t.yes : t.no
  return { right, all: t.yes + t.no }
})

function answer(value) {
  if (picked.value !== null) return
  picked.value = value
  if (value === q.value.answer) score.value++
  nextTick(() => feedback.value?.focus())
}

function next() {
  step.value++
  picked.value = null
  nextTick(() => statement.value?.focus())
}

function restart() {
  step.value = 0
  picked.value = null
  score.value = 0
  nextTick(() => statement.value?.focus())
}

const verdict = computed(() => {
  if (score.value === total) return 'Brez enega samega predsodka. Čestitke!'
  if (score.value >= total - 3) return 'Dobro ti gre. Kakšen predsodek se skrije tudi najboljšim.'
  return 'Zdaj veš več kot pred kvizom, in prav to je bil namen.'
})
</script>

<template>
  <section class="section detail quiz-page">
    <div class="wrap narrow">
      <RouterLink to="/projekti/medgeneracijska-pomoc" class="back"><AppIcon name="arrow-left" :size="16" /> Medgeneracijska (po)moč</RouterLink>

      <h1>{{ quiz.title }}</h1>
      <p class="lead intro">{{ quiz.lead }}</p>

      <div class="card">
        <template v-if="!done">
          <div class="progress">
            <span class="meta num">Trditev {{ step + 1 }} od {{ total }}</span>
            <span class="bar" aria-hidden="true"><span :style="{ width: `${((step + (picked === null ? 0 : 1)) / total) * 100}%` }" /></span>
          </div>

          <p ref="statement" class="statement" tabindex="-1">{{ q.text }}</p>

          <div class="choices" role="group" aria-label="Tvoj odgovor">
            <button
              v-for="opt in [{ v: true, label: 'Drži' }, { v: false, label: 'Ne drži' }]"
              :key="opt.label"
              type="button"
              class="choice"
              :class="{
                chosen: picked === opt.v,
                right: picked !== null && opt.v === q.answer,
                wrong: picked === opt.v && opt.v !== q.answer,
              }"
              :aria-pressed="picked === opt.v"
              :disabled="picked !== null"
              @click="answer(opt.v)"
            >
              <AppIcon v-if="picked !== null && opt.v === q.answer" name="check" :size="18" />
              <AppIcon v-else-if="picked === opt.v" name="x" :size="18" />
              {{ opt.label }}
            </button>
          </div>

          <div v-if="picked !== null" ref="feedback" class="feedback" :class="correct ? 'is-right' : 'is-wrong'" tabindex="-1">
            <p class="verdict">{{ correct ? 'Pravilno.' : 'Ni čisto tako.' }} Trditev {{ q.answer ? 'drži' : 'ne drži' }}.</p>
            <p class="why">{{ q.why }}</p>
            <p v-if="then" class="then">
              Ko smo kviz marca 2021 objavili na Instagramu, je pravilno odgovorilo
              <strong class="num">{{ then.right }} od {{ then.all }}</strong> sledilcev.
            </p>
            <button type="button" class="btn btn-primary" @click="next">
              {{ step + 1 < total ? 'Naslednja trditev' : 'Rezultat' }} <AppIcon name="arrow-right" />
            </button>
          </div>
        </template>

        <div v-else class="result">
          <p ref="statement" class="score" tabindex="-1">
            <span class="num big">{{ score }}</span><span class="of"> od {{ total }}</span>
            <span class="sr-only"> pravilnih odgovorov</span>
          </p>
          <p class="verdict-final">{{ verdict }}</p>
          <p class="closing">{{ quiz.closing }}</p>
          <div class="result-actions">
            <button type="button" class="btn btn-primary" @click="restart">Reši znova</button>
            <RouterLink to="/projekti/medgeneracijska-pomoc" class="btn btn-secondary">O projektu</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Title in the size of an article or story title. */
h1 { font-size: var(--fs-h2); letter-spacing: -0.03em; line-height: 1.06; }
.narrow { max-width: calc(760px + var(--gutter) * 2); }
.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: var(--fs-ui);
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  margin-bottom: 16px;
}
.back:hover { color: var(--ink); }
.intro { margin-top: 16px; }

.card {
  margin-top: var(--head-gap);
  padding: 28px 24px;
  border-radius: var(--r-panel);
  background: var(--card);
  box-shadow: 0 1px 2px rgba(29, 26, 22, 0.06), 0 8px 24px rgba(29, 26, 22, 0.06);
}
@media (min-width: 600px) { .card { padding: 40px; } }

.progress { display: grid; gap: 10px; }
.bar { display: block; height: 4px; border-radius: var(--r-pill); background: var(--raised); overflow: hidden; }
.bar > span { display: block; height: 100%; background: var(--red-fill); transition: width var(--t-enter) var(--ease); }

.statement {
  margin-top: 28px;
  font-family: var(--font-display);
  font-size: clamp(24px, 3.2vw, 32px);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--ink);
  outline: none;
}
.statement:focus-visible { outline: 2px solid var(--red); outline-offset: 6px; border-radius: 4px; }

.choices { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 28px; }
.choice {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 56px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-ctl);
  background: transparent;
  font-size: var(--fs-body);
  font-weight: 600;
  cursor: pointer;
  transition: background var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease);
}
.choice:hover:not(:disabled) { background: var(--raised); }
.choice:disabled { cursor: default; color: var(--ink-3); }
.choice.right { border-color: var(--ok); background: rgba(47, 125, 79, 0.08); color: var(--ok); }
.choice.wrong { border-color: var(--err); background: rgba(180, 35, 24, 0.06); color: var(--err); }

.feedback {
  display: grid;
  gap: 12px;
  justify-items: start;
  margin-top: 24px;
  padding: 20px;
  border-radius: var(--r-card);
  background: var(--raised);
  border-left: 4px solid var(--ok);
  outline: none;
  animation: rise var(--t-enter) var(--ease);
}
.feedback.is-wrong { border-left-color: var(--err); }
.verdict { font-weight: 600; color: var(--ink); }
.why { color: var(--ink-2); line-height: 1.6; }
.then { font-size: var(--fs-small); color: var(--ink-2); }
.then strong { color: var(--ink); font-weight: 600; }
.feedback .btn { margin-top: 4px; }
@keyframes rise { from { opacity: 0; transform: translateY(6px); } }
@media (prefers-reduced-motion: reduce) { .feedback { animation: none; } .bar > span { transition: none; } }

.result { display: grid; gap: 16px; justify-items: start; }
.score { display: flex; align-items: baseline; gap: 8px; outline: none; }
.score .big { font-family: var(--font-display); font-size: var(--fs-stat); font-weight: 600; line-height: 1; color: var(--red); }
.score .of { font-size: var(--fs-h3); color: var(--ink-2); }
.verdict-final { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 500; }
.closing { font-size: var(--fs-small); color: var(--ink-2); max-width: 34rem; }
.result-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
@media (max-width: 599px) { .result-actions .btn { flex: 1 1 100%; justify-content: center; } }
</style>
