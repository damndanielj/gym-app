// Schermata "Il mio personaggio": anteprima 3D + pannello colori + Reset.
import { useState } from 'react'
import CharacterViewer from '../three/CharacterViewer.jsx'
import Mannequin from '../three/Mannequin.jsx'
import ColorPanel from './ColorPanel.jsx'
import useSavedColors from '../hooks/useSavedColors.js'

export default function MyCharacter() {
  const { colors, setColor, reset } = useSavedColors()

  // Il reset chiede conferma con un secondo tocco, per evitare di perdere i colori per sbaglio
  const [confirmReset, setConfirmReset] = useState(false)
  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 3000) // dopo 3 secondi torna normale
      return
    }
    reset()
    setConfirmReset(false)
  }

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>Il mio personaggio</h1>
        <button className={`btn ${confirmReset ? 'danger' : ''}`} onClick={handleReset}>
          {confirmReset ? 'Sicuro? Tocca ancora' : 'Reset'}
        </button>
      </header>

      {/* Area 3D */}
      <section className="stage" aria-label="Anteprima 3D del personaggio">
        <CharacterViewer>
          <Mannequin colors={colors} />
        </CharacterViewer>
        <p className="hint">Trascina per ruotare · pizzica per lo zoom</p>
      </section>

      <ColorPanel colors={colors} onChange={setColor} />
    </div>
  )
}
