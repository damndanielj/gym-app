// COMPLIMENTI: alla fine della routine. L'eroe festeggia, sotto il riepilogo
// (tempo, kg sollevati, esercizi, serie), bonus streak e progressi di livello.
// Una forma nuova raggiunta arriva dopo 12 ore: lo diciamo con il conto alla rovescia.
import Hero3D from '../three/Hero3D.jsx'
import { formatTime } from '../hooks/useNow.js'
import { formatKg } from '../config/exercises.js'
import { IconFlame } from './Icons.jsx'

// coriandoli: posizioni e ritardi fissi, l'animazione è tutta in CSS
const CONFETTI = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 7) * 0.18}s`,
  hue: i % 3,
}))

export default function Congrats({ colors, wardrobe, body, summary, progress, onHome }) {
  const { seconds, exercises, sets, kg, bonus, streak, levelBefore } = summary
  const { info, pendingStage, pendingHours } = progress
  const levelsUp = info.level - levelBefore
  const base = import.meta.env.BASE_URL

  return (
    <main className="sheet-screen congrats">
      <Hero3D colors={colors} wardrobe={wardrobe} focus="celebrate" muscle={body.muscle} legendary={body.legendary} exercise="celebrate" moving>
        <div className="confetti" aria-hidden="true">
          {CONFETTI.map((c, i) => (
            <i key={i} className={`c${c.hue}`} style={{ left: c.left, animationDelay: c.delay }} />
          ))}
        </div>
      </Hero3D>

      <section className="sheet">
        <div className="sheet-scroll">
          <div className="congrats-title">
            <div className="label">{summary.isRoutine ? 'Routine completata' : 'Allenamento completato'}</div>
            <h1>Complimenti!</h1>
            <p>Il tuo eroe è più forte di ieri.</p>
          </div>

          <div className="stats four">
            <div>
              <strong>{formatTime(seconds)}</strong>
              <small>tempo totale</small>
            </div>
            <div>
              <strong>{kg > 0 ? formatKg(Math.round(kg)) : '–'}</strong>
              <small>kg sollevati</small>
            </div>
            <div>
              <strong>{exercises}</strong>
              <small>{exercises === 1 ? 'esercizio' : 'esercizi'}</small>
            </div>
            <div>
              <strong>{sets}</strong>
              <small>serie</small>
            </div>
          </div>

          <div className="streak-card">
            <IconFlame />
            <div>
              <strong>
                {streak} {streak === 1 ? 'giorno' : 'giorni'} di fila
              </strong>
              <small>{bonus > 0 ? `Bonus streak: +${bonus} XP` : 'Torna domani per il bonus streak!'}</small>
            </div>
          </div>

          <div className="level-card">
            <div>
              <small>{levelsUp > 0 ? `+${levelsUp} ${levelsUp === 1 ? 'livello' : 'livelli'}` : 'Livello'}</small>
              <strong>
                {levelsUp > 0 ? `${levelBefore} → ${info.level}` : info.level}
              </strong>
              <span>
                Mancano {info.toNext} {info.toNext === 1 ? 'esercizio' : 'esercizi'} al livello {info.level + 1}
              </span>
            </div>
            <div className="bar" aria-hidden="true">
              <span style={{ width: `${info.progress * 100}%` }} />
            </div>
          </div>

          {pendingStage && (
            <div className="new-stage">
              <img src={`${base}${pendingStage.image}`} alt="" />
              <div>
                <small>Nuova forma sbloccata</small>
                <strong>{pendingStage.name}</strong>
                <span>Il tuo eroe si trasforma tra {pendingHours} h</span>
              </div>
            </div>
          )}
        </div>

        <div className="footer-bar">
          <button className="btn-primary" onClick={onHome}>
            Torna alla home
          </button>
        </div>
      </section>
    </main>
  )
}
