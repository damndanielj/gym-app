// Schermata di caricamento all'apertura dell'app: logo, nome e barra che si riempie.
// "leaving" = sta sparendo (dissolvenza), poi App la toglie del tutto.
import { IconDumbbell } from './Icons.jsx'

export default function Splash({ leaving }) {
  return (
    <div className={`splash ${leaving ? 'leaving' : ''}`} role="status" aria-label="Caricamento dell'app">
      <div className="splash-logo" aria-hidden="true">
        <IconDumbbell />
      </div>
      <h1>
        Gym <span>App</span>
      </h1>
      <div className="load-bar" aria-hidden="true">
        <span />
      </div>
      <p className="small-note">Sveglio il tuo eroe…</p>
    </div>
  )
}
