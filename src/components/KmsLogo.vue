<script setup>
defineProps({ inverse: { type: Boolean, default: false } })
const src = `${import.meta.env.BASE_URL}img/logo-mark.png`
</script>

<template>
  <span class="logo" :class="{ inverse }">
    <img class="mark" :src="src" width="459" height="246" alt="KMŠ" />
    <span class="name">Klub mariborskih<br />študentov</span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: 10px; color: var(--ink); }
.mark { height: 38px; width: auto; }
.name { font-size: var(--fs-meta); line-height: 1.15; font-weight: 500; color: var(--ink-2); }
@media (max-width: 479px) { .logo:not(.inverse) .name { display: none; } }
.inverse { color: var(--night-ink); }
.inverse .mark { height: 44px; }
.inverse .name { color: var(--night-ink-2); }
</style>
