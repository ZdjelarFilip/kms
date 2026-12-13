<script setup>
// Page title and one lead sentence. No eyebrow above it: the menu already says where you are.
defineProps({
  title: { type: String, required: true },
  lead: { type: String, default: '' },
})
</script>

<template>
  <header class="page-header">
    <div class="wrap">
      <h1>{{ title }}</h1>
      <p v-if="lead" class="lead">{{ lead }}</p>
      <div v-if="$slots.default" class="extra"><slot /></div>
    </div>
  </header>
</template>

<style scoped>
/* The page title works like a section heading: its content starts one heading gap below it,
   the same distance as under every section title on the site (the next section drops its top padding). */
.page-header { padding-block: var(--page-top) var(--head-gap); }
h1 { font-size: var(--fs-h1); max-width: 18ch; }
.lead { margin-top: 20px; }
.extra { margin-top: 28px; }
</style>
