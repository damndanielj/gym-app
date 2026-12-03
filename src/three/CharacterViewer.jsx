// Il visualizzatore 3D: crea la scena (Canvas), le luci, l'ombra a terra
// e i controlli per ruotare il personaggio con il dito o il mouse.
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'

export default function CharacterViewer({ children }) {
  return (
    <Canvas
      // dpr: risoluzione massima 2× (oltre, sul telefono consuma batteria senza differenze visibili)
      dpr={[1, 2]}
      camera={{ position: [0, 1.2, 4], fov: 35 }}
      // niente ombre in tempo reale (costose): usiamo un'ombra morbida "finta" a terra
      shadows={false}
    >
      {/* Luce ambiente (cielo caldo / terra scura) + una luce principale e una di contorno */}
      <hemisphereLight args={['#fff1e0', '#3a2a20', 1.1]} />
      <directionalLight position={[2, 4, 3]} intensity={1.6} />
      <directionalLight position={[-3, 2, -2]} intensity={0.6} color="#ff9a5a" />

      {children}

      {/* Ombra morbida sotto i piedi: leggera, bassa risoluzione, va bene sul telefono */}
      <ContactShadows position={[0, 0, 0]} scale={3} blur={2.2} opacity={0.55} far={2} resolution={256} />

      {/* Rotazione con dito/mouse e zoom limitato, senza spostamento laterale */}
      <OrbitControls
        target={[0, 0.9, 0]}
        enablePan={false}
        enableDamping
        minDistance={2}
        maxDistance={5}
        // limiti di inclinazione: non si va sotto il pavimento né troppo dall'alto
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}
