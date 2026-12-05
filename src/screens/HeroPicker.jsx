// "Scegli il tuo eroe": le miniature degli eroi; tocchi e il personaggio 3D cambia in tutta l'app.
// Livello, forma e progressi restano gli stessi (sono tuoi, non dell'eroe).
import { HEROES } from '../config/heroes.js'
import { IconClose } from './Icons.jsx'

export default function HeroPicker({ current, onPick, onClose }) {
  const base = import.meta.env.BASE_URL
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="heroes-title" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <section className="sheet hero-sheet">
        <header className="sheet-head">
          <h1 id="heroes-title">Scegli il tuo eroe</h1>
          <button className="icon-btn" onClick={onClose} aria-label="Chiudi">
            <IconClose />
          </button>
        </header>
        <div className="sheet-scroll">
          <ul className="hero-grid">
            {HEROES.map((h) => (
              <li key={h.id}>
                <button className={h.id === current ? 'current' : ''} aria-pressed={h.id === current} onClick={() => onPick(h.id)}>
                  <img src={`${base}${h.image}`} alt="" />
                  <strong>{h.name}</strong>
                  <small>{h.id === current ? 'Il tuo eroe' : h.look}</small>
                </button>
              </li>
            ))}
          </ul>
          <p className="small-note">Livello, forma e progressi restano uguali: cambia solo l'aspetto.</p>
        </div>
      </section>
    </div>
  )
}
