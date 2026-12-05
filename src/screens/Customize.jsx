// PERSONALIZZA: in alto il personaggio 3D, sotto un pannello con
// 1) la sezione (capelli, maglia, pantaloni, scarpe, accessori)
// 2) lo stile (es. rasta, canotta, costume…)
// 3) il colore (palette + selettore libero)
// Il pannello scorre se il contenuto è lungo; il pulsante "Salva" resta fisso in basso.
import { useState } from 'react'
import Hero3D from '../three/Hero3D.jsx'
import { IconClose, IconPlus } from './Icons.jsx'
import { WARDROBE } from '../config/wardrobe.js'
import { PALETTE } from '../config/characterParts.js'

export default function Customize({ colors, wardrobe, body, onColor, onWardrobe, onReset, onDone }) {
  const [sectionId, setSectionId] = useState(WARDROBE[0].id)
  const section = WARDROBE.find((s) => s.id === sectionId)
  const currentColor = colors[section.colorPart]

  // Scelta dello stile: una sola opzione, oppure più di una per gli accessori
  const isOn = (optId) => (section.multi ? wardrobe[section.id].includes(optId) : wardrobe[section.id] === optId)
  const pickStyle = (optId) => {
    if (section.multi) {
      const list = wardrobe[section.id]
      const next = list.includes(optId) ? list.filter((x) => x !== optId) : [...list, optId]
      onWardrobe({ ...wardrobe, [section.id]: next })
    } else {
      onWardrobe({ ...wardrobe, [section.id]: optId })
    }
  }
  const currentLabel = section.multi
    ? `${wardrobe[section.id].length} attivi`
    : section.options.find((o) => o.id === wardrobe[section.id])?.label

  // Il colore va alla parte della sezione (e, per gli accessori, anche alla cintura)
  const pickColor = (hex) => {
    onColor(section.colorPart, hex)
    for (const extra of section.alsoColor || []) onColor(extra, hex)
  }

  // "Ripristina" chiede conferma con un secondo tocco
  const [confirmReset, setConfirmReset] = useState(false)
  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 3000)
      return
    }
    onReset()
    setConfirmReset(false)
  }

  return (
    <main className="sheet-screen">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onDone} aria-label="Chiudi e torna alla home">
          <IconClose />
        </button>
        <h1>Personalizza</h1>
        <button className="pill" onClick={handleReset}>
          {confirmReset ? 'Sicuro? Tocca ancora' : 'Ripristina'}
        </button>
      </header>

      {/* la telecamera inquadra la parte che stai modificando (testa, busto, gambe, piedi…) */}
      <Hero3D colors={colors} wardrobe={wardrobe} focus={sectionId} muscle={body.muscle} legendary={body.legendary} />

      <section className="sheet" aria-label="Personalizzazione">
        <div className="grabber" aria-hidden="true" />

        {/* Sezioni: scorrono in orizzontale */}
        <div className="cats" role="tablist" aria-label="Parte del personaggio">
          {WARDROBE.map((s) => (
            <button
              key={s.id}
              role="tab"
              className="chip"
              aria-selected={s.id === sectionId}
              onClick={() => setSectionId(s.id)}
            >
              <span className="dot" style={{ background: colors[s.colorPart] }} />
              {s.label}
            </button>
          ))}
        </div>

        {/* Contenuto che scorre */}
        <div className="sheet-scroll" role="tabpanel" aria-label={section.label}>
          <div>
            <div className="row-title">
              <span className="label">{section.title}</span>
              <strong>{currentLabel}</strong>
            </div>
            <div className="tiles">
              {section.options.map((o) => (
                <button key={o.id} className="tile" aria-pressed={isOn(o.id)} onClick={() => pickStyle(o.id)}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="row-title">
              <span className="label">Colore</span>
              <span className="hex">{currentColor.toUpperCase()}</span>
            </div>
            <div className="swatches">
              {PALETTE.map((hex) => (
                <button
                  key={hex}
                  className="swatch"
                  style={{ background: hex }}
                  aria-label={`Colore ${hex}`}
                  aria-pressed={currentColor.toLowerCase() === hex}
                  onClick={() => pickColor(hex)}
                />
              ))}
              {/* selettore libero: usa quello del telefono */}
              <label className="swatch custom" title="Scegli un colore qualsiasi">
                <IconPlus />
                <span className="visually-hidden">Colore libero per {section.label}</span>
                <input type="color" value={currentColor} onChange={(e) => pickColor(e.target.value)} />
              </label>
            </div>
          </div>

          <p className="small-note">Le scelte si salvano da sole sul telefono.</p>
        </div>

        {/* Pulsante fisso: non scorre via */}
        <div className="footer-bar">
          <button className="btn-primary" onClick={onDone}>
            Salva il mio eroe
          </button>
        </div>
      </section>
    </main>
  )
}
