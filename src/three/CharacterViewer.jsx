// Il visualizzatore 3D: crea la scena (Canvas), le luci, l'ombra a terra
// e i controlli per ruotare il personaggio con il dito o il mouse.
// view = 'full'  → personaggio intero, più lontano (home)
// view = 'close' → inquadratura più stretta (pannelli personalizza / esercizio)
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'

const VIEWS = {
  // lontana: il personaggio sta tra la nuvoletta e la scheda in basso
  full: { camera: [0, 1.0, 6.8], target: [0, 0.92, 0], min: 3.5, max: 8.5 },
  close: { camera: [0, 1.15, 3.6], target: [0, 0.95, 0], min: 1.8, max: 5 },
}

export default function CharacterViewer({ view = 'full', children }) {
  const v = VIEWS[view] || VIEWS.full
  return (
    <Canvas
      // dpr: risoluzione massima 2× (oltre, sul telefono consuma batteria senza differenze visibili)
      dpr={[1, 2]}
      camera={{ position: v.camera, fov: 35 }}
      // niente ombre in tempo reale (costose): usiamo un'ombra morbida "finta" a terra
      shadows={false}
    >
      {/* Luce ambiente + una luce principale e una di contorno verde (l'aura) */}
      <hemisphereLight args={['#ffffff', '#1d2a22', 1.1]} />
      <directionalLight position={[2, 4, 3]} intensity={1.7} />
      <directionalLight position={[-3, 2, -2]} intensity={0.8} color="#3dff7f" />

      {children}

      {/* Ombra morbida sotto i piedi: leggera, bassa risoluzione, va bene sul telefono */}
      <ContactShadows position={[0, 0, 0]} scale={3} blur={2.2} opacity={0.55} far={2} resolution={256} />

      {/* Rotazione con dito/mouse e zoom limitato, senza spostamento laterale */}
      <OrbitControls
        target={v.target}
        enablePan={false}
        enableDamping
        minDistance={v.min}
        maxDistance={v.max}
        // limiti di inclinazione: non si va sotto il pavimento né troppo dall'alto
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}
