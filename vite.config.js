import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configurazione di Vite (il programma che avvia il server di sviluppo e crea la build).
export default defineConfig({
  // base './' = percorsi relativi: la build funziona anche se pubblicata dentro una sottocartella
  base: './',
  plugins: [react()],
  server: {
    // host: true = il server è raggiungibile anche da altri dispositivi sulla stessa rete (il telefono)
    host: true,
  },
})
