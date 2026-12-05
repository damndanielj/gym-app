// Punto di partenza dell'app: monta il componente principale nel div #root di index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// Dentro una cornice (iframe, es. l'anteprima di claude.ai) gli spazi per la tacca dell'iPhone non servono
if (window.self !== window.top) {
  document.documentElement.classList.add('framed')
  // Su iPhone l'anteprima di claude.ai mette la cornice sotto la sua barra ma alta quanto tutto lo schermo:
  // il fondo esce dalla vista. In quel caso accorciamo l'app della parte nascosta (circa la barra in alto).
  const fixHeight = () => {
    const tooTall = window.innerHeight >= window.screen.height - 60
    document.documentElement.style.setProperty('--frame-cut', tooTall ? '104px' : '0px')
  }
  fixHeight()
  window.addEventListener('resize', fixHeight)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
