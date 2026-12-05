// Scheda "La tua evoluzione": le 5 forme del corpo dell'eroe, con i livelli in cui si sbloccano.
// Si apre toccando il livello in alto nella Home. Il contenuto scorre, "Chiudi" resta fisso.
import { STAGES, EXERCISES_PER_LEVEL } from '../config/progress.js'
import { IconClose } from './Icons.jsx'

export default function Evolution({ info, onClose }) {
  const base = import.meta.env.BASE_URL
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="evo-title">
      <section className="sheet evo">
        <header className="sheet-head">
          <h1 id="evo-title">La tua evoluzione</h1>
          <button className="icon-btn" onClick={onClose} aria-label="Chiudi">
            <IconClose />
          </button>
        </header>

        <div className="sheet-scroll">
          <p className="small-note">
            Ogni {EXERCISES_PER_LEVEL} esercizi completati sali di livello. Ogni 5 livelli il tuo eroe cambia forma.
            Ora sei al <strong>livello {info.level}</strong>: mancano {info.toNext}{' '}
            {info.toNext === 1 ? 'esercizio' : 'esercizi'} al livello {info.level + 1}.
          </p>

          <ol className="evo-list">
            {STAGES.map((s, i) => {
              const next = STAGES[i + 1]
              const range = next ? `Livelli ${s.fromLevel}–${next.fromLevel - 1}` : `Dal livello ${s.fromLevel}`
              const state = i < info.stageIndex ? 'done' : i === info.stageIndex ? 'current' : 'locked'
              return (
                <li key={s.name} className={`evo-item ${state}`} aria-current={state === 'current' ? 'step' : undefined}>
                  <img src={`${base}${s.image}`} alt={`Il tuo eroe in forma ${s.name}`} loading="lazy" />
                  <div>
                    <small>{range}</small>
                    <strong>{s.name}</strong>
                    <span>{state === 'current' ? 'La tua forma attuale' : state === 'done' ? 'Superata' : 'Da sbloccare'}</span>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="footer-bar">
          <button className="btn-primary" onClick={onClose}>
            Continua ad allenarti
          </button>
        </div>
      </section>
    </div>
  )
}
