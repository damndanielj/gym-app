// Laboratorio pose (solo in sviluppo, non finisce nell'app pubblicata).
// Apri http://localhost:5173/?posa=squat&p=1 → l'eroe fermo nella posa "squat" a fine movimento.
// &cam=front|side|back cambia il punto di vista, &eroe=tuta sceglie l'eroe. Senza "p" il movimento va in loop.
import Hero3D from '../three/Hero3D.jsx'
import { DEFAULT_COLORS } from '../config/characterParts.js'
import { FOCUS } from '../three/CharacterViewer.jsx'
import { HeroModelContext, heroModelUrl } from '../config/heroes.js'

const DIRS = { side: [1, 0.25, 0.05], front: [0.05, 0.25, 1], back: [0.3, 0.3, -1], three: [0.8, 0.35, 0.7] }

export default function PoseLab() {
  const q = new URLSearchParams(location.search)
  const id = q.get('posa')
  const p = q.has('p') ? Number(q.get('p')) : undefined
  FOCUS.lab = { target: [0, 0.75, -0.15], distance: 4.2, dir: DIRS[q.get('cam') || 'three'] }
  return (
    <HeroModelContext.Provider value={heroModelUrl(q.get('eroe'))}>
    <div className="app">
      <main className="home">
        <Hero3D colors={DEFAULT_COLORS} focus="lab" exercise={id} moving tempo={3} fixedP={p} />
        <p style={{ position: 'absolute', top: 8, left: 12, margin: 0, fontWeight: 700 }} id="lab-title">
          {id} · p = {p ?? 'loop'}
        </p>
      </main>
    </div>
    </HeroModelContext.Provider>
  )
}
