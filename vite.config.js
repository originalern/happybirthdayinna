
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/happybirthdayinna/',

  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        menu: resolve(import.meta.dirname, 'pages/menu.html'),
        year26: resolve(import.meta.dirname, 'pages/year-26.html'),
        archive: resolve(import.meta.dirname, 'pages/archive.html'),
        gallery: resolve(import.meta.dirname, 'pages/gallery.html'),
      },
    },
  },
})
