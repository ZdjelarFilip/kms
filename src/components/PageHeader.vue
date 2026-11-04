<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
})
</script>

<template>
  <header class="page-header">
    <div class="wrap">
      <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
      <h1>{{ title }}</h1>
      <p v-if="lead" class="lead">{{ lead }}</p>
      <div v-if="$slots.default" class="extra"><slot /></div>
    </div>
  </header>
</template>

<style scoped>
.page-header { padding-block: 48px 40px; border-bottom: 1px solid var(--line); }
@media (min-width: 900px) { .page-header { padding-block: 80px 56px; } }
h1 {
  font-size: clamp(36px, 6vw, 60px);
  letter-spacing: -0.03em;
  line-height: 1.04;
  max-width: 18ch;
}
.lead { margin-top: 20px; }
.extra { margin-top: 24px; }
</style>
