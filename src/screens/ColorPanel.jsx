// Pannello dei colori: scegli una parte, poi un colore della palette o uno libero.
import { useState } from 'react'
import { PALETTE, PARTS } from '../config/characterParts.js'

// Solo le parti che l'utente può modificare (la pelle è esclusa)
const EDITABLE = PARTS.filter((p) => p.editable)

export default function ColorPanel({ colors, onChange }) {
  const [selected, setSelected] = useState(EDITABLE[0].id)
  const part = EDITABLE.find((p) => p.id === selected)
  const current = colors[selected]

  return (
    <section className="panel" aria-label="Colori del personaggio">
      {/* 1. Scelta della parte: ogni pulsante mostra il colore attuale di quella parte */}
      <div className="parts" role="tablist" aria-label="Parte da colorare">
        {EDITABLE.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={p.id === selected}
            className="part-chip"
            onClick={() => setSelected(p.id)}
          >
            <span className="dot" style={{ background: colors[p.id] }} />
            {p.label}
          </button>
        ))}
      </div>

      {/* 2. Palette di 8 colori + selettore libero per la parte scelta */}
      <p className="panel-label">
        Colore {part.label.toLowerCase()} <span className="hex">{current}</span>
      </p>
      <div className="swatches">
        {PALETTE.map((color) => (
          <button
            key={color}
            className="swatch"
            style={{ background: color }}
            aria-label={`Colore ${color}`}
            aria-pressed={current === color}
            onClick={() => onChange(selected, color)}
          />
        ))}

        {/* Selettore libero: usa quello già incluso nel browser/telefono */}
        <label className="swatch custom" title="Scegli un colore qualsiasi">
          <span className="visually-hidden">Colore libero per {part.label}</span>
          <input type="color" value={current} onChange={(e) => onChange(selected, e.target.value)} />
        </label>
      </div>
    </section>
  )
}
