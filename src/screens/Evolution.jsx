// Scheda "La tua evoluzione": le 5 forme del corpo dell'eroe, con i livelli in cui si sbloccano.
// Si apre toccando il livello in alto nella Home. Il contenuto scorre, "Chiudi" resta fisso.
import { STAGES, EXERCISES_PER_LEVEL, FORM_DELAY_HOURS, REST_DAYS_ALLOWED } from '../config/progress.js'
import { IconClose } from './Icons.jsx'

export default function Evolution({ progress, onClose }) {
  const { info, stageShown, pendingStage, pendingHours } = progress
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
            Ogni {EXERCISES_PER_LEVEL} esercizi completati sali di livello. Ogni 5 livelli il tuo eroe cambia forma ({FORM_DELAY_HOURS} ore dopo
            averla raggiunta). I giorni di fila danno XP in più; dopo {REST_DAYS_ALLOWED} giorni di pausa perdi un livello al giorno.
            Ora sei al <strong>livello {info.level}</strong>: mancano {info.toNext}{' '}
            {info.toNext === 1 ? 'esercizio' : 'esercizi'} al livello {info.level + 1}.
          </p>

          <ol className="evo-list">
            {STAGES.map((s, i) => {
              const next = STAGES[i + 1]
              const range = next ? `Livelli ${s.fromLevel}–${next.fromLevel - 1}` : `Dal livello ${s.fromLevel}`
              const state = i < stageShown ? 'done' : i === stageShown ? 'current' : pendingStage && i <= info.stageIndex ? 'pending' : 'locked'
              return (
                <li key={s.name} className={`evo-item ${state}`} aria-current={state === 'current' ? 'step' : undefined}>
                  <img src={`${base}${s.image}`} alt={`Il tuo eroe in forma ${s.name}`} loading="lazy" />
                  <div>
                    <small>{range}</small>
                    <strong>{s.name}</strong>
                    <span>
                      {state === 'current' ? 'La tua forma attuale' : state === 'done' ? 'Superata' : state === 'pending' ? `Arriva tra ${pendingHours} h` : 'Da sbloccare'}
                    </span>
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
