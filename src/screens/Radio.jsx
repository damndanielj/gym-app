// Pannello della radio: i generi come schede grandi; tocchi e parte.
// RadioButton è il pulsante tondo (Home ed Esercizio): con la radio accesa mostra le barrette che si muovono.
import { STATIONS } from '../config/radio.js'
import { IconClose, IconRadio } from './Icons.jsx'

// barrette animate "equalizzatore" (solo CSS)
const Eq = () => (
  <span className="eq" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
)

export function RadioButton({ radio, onOpen }) {
  return (
    <button
      className={`icon-btn radio-btn ${radio.on ? 'on' : ''}`}
      onClick={onOpen}
      aria-label={radio.on ? `Radio accesa: ${radio.station.genre}. Apri la radio` : 'Apri la radio'}
    >
      {radio.on ? <Eq /> : <IconRadio />}
    </button>
  )
}

export default function Radio({ radio, onClose }) {
  const { station, status, on, play, stop, toggle } = radio
  const label = { loading: 'Mi collego…', playing: 'In diretta', paused: 'In pausa', error: 'Non riesco a collegarmi', off: '' }[status]

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="radio-title" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <section className="sheet radio-sheet">
        <header className="sheet-head">
          <h1 id="radio-title">Radio</h1>
          <button className="icon-btn" onClick={onClose} aria-label="Chiudi">
            <IconClose />
          </button>
        </header>

        <div className="sheet-scroll">
          <ul className="station-list">
            {STATIONS.map((s) => {
              const current = s.id === station.id && status !== 'off'
              return (
                <li key={s.id}>
                  <button
                    className={current ? 'current' : ''}
                    aria-pressed={current && on}
                    onClick={() => (current ? toggle() : play(s.id))}
                  >
                    <div>
                      <strong>{s.genre}</strong>
                      <small>{current ? `${label} · ${s.name}` : s.name}</small>
                    </div>
                    {current && on ? <Eq /> : <i className="go" aria-hidden="true">▶</i>}
                  </button>
                </li>
              )
            })}
          </ul>
          {status === 'error' && (
            <p className="small-note">
              Questa stazione ora non risponde: provane un'altra o riprova tra poco (serve internet).
            </p>
          )}
          <p className="small-note">
            La musica continua mentre cambi schermata. Sull'iPhone la controlli anche dal Centro di controllo.
            Usa internet: con i dati mobili un'ora di radio consuma circa 60–110 MB.
          </p>
        </div>

        <div className="footer-bar">
          {on ? (
            <button className="btn-primary" onClick={stop}>
              ■ Spegni la radio
            </button>
          ) : (
            <button className="btn-primary" onClick={() => play(station.id)}>
              ▶ Ascolta {station.genre}
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
