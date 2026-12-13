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
// The hero is words and a photo only; the events start in their own section below.
const more = computed(() => next.value.slice(0, 4))
const latest = news.slice(0, 3)
// All eight series, as the subtitle says: a swipe strip on phones, a 4 × 2 grid on a computer.
const strip = ['kms-oder', 'ftrgatev', 'koncerti-v-pisarni', 'jazz-veceri', 'stand-up', 'cantus', 'dobrodelnost', 'kms-kreativa']
  .map((slug) => series.find((s) => s.slug === slug))
  .filter(Boolean)
</script>

<template>
  <div>
    <!-- Hero: the club's own voice and a real crowd; nothing laid over the photo -->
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
            width="2048"
            height="1207"
            alt="Polna dvorana študentov z dvignjenimi rokami na koncertu KMŠ"
            fetchpriority="high"
          />
        </figure>
      </div>
    </section>

    <!-- Upcoming, right under the hero: the club's tickets are the first thing after the welcome -->
    <section class="section upcoming-section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Prihajajoči dogodki</h2>
            <p>Kart ne bo neomejeno, pridi ponje pravočasno</p>
          </div>
          <RouterLink to="/dogodki" class="link head-link">Vsi dogodki <AppIcon name="arrow-right" :size="16" /></RouterLink>
        </div>
        <div class="tickets">
          <TicketCard v-for="e in more" :key="e.id" :event="e" compact />
        </div>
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
            <img :src="img(s.image.src)" :srcset="srcset(s.image.src)" sizes="(min-width: 900px) 560px, min(117vw, 450px)" :width="s.image.w" :height="s.image.h" :alt="s.image.alt" loading="lazy" decoding="async" />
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


    <!-- Pisarna -->
    <section class="section pisarna">
      <div class="wrap pisarna-grid">
        <div class="pisarna-photos">
          <img :src="img('pisarna-jazz-publika.jpg')" :srcset="srcset('pisarna-jazz-publika.jpg')" sizes="(min-width: 960px) 32vw, 58vw" width="2048" height="1536" alt="Pisarna polna poslušalcev na jazz večeru" loading="lazy" decoding="async" />
          <img :src="img('pisarna-dzem-1.jpg')" :srcset="srcset('pisarna-dzem-1.jpg')" sizes="(min-width: 960px) 23vw, 42vw" width="2048" height="1367" alt="Pevec s kitaro na petkovem odru v Pisarni" loading="lazy" decoding="async" />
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

    <!-- Get involved: the brief's "priložnosti za mlade" on the home page -->
    <section class="section involve-section" aria-labelledby="involve-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2 id="involve-title">Program lahko delaš tudi ti</h2>
            <p>Dogodke in projekte kluba pripravljajo aktivisti. Pridruži se jim ali pa pošlji svojo idejo.</p>
          </div>
        </div>
        <div class="involve">
          <RouterLink :to="{ path: '/sodeluj', hash: '#aktivist' }" class="card involve-card">
            <span class="involve-icon" aria-hidden="true"><AppIcon name="users" :size="22" /></span>
            <h3>Postani aktivist</h3>
            <p>Organizacija dogodkov, fotografija, video, marketing ali splet. Dobiš izkušnje, reference in ekipo.</p>
            <span class="link">Kako se pridružiš <AppIcon name="arrow-right" :size="16" /></span>
          </RouterLink>
          <RouterLink :to="{ path: '/sodeluj', hash: '#ideja' }" class="card involve-card">
            <span class="involve-icon" aria-hidden="true"><AppIcon name="lightbulb" :size="22" /></span>
            <h3>Predlagaj idejo</h3>
            <p>Kaj manjka v Mariboru? Idejo pregleda upravni odbor in se ti oglasi po e-pošti.</p>
            <span class="link">Opiši idejo <AppIcon name="arrow-right" :size="16" /></span>
          </RouterLink>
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
              <span class="meta num"><span class="cat">{{ n.category }}</span> · {{ formatDate(n.date) }}</span>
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
/* No bottom padding: the next section's own top padding is the gap, the same as between any two sections. */
.hero { padding-block: 32px 0; }
@media (min-width: 960px) { .hero { padding-block: 56px 0; } }
.hero-grid { display: grid; gap: 40px; align-items: center; }
@media (min-width: 960px) {
  .hero-grid { grid-template-columns: 1fr 1.15fr; gap: 56px; align-items: stretch; }
  /* The text column runs exactly as tall as the photo: badge and status on the photo's top edge,
     the buttons on its bottom edge. If the text is the taller one, the photo grows to match. */
  .hero-copy { align-content: space-between; }
  .hero-visual { display: flex; }
  .hero-photo { height: 100%; }
}

/* Hero rhythm: badge → title 32px, title → text 28px, text → buttons 36px (a bit tighter on phones). */
.hero-copy { display: grid; gap: 24px; justify-items: start; }
.hero-meta { margin-bottom: 4px; }
@media (min-width: 960px) {
  .hero-copy { gap: 28px; }
}
.hero-copy h1 {
  font-size: var(--fs-hero);
  line-height: 0.98;
  letter-spacing: -0.03em;
}
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
.hero-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; font-size: var(--fs-ui); font-weight: 500; color: var(--ink-2); }
.badge {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 12px;
  border-radius: var(--r-pill);
  background: color-mix(in srgb, var(--red) 10%, transparent);
  color: var(--red);
  font-size: var(--fs-meta);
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
@media (min-width: 600px) and (max-width: 959px) { .hero-photo { aspect-ratio: 16 / 9; } }
@media (min-width: 960px) { .hero-photo { aspect-ratio: 5 / 4; } }

/* Strip. On a phone a card is min(78vw, 300px) wide and 4:3 tall, so a 3:2 photo is drawn about
   600 px wide and only its middle half shows; sizes asks for three quarters of that, which keeps the
   visible part sharp without sending a 2048 px file to every phone. */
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
/* Computer: no sideways scrolling. The eight series sit in a 4 × 2 grid inside the page column,
   lined up with the heading and the tickets above. */
@media (min-width: 900px) {
  .strip {
    max-width: calc(var(--page) + var(--gutter) * 2);
    margin-inline: auto;
    padding: 0 var(--gutter);
    grid-auto-flow: row;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-columns: auto;
    overflow: visible;
    scroll-snap-type: none;
  }
  .strip-card img { aspect-ratio: 4 / 5; }
}
.strip li { scroll-snap-align: start; }
.strip-card { position: relative; display: block; border-radius: var(--r-card); overflow: hidden; color: #fff; text-decoration: none; }
/* The landscape photos are cropped into tall cards, so `sizes` asks for the width the photo is drawn at
   (about twice the card's width), not the card's own width; otherwise the browser picked the 480px file. */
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
.strip-cat { font-size: var(--fs-meta); font-weight: 500; color: rgba(255, 255, 255, 0.78); }
.strip-title { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 600; letter-spacing: -0.01em; }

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
  font-size: var(--fs-stat);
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
  .stat-value { font-size: var(--fs-num-s); white-space: nowrap; }
}
.stat-label { font-size: var(--fs-small); color: var(--night-ink-2); max-width: 18ch; }

/* Events */
/* Same background as the strip below: one section gap between them, not two. */
.upcoming-section { padding-bottom: 0; }
.tickets { display: grid; gap: 16px; }
@media (min-width: 800px) { .tickets { grid-template-columns: 1fr 1fr; } }
.head-link { flex: none; }

/* Pisarna */
.pisarna { background: var(--raised); }
/* Same background as the news below: one section gap between them, not two. */
.involve-section { padding-bottom: 0; }

/* Get involved: two link cards, icon in a red-soft circle, the same hover as the project cards. */
.involve { display: grid; gap: 16px; }
@media (min-width: 800px) { .involve { grid-template-columns: 1fr 1fr; } }
.involve-card { display: grid; gap: 10px; align-content: start; justify-items: start; text-decoration: none; color: var(--ink); transition: border-color var(--t-fast) var(--ease); }
.involve-card:hover { border-color: var(--line-strong); }
.involve-card:hover h3 { color: var(--red); }
.involve-icon { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--red-soft); color: var(--red); margin-bottom: 6px; }
.involve-card h3 { font-size: var(--fs-h3); }
.involve-card p { color: var(--ink-2); margin: 0 0 6px; }
.cat { color: var(--red); font-weight: 600; }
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
