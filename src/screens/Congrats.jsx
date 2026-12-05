// COMPLIMENTI: alla fine della routine. L'eroe festeggia, sotto il riepilogo
// (tempo, esercizi, serie) e i progressi di livello; se è cambiata forma lo diciamo.
import Hero3D from '../three/Hero3D.jsx'
import { formatTime } from '../hooks/useNow.js'

// coriandoli: posizioni e ritardi fissi, l'animazione è tutta in CSS
const CONFETTI = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 7) * 0.18}s`,
  hue: i % 3,
}))

export default function Congrats({ colors, wardrobe, body, summary, info, onHome }) {
  const { seconds, exercises, sets, levelBefore, stageBefore } = summary
  const levelsUp = info.level - levelBefore
  const newStage = info.stageIndex > stageBefore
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
            <div className="label">Routine completata</div>
            <h1>Complimenti!</h1>
            <p>Il tuo eroe è più forte di ieri.</p>
          </div>

          <div className="stats">
            <div>
              <strong>{formatTime(seconds)}</strong>
              <small>tempo totale</small>
            </div>
            <div>
              <strong>{exercises}</strong>
              <small>esercizi</small>
            </div>
            <div>
              <strong>{sets}</strong>
              <small>serie</small>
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

          {newStage && (
            <div className="new-stage">
              <img src={`${base}${info.stage.image}`} alt="" />
              <div>
                <small>Nuova forma sbloccata</small>
                <strong>{info.stage.name}</strong>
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
