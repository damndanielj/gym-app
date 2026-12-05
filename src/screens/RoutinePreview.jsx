// RESOCONTO prima di iniziare: elenco breve dei 5 esercizi con serie, ripetizioni e recupero,
// durata totale stimata e pulsante "Inizia" fisso in basso.
import { IconBack } from './Icons.jsx'
import { EXERCISES, ROUTINE, routineMinutes } from '../config/exercises.js'

export default function RoutinePreview({ plans, onBack, onStart }) {
  const items = ROUTINE.map((id) => {
    const ex = EXERCISES.find((e) => e.id === id)
    return { ex, plan: plans[id] || ex.recommended }
  })
  const totalSets = items.reduce((sum, { plan }) => sum + plan.sets, 0)

  return (
    <main className="sheet-screen preview">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onBack} aria-label="Torna alla home">
          <IconBack />
        </button>
        <h1>La tua routine</h1>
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
            <strong>~{routineMinutes(plans)}</strong>
            <small>minuti</small>
          </div>
          <div>
            <strong>{totalSets}</strong>
            <small>serie</small>
          </div>
        </div>

        <ol className="plan-list">
          {items.map(({ ex, plan }, i) => (
            <li key={ex.id}>
              <b aria-hidden="true">{i + 1}</b>
              <div>
                <strong>{ex.name}</strong>
                <small>{ex.muscles}</small>
              </div>
              <span>
                {plan.sets} × {plan.reps}
                <small>rec. {plan.rest} s</small>
              </span>
            </li>
          ))}
        </ol>

        <p className="small-note">I recuperi sono già inclusi nel tempo. Puoi cambiare serie e ripetizioni in ogni esercizio.</p>
      </div>

      <div className="footer-bar">
        <button className="btn-primary" onClick={onStart}>
          Inizia
        </button>
      </div>
    </main>
  )
}
