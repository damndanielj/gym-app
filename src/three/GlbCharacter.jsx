// Personaggio caricato dal file GLB (public/models/character.glb).
// - riconosce le parti dal nome di materiale/mesh
// - applica i colori scelti dall'utente
// - lo porta ad altezza umana con i piedi a terra
// - riproduce in loop l'animazione "idle", se c'è
import { useEffect, useMemo, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { IDLE_ANIMATION_NAMES, MODEL_URL } from '../config/characterParts.js'
import { findPartId } from './findPart.js'

const TARGET_HEIGHT = 1.8 // altezza finale in metri, uguale al manichino

export default function GlbCharacter({ colors, onPartsFound }) {
  // useGLTF scarica e legge il file. Mentre carica, React mostra la schermata di attesa.
  const { scene, animations } = useGLTF(MODEL_URL)
  const group = useRef()

  // Preparazione del modello, fatta una volta sola:
  // per ogni mesh troviamo la parte e le diamo un materiale tutto suo (una copia),
  // così cambiare il colore della maglia non cambia anche i pantaloni.
  const { materialsByPart, scale, offset } = useMemo(() => {
    const byPart = {}
    scene.traverse((obj) => {
      if (!obj.isMesh) return
      // Le copie si creano UNA volta sola e si salvano sulla mesh (userData):
      // se questo codice viene rieseguito (React lo fa in sviluppo) riusa le stesse copie.
      if (!obj.userData.parts) {
        // Una mesh può avere uno o più materiali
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

    // Misuriamo il modello per scalarlo e appoggiarlo a terra, al centro
    const box = new Box3().setFromObject(scene)
    const size = box.getSize(new Vector3())
    const s = size.y > 0 ? TARGET_HEIGHT / size.y : 1
    const center = box.getCenter(new Vector3())
    return {
      materialsByPart: byPart,
      scale: s,
      offset: [-center.x * s, -box.min.y * s, -center.z * s],
    }
  }, [scene])

  // Diciamo alla schermata quali parti sono state trovate (per avvisare se ne manca qualcuna)
  useEffect(() => {
    onPartsFound?.(Object.keys(materialsByPart))
  }, [materialsByPart, onPartsFound])

  // Ogni volta che cambiano i colori, li applichiamo ai materiali delle parti
  useEffect(() => {
    for (const [partId, mats] of Object.entries(materialsByPart)) {
      if (!colors[partId]) continue
      mats.forEach((m) => m.color?.set(colors[partId]))
    }
  }, [colors, materialsByPart])

  // Animazione idle: cerchiamo una clip con "idle" (o simili) nel nome;
  // se il file ne contiene una sola, usiamo quella.
  const { actions, names } = useAnimations(animations, group)
  useEffect(() => {
    const idle =
      names.find((n) => IDLE_ANIMATION_NAMES.some((k) => n.toLowerCase().includes(k))) ??
      (names.length === 1 ? names[0] : null)
    if (!idle) return
    const action = actions[idle]
    action.reset().fadeIn(0.3).play() // in loop per impostazione predefinita
    return () => action.fadeOut(0.3)
  }, [actions, names])

  return (
    <group position={offset} scale={scale}>
      {/* il gruppo con ref serve a useAnimations per animare il modello */}
      <group ref={group}>
        <primitive object={scene} />
      </group>
    </group>
  )
}
