<script setup>
import { ref } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import { JOIN_URL, contact } from '../data/site.js'

import { img, srcset } from '../data/series.js'

// Glavne ugodnosti s fotografijo. Vse trditve so preverljive na klub-kms.si, Facebooku/Instagramu KMŠ ali pri partnerjih.
const highlights = [
  {
    title: 'Ftrgatev, KMŠ ODER, Furež in Cantus',
    text: 'Osem serij dogodkov na leto – od koncertov na Festivalu Lent do štiriurnega Cantusa.',
    image: { src: 'oder-3.jpg', w: 1030, h: 686, alt: 'Polna publika na koncertu KMŠ' },
    to: '/dogodki',
    link: 'Napovednik',
  },
  {
    title: 'Pisarna na Vetrinjski 30',
    text: 'Prostor za učenje in delo sredi mesta, ob petkih koncerti, med tednom kvizi, delavnice in turnirji.',
    image: { src: 'pisarna-1.jpg', w: 1400, h: 933, alt: 'Notranjost Pisarne' },
    to: '/pisarna',
    link: 'O Pisarni',
  },
  {
    title: 'Popusti s člansko izkaznico',
    text: 'S člansko izkaznico KMŠ uveljavljaš ugodnosti pri partnerjih. SNG Maribor je na primer članom dajal 10 € popusta pri študentski izbirni kartici za pet predstav.',
    note: 'Primer iz sezone 2023 – aktualne ugodnosti preveri v Pisarni.',
    image: { src: 'publika.jpg', w: 1400, h: 825, alt: 'Množica na koncertu KMŠ' },
  },
]

const benefits = [
  { title: 'Izkušnje za življenjepis', text: 'Kot aktivist delaš na pravih projektih – organizacija, fotografija, video, marketing, PR.' },
  { title: 'Študentska svetovalnica', text: 'Pomoč pri prepisu, pavziranju, podaljšanju statusa in drugih vprašanjih o študiju.' },
  { title: 'Tvoja ideja v programu', text: 'Predlagaš dogodek ali projekt, upravni odbor ga pregleda in pomaga pri izvedbi.' },
  { title: 'Glas v klubu', text: 'Kot redni član glasuješ na skupščini in lahko kandidiraš v organe kluba.' },
]

const steps = [
  { title: 'Preveri pogoje', text: 'Stalno prebivališče v UE Maribor ali UE Pesnica in vpis na fakulteto ali srednjo šolo.' },
  { title: 'Izpolni pristopnico', text: 'Spletni obrazec na portalu študentskih klubov. Potrebuješ potrdilo o vpisu za tekoče leto.' },
  { title: 'Pridi na prvi dogodek', text: 'Ko je članstvo potrjeno, se oglasi v Pisarni ali na prvem dogodku.' },
]

const faq = [
  {
    q: 'Ali se lahko včlanim kot dijak?',
    a: 'Da. Klub ima dijaško sekcijo – pogoj je stalno prebivališče v UE Maribor ali UE Pesnica in vpis v srednjo šolo.',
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
      eyebrow="Članstvo"
      title="Postani član KMŠ"
      lead="Članstvo je namenjeno dijakom in študentom s stalnim prebivališčem v UE Maribor ali UE Pesnica. Pristopnico izpolniš na spletu."
    >
      <div class="hero-cta">
        <a :href="JOIN_URL" target="_blank" rel="noopener" class="btn btn-primary">
          Izpolni pristopnico <AppIcon name="arrow-up-right" />
        </a>
        <span class="meta">Obrazec se odpre na studentski-klubi.si</span>
      </div>
    </PageHeader>

    <section class="section">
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
      </div>
    </section>

    <section class="section tinted">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Kaj dobiš kot član</h2>
            <p>Klub je neprofitno društvo – vse, kar pripravimo, je namenjeno članom.</p>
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
            <AppIcon name="check" />
            <div>
              <h3>{{ b.title }}</h3>
              <p>{{ b.text }}</p>
            </div>
          </li>
        </ul>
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

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 16px;
  counter-reset: s;
}
@media (min-width: 900px) { .steps { grid-template-columns: repeat(3, 1fr); gap: 24px; } }
.steps li { display: grid; gap: 8px; align-content: start; padding-top: 20px; border-top: 2px solid var(--ink); }
.steps li:first-child { border-top-color: var(--red); }
.step-n { font-family: var(--font-display); font-size: 40px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
.steps li:first-child .step-n { color: var(--red); }
.steps h3 { font-size: 22px; letter-spacing: -0.01em; margin-top: 8px; }
.steps p { color: var(--ink-2); }

.tinted { background: var(--raised); }
.highlights { display: grid; gap: 16px; margin-bottom: 40px; }
@media (min-width: 900px) { .highlights { grid-template-columns: repeat(3, 1fr); } }
.hl { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-panel); overflow: hidden; display: grid; grid-template-rows: auto 1fr; }
.hl img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
.hl-body { display: grid; gap: 8px; align-content: start; padding: 20px 22px 24px; }
.hl h3 { font-size: 22px; letter-spacing: -0.01em; }
.hl p { color: var(--ink-2); }
.hl .link { margin-top: 4px; width: fit-content; }
.benefits { list-style: none; margin: 0; padding: 0; display: grid; gap: 0 48px; border-top: 1px solid var(--line-strong); }
@media (min-width: 800px) { .benefits { grid-template-columns: 1fr 1fr; } }
.benefits li {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 12px;
  padding: 20px 0;
  border-bottom: 1px solid var(--line-strong);
}
.benefits svg { color: var(--red); margin-top: 4px; }
.benefits h3 { font-family: var(--font-ui); font-size: 17px; font-weight: 500; }
.benefits p { color: var(--ink-2); font-size: 15px; margin-top: 2px; }

.split { display: grid; gap: 24px; }
@media (min-width: 900px) { .split { grid-template-columns: 1fr 1.6fr; gap: 64px; align-items: start; } }
.h2 { font-size: clamp(28px, 4vw, 40px); letter-spacing: -0.02em; }

.faq { border-top: 1px solid var(--line); }
.faq-item { border-bottom: 1px solid var(--line); }
.faq-item h3 { font-family: var(--font-ui); font-size: 17px; font-weight: 500; }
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
