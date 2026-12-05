// Il personaggio 3D pronto all'uso, uguale in tutte le schermate:
// - se esiste public/models/character.glb mostra quello (con schermata di attesa ed errori)
// - altrimenti mostra il manichino, che cambia forma in base allo stile scelto
import { Suspense, useCallback, useState } from 'react'
import CharacterViewer from './CharacterViewer.jsx'
import Mannequin from './Mannequin.jsx'
import GlbCharacter from './GlbCharacter.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import LoadingOverlay from '../screens/LoadingOverlay.jsx'
import useModelExists from '../hooks/useModelExists.js'
import { PARTS } from '../config/characterParts.js'
import { useHeroModelUrl } from '../config/heroes.js'

// exercise / moving / tempo: movimento dell'esercizio da mostrare (vedi three/poses.js)
// fixedP: posa ferma a un punto preciso del movimento (0…1), usato dal laboratorio pose
export default function Hero3D({
  colors,
  wardrobe,
  focus = 'full',
  faceZoom = false,
  muscle = 0,
  legendary = false,
  exercise = 'idle',
  moving = false,
  tempo = 3,
  fixedP,
  className = '',
  children,
}) {
  const modelStatus = useModelExists() // 'checking' | 'yes' | 'no'
  const modelUrl = useHeroModelUrl() // cambiando eroe, il personaggio 3D riparte da capo (key)
  const [loadError, setLoadError] = useState(false)
  const [missingParts, setMissingParts] = useState([])

  // Il modello GLB dice quali parti ha trovato: avvisiamo se manca una parte modificabile
  // Se il modello non ha NESSUNA parte riconosciuta è un personaggio "a colori fissi" (es. generato dall'AI):
  // va bene così, niente avviso.
  const handlePartsFound = useCallback((found) => {
    if (found.length === 0) return setMissingParts([])
    setMissingParts(PARTS.filter((p) => p.editable && !found.includes(p.id)).map((p) => p.label))
  }, [])

  const mannequin = (
    <Mannequin
      colors={colors}
      wardrobe={wardrobe}
      muscle={muscle}
      legendary={legendary}
      exercise={exercise}
      moving={moving}
      tempo={tempo}
      fixedP={fixedP}
    />
  )

  return (
    <section className={`stage ${className}`} aria-label="Personaggio 3D: trascina per ruotarlo">
      <CharacterViewer focus={focus} faceZoom={faceZoom}>
        {modelStatus === 'no' && mannequin}
        {modelStatus === 'yes' && (
          <ErrorBoundary key={modelUrl} fallback={mannequin} onError={() => setLoadError(true)}>
            <Suspense fallback={null}>
              <GlbCharacter
                colors={colors}
                onPartsFound={handlePartsFound}
                exercise={exercise}
                moving={moving}
                tempo={tempo}
                fixedP={fixedP}
                muscle={muscle}
                legendary={legendary}
              />
            </Suspense>
          </ErrorBoundary>
        )}
      </CharacterViewer>

      <LoadingOverlay checking={modelStatus === 'checking'} />

      {loadError && (
        <p className="notice" role="alert">
          Non sono riuscito a caricare il modello 3D. Ti mostro il manichino provvisorio.
        </p>
      )}
      {!loadError && missingParts.length > 0 && (
        <p className="notice">Nel modello non trovo: {missingParts.join(', ')}. Controlla i nomi in characterParts.js.</p>
      )}
      {children}
    </section>
  )
}
