import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        certificates: resolve(process.cwd(), 'sertifikat/index.html'),
      },
    },
  },
  plugins: [
    tailwindcss(),
  ],
})
