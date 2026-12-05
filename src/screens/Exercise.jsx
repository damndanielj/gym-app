// ESERCIZIO (dentro la routine). Fasi:
//   'loading' → breve schermata di caricamento con il nome dell'esercizio
//   'ready'   → l'eroe mostra il movimento; si possono cambiare serie/ripetizioni/recupero
//   'set'     → serie in corso: cronometro che conta in su, l'eroe esegue l'esercizio
//   'rest'    → recupero: conto alla rovescia; a zero parte da sola la serie dopo
// Dopo l'ultima serie si passa al prossimo esercizio (o alla schermata dei complimenti).
// Il contenuto scorre; il pulsante principale resta fisso in basso.
import { useEffect, useState } from 'react'
import Hero3D from '../three/Hero3D.jsx'
import { IconBack, IconTimer, IconWarning } from './Icons.jsx'
import { EXERCISES, LIMITS, ROUTINE, exerciseSeconds } from '../config/exercises.js'
import useNow, { formatTime } from '../hooks/useNow.js'

const FIELDS = [
  { key: 'sets', label: 'Serie', format: (v) => `${v}` },
  { key: 'reps', label: 'Ripetizioni', format: (v) => `${v}` },
  { key: 'rest', label: 'Recupero', format: (v) => `${v} s` },
]

// Durata della schermata di caricamento (ms)
const LOADING_MS = 1100

// Controlla che i valori salvati siano numeri dentro i limiti
const isValidPlan = (p) =>
  p && FIELDS.every(({ key }) => Number.isInteger(p[key]) && p[key] >= LIMITS[key].min && p[key] <= LIMITS[key].max)

// Breve vibrazione (solo sui telefoni che la supportano, es. Android)
const buzz = (pattern) => navigator.vibrate?.(pattern)

export default function Exercise({ step, colors, wardrobe, body, plans, startedAt, onPlan, onBack, onComplete }) {
  const ex = EXERCISES.find((e) => e.id === ROUTINE[step]) || EXERCISES[0]
  const rec = ex.recommended
  const plan = isValidPlan(plans[ex.id]) ? plans[ex.id] : rec
  const isLast = step === ROUTINE.length - 1

  // fase attuale; "since" = quando è iniziata, "until" = fine del recupero
  const [phase, setPhase] = useState({ name: 'loading', set: 1, since: Date.now(), until: 0 })
  const now = useNow()

  // fine del caricamento
  useEffect(() => {
    const id = setTimeout(() => setPhase((p) => ({ ...p, name: 'ready', since: Date.now() })), LOADING_MS)
    return () => clearTimeout(id)
  }, [])

  // recupero finito → parte da sola la serie successiva
  useEffect(() => {
    if (phase.name === 'rest' && now >= phase.until) {
      buzz([200, 100, 200])
      setPhase({ name: 'set', set: phase.set + 1, since: Date.now(), until: 0 })
    }
  }, [now, phase])

  const startSet = () => setPhase({ name: 'set', set: phase.set, since: Date.now(), until: 0 })

  // serie fatta: recupero, oppure esercizio finito
  const finishSet = () => {
    if (phase.set >= plan.sets) {
      buzz(120)
      onComplete(plan.sets)
      return
    }
    buzz(80)
    setPhase({ name: 'rest', set: phase.set, since: Date.now(), until: Date.now() + plan.rest * 1000 })
  }
  const addRest = (sec) => setPhase((p) => ({ ...p, until: p.until + sec * 1000 }))

  const change = (key, dir) => {
    const { min, max, step: inc } = LIMITS[key]
    onPlan(ex.id, { ...plan, [key]: Math.min(max, Math.max(min, plan[key] + dir * inc)) })
  }
  const changed = FIELDS.some(({ key }) => plan[key] !== rec[key])
  const minutes = Math.max(1, Math.round(exerciseSeconds(ex, plan) / 60))

  const elapsedRoutine = (now - startedAt) / 1000
  const setSeconds = (now - phase.since) / 1000
  const restLeft = (phase.until - now) / 1000
  const restRatio = phase.name === 'rest' ? Math.max(0, restLeft) / Math.max(1, (phase.until - phase.since) / 1000) : 0
  const started = phase.name === 'set' || phase.name === 'rest'

  // testo del pulsante fisso in basso
  let mainLabel = `Inizia serie 1 di ${plan.sets}`
  let mainAction = startSet
  if (phase.name === 'set') {
    mainLabel = phase.set < plan.sets ? `Serie ${phase.set} fatta · recupero` : isLast ? 'Ultima serie fatta · fine!' : 'Ultima serie fatta · avanti'
    mainAction = finishSet
  } else if (phase.name === 'rest') {
    mainLabel = `Salta il recupero · serie ${phase.set + 1}`
    mainAction = () => setPhase({ name: 'set', set: phase.set + 1, since: Date.now(), until: 0 })
  }

  return (
    <main className="sheet-screen">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onBack} aria-label="Esci dalla routine e torna alla home">
          <IconBack />
        </button>
        <h1>
          Esercizio {step + 1} di {ROUTINE.length}
        </h1>
        {/* tempo totale dall'inizio della routine */}
        <span className="time-chip" aria-label={`Tempo di allenamento ${formatTime(elapsedRoutine)}`}>
          <IconTimer />
          {formatTime(elapsedRoutine)}
        </span>
      </header>
      {/* barra di avanzamento della routine */}
      <div className="routine-bar" aria-hidden="true">
        {ROUTINE.map((id, i) => (
          <span key={id} className={i < step ? 'done' : i === step ? 'current' : ''} />
        ))}
      </div>

      {/* l'eroe mostra il movimento: in "pronto" come esempio, durante la serie insieme a te; in recupero sta fermo */}
      <Hero3D
        colors={colors}
        wardrobe={wardrobe}
        focus="exercise"
        muscle={body.muscle}
        legendary={body.legendary}
        exercise={ex.id}
        moving={phase.name === 'ready' || phase.name === 'set'}
        tempo={ex.secondsPerRep}
      />

      <section className="sheet" aria-label={ex.name}>
        <div className="sheet-scroll">
          <div className="ex-title">
            <h1>{ex.name}</h1>
            <p>
              {ex.muscles} · circa {minutes} min
            </p>
          </div>

          {/* Pannello del timer: serie in corso o recupero */}
          {phase.name === 'set' && (
            <div className="timer-card" role="timer" aria-live="off">
              <div>
                <small>
                  Serie {phase.set} di {plan.sets}
                </small>
                <strong>{plan.reps} ripetizioni</strong>
                <SetDots total={plan.sets} done={phase.set - 1} current={phase.set} />
              </div>
              <div className="timer-big">{formatTime(setSeconds)}</div>
            </div>
          )}
          {phase.name === 'rest' && (
            <div className="timer-card rest" role="timer">
              <div className="rest-ring" style={{ '--p': `${restRatio * 360}deg` }}>
                <b>{formatTime(restLeft)}</b>
              </div>
              <div>
                <small>Recupero</small>
                <strong>
                  Poi serie {phase.set + 1} di {plan.sets}
                </strong>
                <SetDots total={plan.sets} done={phase.set} current={phase.set + 1} />
                <button className="pill small" onClick={() => addRest(15)}>
                  +15 s
                </button>
              </div>
            </div>
          )}

          {/* Prima di iniziare: valori modificabili con − e + */}
          {!started && (
            <>
              <div className="params">
                {FIELDS.map(({ key, label, format }) => (
                  <div className="param" key={key}>
                    <span>{label}</span>
                    <div className="stepper">
                      <button onClick={() => change(key, -1)} aria-label={`Diminuisci ${label.toLowerCase()}`}>
                        −
                      </button>
                      <output className={plan[key] !== rec[key] ? 'changed' : ''} aria-live="polite">
                        {format(plan[key])}
                      </output>
                      <button className="plus" onClick={() => change(key, 1)} aria-label={`Aumenta ${label.toLowerCase()}`}>
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Esecuzione consigliata, sempre visibile subito sotto */}
              <div className="recommended">
                <div>
                  <span>Esecuzione consigliata:</span>{' '}
                  <strong>
                    {rec.sets} serie · {rec.reps} ripetizioni · recupero {rec.rest} s
                  </strong>
                </div>
                {changed && <button onClick={() => onPlan(ex.id, rec)}>Usa questa</button>}
              </div>
            </>
          )}
          {started && (
            <p className="small-note">
              Il tuo piano: {plan.sets} serie · {plan.reps} ripetizioni · recupero {plan.rest} s
            </p>
          )}

          <div>
            <div className="label" style={{ marginBottom: 10 }}>
              Come si fa
            </div>
            <ol className="steps">
              {ex.steps.map((s, i) => (
                <li key={i}>
                  <b aria-hidden="true">{i + 1}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="warning">
            <IconWarning />
            <div>
              <strong>Errore comune:</strong> {ex.mistake}
            </div>
          </div>
        </div>

        {/* Pulsante fisso: non scorre via */}
        <div className="footer-bar">
          <button className="btn-primary" onClick={mainAction} disabled={phase.name === 'loading'}>
            {mainLabel}
          </button>
        </div>
      </section>

      {/* Schermata di caricamento dell'esercizio */}
      {phase.name === 'loading' && (
        <div className="ex-loading" role="status">
          <small className="label">
            Esercizio {step + 1} di {ROUTINE.length}
          </small>
          <h2>{ex.name}</h2>
          <p>{ex.muscles}</p>
          <div className="load-bar" aria-hidden="true">
            <span style={{ animationDuration: `${LOADING_MS}ms` }} />
          </div>
          <p className="small-note">Preparo l'esercizio…</p>
        </div>
      )}
    </main>
  )
}

// Pallini delle serie: piene = fatte, bordo verde = quella in corso
function SetDots({ total, done, current }) {
  return (
    <span className="set-dots" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < done ? 'done' : i + 1 === current ? 'current' : ''} />
      ))}
    </span>
  )
}
