import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    // Gera dist/index.html já com todo o conteúdo renderizado (SEO e prévias de link)
    formatting: 'minify',
  },
})
