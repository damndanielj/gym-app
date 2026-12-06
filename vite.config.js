import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Configurazione di Vite (il programma che avvia il server di sviluppo e crea la build).
export default defineConfig({
  // base './' = percorsi relativi: la build funziona anche se pubblicata dentro una sottocartella
  base: './',
  plugins: [
    react(),

    // PWA: rende l'app installabile sul telefono ("Aggiungi alla schermata Home")
    VitePWA({
      // quando pubblichi una nuova versione, l'app si aggiorna da sola al riavvio
      registerType: 'autoUpdate',
      includeAssets: ['icons/apple-touch-icon.png', 'icons/logo.svg', 'icons/favicon-32.png'],
      manifest: {
        name: 'Gym App',
        short_name: 'Gym',
        description: 'Il tuo personaggio 3D per allenarti in palestra',
        lang: 'it',
        start_url: './',
        scope: './',
        display: 'standalone', // si apre a schermo intero, senza la barra del browser
        orientation: 'portrait',
        background_color: '#08090a',
        theme_color: '#08090a',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // file dell'app salvati sul telefono per aprirla velocemente anche offline
        globPatterns: ['**/*.{js,css,html,png,svg,ico,webp}'],
        runtimeCaching: [
          {
            // il modello 3D si salva la prima volta che viene scaricato, poi si riusa
            urlPattern: ({ url }) => url.pathname.endsWith('.glb'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'modelli-3d',
              expiration: { maxEntries: 5 },
            },
          },
        ],
      },
    }),
  ],
  server: {
    // host: true = il server è raggiungibile anche da altri dispositivi sulla stessa rete (il telefono)
    host: true,
  },
})
