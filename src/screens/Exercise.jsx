// ESERCIZIO: il personaggio in alto, sotto serie/ripetizioni/recupero modificabili
// con l'esecuzione consigliata sempre visibile, i passi e l'errore comune.
// Il contenuto scorre; il pulsante "Inizia" resta fisso in basso.
import Hero3D from '../three/Hero3D.jsx'
import { IconBack, IconWarning } from './Icons.jsx'
import { EXERCISES, LIMITS } from '../config/exercises.js'
import useLocalState from '../hooks/useLocalState.js'

const FIELDS = [
  { key: 'sets', label: 'Serie', format: (v) => `${v}` },
  { key: 'reps', label: 'Ripetizioni', format: (v) => `${v}` },
  { key: 'rest', label: 'Recupero', format: (v) => `${v} s` },
]

// Controlla che i valori salvati siano numeri dentro i limiti
const isValidPlan = (p) =>
  p && FIELDS.every(({ key }) => Number.isInteger(p[key]) && p[key] >= LIMITS[key].min && p[key] <= LIMITS[key].max)

export default function Exercise({ id, colors, wardrobe, onBack }) {
  const ex = EXERCISES.find((e) => e.id === id) || EXERCISES[0]
  const rec = ex.recommended
  // i valori scelti dall'utente restano salvati, uno per esercizio
  const [plan, setPlan] = useLocalState(`gymapp.plan.${ex.id}`, rec, isValidPlan)

  const change = (key, dir) => {
    const { min, max, step } = LIMITS[key]
    setPlan((p) => ({ ...p, [key]: Math.min(max, Math.max(min, p[key] + dir * step)) }))
  }
  const changed = FIELDS.some(({ key }) => plan[key] !== rec[key])

  return (
    <main className="sheet-screen">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onBack} aria-label="Torna alla home">
          <IconBack />
        </button>
        <h1>Tutorial</h1>
        <span style={{ width: 44 }} aria-hidden="true" />
      </header>

      <Hero3D colors={colors} wardrobe={wardrobe} view="close">
        <p className="notice" style={{ border: '1px solid var(--line)', fontSize: 13 }}>
          Presto qui il tuo eroe eseguirà l'esercizio in 3D.
        </p>
      </Hero3D>

      <section className="sheet" aria-label={ex.name}>
        <div className="sheet-scroll">
          <div className="ex-title">
            <h1>{ex.name}</h1>
            <p>{ex.muscles}</p>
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
            {changed && <button onClick={() => setPlan(rec)}>Usa questa</button>}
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
          <button className="btn-primary">Inizia serie 1 di {plan.sets}</button>
        </div>
      </section>
    </main>
  )
}
