// Componente principale: tiene le scelte del personaggio (colori, stile), i progressi
// (esercizi completati → livello) e decide quale schermata mostrare.
// Niente librerie di "routing": basta uno stato con il nome della schermata.
import { useEffect, useState } from 'react'
import Home from './screens/Home.jsx'
import Customize from './screens/Customize.jsx'
import Exercise from './screens/Exercise.jsx'
import RoutinePreview from './screens/RoutinePreview.jsx'
import Congrats from './screens/Congrats.jsx'
import Splash from './screens/Splash.jsx'
import useSavedColors from './hooks/useSavedColors.js'
import useLocalState from './hooks/useLocalState.js'
import useTheme from './hooks/useTheme.js'
import { DEFAULT_WARDROBE, isValidWardrobe } from './config/wardrobe.js'
import { ROUTINE } from './config/exercises.js'
import { levelInfo } from './config/progress.js'

const isCount = (v) => Number.isInteger(v) && v >= 0
const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v)

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { colors, setColor, reset: resetColors } = useSavedColors()
  const [wardrobe, setWardrobe] = useLocalState('gymapp.wardrobe', DEFAULT_WARDROBE, isValidWardrobe)
  // esercizi completati in totale: da qui si calcolano livello e forma del corpo
  const [done, setDone] = useLocalState('gymapp.done', 0, isCount)
  // serie/ripetizioni/recupero scelti dall'utente, per esercizio
  const [plans, setPlans] = useLocalState('gymapp.plans', {}, isObject)
  const info = levelInfo(done)

  // schermata attuale: home | customize | preview (resoconto) | exercise (step) | congrats
  const [screen, setScreen] = useState({ name: 'home' })
  const goHome = () => setScreen({ name: 'home' })

  // schermata di caricamento all'apertura: 'on' → 'leaving' (dissolvenza) → 'off'
  const [splash, setSplash] = useState('on')
  useEffect(() => {
    const a = setTimeout(() => setSplash('leaving'), 1600)
    const b = setTimeout(() => setSplash('off'), 2100)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [])

  // routine in corso: quando è iniziata, serie fatte e livello di partenza (per i complimenti)
  const [session, setSession] = useState(null)
  // from = da quale esercizio partire (0 = il primo)
  const startRoutine = (from = 0) => {
    setSession({ startedAt: Date.now(), sets: 0, exercises: 0, levelBefore: info.level, stageBefore: info.stageIndex })
    setScreen({ name: 'exercise', step: from })
  }

  // esercizio completato: +1 ai progressi e passa al prossimo (o ai complimenti a fine routine)
  const completeStep = (step, setsDone) => {
    setDone((d) => d + 1)
    const sets = session.sets + setsDone
    const exercises = session.exercises + 1
    setSession({ ...session, sets, exercises })
    if (step + 1 < ROUTINE.length) {
      setScreen({ name: 'exercise', step: step + 1 })
    } else {
      const seconds = (Date.now() - session.startedAt) / 1000
      setScreen({ name: 'congrats', summary: { ...session, sets, seconds, exercises } })
    }
  }

  const body = { muscle: info.stage.muscle, legendary: !!info.stage.legendary }

  return (
    <div className="app">
      {screen.name === 'home' && (
        <Home
          colors={colors}
          wardrobe={wardrobe}
          info={info}
          plans={plans}
          theme={theme}
          onToggleTheme={toggleTheme}
          onCustomize={() => setScreen({ name: 'customize' })}
          onStartRoutine={() => setScreen({ name: 'preview' })}
        />
      )}
      {screen.name === 'customize' && (
        <Customize
          colors={colors}
          wardrobe={wardrobe}
          body={body}
          onColor={setColor}
          onWardrobe={setWardrobe}
          onReset={() => {
            resetColors()
            setWardrobe(DEFAULT_WARDROBE)
          }}
          onDone={goHome}
        />
      )}
      {screen.name === 'preview' && <RoutinePreview plans={plans} onBack={goHome} onStart={startRoutine} />}
      {screen.name === 'exercise' && (
        <Exercise
          // key: cambiando esercizio la schermata riparte da capo (scorrimento in alto)
          key={screen.step}
          step={screen.step}
          colors={colors}
          wardrobe={wardrobe}
          body={body}
          plans={plans}
          startedAt={session.startedAt}
          onPlan={(id, plan) => setPlans((p) => ({ ...p, [id]: plan }))}
          onBack={goHome}
          onComplete={(setsDone) => completeStep(screen.step, setsDone)}
        />
      )}
      {screen.name === 'congrats' && (
        <Congrats colors={colors} wardrobe={wardrobe} body={body} summary={screen.summary} info={info} onHome={goHome} />
      )}
      {splash !== 'off' && <Splash leaving={splash === 'leaving'} />}
    </div>
  )
}
