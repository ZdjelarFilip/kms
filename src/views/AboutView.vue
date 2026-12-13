<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import { values } from '../data/site.js'
import { bodies, sections, documents, initials, photoFor } from '../data/team.js'

const anchors = [
  { hash: '#kdo', label: 'Kdo smo' },
  { hash: '#struktura', label: 'Organi društva' },
  { hash: '#sekcije', label: 'Sekcije' },
  { hash: '#dokumenti', label: 'Dokumenti' },
]
</script>

<template>
  <div>
    <PageHeader
      title="Skupnost mladih, ki jo vodijo mladi"
      lead="Že 30 let dijaki in študenti iz Maribora in Pesnice sami delamo program, ki bi ga v mestu sicer pogrešali: koncerte, žure, delavnice in dobrodelne akcije."
    >
      <nav class="anchors" aria-label="Na tej strani">
        <RouterLink v-for="a in anchors" :key="a.hash" :to="{ hash: a.hash }" class="chip anchor">{{ a.label }}</RouterLink>
      </nav>
    </PageHeader>

    <section id="kdo" class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Kaj nam je pomembno</h2>
            <p>Pet vrednot, po katerih izbiramo projekte in dogodke</p>
          </div>
        </div>
        <ol class="values">
          <li v-for="v in values" :key="v.title">
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="struktura" class="section tinted">
      <div class="wrap">
        <div class="section-head">
          <div>
            <h2>Organi društva</h2>
            <p>Najvišji organ kluba je skupščina, ki jo sestavljajo vsi redni člani. Skupščina voli upravni odbor, nadzorno komisijo in častno razsodišče.</p>
          </div>
        </div>

        <div class="bodies">
          <section v-for="b in bodies" :key="b.id" :id="b.id" class="body" :class="{ main: b.id === 'upravni-odbor' }">
            <header>
              <h3>{{ b.title }}</h3>
              <p>{{ b.text }}</p>
            </header>
            <ul class="people">
              <li v-for="m in b.members" :key="m.name" class="person">
                <img v-if="photoFor(m.name)" class="avatar photo" :src="photoFor(m.name)" alt="" width="40" height="40" loading="lazy" />
                <span v-else class="avatar" aria-hidden="true">{{ initials(m.name) }}</span>
                <span class="who">
                  <span class="name">{{ m.name }}</span>
                  <span class="role">{{ m.role }}</span>
                </span>
                <a v-if="m.email" :href="`mailto:${m.email}`" class="mail" :aria-label="`Piši: ${m.name}`">
                  <AppIcon name="mail" :size="16" />
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>

    <section id="sekcije" class="section">
      <div class="wrap split">
        <div>
          <h2 class="h2">Sekcije in vodje</h2>
          <p class="sub">Program pripravljajo sekcije. Če te zanima eno od področij, piši vodji ali se oglasi v Pisarni.</p>
        </div>
        <ul class="sections">
          <li v-for="s in sections" :key="s.role">
            <span class="role-s">{{ s.role }}</span>
            <span class="name-s">{{ s.name }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section id="dokumenti" class="section tinted">
      <div class="wrap split">
        <div>
          <h2 class="h2">Klubski dokumenti</h2>
          <p class="sub">Statut, pravilniki in finančni načrt. Vsak dokument se odpre kot PDF.</p>
        </div>
        <ul class="docs">
          <li v-for="d in documents" :key="d.title">
            <a v-if="d.url" :href="d.url" target="_blank" rel="noopener" class="doc">
              <AppIcon name="file-text" />
              <span>{{ d.title }}</span>
            </a>
            <span v-else class="doc muted">
              <AppIcon name="file-text" />
              <span>{{ d.title }} <span class="meta">– na voljo v Pisarni</span></span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.anchors { display: flex; flex-wrap: wrap; gap: 8px; }
.anchor { display: inline-flex; align-items: center; text-decoration: none; }

.values {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0;
  border-top: 1px solid var(--line);
}
@media (min-width: 900px) { .values { grid-template-columns: repeat(5, 1fr); border-top: 0; } }
.values li { padding: 24px 0; border-bottom: 1px solid var(--line); display: grid; gap: 8px; align-content: start; }
@media (min-width: 900px) {
  .values li { padding: 0 24px; border-bottom: 0; border-left: 1px solid var(--line); }
  .values li:first-child { padding-left: 0; border-left: 0; }
}
.values h3 { font-size: var(--fs-h3); }
.values p { color: var(--ink-2); font-size: var(--fs-small); }

.tinted { background: var(--raised); }

.bodies { display: grid; gap: 16px; }
@media (min-width: 900px) {
  .bodies { grid-template-columns: 1fr 1fr; }
  .body.main { grid-row: span 2; }
}
.body {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--r-panel);
  padding: 24px;
  display: grid;
  gap: 16px;
  align-content: start;
}
.body h3 { font-size: var(--fs-h3); }
.body header p { color: var(--ink-2); font-size: var(--fs-small); margin-top: 4px; }

.people { list-style: none; margin: 0; padding: 0; display: grid; }
.person {
  display: grid;
  grid-template-columns: 40px 1fr auto;
  align-items: center;
  gap: 12px;
  padding-block: 12px;
  border-top: 1px solid var(--line);
}
.avatar.photo { object-fit: cover; }
.avatar {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--raised);
  color: var(--ink-2);
  font-size: var(--fs-ui);
  font-weight: 600;
}
/* Members without a portrait get a monogram in the club's red, not an invented face. */
span.avatar {
  background: color-mix(in srgb, var(--red) 12%, var(--card));
  color: var(--red);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--red) 22%, transparent);
  font-family: var(--font-display);
  letter-spacing: 0.02em;
}
.who { display: grid; }
.name { font-weight: 500; }
.role { font-size: var(--fs-ui); color: var(--ink-3); }
.mail {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--r-ctl);
  color: var(--ink-2);
  transition: background-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease);
}
.mail:hover { background: var(--raised); color: var(--red); }

.split { display: grid; gap: 32px; }
@media (min-width: 900px) { .split { grid-template-columns: 1fr 1.6fr; gap: 64px; align-items: start; } }
.sub { color: var(--ink-2); margin-top: 12px; max-width: 30rem; }
.docs-btn { margin-top: 24px; }

.sections { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
/* Phones: every row the same, section on top and its lead below. Wider screens: one line,
   section left and lead right. (Letting rows wrap on their own put some names left, some right.) */
.sections li {
  display: grid;
  gap: 2px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
}
@media (min-width: 640px) {
  .sections li { grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 16px; }
  .name-s { text-align: right; }
}
.role-s { color: var(--ink-2); }
.name-s { font-weight: 500; }

.docs { list-style: none; margin: 0; padding: 0; display: grid; border-top: 1px solid var(--line-strong); }
@media (min-width: 700px) { .docs { grid-template-columns: 1fr 1fr; column-gap: 24px; } }
.docs li { border-bottom: 1px solid var(--line-strong); }
.doc {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 10px;
  padding: 12px 0;
  min-height: 44px;
  font-size: var(--fs-small);
  color: var(--ink);
  text-decoration: none;
}
a.doc:hover { color: var(--red); }
.doc svg { color: var(--ink-3); margin-top: 3px; }
.doc.muted { color: var(--ink-2); }
</style>
