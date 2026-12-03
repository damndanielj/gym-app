// Schermata "Il mio personaggio": anteprima 3D + pannello colori + Reset.
import { Suspense, useCallback, useState } from 'react'
import CharacterViewer from '../three/CharacterViewer.jsx'
import Mannequin from '../three/Mannequin.jsx'
import GlbCharacter from '../three/GlbCharacter.jsx'
import ErrorBoundary from '../three/ErrorBoundary.jsx'
import ColorPanel from './ColorPanel.jsx'
import LoadingOverlay from './LoadingOverlay.jsx'
import useSavedColors from '../hooks/useSavedColors.js'
import useModelExists from '../hooks/useModelExists.js'
import { PARTS } from '../config/characterParts.js'

export default function MyCharacter() {
  const { colors, setColor, reset } = useSavedColors()
  const modelStatus = useModelExists() // 'checking' | 'yes' | 'no'
  const [loadError, setLoadError] = useState(false)
  const [missingParts, setMissingParts] = useState([])

  // Il modello GLB ci dice quali parti ha trovato: segnaliamo quelle modificabili che mancano
  // (utile quando si prova un nuovo modello di Tripo o Meshy con nomi diversi)
  const handlePartsFound = useCallback((found) => {
    setMissingParts(PARTS.filter((p) => p.editable && !found.includes(p.id)).map((p) => p.label))
  }, [])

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

  const mannequin = <Mannequin colors={colors} />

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
          {modelStatus === 'no' && mannequin}
          {modelStatus === 'yes' && (
            // Se il GLB dà errore → manichino + messaggio. Mentre carica → schermata di attesa.
            <ErrorBoundary fallback={mannequin} onError={() => setLoadError(true)}>
              <Suspense fallback={null}>
                <GlbCharacter colors={colors} onPartsFound={handlePartsFound} />
              </Suspense>
            </ErrorBoundary>
          )}
        </CharacterViewer>

        <LoadingOverlay checking={modelStatus === 'checking'} />

        {loadError && (
          <p className="notice error" role="alert">
            Non sono riuscito a caricare il modello 3D. Ti mostro il manichino provvisorio.
          </p>
        )}
        {!loadError && missingParts.length > 0 && (
          <p className="notice">Nel modello non trovo: {missingParts.join(', ')}. Controlla i nomi in characterParts.js.</p>
        )}

        <p className="hint">Trascina per ruotare · pizzica per lo zoom</p>
      </section>

      <ColorPanel colors={colors} onChange={setColor} />
    </div>
  )
}
