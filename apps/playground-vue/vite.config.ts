import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue({
    template: {
      compilerOptions: {
        // Treat modern-basis components as custom elements
        isCustomElement: (tag) => tag.startsWith('modern-')
      }
    }
  })],
  server: {
    port: 3002
  },
  build: {
    target: 'esnext'
  }
})