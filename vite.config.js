// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate', // Automatically updates the service worker
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'NatureQuest', // 👈 Your full app name
        short_name: 'NatureQuest', // 👈 Short name for home screen
        description: 'Grow your tree by completing daily tasks.',
        theme_color: '#16a34a', // 👈 Your green accent color
        background_color: '#0d1a12', // 👈 Your dark background
        display: 'standalone', // Opens like a native app (no browser UI)
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable', // For adaptive icons on Android
          },
        ],
      },
      // ─── Advanced Offline Caching ───
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
          // Optional: Cache your API responses if needed
          // {
          //   urlPattern: /^https:\/\/your-api\.com\/.*/i,
          //   handler: 'NetworkFirst',
          //   options: { cacheName: 'api-cache' },
          // },
        ],
      },
    }),
  ],
});