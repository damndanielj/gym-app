// ⭐ Movimenti 3D degli esercizi (per il manichino).
// Ogni esercizio è una funzione che riceve p = avanzamento della ripetizione
// (0 = posizione di partenza, 1 = massima contrazione) e restituisce gli angoli delle articolazioni,
// in radianti. Il manichino li raggiunge con un movimento morbido.
//
//   root     → tutto il corpo: rx = rotazione (sdraiato = -90°), y/z = spostamento in metri
//   torso    → inclinazione in avanti del busto (positivo = in avanti)
//   hip/knee → anca e ginocchio (anca negativa = coscia in avanti; ginocchio positivo = piegato)
//   shoulder, elbow → { x: avanti/indietro, z: apertura laterale } (z viene specchiato per il lato sinistro)
//   props    → attrezzi da mostrare: 'dumbbells' (manubri), 'bench' (panca), 'seat' (panca con schienale), 'mat' (tappetino)

const PI = Math.PI

// Lunghezze delle gambe del manichino (coscia e stinco), in metri
export const THIGH = 0.43
export const SHIN = 0.43

// Posa "a riposo": in piedi, braccia lungo i fianchi
const base = () => ({
  root: { rx: 0, y: 0, z: 0 },
  torso: 0,
  hip: 0,
  knee: 0,
  shoulder: { x: 0, z: 0.12 },
  elbow: { x: 0, z: 0 },
  props: [],
  plantFeet: true, // in piedi: il corpo si abbassa da solo per tenere i piedi a terra
})

export const POSES = {
  // In piedi: con p che va e viene il busto "respira" e le braccia si muovono appena
  idle: (p) => ({ ...base(), torso: 0.025 * p, shoulder: { x: 0.02 * p, z: 0.12 + 0.04 * p } }),

  // Panca piana: sdraiato sulla panca, spinge i manubri verso l'alto
  'panca-piana': (p) => ({
    ...base(),
    plantFeet: false,
    root: { rx: -PI / 2, y: 0.62, z: 0.9 },
    hip: 0.5,
    knee: PI / 2 - 0.5,
    shoulder: { x: (-PI / 2) * p, z: 1.0 * (1 - p) },
    elbow: { x: (-PI / 2) * (1 - p), z: 0 },
    props: ['dumbbells', 'bench'],
  }),

  // Squat: fianchi indietro e in basso, busto un po' inclinato, manubri lungo i fianchi
  squat: (p) => ({
    ...base(),
    torso: 0.5 * p,
    hip: -1.4 * p,
    knee: 2.2 * p,
    shoulder: { x: -0.5 * p, z: 0.15 },
    props: ['dumbbells'],
  }),

  // Rematore: busto inclinato in avanti, tira i manubri verso i fianchi
  rematore: (p) => ({
    ...base(),
    torso: 1.0,
    hip: -0.35,
    knee: 0.55,
    shoulder: { x: -1.0 + 1.5 * p, z: 0.1 },
    elbow: { x: -1.5 * p, z: 0 },
    props: ['dumbbells'],
  }),

  // Lento avanti: seduto, spinge i manubri sopra la testa
  'lento-avanti': (p) => ({
    ...base(),
    hip: -PI / 2,
    knee: PI / 2,
    shoulder: { x: 0, z: 1.45 + 1.55 * p },
    elbow: { x: 0, z: 1.6 * (1 - p) },
    props: ['dumbbells', 'seat'],
  }),

  // Crunch: sdraiato a terra, ginocchia piegate, mani dietro la testa, solleva le spalle
  crunch: (p) => ({
    ...base(),
    plantFeet: false,
    root: { rx: -PI / 2, y: 0.12, z: 0.9 },
    torso: 0.55 * p,
    hip: -1.0,
    knee: 2.0,
    shoulder: { x: -0.3, z: 2.5 },
    elbow: { x: 0, z: 2.0 },
    props: ['mat'],
  }),

  // Festa di fine routine: braccia in alto a V e piccoli saltelli
  celebrate: (p) => ({
    ...base(),
    root: { rx: 0, y: 0.06 * p, z: 0 },
    plantFeet: false,
    shoulder: { x: 0, z: 2.5 + 0.15 * p },
    elbow: { x: 0, z: 0.2 * (1 - p) },
  }),
}

// Calcola la posa di un esercizio all'avanzamento p (0…1).
// Per le pose in piedi sposta il corpo in modo che i piedi restino fermi a terra.
export function getPose(id, p) {
  const pose = (POSES[id] || POSES.idle)(p)
  if (pose.plantFeet) {
    const a1 = pose.hip // angolo della coscia
    const a2 = pose.hip + pose.knee // angolo dello stinco
    // dove finirebbe la caviglia rispetto all'anca…
    const ankleY = -THIGH * Math.cos(a1) - SHIN * Math.cos(a2)
    const ankleZ = -THIGH * Math.sin(a1) - SHIN * Math.sin(a2)
    // …e di quanto spostare il corpo per riportarla al suo posto (gambe dritte = -0,86 m)
    pose.root = { ...pose.root, y: pose.root.y - (THIGH + SHIN) - ankleY, z: pose.root.z - ankleZ }
  }
  return pose
}

// Avanzamento di una ripetizione nel tempo: 0 → 1 → 0, morbido (come un'altalena)
export const repProgress = (seconds, period) => (1 - Math.cos((2 * PI * seconds) / period)) / 2
