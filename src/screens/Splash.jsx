// Schermata di caricamento all'apertura dell'app: logo, nome e barra che si riempie.
// "leaving" = sta sparendo (dissolvenza), poi App la toglie del tutto.

export default function Splash({ leaving }) {
  return (
    <div className={`splash ${leaving ? 'leaving' : ''}`} role="status" aria-label="Caricamento dell'app">
      {/* lo stesso logo dell'icona dell'app (public/icons/icon-192.png) */}
      <img className="splash-logo" src={`${import.meta.env.BASE_URL}icons/icon-192.png`} alt="" />
      <h1>
        Momen<span>tum</span>
      </h1>
      <div className="load-bar" aria-hidden="true">
        <span />
      </div>
      <p className="small-note">Sveglio il tuo eroe…</p>
    </div>
  )
}
