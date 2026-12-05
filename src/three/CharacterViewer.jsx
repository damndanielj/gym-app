// Il visualizzatore 3D: crea la scena (Canvas), le luci, l'ombra a terra
// e i controlli per ruotare il personaggio con il dito o il mouse.
//
// focus = dove guarda la telecamera (vedi FOCUS qui sotto). Quando cambia, la telecamera
//         ci arriva con un movimento morbido (es. in Personalizza: capelli → testa).
// faceZoom = true → avvicinandoti con lo zoom la telecamera sale verso il viso,
//            invece di finire sempre sulla pancia (usato nella Home).
import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import { Vector3 } from 'three'

// Inquadrature: punto guardato (target, in metri), distanza della telecamera
// e, se serve, da che direzione guardare (dir: x = lato, y = alto, z = davanti)
export const FOCUS = {
  exercise: { target: [0, 0.75, -0.15], distance: 4.2, dir: [0.8, 0.35, 0.7] },
  celebrate: { target: [0, 1.0, 0], distance: 4.4 },
  home: { target: [0, 1.0, 0], distance: 7.2 },
  full: { target: [0, 0.95, 0], distance: 3.8 },
  hair: { target: [0, 1.68, 0], distance: 1.5 },
  top: { target: [0, 1.3, 0], distance: 2.1 },
  pants: { target: [0, 0.62, 0], distance: 2.3 },
  shoes: { target: [0, 0.18, 0], distance: 1.5 },
  acc: { target: [0, 1.2, 0], distance: 2.6 },
}

// Limiti di zoom
const MIN_DISTANCE = 1.2
const MAX_DISTANCE = 8.5
// Altezza del viso (per faceZoom)
const FACE_Y = 1.62

const tmpTarget = new Vector3()
const tmpDir = new Vector3()
const tmpGoalDir = new Vector3()

// In home l'interfaccia (titolo, nuvoletta, scheda in basso) ha altezza fissa: su schermi bassi
// (es. Safari con le barre) allontaniamo la telecamera perché l'eroe stia nello spazio libero.
const homeDistance = (height) => FOCUS.home.distance * Math.min(1.45, Math.max(1, 780 / height))

// Muove la telecamera verso l'inquadratura scelta, con un'animazione morbida
function CameraRig({ focus, faceZoom }) {
  const controls = useThree((s) => s.controls)
  const camera = useThree((s) => s.camera)
  const height = useThree((s) => s.size.height)
  const goal = useRef(null)

  // a ogni cambio di inquadratura (o di altezza dello schermo) parte una nuova animazione
  useEffect(() => {
    const f = FOCUS[focus] || FOCUS.full
    goal.current = focus === 'home' ? { ...f, distance: homeDistance(height) } : f
  }, [focus, height])

  // se l'utente tocca lo schermo, l'animazione si ferma e comanda lui
  useEffect(() => {
    if (!controls) return
    const stop = () => (goal.current = null)
    controls.addEventListener('start', stop)
    return () => controls.removeEventListener('start', stop)
  }, [controls])

  useFrame((_, dt) => {
    if (!controls) return
    const base = focus === 'home' ? { ...FOCUS.home, distance: homeDistance(height) } : FOCUS[focus] || FOCUS.full

    if (goal.current) {
      // avvicinamento graduale (più è vicino, più rallenta)
      const k = 1 - Math.exp(-dt * 6)
      tmpTarget.set(...goal.current.target)
      tmpDir.copy(camera.position).sub(controls.target).normalize()
      // se l'inquadratura ha una direzione, la telecamera gira piano piano attorno al personaggio
      if (goal.current.dir) tmpDir.lerp(tmpGoalDir.set(...goal.current.dir).normalize(), k).normalize()
      controls.target.lerp(tmpTarget, k)
      const dist = camera.position.distanceTo(controls.target)
      const newDist = dist + (goal.current.distance - dist) * k
      camera.position.copy(controls.target).addScaledVector(tmpDir, newDist)
      const turned = !goal.current.dir || tmpDir.distanceTo(tmpGoalDir) < 0.003
      if (turned && controls.target.distanceTo(tmpTarget) < 0.002 && Math.abs(newDist - goal.current.distance) < 0.005) {
        goal.current = null
      }
    } else if (faceZoom) {
      // zoom verso il viso: più sei vicino, più il punto guardato sale verso la faccia
      const dist = camera.position.distanceTo(controls.target)
      const t = Math.min(1, Math.max(0, (base.distance - dist) / (base.distance - MIN_DISTANCE)))
      const wantY = base.target[1] + (FACE_Y - base.target[1]) * t
      const dy = wantY - controls.target.y
      if (Math.abs(dy) > 0.0005) {
        controls.target.y += dy
        camera.position.y += dy // sposta anche la telecamera: l'angolo resta uguale
      }
    }
    controls.update()
  })
  return null
}

export default function CharacterViewer({ focus = 'full', faceZoom = false, children }) {
  const start = FOCUS[focus] || FOCUS.full
  // posizione iniziale della telecamera: davanti, oppure dalla direzione dell'inquadratura
  const d = new Vector3(...(start.dir || [0, 0.026, 1])).normalize().multiplyScalar(start.distance)
  const camPos = [start.target[0] + d.x, start.target[1] + d.y, start.target[2] + d.z]
  return (
    <Canvas
      // dpr: risoluzione massima 2× (oltre, sul telefono consuma batteria senza differenze visibili)
      dpr={[1, 2]}
      camera={{ position: camPos, fov: 35 }}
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

      {/* Rotazione con dito/mouse e zoom limitato, senza spostamento laterale.
          makeDefault: così CameraRig può muovere questi controlli */}
      <OrbitControls
        makeDefault
        target={start.target}
        enablePan={false}
        enableDamping
        minDistance={MIN_DISTANCE}
        maxDistance={MAX_DISTANCE}
        // limiti di inclinazione: non si va sotto il pavimento né troppo dall'alto
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 1.9}
      />
      <CameraRig focus={focus} faceZoom={faceZoom} />
    </Canvas>
  )
}
