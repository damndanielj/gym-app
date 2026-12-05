// Punto di partenza dell'app: monta il componente principale nel div #root di index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// Dentro una cornice (iframe, es. l'anteprima di claude.ai) gli spazi per la tacca dell'iPhone non servono
if (window.self !== window.top) document.documentElement.classList.add('framed')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
