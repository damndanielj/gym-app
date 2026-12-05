// HOME: il personaggio a tutto schermo, con l'interfaccia che "galleggia" sopra.
import Hero3D from '../three/Hero3D.jsx'
import ThoughtBubble from './ThoughtBubble.jsx'
import { IconDumbbell, IconMoon, IconPalette, IconRotate, IconSun, IconUser } from './Icons.jsx'
import { EXERCISES } from '../config/exercises.js'

export default function Home({ colors, wardrobe, theme, onToggleTheme, onCustomize, onExercise }) {
  const today = EXERCISES[0]

  return (
    <main className="home">
      <Hero3D colors={colors} wardrobe={wardrobe} view="full" />

      {/* In alto: livello e cambio tema */}
      <div className="home-top">
        <div className="level">
          <div className="level-ring" aria-hidden="true">1</div>
          <div>
            <small>LIVELLO 1</small>
            <strong>Principiante</strong>
          </div>
        </div>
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

      {/* A destra: azioni rapide */}
      <div className="home-side">
        <button className="side-btn primary" onClick={onCustomize} aria-label="Personalizza il personaggio">
          <IconPalette />
        </button>
      </div>

      {/* In basso: allenamento di oggi e navigazione */}
      <div className="home-bottom">
        <p className="hint">
          <IconRotate /> Trascina per ruotare · tocca la nuvoletta
        </p>
        <div className="today">
          <div>
            <small>Allenamento di oggi</small>
            <strong>{today.name}</strong>
            <small>{today.muscles}</small>
          </div>
          <button onClick={() => onExercise(today.id)}>Inizia</button>
        </div>
        <nav className="tabbar" aria-label="Navigazione principale">
          <button aria-current="page">
            <IconUser />
            Eroe
          </button>
          <button onClick={() => onExercise(today.id)}>
            <IconDumbbell />
            Esercizi
          </button>
        </nav>
      </div>
    </main>
  )
}
