<template>
  <section class="section">
    <div class="wrap nf">
      <span class="code num">404</span>
      <h1>Te strani ni</h1>
      <p class="lead">Morda je povezava stara ali pa smo stran preselili.</p>
      <div class="actions">
        <RouterLink to="/" class="btn btn-primary">Na domačo stran</RouterLink>
        <RouterLink to="/dogodki" class="btn btn-secondary">Dogodki</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nf { display: grid; gap: 16px; justify-items: start; min-height: 50vh; align-content: center; }
.code { font-family: var(--font-display); font-size: var(--fs-hero); font-weight: 600; color: var(--red); line-height: 1; letter-spacing: -0.03em; }
h1 { font-size: var(--fs-h1); letter-spacing: -0.03em; }
.actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 8px; }
</style>
