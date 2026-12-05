// ESERCIZI: la libreria completa, divisa per gruppo muscolare.
// Toccando un esercizio lo si fa da solo (fuori dalla routine), con timer e recupero.
import Tabbar from './Tabbar.jsx'
import { CATEGORIES, EXERCISES, byCategory, formatKg, planFor } from '../config/exercises.js'

export default function Library({ plans, onPick, onTab }) {
  return (
    <main className="sheet-screen library">
      <header className="sheet-head">
        <h1>Esercizi</h1>
        <span className="count-chip">{EXERCISES.length}</span>
      </header>

      <div className="sheet-scroll">
        <p className="small-note">Tocca un esercizio per farlo subito, da solo. Le routine li alternano da sole.</p>
        {CATEGORIES.map((cat) => (
          <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
            <h2 className="label cat-title" id={`cat-${cat.id}`}>
              {cat.name}
            </h2>
            <ul className="plan-list">
              {byCategory(cat.id).map((ex) => {
                const plan = planFor(ex, plans)
                return (
                  <li key={ex.id}>
                    <button onClick={() => onPick(ex.id)} aria-label={`Fai ${ex.name}`}>
                      <div>
                        <strong>{ex.name}</strong>
                        <small>{ex.muscles}</small>
                      </div>
                      <span>
                        {plan.sets} × {ex.timed ? `${plan.reps}s` : plan.reps}
                        <small>{ex.weighted ? (plan.kg > 0 ? `${formatKg(plan.kg)} kg` : 'manubri') : 'corpo libero'}</small>
                      </span>
                      <i className="go" aria-hidden="true">
                        ▶
                      </i>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className="footer-bar">
        <Tabbar current="library" onTab={onTab} />
      </div>
    </main>
  )
}
