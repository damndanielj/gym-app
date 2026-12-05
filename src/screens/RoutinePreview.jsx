// RESOCONTO prima di iniziare: elenco breve dei 5 esercizi della routine di oggi con serie, ripetizioni e recupero,
// durata totale stimata e pulsante "Inizia" fisso in basso (e uno anche in cima, sempre visibile).
// Toccando un esercizio l'allenamento parte da quello.
import { IconBack } from './Icons.jsx'
import { formatKg, getExercise, planFor, routineMinutes } from '../config/exercises.js'

// list = id degli esercizi; number = numero della routine (cambia ogni volta che ne finisci una)
export default function RoutinePreview({ list, number, plans, onBack, onStart }) {
  const items = list.map((id) => {
    const ex = getExercise(id)
    return { ex, plan: planFor(ex, plans) }
  })
  const totalSets = items.reduce((sum, { plan }) => sum + plan.sets, 0)

  return (
    <main className="sheet-screen preview">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onBack} aria-label="Torna alla home">
          <IconBack />
        </button>
        <h1>Routine n° {number}</h1>
        <span style={{ width: 44 }} aria-hidden="true" />
      </header>

      <div className="sheet-scroll">
        {/* riepilogo in tre numeri */}
        <div className="stats">
          <div>
            <strong>{items.length}</strong>
            <small>esercizi</small>
          </div>
          <div>
            <strong>~{routineMinutes(list, plans)}</strong>
            <small>minuti</small>
          </div>
          <div>
            <strong>{totalSets}</strong>
            <small>serie</small>
          </div>
        </div>

        <button className="btn-primary" onClick={() => onStart(0)}>
          ▶ Inizia l'allenamento
        </button>

        <ol className="plan-list">
          {items.map(({ ex, plan }, i) => (
            <li key={ex.id}>
              <button onClick={() => onStart(i)} aria-label={`Inizia da ${ex.name}`}>
                <b aria-hidden="true">{i + 1}</b>
                <div>
                  <strong>{ex.name}</strong>
                  <small>{ex.muscles}</small>
                </div>
                <span>
                  {plan.sets} × {ex.timed ? `${plan.reps}s` : plan.reps}
                  <small>{ex.weighted && plan.kg > 0 ? `${formatKg(plan.kg)} kg` : `rec. ${plan.rest} s`}</small>
                </span>
                <i className="go" aria-hidden="true">▶</i>
              </button>
            </li>
          ))}
        </ol>

        <p className="small-note">
          Ogni volta che finisci una routine, la prossima cambia esercizi. I recuperi sono già inclusi nel tempo. Tocca un esercizio per iniziare da lì; serie, ripetizioni e peso si
          cambiano dentro ogni esercizio.
        </p>
      </div>

      <div className="footer-bar">
        <button className="btn-primary" onClick={() => onStart(0)}>
          Inizia
        </button>
      </div>
    </main>
  )
}
