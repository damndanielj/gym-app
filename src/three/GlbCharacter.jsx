// Personaggio caricato dal file GLB (public/models/character.glb).
// - lo porta ad altezza umana con i piedi a terra
// - muove lo scheletro con le pose di three/poses.js (come il manichino): in home un leggero "respiro",
//   negli esercizi il movimento dell'esercizio
// - solo se lo scheletro non è riconosciuto usa l'animazione "idle" contenuta nel file
// - se il modello ha parti con nomi riconosciuti, applica i colori scelti dall'utente
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, useAnimations } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { IDLE_ANIMATION_NAMES } from '../config/characterParts.js'
import { useHeroModelUrl } from '../config/heroes.js'
import { findPartId } from './findPart.js'
import { getPose, repProgress } from './poses.js'
import { findBones, captureRest, resetRest, applyPose } from './glbRig.js'
import { Dumbbell, Props } from './Mannequin.jsx'

const TARGET_HEIGHT = 1.8 // altezza finale in metri, uguale al manichino

// Porta "value" verso "target" con un movimento morbido (k = 0…1)
const ease = (value, target, k) => value + (target - value) * k

// Di quanto il centro del manubrio sta oltre l'osso della mano (che è al polso), in metri:
// così il manico finisce nel palmo e non dentro la mano
const GRIP = 0.085
const tmpA = new Vector3()

export default function GlbCharacter({
  colors,
  onPartsFound,
  exercise = 'idle',
  moving = false,
  tempo = 3,
  fixedP,
  muscle = 0,
  legendary = false,
}) {
  // useGLTF scarica e legge il file. Mentre carica, React mostra la schermata di attesa.
  const { scene, animations } = useGLTF(useHeroModelUrl())
  const group = useRef()
  const root = useRef()
  const aura = useRef()
  const hands = [useRef(), useRef()]

  // Preparazione del modello, fatta una volta sola:
  // per ogni mesh troviamo la parte e le diamo un materiale tutto suo (una copia),
  // così cambiare il colore della maglia non cambia anche i pantaloni.
  const { materialsByPart, scale, offset, rig } = useMemo(() => {
    const byPart = {}
    scene.traverse((obj) => {
      if (!obj.isMesh) return
      obj.frustumCulled = false // i modelli animati a volte "spariscono" ai bordi: così no
      // Le copie si creano UNA volta sola e si salvano sulla mesh (userData):
      // se questo codice viene rieseguito (React lo fa in sviluppo) riusa le stesse copie.
      if (!obj.userData.parts) {
        const list = Array.isArray(obj.material) ? obj.material : [obj.material]
        const parts = list.map((mat) => {
          const partId = findPartId(obj.name, mat?.name)
          return { partId, material: partId && mat ? mat.clone() : mat }
        })
        const mats = parts.map((p) => p.material)
        obj.material = Array.isArray(obj.material) ? mats : mats[0]
        obj.userData.parts = parts
      }
      for (const { partId, material } of obj.userData.parts) {
        if (partId) (byPart[partId] ||= []).push(material)
      }
    })

    // Scheletro: le ossa da muovere e la loro posa di riposo (fotografata una volta sola)
    const found = findBones(scene)
    if (found.ok && !scene.userData.rest) scene.userData.rest = captureRest(scene, found.bones)
    const rigInfo = found.ok ? { bones: found.bones, rest: scene.userData.rest } : null

    // Misuriamo il modello per scalarlo e appoggiarlo a terra, al centro
    const box = new Box3().setFromObject(scene, true)
    const size = box.getSize(new Vector3())
    const s = size.y > 0 ? TARGET_HEIGHT / size.y : 1
    const center = box.getCenter(new Vector3())
    return {
      materialsByPart: byPart,
      scale: s,
      offset: [-center.x * s, -box.min.y * s, -center.z * s],
      rig: rigInfo,
    }
  }, [scene])

  // Diciamo alla schermata quali parti sono state trovate (per avvisare se ne manca qualcuna)
  useEffect(() => {
    onPartsFound?.(Object.keys(materialsByPart))
  }, [materialsByPart, onPartsFound])

  // Ogni volta che cambiano i colori, li applichiamo ai materiali delle parti
  useEffect(() => {
    for (const [partId, mats] of Object.entries(materialsByPart)) {
      if (!colors?.[partId]) continue
      mats.forEach((m) => m.color?.set(colors[partId]))
    }
  }, [colors, materialsByPart])

  // Animazione idle del file: solo se lo scheletro non è riconosciuto (altrimenti pensiamo noi alle pose)
  const { actions, names } = useAnimations(animations, group)
  const exercising = !!rig
  useEffect(() => {
    const idle =
      names.find((n) => IDLE_ANIMATION_NAMES.some((k) => n.toLowerCase().includes(k))) ??
      (names.length === 1 ? names[0] : null)
    if (!idle || exercising) return
    if (rig) resetRest(rig.bones, rig.rest)
    const action = actions[idle]
    action.reset().fadeIn(0.3).play() // in loop per impostazione predefinita
    return () => action.stop()
  }, [actions, names, exercising, rig])

  // Esercizi: ogni fotogramma calcoliamo la posa e muoviamo lo scheletro
  const repTime = useRef(0)
  const current = useRef(null) // angoli attuali (ammorbiditi)
  const props = exercising ? getPose(exercise, 0).props : []

  useFrame(({ clock }, dt) => {
    if (aura.current) aura.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 4) * 0.03)
    const r = root.current
    if (!r) return
    if (!exercising) {
      // torna dritto (rotazione e spostamento del corpo a zero)
      const k = 1 - Math.exp(-dt * 8)
      r.rotation.x = ease(r.rotation.x, 0, k)
      r.position.y = ease(r.position.y, 0, k)
      r.position.z = ease(r.position.z, 0, k)
      current.current = null
      return
    }
    // in piedi (idle) il "respiro" va sempre, lento
    const isIdle = exercise === 'idle'
    if (moving || isIdle) repTime.current += Math.min(dt, 0.1)
    else repTime.current = 0
    const period = isIdle ? 4 : exercise === 'celebrate' ? 0.9 : tempo
    const target = getPose(exercise, fixedP ?? repProgress(repTime.current, period))
    if (!current.current) current.current = { ...target }
    const a = current.current
    const k = 1 - Math.exp(-dt * 12)
    for (const key of Object.keys(target)) {
      a[key] = typeof target[key] === 'number' ? ease(a[key], target[key], k) : target[key]
    }
    r.rotation.x = a.rx
    r.position.set(0, a.y, a.z)
    r.updateMatrixWorld(true)
    applyPose(scene, rig.bones, rig.rest, a)

    // manubri: seguono le mani, spostati nel palmo (oltre il polso, nella direzione avambraccio → mano)
    ;[
      [rig.bones.leftForeArm, rig.bones.leftHand],
      [rig.bones.rightForeArm, rig.bones.rightHand],
    ].forEach(([fore, hand], i) => {
      const g = hands[i].current
      if (!g) return
      hand.getWorldPosition(g.position)
      fore.getWorldPosition(tmpA)
      tmpA.subVectors(g.position, tmpA).normalize()
      g.position.addScaledVector(tmpA, GRIP)
      g.parent.worldToLocal(g.position)
      // il manubrio segue l'inclinazione e la rotazione del corpo
      g.rotation.set(a.rx, a.twist || 0, 0)
    })
  })

  // muscoli: il corpo si allarga un po' (busto, braccia, gambe) nelle forme più allenate
  const wide = 1 + muscle * 0.35

  return (
    <>
      <Props list={props} />
      {props.includes('dumbbells') &&
        hands.map((ref, i) => (
          <group key={i} ref={ref}>
            <Dumbbell />
          </group>
        ))}
      <group ref={root}>
        <group scale={[wide, 1, wide]}>
          <group position={offset} scale={scale}>
            {/* il gruppo con ref serve a useAnimations per animare il modello */}
            <group ref={group}>
              <primitive object={scene} />
            </group>
          </group>
        </group>
        {/* Forma leggendaria: aura verde neon attorno al corpo + luce verde */}
        {legendary && (
          <group ref={aura} position={[0, 0.95, 0]}>
            <mesh>
              <capsuleGeometry args={[0.42, 1.1, 8, 24]} />
              <meshBasicMaterial color="#3dff7f" transparent opacity={0.12} depthWrite={false} />
            </mesh>
            <pointLight color="#3dff7f" intensity={4} distance={3} />
          </group>
        )}
      </group>
    </>
  )
}
