import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base + hash routing = works on any GitHub Pages path without config.
export default defineConfig({
  base: './',
  plugins: [vue()],
})
