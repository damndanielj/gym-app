// Componente principale: tiene le scelte del personaggio (colori e stile) e decide quale
// schermata mostrare. Niente librerie di "routing": basta uno stato con il nome della schermata.
import { useState } from 'react'
import Home from './screens/Home.jsx'
import Customize from './screens/Customize.jsx'
import Exercise from './screens/Exercise.jsx'
import useSavedColors from './hooks/useSavedColors.js'
import useLocalState from './hooks/useLocalState.js'
import useTheme from './hooks/useTheme.js'
import { DEFAULT_WARDROBE, isValidWardrobe } from './config/wardrobe.js'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { colors, setColor, reset: resetColors } = useSavedColors()
  const [wardrobe, setWardrobe] = useLocalState('gymapp.wardrobe', DEFAULT_WARDROBE, isValidWardrobe)

  // schermata attuale: { name: 'home' } | { name: 'customize' } | { name: 'exercise', id }
  const [screen, setScreen] = useState({ name: 'home' })
  const goHome = () => setScreen({ name: 'home' })

  return (
    <div className="app">
      {screen.name === 'home' && (
        <Home
          colors={colors}
          wardrobe={wardrobe}
          theme={theme}
          onToggleTheme={toggleTheme}
          onCustomize={() => setScreen({ name: 'customize' })}
          onExercise={(id) => setScreen({ name: 'exercise', id })}
        />
      )}
      {screen.name === 'customize' && (
        <Customize
          colors={colors}
          wardrobe={wardrobe}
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
        <Exercise id={screen.id} colors={colors} wardrobe={wardrobe} onBack={goHome} />
      )}
    </div>
  )
}
