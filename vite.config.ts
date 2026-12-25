import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    react(),
    // The desktop build already ships every file, so it needs no service worker.
    mode !== 'desktop' && VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Chronos Atlas', short_name: 'Chronos', description: 'Dig through 4.5 billion years of history on an interactive globe.',
        theme_color: '#0B2E4A', background_color: '#0B2E4A', display: 'standalone', start_url: './',
        icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2}', 'data/**/*.json', 'tex/*-sm.webp'],
        maximumFileSizeToCacheInBytes: 5e6,
        runtimeCaching: [{ urlPattern: /\/(img|thumb|borders|flags|tex|geo)\//, handler: 'CacheFirst', options: { cacheName: 'atlas-assets', expiration: { maxEntries: 2500 } } }],
      },
    }),
  ],
  build: { target: 'es2022', chunkSizeWarningLimit: 1500 },
  server: { port: 5173, watch: { ignored: ['**/.cache/**', '**/src-tauri/**'] } },
}))
