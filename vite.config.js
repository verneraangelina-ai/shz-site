import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Позволяет писать импорты вида '@/components/ui/...'
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // Запросы фронта на /api/* уходят на FastAPI-бэкенд (порт 8000).
    // Так в разработке нет проблем с CORS.
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
