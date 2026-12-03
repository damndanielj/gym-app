// Schermata di attesa sopra l'area 3D, con la percentuale di download del modello.
import { useProgress } from '@react-three/drei'

export default function LoadingOverlay({ checking }) {
  // useProgress dice se three.js sta scaricando file e a che punto è
  const { active, progress } = useProgress()
  if (!checking && !active) return null

  return (
    <div className="loading" role="status">
      <div className="spinner" aria-hidden="true" />
      <p>{checking ? 'Preparo il personaggio…' : `Caricamento ${Math.round(progress)}%`}</p>
    </div>
  )
}
