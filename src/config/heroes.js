// ⭐ Gli eroi tra cui scegliere. Ogni eroe è un modello 3D in public/models/ (con scheletro)
// e una miniatura in public/hero/. Per aggiungerne uno: metti i due file e copia un blocco.
import { createContext, useContext } from 'react'

export const HEROES = [
  { id: 'originale', name: 'Kai', look: 'Gi blu e cintura rossa', file: 'character', image: 'hero/pick-originale.webp' },
  { id: 'tuta', name: 'Leo', look: 'Tuta sportiva verde', file: 'hero-tuta', image: 'hero/pick-tuta.webp' },
  { id: 'lottatore', name: 'Dre', look: 'Body da lotta nero e azzurro', file: 'hero-lottatore', image: 'hero/pick-lottatore.webp' },
]

// Formato dei file: .glb nell'app; .json solo per l'anteprima di claude.ai (che non accetta .glb)
const EXT = import.meta.env.VITE_MODEL_EXT || 'glb'

// Indirizzo del modello 3D di un eroe
export const heroModelUrl = (id) => {
  const hero = HEROES.find((h) => h.id === id) || HEROES[0]
  return `${import.meta.env.BASE_URL}models/${hero.file}.${EXT}`
}

// L'indirizzo del modello scelto arriva a tutte le schermate senza passarlo a mano (contesto React)
export const HeroModelContext = createContext(heroModelUrl(HEROES[0].id))
export const useHeroModelUrl = () => useContext(HeroModelContext)
