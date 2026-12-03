import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Served from the domain root (Cloudflare Pages).
export default defineConfig({
  base: '/',
  plugins: [vue()],
})
