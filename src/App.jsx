// Componente principale: tiene le scelte del personaggio (colori, stile), i progressi
// (esercizi completati → livello) e decide quale schermata mostrare.
// Niente librerie di "routing": basta uno stato con il nome della schermata.
import { useState } from 'react'
import Home from './screens/Home.jsx'
import Customize from './screens/Customize.jsx'
import Exercise from './screens/Exercise.jsx'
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

  // schermata attuale: { name: 'home' } | { name: 'customize' } | { name: 'exercise', step }
  const [screen, setScreen] = useState({ name: 'home' })
  const goHome = () => setScreen({ name: 'home' })

  // esercizio completato: +1 ai progressi e passa al prossimo (o torna alla home a fine routine)
  const completeStep = (step) => {
    setDone((d) => d + 1)
    if (step + 1 < ROUTINE.length) setScreen({ name: 'exercise', step: step + 1 })
    else goHome()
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
          onStartRoutine={() => setScreen({ name: 'exercise', step: 0 })}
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
      {screen.name === 'exercise' && (
        <Exercise
          // key: cambiando esercizio la schermata riparte da capo (scorrimento in alto)
          key={screen.step}
          step={screen.step}
          colors={colors}
          wardrobe={wardrobe}
          body={body}
          plans={plans}
          onPlan={(id, plan) => setPlans((p) => ({ ...p, [id]: plan }))}
          onBack={goHome}
          onComplete={() => completeStep(screen.step)}
        />
      )}
    </div>
  )
}
