<script setup>
// Says so when the connection drops; the programme and pages already opened keep working (sw.js).
import { onBeforeUnmount, onMounted, ref } from 'vue'

const offline = ref(false)
const update = () => { offline.value = !navigator.onLine }
onMounted(() => { update(); window.addEventListener('online', update); window.addEventListener('offline', update) })
onBeforeUnmount(() => { window.removeEventListener('online', update); window.removeEventListener('offline', update) })
</script>

<template>
  <div class="offline-wrap" role="status">
    <p v-if="offline" class="offline">Brez povezave. Program in odprte strani so shranjeni.</p>
  </div>
</template>

<style scoped>
.offline-wrap { position: fixed; left: 16px; bottom: 16px; z-index: 60; pointer-events: none; }
.offline {
  padding: 10px 16px;
  border-radius: var(--r-pill);
  background: var(--ink);
  color: var(--card);
  font-size: var(--fs-ui);
  font-weight: 500;
  box-shadow: 0 8px 24px rgba(29, 26, 22, 0.2);
}
</style>
