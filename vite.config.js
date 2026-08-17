import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/sigrid-dahl/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        series: resolve(__dirname, 'series.html'),
        about: resolve(__dirname, 'about.html')
      }
    }
  }
})
