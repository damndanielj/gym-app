// HOME: il personaggio a tutto schermo, con l'interfaccia che "galleggia" sopra.
import { useState } from 'react'
import Hero3D from '../three/Hero3D.jsx'
import ThoughtBubble from './ThoughtBubble.jsx'
import Evolution from './Evolution.jsx'
import { IconDumbbell, IconMoon, IconPalette, IconRotate, IconSun, IconUser } from './Icons.jsx'
import { EXERCISES, ROUTINE, routineMinutes } from '../config/exercises.js'
import useModelExists from '../hooks/useModelExists.js'

export default function Home({ colors, wardrobe, info, plans, theme, onToggleTheme, onCustomize, onStartRoutine }) {
  const [showEvolution, setShowEvolution] = useState(false)
  const names = ROUTINE.map((id) => EXERCISES.find((e) => e.id === id).name)
  // con il modello 3D vero (colori fissi) la personalizzazione non serve: niente pulsante
  const customizable = useModelExists() === 'no'

  return (
    <main className="home">
      <Hero3D
        colors={colors}
        wardrobe={wardrobe}
        focus="home"
        faceZoom
        muscle={info.stage.muscle}
        legendary={!!info.stage.legendary}
      />

      {/* In alto: livello (apre l'evoluzione) e cambio tema */}
      <div className="home-top">
        <button className="level" onClick={() => setShowEvolution(true)} aria-label={`Livello ${info.level}, forma ${info.stage.name}: vedi la tua evoluzione`}>
          <span className="level-ring" aria-hidden="true" style={{ '--p': `${info.progress * 360}deg` }}>
            <b>{info.level}</b>
          </span>
          <span>
            <small>LIVELLO {info.level}</small>
            <strong>{info.stage.name}</strong>
          </span>
        </button>
        <button
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Passa al tema scuro' : 'Passa al tema chiaro'}
        >
          {theme === 'light' ? <IconMoon /> : <IconSun />}
        </button>
      </div>

      <div className="home-title">
        <div className="label">Il tuo eroe</div>
        <h1>Pronto ad allenarti?</h1>
      </div>

      <ThoughtBubble />

      {/* A destra: azioni rapide (personalizza solo con il manichino) */}
      {customizable && (
        <div className="home-side">
          <button className="side-btn primary" onClick={onCustomize} aria-label="Personalizza il personaggio">
            <IconPalette />
          </button>
        </div>
      )}

      {/* In basso: routine di oggi e navigazione */}
      <div className="home-bottom">
        <p className="hint">
          <IconRotate /> Trascina per ruotare · pizzica per avvicinarti
        </p>
        <div className="today">
          <div>
            <small>Inizia la tua routine</small>
            <strong>
              {ROUTINE.length} esercizi · circa {routineMinutes(plans)} min
            </strong>
            <small className="today-list">{names.join(' · ')}</small>
          </div>
          <button onClick={onStartRoutine}>Inizia</button>
        </div>
        <nav className="tabbar" aria-label="Navigazione principale">
          <button aria-current="page">
            <IconUser />
            Eroe
          </button>
          <button onClick={onStartRoutine}>
            <IconDumbbell />
            Esercizi
          </button>
        </nav>
      </div>

      {showEvolution && <Evolution info={info} onClose={() => setShowEvolution(false)} />}
    </main>
  )
}
