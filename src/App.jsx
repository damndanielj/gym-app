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
import Library from './screens/Library.jsx'
import Profile from './screens/Profile.jsx'
import Radio from './screens/Radio.jsx'
import HeroPicker from './screens/HeroPicker.jsx'
import useSavedColors from './hooks/useSavedColors.js'
import useLocalState from './hooks/useLocalState.js'
import useTheme from './hooks/useTheme.js'
import useProgress from './hooks/useProgress.js'
import useRadio from './hooks/useRadio.js'
import { DEFAULT_WARDROBE, isValidWardrobe } from './config/wardrobe.js'
import { routineFor } from './config/exercises.js'
import { HEROES, HeroModelContext, heroModelUrl } from './config/heroes.js'

const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v)

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { colors, setColor, reset: resetColors } = useSavedColors()
  const [wardrobe, setWardrobe] = useLocalState('gymapp.wardrobe', DEFAULT_WARDROBE, isValidWardrobe)
  // serie/ripetizioni/recupero/kg scelti dall'utente, per esercizio
  const [plans, setPlans] = useLocalState('gymapp.plans', {}, isObject)
  // livello, storico, streak, forma dell'eroe (vedi hooks/useProgress.js)
  const progress = useProgress()
  const { info } = progress
  // la routine di oggi: cambia ogni volta che se ne finisce una
  const routine = routineFor(progress.routineIndex)
  // radio: un solo lettore per tutta l'app (la musica continua cambiando schermata)
  const radio = useRadio()
  const [showRadio, setShowRadio] = useState(false)
  const openRadio = () => setShowRadio(true)
  // eroe scelto (i modelli 3D sono in config/heroes.js)
  const [heroId, setHeroId] = useLocalState('gymapp.hero', HEROES[0].id, (v) => HEROES.some((h) => h.id === v))
  const [showHeroes, setShowHeroes] = useState(false)

  // schermata attuale: home | customize | preview | exercise (step) | congrats | library | profile
  const [screen, setScreen] = useState({ name: 'home' })
  const goHome = () => setScreen({ name: 'home' })
  const go = (name) => setScreen({ name })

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

  // allenamento in corso: elenco esercizi, quando è iniziato, serie/kg fatti, livello di partenza
  const [session, setSession] = useState(null)
  const startSession = (list, from, isRoutine) => {
    setSession({
      list,
      isRoutine,
      startedAt: Date.now(),
      sets: 0,
      kg: 0,
      exercises: 0,
      levelBefore: info.level,
    })
    setScreen({ name: 'exercise', step: from })
  }
  // routine di oggi (from = da quale esercizio partire) o un esercizio solo dalla libreria
  const startRoutine = (from = 0) => startSession(routine, from, true)
  const startSingle = (id) => startSession([id], 0, false)

  // esercizio completato: +1 XP e passa al prossimo (o ai complimenti alla fine)
  const completeStep = (step, setsDone, kgDone) => {
    progress.addXp(1)
    const next = { ...session, sets: session.sets + setsDone, kg: session.kg + kgDone, exercises: session.exercises + 1 }
    setSession(next)
    if (step + 1 < session.list.length) {
      setScreen({ name: 'exercise', step: step + 1 })
      return
    }
    const seconds = (Date.now() - session.startedAt) / 1000
    const { bonus, streak } = progress.finishWorkout({ ...next, seconds, routine: session.isRoutine })
    setScreen({ name: 'congrats', summary: { ...next, seconds, bonus, streak } })
  }

  // il corpo dell'eroe segue la forma "mostrata" (una forma nuova arriva dopo 12 ore)
  const body = { muscle: progress.stage.muscle, legendary: !!progress.stage.legendary }

  return (
    <HeroModelContext.Provider value={heroModelUrl(heroId)}>
    <div className="app">
      {screen.name === 'home' && (
        <Home
          colors={colors}
          wardrobe={wardrobe}
          progress={progress}
          body={body}
          routine={routine}
          plans={plans}
          theme={theme}
          onToggleTheme={toggleTheme}
          onCustomize={() => go('customize')}
          onStartRoutine={() => go('preview')}
          onTab={go}
          radio={radio}
          onRadio={openRadio}
          onHeroes={() => setShowHeroes(true)}
        />
      )}
      {screen.name === 'library' && <Library plans={plans} onPick={startSingle} onTab={go} />}
      {screen.name === 'profile' && <Profile progress={progress} onTab={go} />}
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
      {screen.name === 'preview' && (
        <RoutinePreview list={routine} number={progress.routineIndex + 1} plans={plans} onBack={goHome} onStart={startRoutine} />
      )}
      {screen.name === 'exercise' && (
        <Exercise
          // key: cambiando esercizio la schermata riparte da capo (scorrimento in alto)
          key={screen.step}
          list={session.list}
          step={screen.step}
          colors={colors}
          wardrobe={wardrobe}
          body={body}
          plans={plans}
          startedAt={session.startedAt}
          onPlan={(id, plan) => setPlans((p) => ({ ...p, [id]: plan }))}
          onBack={session.isRoutine ? goHome : () => go('library')}
          onComplete={(setsDone, kgDone) => completeStep(screen.step, setsDone, kgDone)}
          radio={radio}
          onRadio={openRadio}
        />
      )}
      {screen.name === 'congrats' && (
        <Congrats colors={colors} wardrobe={wardrobe} body={body} summary={screen.summary} progress={progress} onHome={goHome} />
      )}
      {showHeroes && (
        <HeroPicker
          current={heroId}
          onPick={(id) => {
            setHeroId(id)
            setShowHeroes(false)
          }}
          onClose={() => setShowHeroes(false)}
        />
      )}
      {showRadio && <Radio radio={radio} onClose={() => setShowRadio(false)} />}
      {splash !== 'off' && <Splash leaving={splash === 'leaving'} />}
    </div>
    </HeroModelContext.Provider>
  )
}
