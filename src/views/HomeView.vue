<script setup>
import { computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import TicketCard from '../components/TicketCard.vue'
import OpenStatus from '../components/OpenStatus.vue'
import JoinPanel from '../components/JoinPanel.vue'
import { JOIN_URL, stats, contact } from '../data/site.js'
import { upcoming, formatDate } from '../data/events.js'
import { news } from '../data/news.js'
import { series, img, srcset } from '../data/series.js'

const next = computed(() => upcoming())
// The hero pins the next event to the photo; the section below continues from the one after it.
const heroEvent = computed(() => next.value[0] || null)
const more = computed(() => (next.value.length > 1 ? next.value.slice(1, 5) : next.value.slice(0, 4)))
const latest = news.slice(0, 3)
const strip = ['kms-oder', 'ftrgatev', 'koncerti-v-pisarni', 'stand-up', 'dobrodelnost', 'kms-kreativa']
  .map((slug) => series.find((s) => s.slug === slug))
  .filter(Boolean)
</script>

<template>
  <div>
    <!-- Hero: the club's own voice, a real crowd, and the next event pinned to the photo -->
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="hero-meta">
            <span class="badge">30 let KMŠ</span>
            <OpenStatus />
          </p>
          <h1>Čuj, ti!<br />V Mariboru si.</h1>
          <p class="lead">
            Klub dijakov in študentov iz UE Maribor in Pesnica. Ftrgatev, KMŠ ODER na Lentu,
            koncerti ob petkih in svetovalnica. Vse se začne v Pisarni na Vetrinjski 30.
          </p>
          <div class="hero-actions">
            <a :href="JOIN_URL" target="_blank" rel="noopener" class="btn btn-primary">
              Postani član
              <AppIcon name="arrow-up-right" />
            </a>
            <RouterLink to="/dogodki" class="btn btn-secondary">Kaj se dogaja</RouterLink>
          </div>
        </div>

        <figure class="hero-visual">
          <img
            class="hero-photo"
            :src="img('publika.jpg')" :srcset="srcset('publika.jpg')" sizes="(min-width: 960px) 55vw, 100vw"
            width="1400"
            height="825"
            alt="Polna dvorana študentov z dvignjenimi rokami na koncertu KMŠ"
            fetchpriority="high"
          />
          <div v-if="heroEvent" class="hero-ticket" aria-label="Naslednji dogodek">
            <TicketCard :event="heroEvent" compact title-tag="p" />
          </div>
        </figure>
      </div>
    </section>

    <!-- What we do: photo strip of the series instead of an icon grid -->
    <section class="section strip-section" aria-labelledby="strip-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2 id="strip-title">Kaj delamo</h2>
            <p>Osem serij, ki se vračajo vsako leto</p>
          </div>
          <RouterLink to="/dogodki" class="link head-link">Vse serije <AppIcon name="arrow-right" :size="16" /></RouterLink>
        </div>
      </div>
      <ul class="strip" role="list">
        <li v-for="s in strip" :key="s.slug">
          <RouterLink :to="`/dogodki/${s.slug}`" class="strip-card">
            <img :src="img(s.image.src)" :srcset="srcset(s.image.src)" sizes="300px" :width="s.image.w" :height="s.image.h" :alt="s.image.alt" loading="lazy" decoding="async" />
            <span class="strip-cap">
              <span class="strip-cat">{{ s.category }}</span>
              <span class="strip-title">{{ s.title }}</span>
            </span>
          </RouterLink>
        </li>
      </ul>
    </section>

    <!-- Numbers set like a gig poster -->
    <section class="stats" aria-label="KMŠ v številkah">
      <div class="wrap stats-grid">
        <div v-for="(s, i) in stats" :key="s.label" class="stat" :class="{ key: i === 0 }">
          <span class="stat-value num">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
        </div>
      </div>
    </section>

    <!-- Upcoming -->
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Še prihaja</h2>
            <p>Kart ne bo neomejeno, pridi ponje pravočasno</p>
          </div>
          <RouterLink to="/dogodki" class="link head-link">Vsi dogodki <AppIcon name="arrow-right" :size="16" /></RouterLink>
        </div>
        <div class="tickets">
          <TicketCard v-for="e in more" :key="e.id" :event="e" />
        </div>
      </div>
    </section>

    <!-- Pisarna -->
    <section class="section pisarna">
      <div class="wrap pisarna-grid">
        <div class="pisarna-photos">
          <img :src="img('pisarna-1.jpg')" :srcset="srcset('pisarna-1.jpg')" sizes="(min-width: 960px) 32vw, 58vw" width="1400" height="933" alt="Notranjost Pisarne z mizami in odrom" loading="lazy" decoding="async" />
          <img :src="img('pisarna-2.jpg')" :srcset="srcset('pisarna-2.jpg')" sizes="(min-width: 960px) 23vw, 42vw" width="1400" height="933" alt="Šank v Pisarni" loading="lazy" decoding="async" />
        </div>
        <div class="pisarna-copy">
          <h2>Tvoj prostor na Vetrinjski 30</h2>
          <p>Čez dan prostor za učenje in delo, zvečer kvizi, delavnice in koncerti ob petkih. Pozimi kuhančki, za nežnejše vroča čokolada.</p>
          <OpenStatus />
          <div class="pisarna-actions">
            <RouterLink to="/pisarna" class="btn btn-secondary">Več o Pisarni</RouterLink>
            <a :href="contact.mapUrl" target="_blank" rel="noopener" class="btn btn-secondary"><AppIcon name="map-pin" :size="18" /> Zemljevid</a>
          </div>
        </div>
      </div>
    </section>

    <!-- News -->
    <section class="section">
      <div class="wrap news-grid">
        <div class="section-head news-head">
          <div>
            <h2>Novice</h2>
            <p>Razpisi, vabila na skupščino in novosti iz kluba</p>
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
.hero { padding-block: 32px 56px; }
@media (min-width: 960px) { .hero { padding-block: 56px 88px; } }
.hero-grid { display: grid; gap: 40px; align-items: center; }
@media (min-width: 960px) { .hero-grid { grid-template-columns: 1fr 1.15fr; gap: 56px; } }

.hero-copy { display: grid; gap: 22px; justify-items: start; }
.hero-copy h1 {
  font-size: var(--fs-hero);
  line-height: 0.98;
  letter-spacing: -0.03em;
}
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px; }
.hero-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; font-size: 14px; font-weight: 500; color: var(--ink-2); }
.badge {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 12px;
  border-radius: var(--r-pill);
  background: color-mix(in srgb, var(--red) 10%, transparent);
  color: var(--red);
  font-size: 13px;
  font-weight: 600;
}

.hero-visual { position: relative; margin: 0; }
.hero-photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--r-panel);
  background: var(--night);
}
/* The next event is one ticket pinned over the bottom edge of the photo, the same way at every width:
   inset 16px from the left, never wider than 460px, so it never covers the crowd or sticks out of the column. */
.hero-ticket {
  position: relative;
  width: min(460px, calc(100% - 32px));
  margin: -44px 0 0 16px;
  filter: drop-shadow(0 6px 14px rgba(31, 27, 22, 0.16)) drop-shadow(0 1px 2px rgba(31, 27, 22, 0.08));
}
@media (min-width: 600px) and (max-width: 959px) { .hero-photo { aspect-ratio: 16 / 9; } }
@media (min-width: 960px) {
  .hero-photo { aspect-ratio: 5 / 4; }
  .hero-ticket { margin: -56px 0 0 24px; width: min(460px, calc(100% - 48px)); }
}

/* Strip */
.strip-section { padding-bottom: 72px; }
.strip {
  list-style: none;
  margin: 0;
  padding: 0 var(--gutter) 8px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(78vw, 300px);
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--gutter);
  scrollbar-width: thin;
}
@media (min-width: 1264px) {
  .strip { padding-inline: calc((100vw - var(--page)) / 2); scroll-padding-inline: calc((100vw - var(--page)) / 2); }
}
.strip li { scroll-snap-align: start; }
.strip-card { position: relative; display: block; border-radius: var(--r-card); overflow: hidden; color: #fff; text-decoration: none; }
.strip-card img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; transition: opacity var(--t-fast) var(--ease); }
.strip-card:hover img { opacity: 0.88; }
.strip-cap {
  position: absolute;
  inset: auto 0 0 0;
  display: grid;
  gap: 2px;
  padding: 48px 18px 18px;
  background: linear-gradient(180deg, transparent, rgba(31, 27, 22, 0.85));
}
.strip-cat { font-size: 13px; font-weight: 500; color: rgba(255, 255, 255, 0.78); }
.strip-title { font-family: var(--font-display); font-size: 24px; font-weight: 600; letter-spacing: -0.01em; }

/* Stats */
.stats { background: var(--night); color: var(--night-ink); }
.stats-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.stat { display: grid; gap: 8px; align-content: start; padding: 32px 12px 32px 0; }
.stat + .stat { border-left: 1px solid rgba(239, 233, 222, 0.12); padding-left: 12px; }
@media (min-width: 900px) {
  .stat { padding: 48px 32px 48px 0; }
  .stat + .stat { padding-left: 32px; }
}
.stat-value {
  font-family: var(--font-display);
  font-size: clamp(32px, 7.5vw, 96px);
  line-height: 0.95;
  font-weight: 600;
  letter-spacing: -0.03em;
}
.stat.key .stat-value { color: #e7b8ad; }
/* Narrow phones: three columns would clip »13.000+«, so each figure gets its own row. */
@media (max-width: 399px) {
  .stats-grid { grid-template-columns: 1fr; }
  .stat { grid-template-columns: 136px 1fr; align-items: baseline; gap: 12px; padding: 20px 0; }
  .stat + .stat { border-left: 0; border-top: 1px solid rgba(239, 233, 222, 0.12); padding-left: 0; }
  .stat-value { font-size: 34px; white-space: nowrap; }
}
.stat-label { font-size: 14px; color: var(--night-ink-2); max-width: 18ch; }
@media (min-width: 900px) { .stat-label { font-size: 16px; } }

/* Events */
.tickets { display: grid; gap: 16px; }
@media (min-width: 800px) { .tickets { grid-template-columns: 1fr 1fr; } }
.head-link { flex: none; }

/* Pisarna */
.pisarna { background: var(--raised); }
.pisarna-grid { display: grid; gap: 32px; align-items: center; }
@media (min-width: 960px) { .pisarna-grid { grid-template-columns: 1.2fr 1fr; gap: 64px; } }
.pisarna-photos { display: grid; grid-template-columns: 1.4fr 1fr; grid-template-rows: 280px; gap: 12px; }
@media (min-width: 960px) { .pisarna-photos { grid-template-rows: 400px; } }
.pisarna-photos img { width: 100%; height: 100%; object-fit: cover; border-radius: var(--r-card); }
.pisarna-copy { display: grid; gap: 16px; justify-items: start; }
.pisarna-copy h2 { font-size: var(--fs-h2); }
.pisarna-copy p { color: var(--ink-2); max-width: 32rem; }
.pisarna-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
@media (max-width: 599px) {
  .pisarna-actions { justify-self: stretch; }
  .pisarna-actions .btn { flex: 1 1 0; }
}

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
  font-size: var(--fs-h3);
  line-height: 1.25;
  font-weight: 500;
  transition: color var(--t-fast) var(--ease);
}
.news-arrow { grid-column: 2; grid-row: 1 / 3; align-self: center; color: var(--ink-3); transition: transform var(--t-fast) var(--ease), color var(--t-fast) var(--ease); }
.news-row:hover .news-title { color: var(--red); }
.news-row:hover .news-arrow { color: var(--red); transform: translateX(3px); }

.join-section { padding-top: 0; }
</style>
