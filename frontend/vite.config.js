import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Relative Asset-Pfade: die App laeuft sowohl direkt auf / als auch hinter einem
  // Reverse-Proxy-Pfad (z. B. /test/snmpweb/ im Apache einer Checkmk-Site).
  base: './',
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})
