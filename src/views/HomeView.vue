<script setup>
import { computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import TicketCard from '../components/TicketCard.vue'
import OpenStatus from '../components/OpenStatus.vue'
import JoinPanel from '../components/JoinPanel.vue'
import { JOIN_URL, stats } from '../data/site.js'
import { upcoming } from '../data/events.js'
import { news } from '../data/news.js'
import { formatDate } from '../data/events.js'

const next = computed(() => upcoming())
const heroTickets = computed(() => next.value.slice(0, 3))
const latest = news.slice(0, 3)

const offers = [
  {
    icon: 'music',
    title: 'Dogodki skozi vse leto',
    text: 'Koncerti, Jazz večeri, Stand UP, KMŠ ODER, Ftrgatev in dobrodelne akcije.',
    to: '/dogodki',
    link: 'Napovednik',
  },
  {
    icon: 'desk',
    title: 'Pisarna na Vetrinjski 30',
    text: 'Prostor za učenje in delo v centru mesta, ob torkih predavanja, ob petkih koncerti.',
    to: '/pisarna',
    link: 'O Pisarni',
  },
  {
    icon: 'message',
    title: 'Študentska svetovalnica',
    text: 'Pomoč pri prepisu, ponavljanju, pavziranju, podaljšanju statusa in drugih vprašanjih o študiju.',
    href: 'https://www.svetovalnica.com/',
    link: 'svetovalnica.com',
  },
  {
    icon: 'lightbulb',
    title: 'Tvoja ideja, naš program',
    text: 'Predlagaj dogodek ali postani aktivist in pridobi izkušnje, reference in prijatelje.',
    to: '/sodeluj',
    link: 'Sodeluj',
  },
]
</script>

<template>
  <div>
    <!-- Hero: asymmetric split, tickets for what's actually coming up -->
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <OpenStatus />
          <h1>Klub, ki popestri študentski vsakdan v Mariboru</h1>
          <p class="lead">
            KMŠ povezuje dijake in študente iz UE Maribor in Pesnica. Koncerti, predavanja,
            potovanja in svetovalnica – ter Pisarna na Vetrinjski 30, kjer se vse to zgodi.
          </p>
          <div class="hero-actions">
            <a :href="JOIN_URL" target="_blank" rel="noopener" class="btn btn-primary">
              Postani član
              <AppIcon name="arrow-up-right" />
            </a>
            <RouterLink to="/dogodki" class="btn btn-secondary">Kaj se dogaja</RouterLink>
          </div>
        </div>

        <div class="hero-visual" aria-label="Prihajajoči dogodki">
          <div class="fan">
            <!-- Wrapper carries the shadow: a mask on the ticket would clip it -->
            <div v-for="e in heroTickets" :key="e.id" class="fan-ticket">
              <TicketCard :event="e" compact />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Moment 2: numbers set like a gig poster -->
    <section class="stats" aria-label="KMŠ v številkah">
      <div class="wrap stats-grid">
        <div v-for="(s, i) in stats" :key="s.label" class="stat" :class="{ key: i === 0 }">
          <span class="stat-value num">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
        </div>
      </div>
    </section>

    <!-- What you get -->
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Kaj ti ponuja KMŠ</h2>
            <p>Klub je društvo, ki ga vodijo študenti sami. Program sestavljajo štiri sekcije: kultura in izobraževanje, sociala in zdravstvo, šport in zabava ter dijaška sekcija.</p>
          </div>
        </div>
        <ul class="offers">
          <li v-for="o in offers" :key="o.title" class="offer">
            <span class="offer-icon"><AppIcon :name="o.icon" /></span>
            <div>
              <h3>{{ o.title }}</h3>
              <p>{{ o.text }}</p>
              <RouterLink v-if="o.to" :to="o.to" class="link">
                {{ o.link }} <AppIcon name="arrow-right" :size="16" />
              </RouterLink>
              <a v-else :href="o.href" target="_blank" rel="noopener" class="link">
                {{ o.link }} <AppIcon name="arrow-up-right" :size="16" />
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- Upcoming events -->
    <section class="section tinted">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Prihajajoči dogodki</h2>
            <p>Vse, kar se zgodi v naslednjih tednih.</p>
          </div>
          <RouterLink to="/dogodki" class="link head-link">Vsi dogodki <AppIcon name="arrow-right" :size="16" /></RouterLink>
        </div>
        <div class="tickets">
          <TicketCard v-for="e in next.slice(0, 4)" :key="e.id" :event="e" />
        </div>
      </div>
    </section>

    <!-- News -->
    <section class="section">
      <div class="wrap news-grid">
        <div class="section-head news-head">
          <div>
            <h2>Novice</h2>
            <p>Razpisi, vabila na skupščino in novosti iz kluba.</p>
          </div>
          <RouterLink to="/novice" class="link">Vse novice <AppIcon name="arrow-right" :size="16" /></RouterLink>
        </div>
        <ol class="news-list">
          <li v-for="n in latest" :key="n.slug">
            <RouterLink :to="`/novice/${n.slug}`" class="news-row">
              <span class="meta num">{{ formatDate(n.date) }} · {{ n.category }}</span>
              <span class="news-title">{{ n.title }}</span>
              <AppIcon name="arrow-right" class="news-arrow" />
            </RouterLink>
          </li>
        </ol>
      </div>
    </section>

    <section class="section join-section">
      <div class="wrap">
        <JoinPanel />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero */
.hero { padding-block: 40px 64px; }
@media (min-width: 900px) { .hero { padding-block: 64px 96px; } }

.hero-grid { display: grid; gap: 48px; align-items: center; }
@media (min-width: 960px) { .hero-grid { grid-template-columns: 1.05fr 1fr; gap: 64px; } }

.hero-copy { display: grid; gap: 24px; justify-items: start; }
.hero-copy h1 {
  font-size: clamp(40px, 6.2vw, 72px);
  line-height: 1.02;
  letter-spacing: -0.025em;
  font-weight: 600;
  max-width: 14ch;
}
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }

.hero-visual { position: relative; }
.fan { display: grid; gap: 12px; max-width: 460px; margin-inline: auto; }
@media (min-width: 960px) {
  .fan { gap: 16px; padding-block: 16px; }
  .fan-ticket {
    position: relative;
    filter: drop-shadow(0 10px 24px rgba(31, 27, 22, 0.12)) drop-shadow(0 1px 2px rgba(31, 27, 22, 0.08));
  }
  .fan-ticket:nth-child(1) { transform: rotate(-2deg) translateX(-12px); z-index: 1; }
  .fan-ticket:nth-child(2) { transform: rotate(1.5deg) translateX(28px); z-index: 2; }
  .fan-ticket:nth-child(3) { transform: rotate(-1deg) translateX(-4px); z-index: 3; }
}

/* Stats */
.stats { background: var(--night); color: var(--night-ink); }
.stats-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.stat {
  display: grid;
  gap: 8px;
  align-content: start;
  padding: 32px 0;
  padding-right: 16px;
}
.stat + .stat { border-left: 1px solid rgba(239, 233, 222, 0.12); padding-left: 16px; }
@media (min-width: 900px) {
  .stat { padding: 48px 32px 48px 0; }
  .stat + .stat { padding-left: 32px; }
}
.stat-value {
  font-family: var(--font-display);
  font-size: clamp(40px, 8vw, 96px);
  line-height: 0.95;
  font-weight: 600;
  letter-spacing: -0.03em;
}
.stat.key .stat-value { color: #e7b8ad; }
.stat-label { font-size: 14px; color: var(--night-ink-2); max-width: 16ch; }
@media (min-width: 900px) { .stat-label { font-size: 16px; } }

/* Offers */
.offers {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  border-top: 1px solid var(--line);
}
@media (min-width: 800px) { .offers { grid-template-columns: 1fr 1fr; column-gap: 48px; } }
.offer {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 16px;
  padding-block: 28px;
  border-bottom: 1px solid var(--line);
}
.offer-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--r-ctl);
  background: var(--raised);
  color: var(--ink-2);
}
.offer h3 { font-size: 21px; letter-spacing: -0.01em; }
.offer p { color: var(--ink-2); margin: 8px 0 12px; max-width: 34rem; }

/* Events */
.tinted { background: var(--raised); }
.tickets { display: grid; gap: 16px; }
@media (min-width: 800px) { .tickets { grid-template-columns: 1fr 1fr; } }
.head-link { flex: none; }

/* News */
.news-grid { display: grid; gap: 8px; }
@media (min-width: 960px) {
  .news-grid { grid-template-columns: 1fr 2fr; gap: 64px; align-items: start; }
  .news-head { flex-direction: column; align-items: start; }
}
.news-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.news-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 16px;
  padding: 20px 0;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--ink);
}
.news-row .meta { grid-column: 1; }
.news-title {
  grid-column: 1;
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1.25;
  font-weight: 500;
  transition: color var(--t-fast) var(--ease);
}
.news-arrow { grid-column: 2; grid-row: 1 / 3; align-self: center; color: var(--ink-3); transition: transform var(--t-fast) var(--ease), color var(--t-fast) var(--ease); }
.news-row:hover .news-title { color: var(--red); }
.news-row:hover .news-arrow { color: var(--red); transform: translateX(3px); }

.join-section { padding-top: 0; }
</style>
