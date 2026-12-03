// Schermata "Il mio personaggio".
import CharacterViewer from '../three/CharacterViewer.jsx'
import Mannequin from '../three/Mannequin.jsx'
import { DEFAULT_COLORS } from '../config/characterParts.js'

export default function MyCharacter() {
  return (
    <div className="screen">
      <header className="screen-head">
        <h1>Il mio personaggio</h1>
      </header>

      {/* Area 3D */}
      <section className="stage" aria-label="Anteprima 3D del personaggio">
        <CharacterViewer>
          <Mannequin colors={DEFAULT_COLORS} />
        </CharacterViewer>
        <p className="hint">Trascina per ruotare · pizzica per lo zoom</p>
      </section>
    </div>
  )
}
