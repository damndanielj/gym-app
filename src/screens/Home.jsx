// HOME: il personaggio a tutto schermo, con l'interfaccia che "galleggia" sopra.
// Ai lati dell'eroe 4 riquadri: streak, forza, tempo medio e allenamenti (dettagli nel Profilo).
import { useState } from 'react'
import Hero3D from '../three/Hero3D.jsx'
import ThoughtBubble from './ThoughtBubble.jsx'
import Evolution from './Evolution.jsx'
import Tabbar from './Tabbar.jsx'
import { RadioButton } from './Radio.jsx'
import { IconMoon, IconPalette, IconRotate, IconSun, IconSwap, IconWarning } from './Icons.jsx'
import { getExercise, routineMinutes, formatKg } from '../config/exercises.js'
import { REST_DAYS_ALLOWED } from '../config/progress.js'
import useModelExists from '../hooks/useModelExists.js'
import { minutesLabel } from '../hooks/useNow.js'

export default function Home({ colors, wardrobe, progress, body, routine, plans, theme, onToggleTheme, onCustomize, onStartRoutine, onTab, radio, onRadio, onHeroes }) {
  const [showEvolution, setShowEvolution] = useState(false)
  const { info, stats, streak, idleDays, lostDays, pendingStage, pendingHours } = progress
  const names = routine.map((id) => getExercise(id).name)
  // con il modello 3D vero (colori fissi) la personalizzazione non serve: niente pulsante
  const customizable = useModelExists() === 'no'

  // avviso pausa: il giorno prima del calo, e dopo (livelli persi)
  let alert = null
  if (lostDays > 0)
    alert = `Sei fermo da ${idleDays} giorni: il tuo eroe ha perso ${lostDays} ${lostDays === 1 ? 'livello' : 'livelli'}. Allenati per riprenderti!`
  else if (idleDays === REST_DAYS_ALLOWED) alert = 'Allenati oggi: da domani il tuo eroe inizia a perdere livelli.'

  return (
    <main className="home">
      <Hero3D colors={colors} wardrobe={wardrobe} focus="home" faceZoom muscle={body.muscle} legendary={body.legendary} />

      {/* In alto: livello (apre l'evoluzione) e cambio tema */}
      <div className="home-top">
        <button className="level" onClick={() => setShowEvolution(true)} aria-label={`Livello ${info.level}, forma ${progress.stage.name}: vedi la tua evoluzione`}>
          <span className="level-ring" aria-hidden="true" style={{ '--p': `${info.progress * 360}deg` }}>
            <b>{info.level}</b>
          </span>
          <span>
            <small>LIVELLO {info.level}</small>
            <strong>{progress.stage.name}</strong>
          </span>
        </button>
        <div className="top-actions">
          <RadioButton radio={radio} onOpen={onRadio} />
          <button className="icon-btn" onClick={onToggleTheme} aria-label={theme === 'light' ? 'Passa al tema scuro' : 'Passa al tema chiaro'}>
            {theme === 'light' ? <IconMoon /> : <IconSun />}
          </button>
        </div>
      </div>

      <div className="home-title">
        <div className="label">Il tuo eroe</div>
        <h1>Pronto ad allenarti?</h1>
      </div>

      <ThoughtBubble />

      {/* Riquadri ai bordi dello schermo, attorno all'eroe (toccandoli si apre il profilo) */}
      <button className="home-stats left" onClick={() => onTab('profile')} aria-label="Vedi il tuo andamento nel profilo">
        <span className="stat-tile">
          <small>Streak</small>
          <strong>{streak}</strong>
          <em>{streak === 1 ? 'giorno' : 'giorni'}</em>
        </span>
        <span className="stat-tile">
          <small>Forza</small>
          <strong>{stats.avgKg ? formatKg(Math.round(stats.avgKg)) : '–'}</strong>
          <em>kg/allen.</em>
        </span>
      </button>
      <button className="home-stats right" onClick={() => onTab('profile')} aria-label="Vedi il tuo andamento nel profilo">
        <span className="stat-tile">
          <small>Tempo</small>
          <strong>{minutesLabel(stats.avgSeconds)}</strong>
          <em>medio</em>
        </span>
        <span className="stat-tile">
          <small>Allenam.</small>
          <strong>{stats.workouts}</strong>
          <em>totali</em>
        </span>
      </button>

      {/* Cambia eroe (sempre) e Personalizza (solo con il manichino) */}
      <div className="home-side">
        <button className="side-btn primary" onClick={onHeroes} aria-label="Scegli il tuo eroe">
          <IconSwap />
        </button>
        {customizable && (
          <button className="side-btn" onClick={onCustomize} aria-label="Personalizza il personaggio">
            <IconPalette />
          </button>
        )}
      </div>

      {/* In basso: avvisi, routine di oggi e navigazione */}
      <div className="home-bottom">
        {alert ? (
          <p className="home-alert" role="status">
            <IconWarning /> {alert}
          </p>
        ) : pendingStage ? (
          <p className="home-alert good" role="status">
            Nuova forma “{pendingStage.name}” tra {pendingHours} h
          </p>
        ) : (
          <p className="hint">
            <IconRotate /> Trascina per ruotare · pizzica per avvicinarti
          </p>
        )}
        <div className="today">
          <div>
            <small>Routine n° {progress.routineIndex + 1}</small>
            <strong>
              {routine.length} esercizi · circa {routineMinutes(routine, plans)} min
            </strong>
            <small className="today-list">{names.join(' · ')}</small>
          </div>
          <button onClick={onStartRoutine}>Inizia</button>
        </div>
        <Tabbar current="home" onTab={onTab} />
      </div>

      {showEvolution && <Evolution progress={progress} onClose={() => setShowEvolution(false)} />}
    </main>
  )
}
