<script setup>
import { ref } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import EligibilityCheck from '../components/EligibilityCheck.vue'
import { JOIN_URL, contact } from '../data/site.js'

import { img, srcset } from '../data/series.js'

// Glavne ugodnosti s fotografijo. Vse trditve so preverljive na klub-kms.si ali v objavah KMŠ na Instagramu.
const highlights = [
  {
    title: 'Ftrgatev, KMŠ ODER, Furež in Cantus',
    text: 'Osem serij dogodkov na leto, od koncertov na Festivalu Lent do štiriurnega Cantusa.',
    image: { src: 'oder-3.jpg', w: 2048, h: 1365, alt: 'Polna publika na koncertu KMŠ' },
    to: '/dogodki',
    link: 'Napovednik',
  },
  {
    title: 'Pisarna na Vetrinjski 30',
    text: 'Prostor za učenje in delo sredi mesta, ob petkih koncerti, med tednom kvizi, delavnice in turnirji.',
    image: { src: 'pisarna-2026.jpg', w: 2048, h: 1367, alt: 'Člani na kavču v Pisarni' },
    to: '/pisarna',
    link: 'O Pisarni',
  },
  {
    title: 'Članske cene vstopnic',
    text: 'Na dogodkih KMŠ plačaš manj. Karta za aFTeR na Štuku je stala 8 € namesto 10 €, prijavnina za turnir Šnops² je 3 € namesto 5 €. Članske karte kupiš v Pisarni.',
    note: 'Cene iz napovedi KMŠ na Instagramu, november 2026.',
    image: { src: 'after-sk8-2.jpg', w: 2048, h: 1367, alt: 'SK8 contest pred aFTeR na Štuku, november 2026' },
    to: '/dogodki',
    link: 'Prihajajoči dogodki',
  },
]

// Popusti partnerjev s člansko izkaznico, kot jih je klub objavil na klub-kms.si/clani/ (stanje 2025).
// Na današnji strani kluba seznama ni več, zato stran pove, naj se aktualne preverijo v Pisarni.
const partners = [
  { name: 'Posestvo Sončni raj', what: 'Fontana vin 20\u00a0€ namesto 22\u00a0€, zipline 14\u00a0€ namesto 17\u00a0€' },
  { name: 'Brivnica El Padre', what: '30\u00a0% popusta na striženje in urejanje brade' },
  { name: '5PLUS', what: 'Mesečna karta 24,90\u00a0€ namesto 34,90\u00a0€ (z vezavo), skupinska vadba 3\u00a0€' },
  { name: 'Woop!', what: 'Kupon za 5\u00a0€ v vseh adrenalinskih parkih' },
  { name: 'Pisarna KMŠ', what: 'Do 100 brezplačnih fotokopij na mesec' },
  { name: 'Ftrgatev', what: 'Članske vstopnice v predprodaji ceneje' },
]

const benefits = [
  { title: 'Izkušnje za življenjepis', text: 'Kot aktivist delaš na pravih projektih: organizacija, fotografija, video, marketing, PR.', to: '/sodeluj#aktivist' },
  { title: 'Študentska svetovalnica', text: 'Pomoč pri prepisu, pavziranju, podaljšanju statusa in drugih vprašanjih o študiju.', to: '/sodeluj#svetovalnica' },
  { title: 'Tvoja ideja v programu', text: 'Predlagaš dogodek ali projekt, upravni odbor ga pregleda in pomaga pri izvedbi.', to: '/sodeluj#ideja' },
  { title: 'Glas v klubu', text: 'Kot redni član glasuješ na skupščini in lahko kandidiraš v organe kluba.', to: '/o-nas#struktura' },
]

const steps = [
  { title: 'Preveri pogoje', text: 'Stalno prebivališče v UE Maribor ali UE Pesnica in vpis na fakulteto ali srednjo šolo.' },
  { title: 'Izpolni pristopnico', text: 'Spletni obrazec na portalu študentskih klubov. Potrebuješ potrdilo o vpisu za tekoče leto.' },
  { title: 'Pridi na prvi dogodek', text: 'Ko je članstvo potrjeno, se oglasi v Pisarni ali na prvem dogodku.' },
]

const faq = [
  {
    q: 'Ali se lahko včlanim kot dijak?',
    a: 'Da. Klub ima dijaško sekcijo. Pogoj je stalno prebivališče v UE Maribor ali UE Pesnica in vpis v srednjo šolo.',
  },
  {
    q: 'Študiram v Ljubljani. Se lahko včlanim?',
    a: 'Da. Šteje stalno prebivališče, ne kraj študija. Študentski klubi združujejo študente po kraju, od koder prihajajo.',
  },
  {
    q: 'Kaj, če raje oddam papirnato pristopno izjavo?',
    a: `Natisni pristopno izjavo in jo s potrdilom o vpisu prinesi v Pisarno na ${contact.street} v uradnih urah.`,
  },
  {
    q: 'Koga vprašam, če kaj ni jasno?',
    a: `Piši na ${contact.email} ali pokliči ${contact.phone}.`,
  },
]

const openFaq = ref(0)
</script>

<template>
  <div>
    <PageHeader
      title="Postani član KMŠ"
      lead="Članstvo je namenjeno dijakom in študentom s stalnim prebivališčem v UE Maribor ali UE Pesnica. Pristopnico izpolniš na spletu."
    >
      <div class="hero-cta">
        <a :href="JOIN_URL" target="_blank" rel="noopener" class="btn btn-primary">
          Izpolni pristopnico <AppIcon name="arrow-up-right" />
        </a>
        <a href="#pogoji" class="meta check-link">Ne veš, ali lahko? Preveri pogoje</a>
      </div>
    </PageHeader>

    <!-- What you get comes first: it is why you would join; how to join follows. -->
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Kaj dobiš kot član</h2>
          </div>
        </div>
        <div class="highlights">
          <article v-for="h in highlights" :key="h.title" class="hl">
            <img :src="img(h.image.src)" :srcset="srcset(h.image.src)" sizes="(min-width: 900px) 33vw, 100vw" :width="h.image.w" :height="h.image.h" :alt="h.image.alt" loading="lazy" decoding="async" />
            <div class="hl-body">
              <h3>{{ h.title }}</h3>
              <p>{{ h.text }}</p>
              <p v-if="h.note" class="meta">{{ h.note }}</p>
              <RouterLink v-if="h.to" :to="h.to" class="link">{{ h.link }} <AppIcon name="arrow-right" :size="16" /></RouterLink>
            </div>
          </article>
        </div>
        <ul class="benefits">
          <li v-for="b in benefits" :key="b.title">
            <h3><RouterLink :to="b.to" class="b-link">{{ b.title }} <AppIcon name="arrow-right" :size="16" /></RouterLink></h3>
            <p>{{ b.text }}</p>
          </li>
        </ul>

        <div class="partners">
          <h3 class="partners-title">Popusti s člansko izkaznico</h3>
          <ul class="partner-list">
            <li v-for="p in partners" :key="p.name">
              <span class="p-name">{{ p.name }}</span>
              <span class="p-what">{{ p.what }}</span>
            </li>
          </ul>
          <p class="note">Ugodnosti, kot jih je klub objavil leta 2025. Katere veljajo zdaj, ti povedo v Pisarni.</p>
        </div>
      </div>
    </section>

    <section class="section tinted">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Kako poteka včlanitev</h2>
          </div>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s.title">
            <span class="step-n num">{{ i + 1 }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </li>
        </ol>
        <EligibilityCheck />
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <h2 class="h2">Pogosta vprašanja</h2>
        <div class="faq">
          <div v-for="(f, i) in faq" :key="f.q" class="faq-item">
            <h3>
              <button
                type="button"
                class="faq-q"
                :aria-expanded="openFaq === i"
                :aria-controls="`faq-${i}`"
                @click="openFaq = openFaq === i ? -1 : i"
              >
                {{ f.q }}
                <span class="plus" :class="{ on: openFaq === i }" aria-hidden="true"></span>
              </button>
            </h3>
            <p v-show="openFaq === i" :id="`faq-${i}`" class="faq-a">{{ f.a }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-cta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
.check-link { display: inline-flex; align-items: center; min-height: 44px; font-size: var(--fs-small); color: var(--ink-2); }
.b-link { display: inline-flex; align-items: center; gap: 6px; color: inherit; text-decoration: none; padding-block: 4px; margin-block: -4px; }
.b-link :deep(svg) { color: var(--ink-3); transition: transform var(--t-fast) var(--ease), color var(--t-fast) var(--ease); }
.b-link:hover { color: var(--red); }
.b-link:hover :deep(svg) { color: var(--red); transform: translateX(3px); }

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 16px;
  counter-reset: s;
}
@media (min-width: 900px) { .steps { grid-template-columns: repeat(3, 1fr); gap: 24px; } }
.steps li { display: grid; gap: 8px; align-content: start; padding-top: 20px; border-top: 1px solid var(--line-strong); }
.step-n { font-family: var(--font-display); font-size: var(--fs-num); font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
.steps h3 { font-size: var(--fs-h3); margin-top: 8px; }
.steps p { color: var(--ink-2); }

.tinted { background: var(--raised); }
.highlights { display: grid; gap: 16px; }
@media (min-width: 900px) { .highlights { grid-template-columns: repeat(3, 1fr); } }
.hl { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-panel); overflow: hidden; display: grid; grid-template-rows: auto 1fr; }
.hl img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
/* The link sits at the foot of every card, so the three links share one line, with at least
   24px above it in the card with the most text. */
.hl-body { display: flex; flex-direction: column; gap: 8px; padding: 20px 22px 24px; }
.hl h3 { font-size: var(--fs-h3); }
.hl p { color: var(--ink-2); }
.hl .link { margin-top: auto; padding-top: 16px; width: fit-content; }
/* The four further benefits sit apart from the photo cards above and the discounts below. */
.benefits { list-style: none; margin: var(--block) 0 0; padding: 0; display: grid; gap: 0 48px; border-top: 1px solid var(--line-strong); }
@media (min-width: 800px) { .benefits { grid-template-columns: 1fr 1fr; } }
.benefits li {
  display: grid;
  gap: 4px;
  padding: 20px 0;
  border-bottom: 1px solid var(--line-strong);
}
/* Partner discounts: a quiet two-column list under the benefits, same rules and rhythm. */
.partners { margin-top: var(--block); }
.partners-title { font-size: var(--fs-h3); margin-bottom: 16px; }
.partner-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line-strong); }
.partner-list li {
  display: grid;
  gap: 2px 24px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}
@media (min-width: 800px) { .partner-list li { grid-template-columns: 220px 1fr; align-items: baseline; } }
.p-name { font-weight: 600; }
.p-what { color: var(--ink-2); }
.note { margin-top: 12px; font-size: var(--fs-meta); color: var(--ink-3); }

.benefits h3 { font-family: var(--font-ui); font-size: var(--fs-body); font-weight: 600; letter-spacing: 0; }
.benefits p { color: var(--ink-2); font-size: var(--fs-small); }

.split { display: grid; gap: 24px; }
@media (min-width: 900px) { .split { grid-template-columns: 1fr 1.6fr; gap: 64px; align-items: start; } }

.faq { border-top: 1px solid var(--line); }
.faq-item { border-bottom: 1px solid var(--line); }
.faq-item h3 { font-family: var(--font-ui); font-size: var(--fs-body); font-weight: 500; letter-spacing: 0; }
.faq-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  min-height: 64px;
  padding: 16px 0;
  background: none;
  border: 0;
  text-align: left;
  cursor: pointer;
}
.faq-q:hover { color: var(--red); }
.plus { position: relative; width: 14px; height: 14px; flex: none; }
.plus::before, .plus::after {
  content: '';
  position: absolute;
  left: 0;
  top: 6px;
  width: 14px;
  height: 1.5px;
  background: currentColor;
  transition: transform var(--t-fast) var(--ease);
}
.plus::after { transform: rotate(90deg); }
.plus.on::after { transform: rotate(0deg); }
.faq-a { color: var(--ink-2); padding-bottom: 20px; max-width: 40rem; }
</style>
