// ESERCIZIO (dentro la routine): il personaggio in alto, sotto serie/ripetizioni/recupero
// modificabili con l'esecuzione consigliata sempre visibile, i passi e l'errore comune.
// Il contenuto scorre; il pulsante "Fatto" resta fisso in basso.
import Hero3D from '../three/Hero3D.jsx'
import { IconBack, IconWarning } from './Icons.jsx'
import { EXERCISES, LIMITS, ROUTINE, exerciseSeconds } from '../config/exercises.js'

const FIELDS = [
  { key: 'sets', label: 'Serie', format: (v) => `${v}` },
  { key: 'reps', label: 'Ripetizioni', format: (v) => `${v}` },
  { key: 'rest', label: 'Recupero', format: (v) => `${v} s` },
]

// Controlla che i valori salvati siano numeri dentro i limiti
const isValidPlan = (p) =>
  p && FIELDS.every(({ key }) => Number.isInteger(p[key]) && p[key] >= LIMITS[key].min && p[key] <= LIMITS[key].max)

export default function Exercise({ step, colors, wardrobe, body, plans, onPlan, onBack, onComplete }) {
  const ex = EXERCISES.find((e) => e.id === ROUTINE[step]) || EXERCISES[0]
  const rec = ex.recommended
  const plan = isValidPlan(plans[ex.id]) ? plans[ex.id] : rec
  const isLast = step === ROUTINE.length - 1

  const change = (key, dir) => {
    const { min, max, step: inc } = LIMITS[key]
    onPlan(ex.id, { ...plan, [key]: Math.min(max, Math.max(min, plan[key] + dir * inc)) })
  }
  const changed = FIELDS.some(({ key }) => plan[key] !== rec[key])
  const minutes = Math.max(1, Math.round(exerciseSeconds(ex, plan) / 60))

  return (
    <main className="sheet-screen">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onBack} aria-label="Esci dalla routine e torna alla home">
          <IconBack />
        </button>
        <h1>
          Esercizio {step + 1} di {ROUTINE.length}
        </h1>
        <span style={{ width: 44 }} aria-hidden="true" />
      </header>
      {/* barra di avanzamento della routine */}
      <div className="routine-bar" aria-hidden="true">
        {ROUTINE.map((id, i) => (
          <span key={id} className={i < step ? 'done' : i === step ? 'current' : ''} />
        ))}
      </div>

      <Hero3D colors={colors} wardrobe={wardrobe} focus="full" muscle={body.muscle} legendary={body.legendary}>
        <p className="notice soft">Presto qui il tuo eroe eseguirà l'esercizio in 3D.</p>
      </Hero3D>

      <section className="sheet" aria-label={ex.name}>
        <div className="sheet-scroll">
          <div className="ex-title">
            <h1>{ex.name}</h1>
            <p>
              {ex.muscles} · circa {minutes} min
            </p>
          </div>

          {/* Valori modificabili con − e + */}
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
          <button className="btn-primary" onClick={onComplete}>
            {isLast ? 'Fatto · completa la routine' : 'Fatto · prossimo esercizio'}
          </button>
        </div>
      </section>
    </main>
  )
}
