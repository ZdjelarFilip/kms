<script setup>
defineProps({ inverse: { type: Boolean, default: false } })
</script>

<template>
  <span class="logo" :class="{ inverse }">
    <span class="mark" aria-hidden="true">KMŠ</span>
    <span class="name">Klub mariborskih<br />študentov</span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: 10px; color: var(--ink); }
.mark {
  display: inline-grid;
  place-items: center;
  height: 36px;
  padding: 0 8px;
  border-radius: 8px;
  background: var(--red);
  color: var(--card);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 17px;
  letter-spacing: 0.01em;
  line-height: 1;
}
.name { font-size: 13px; line-height: 1.15; font-weight: 500; color: var(--ink-2); }
@media (max-width: 479px) { .logo:not(.inverse) .name { display: none; } }
.inverse { color: var(--night-ink); }
.inverse .name { color: var(--night-ink-2); }
</style>
