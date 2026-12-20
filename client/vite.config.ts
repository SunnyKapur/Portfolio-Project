import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { seoPlugin } from './seo-plugin.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    proxy: {
      // Local dev only: forwards /api/* to the Express server so the
      // client always talks to a relative "/api" path. In production
      // this same relative path is proxied by Vercel — see vercel.json.
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        // Keep large vendor chunks cacheable across app deployments.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('react-router-dom') || id.includes('/react/') || id.includes('/react-dom/')) {
            return 'vendor-react'
          }
          if (id.includes('gsap/ScrollTrigger') || id.includes('gsap/Observer')) return 'scroll-trigger'
          if (id.includes('gsap')) return 'vendor-gsap'
          if (id.includes('@reduxjs/toolkit') || id.includes('react-redux')) return 'vendor-redux'
          return undefined
        },
      },
    },
  },
})
