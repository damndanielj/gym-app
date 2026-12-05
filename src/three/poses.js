// ⭐ Movimenti 3D degli esercizi (per il manichino e per l'eroe 3D).
// Ogni esercizio è una funzione che riceve p = avanzamento della ripetizione
// (0 = posizione di partenza, 1 = massima contrazione) e restituisce gli angoli delle articolazioni,
// in radianti. Il personaggio li raggiunge con un movimento morbido.
//
//   root     → tutto il corpo: rx = rotazione (sdraiato a pancia in su = -90°, in giù = +90°),
//              y/z = spostamento in metri
//   torso    → inclinazione in avanti del busto (positivo = in avanti); twist = rotazione del busto
//   hip/knee → anca e ginocchio (anca negativa = coscia in avanti; ginocchio positivo = piegato);
//              hipZ = gambe aperte di lato; ankle = punta dei piedi in giù (sulle punte)
//   shoulder, elbow → { x: avanti(-)/indietro(+), z: apertura laterale }
//   left / right → valori diversi per un lato (es. affondi): { hip, knee, hipZ, shoulder, elbow }
//                  "left" = sinistra del personaggio
//   props    → attrezzi: 'dumbbells' (manubri), 'bench' (panca), 'seat' (panca con schienale),
//              'incline' (panca inclinata), 'mat' (tappetino), 'wall' (muro)
//   hold     → true = esercizio statico (plank, sedia al muro): resta fermo nella posa p = 1

const PI = Math.PI

// Lunghezze delle gambe (coscia e stinco), in metri
export const THIGH = 0.43
export const SHIN = 0.43

// Posa "a riposo": in piedi, braccia lungo i fianchi
const base = () => ({
  root: { rx: 0, y: 0, z: 0 },
  torso: 0,
  twist: 0,
  hip: 0,
  hipZ: 0,
  knee: 0,
  ankle: 0,
  shoulder: { x: 0, z: 0.12 },
  elbow: { x: 0, z: 0 },
  props: [],
  plantFeet: true, // in piedi: il corpo si abbassa da solo per tenere i piedi a terra
})

// Pose di partenza riutilizzate da più esercizi
const lyingBench = { plantFeet: false, root: { rx: -PI / 2, y: 0.62, z: 0.9 }, hip: 0.5, knee: PI / 2 - 0.5 }
const lyingFloor = { plantFeet: false, root: { rx: -PI / 2, y: 0.12, z: 0.9 }, hip: -1.0, knee: 2.0 }
const seated = { hip: -PI / 2, knee: PI / 2 }
const sitFloor = { plantFeet: false, root: { rx: 0, y: -0.8, z: 0 }, hip: -2.2, knee: 1.7 }
// in appoggio sulle mani (piegamenti): t = inclinazione del corpo rispetto al pavimento
const plankHigh = (t) => ({
  plantFeet: false,
  root: { rx: PI / 2 - t, y: 0.06, z: -0.85 },
  shoulder: { x: -(PI / 2 - t), z: 0.2 },
  elbow: { x: 0, z: 0 },
})
// Braccia che restano con le mani ferme a terra mentre il corpo scende (piegamenti).
// Calcolo a due segmenti (braccio + avambraccio) nel piano laterale: y = alto, z = avanti.
const ARM = 0.27
const FOREARM = 0.33
const SHOULDER_FROM_FEET = 1.41
function handsOnFloor(t, tStart) {
  const rx = PI / 2 - t
  const sy = 0.06 + SHOULDER_FROM_FEET * Math.sin(t) // spalla
  const sz = SHOULDER_FROM_FEET * Math.cos(t)
  const hz = SHOULDER_FROM_FEET * Math.cos(tStart) // mano: sotto la spalla di partenza
  const dy = 0.03 - sy
  const dz = hz - sz
  const d = Math.min(ARM + FOREARM - 0.001, Math.hypot(dy, dz))
  const toHand = Math.atan2(-dz, -dy) // angolo della direzione spalla → mano (0 = giù)
  const atShoulder = Math.acos((ARM * ARM + d * d - FOREARM * FOREARM) / (2 * ARM * d))
  const bend = PI - Math.acos((ARM * ARM + FOREARM * FOREARM - d * d) / (2 * ARM * FOREARM))
  // gomiti indietro (verso i piedi), avambraccio in avanti verso la mano
  return { shoulder: { x: toHand + atShoulder - rx, z: 0.2 }, elbow: { x: -bend, z: 0 } }
}
const handsBehindHead = { shoulder: { x: -0.3, z: 2.5 }, elbow: { x: 0, z: 2.0 } }
const swing = (p) => p * 2 - 1 // 0…1 → -1…1 (per i movimenti alternati destra/sinistra)

export const POSES = {
  // In piedi: con p che va e viene il busto "respira" e le braccia si muovono appena
  idle: (p) => ({ ...base(), torso: 0.025 * p, shoulder: { x: 0.02 * p, z: 0.12 + 0.04 * p } }),

  // ---------------- PETTO ----------------
  'panca-piana': (p) => ({
    ...base(),
    ...lyingBench,
    shoulder: { x: (-PI / 2) * p, z: 1.0 * (1 - p) },
    elbow: { x: (-PI / 2) * (1 - p), z: 0 },
    props: ['dumbbells', 'bench'],
  }),
  'panca-inclinata': (p) => ({
    ...base(),
    ...seated,
    torso: -0.6,
    shoulder: { x: -0.3 - (PI / 2 - 0.3) * p, z: 1.0 * (1 - p) },
    elbow: { x: (-PI / 2) * (1 - p), z: 0 },
    props: ['dumbbells', 'incline'],
  }),
  croci: (p) => ({
    ...base(),
    ...lyingBench,
    shoulder: { x: -0.25 - 1.3 * p, z: 1.35 * (1 - p) },
    elbow: { x: -0.25, z: 0 },
    props: ['dumbbells', 'bench'],
  }),
  piegamenti: (p) => {
    const t = 0.5 - 0.26 * p // il corpo scende verso terra
    return { ...base(), ...plankHigh(t), ...handsOnFloor(t, 0.5), props: ['mat'] }
  },
  pullover: (p) => ({
    ...base(),
    ...lyingBench,
    shoulder: { x: -2.75 + 1.2 * p, z: 0.05 },
    elbow: { x: -0.25, z: 0 },
    props: ['dumbbells', 'bench'],
  }),
  'floor-press': (p) => ({
    ...base(),
    ...lyingFloor,
    shoulder: { x: (-PI / 2) * p, z: 1.0 * (1 - p) },
    elbow: { x: (-PI / 2) * (1 - p), z: 0 },
    props: ['dumbbells', 'mat'],
  }),

  // ---------------- GAMBE ----------------
  squat: (p) => ({
    ...base(),
    torso: 0.5 * p,
    hip: -1.4 * p,
    knee: 2.2 * p,
    shoulder: { x: -0.5 * p, z: 0.15 },
    props: ['dumbbells'],
  }),
  'squat-sumo': (p) => ({
    ...base(),
    torso: 0.35 * p,
    hipZ: 0.35,
    hip: -1.2 * p,
    knee: 2.0 * p,
    shoulder: { x: -0.35 * p, z: 0.04 },
    props: ['dumbbells'],
  }),
  affondi: (p) => ({
    ...base(),
    torso: 0.05,
    left: { hip: -0.35 - 0.95 * p, knee: 1.5 * p },
    right: { hip: 0.35 + 0.1 * p, knee: 1.45 * p },
    shoulder: { x: 0, z: 0.15 },
    props: ['dumbbells'],
  }),
  'stacco-rumeno': (p) => ({
    ...base(),
    torso: 1.25 * p,
    hip: -0.4 * p,
    knee: 0.3 * p,
    shoulder: { x: -1.3 * p, z: 0.12 },
    props: ['dumbbells'],
  }),
  'ponte-glutei': (p) => ({
    ...base(),
    ...lyingFloor,
    root: { rx: -PI / 2, y: 0.12 + 0.22 * p, z: 0.9 },
    torso: -0.55 * p,
    hip: -1.0 + 0.55 * p,
    knee: 2.0 - 0.25 * p,
    shoulder: { x: 0.1, z: 0.25 },
    props: ['mat'],
  }),
  polpacci: (p) => ({ ...base(), root: { rx: 0, y: 0.07 * p, z: 0 }, ankle: 0.6 * p, plantFeet: true, props: ['dumbbells'] }),
  'sedia-muro': () => ({
    ...base(),
    ...seated,
    shoulder: { x: -0.1, z: 0.3 },
    props: ['wall'],
    hold: true,
  }),
  'goblet-squat': (p) => ({
    ...base(),
    torso: 0.35 * p,
    hip: -1.4 * p,
    knee: 2.2 * p,
    shoulder: { x: -0.5, z: 0.05 },
    elbow: { x: -2.3, z: 0 },
    props: ['dumbbells'],
  }),

  // ---------------- SCHIENA ----------------
  rematore: (p) => ({
    ...base(),
    torso: 1.0,
    hip: -0.6,
    knee: 0.7,
    shoulder: { x: -1.0 + 1.5 * p, z: 0.1 },
    elbow: { x: -1.5 * p, z: 0 },
    props: ['dumbbells'],
  }),
  'rematore-un-braccio': (p) => ({
    ...base(),
    torso: 1.1,
    hip: -0.6,
    knee: 0.7,
    left: { shoulder: { x: -1.1 + 1.6 * p, z: 0.1 }, elbow: { x: -1.6 * p, z: 0 } },
    right: { shoulder: { x: -1.3, z: 0.15 }, elbow: { x: 0, z: 0 } },
    props: ['dumbbells'],
  }),
  superman: (p) => ({
    ...base(),
    plantFeet: false,
    root: { rx: PI / 2, y: 0.13, z: -0.9 },
    torso: -0.35 * p,
    hip: 0.3 * p,
    shoulder: { x: 0, z: 2.9 },
    props: ['mat'],
  }),
  'good-morning': (p) => ({ ...base(), torso: 1.15 * p, hip: -0.35 * p, knee: 0.3 * p, ...handsBehindHead }),
  stacco: (p) => ({
    ...base(),
    torso: 0.95 * p,
    hip: -0.75 * p,
    knee: 1.0 * p,
    shoulder: { x: -1.0 * p, z: 0.12 },
    props: ['dumbbells'],
  }),
  'alzate-posteriori': (p) => ({
    ...base(),
    torso: 1.1,
    hip: -0.6,
    knee: 0.7,
    shoulder: { x: -1.1, z: 0.1 + 1.3 * p },
    elbow: { x: -0.2, z: 0 },
    props: ['dumbbells'],
  }),

  // ---------------- SPALLE ----------------
  'lento-avanti': (p) => ({
    ...base(),
    ...seated,
    shoulder: { x: 0, z: 1.45 + 1.55 * p },
    elbow: { x: 0, z: 1.6 * (1 - p) },
    props: ['dumbbells', 'seat'],
  }),
  'alzate-laterali': (p) => ({
    ...base(),
    shoulder: { x: -0.1, z: 0.15 + 1.4 * p },
    elbow: { x: -0.15, z: 0 },
    props: ['dumbbells'],
  }),
  'alzate-frontali': (p) => ({ ...base(), shoulder: { x: -1.5 * p, z: 0.12 }, props: ['dumbbells'] }),
  'arnold-press': (p) => ({
    ...base(),
    ...seated,
    shoulder: { x: -1.1 * (1 - p), z: 0.3 + 2.65 * p },
    elbow: { x: -2.2 * (1 - p), z: 0 },
    props: ['dumbbells', 'seat'],
  }),
  'tirate-mento': (p) => ({
    ...base(),
    shoulder: { x: -0.25, z: 0.12 + 1.1 * p },
    elbow: { x: 0, z: -2.6 * p },
    props: ['dumbbells'],
  }),

  // ---------------- BRACCIA ----------------
  'curl-bicipiti': (p) => ({ ...base(), shoulder: { x: -0.05, z: 0.15 }, elbow: { x: -2.3 * p, z: 0 }, props: ['dumbbells'] }),
  'curl-martello': (p) => ({ ...base(), shoulder: { x: -0.05, z: 0.1 }, elbow: { x: -2.2 * p, z: 0 }, props: ['dumbbells'] }),
  'estensioni-tricipiti': (p) => ({
    ...base(),
    ...seated,
    shoulder: { x: -2.85, z: 0.1 },
    elbow: { x: -2.1 * (1 - p), z: 0 },
    props: ['dumbbells', 'seat'],
  }),
  kickback: (p) => ({
    ...base(),
    torso: 1.1,
    hip: -0.6,
    knee: 0.7,
    shoulder: { x: 0.35, z: 0.1 },
    elbow: { x: -1.45 * (1 - p), z: 0 },
    props: ['dumbbells'],
  }),
  'curl-concentrato': (p) => ({
    ...base(),
    ...seated,
    torso: 0.55,
    left: { shoulder: { x: -0.55, z: 0.05 }, elbow: { x: -2.1 * p, z: 0 } },
    right: { shoulder: { x: -0.4, z: 0.35 }, elbow: { x: -1.0, z: 0 } },
    props: ['dumbbells', 'seat'],
  }),

  // ---------------- ADDOME E CARDIO ----------------
  crunch: (p) => ({ ...base(), ...lyingFloor, torso: 0.55 * p, ...handsBehindHead, props: ['mat'] }),
  plank: () => {
    const t = 0.2
    return {
      ...base(),
      plantFeet: false,
      root: { rx: PI / 2 - t, y: 0.04, z: -0.85 },
      shoulder: { x: -(PI / 2 - t), z: 0.15 },
      elbow: { x: -1.45, z: 0 },
      props: ['mat'],
      hold: true,
    }
  },
  'sit-up': (p) => ({
    ...base(),
    ...lyingFloor,
    torso: 1.25 * p,
    shoulder: { x: -0.6 - 0.6 * p, z: 0.1 },
    props: ['mat'],
  }),
  'russian-twist': (p) => ({
    ...base(),
    ...sitFloor,
    torso: -0.5,
    twist: 0.7 * swing(p),
    shoulder: { x: -0.55, z: 0.05 },
    elbow: { x: -0.9, z: 0 },
    props: ['mat'],
  }),
  'leg-raises': (p) => ({
    ...base(),
    ...lyingFloor,
    hip: -1.5 * p,
    knee: 0.1,
    shoulder: { x: 0.05, z: 0.3 },
    props: ['mat'],
  }),
  'mountain-climber': (p) => ({
    ...base(),
    ...plankHigh(0.38),
    left: { hip: -0.1 - 1.0 * p, knee: 1.5 * p },
    right: { hip: -0.1 - 1.0 * (1 - p), knee: 1.5 * (1 - p) },
    props: ['mat'],
  }),
  'bicycle-crunch': (p) => ({
    ...base(),
    ...lyingFloor,
    torso: 0.5,
    twist: 0.5 * swing(p),
    left: { hip: -0.4 - 1.1 * p, knee: 0.3 + 1.4 * p },
    right: { hip: -0.4 - 1.1 * (1 - p), knee: 0.3 + 1.4 * (1 - p) },
    ...handsBehindHead,
    props: ['mat'],
  }),
  'jumping-jack': (p) => ({
    ...base(),
    root: { rx: 0, y: 0.05 * Math.sin(p * PI), z: 0 },
    hipZ: 0.28 * p,
    shoulder: { x: 0, z: 0.15 + 2.6 * p },
    plantFeet: false,
  }),
  'skip-sul-posto': (p) => ({
    ...base(),
    left: { hip: -1.5 * p, knee: 1.8 * p, shoulder: { x: 0.6 * swing(p), z: 0.12 }, elbow: { x: -1.4, z: 0 } },
    right: { hip: -1.5 * (1 - p), knee: 1.8 * (1 - p), shoulder: { x: -0.6 * swing(p), z: 0.12 }, elbow: { x: -1.4, z: 0 } },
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

// Valori di un lato (sinistra o destra), con quelli comuni dove il lato non dice niente
function sideOf(pose, which) {
  const s = pose[which] || {}
  return {
    hip: s.hip ?? pose.hip,
    hipZ: s.hipZ ?? pose.hipZ,
    knee: s.knee ?? pose.knee,
    shoulder: s.shoulder ?? pose.shoulder,
    elbow: s.elbow ?? pose.elbow,
  }
}

// Dove finisce la caviglia rispetto all'anca (in metri), con coscia e stinco
function ankleOf(leg) {
  const a1 = leg.hip
  const a2 = leg.hip + leg.knee
  const c = Math.cos(leg.hipZ)
  return { y: (-THIGH * Math.cos(a1) - SHIN * Math.cos(a2)) * c, z: -THIGH * Math.sin(a1) - SHIN * Math.sin(a2) }
}

// Calcola la posa di un esercizio all'avanzamento p (0…1), come elenco "piatto" di angoli:
// …L = lato sinistro del personaggio, …R = lato destro.
// Per le pose in piedi sposta il corpo in modo che il piede più basso resti a terra.
export function getPose(id, p) {
  const fn = POSES[id] || POSES.idle
  const pose = fn(p)
  const L = sideOf(pose, 'left')
  const R = sideOf(pose, 'right')
  let { rx, y, z } = pose.root
  if (pose.plantFeet) {
    const aL = ankleOf(L)
    const aR = ankleOf(R)
    const low = aL.y <= aR.y ? aL : aR // il piede più in basso è quello appoggiato
    y = y - (THIGH + SHIN) - low.y
    z = z - low.z
  }
  return {
    rx,
    y,
    z,
    torso: pose.torso,
    twist: pose.twist,
    ankle: pose.ankle,
    plantFeet: pose.plantFeet,
    props: pose.props,
    hold: !!pose.hold,
    hipL: L.hip,
    hipR: R.hip,
    hipZL: L.hipZ,
    hipZR: R.hipZ,
    kneeL: L.knee,
    kneeR: R.knee,
    shXL: L.shoulder.x,
    shZL: L.shoulder.z,
    shXR: R.shoulder.x,
    shZR: R.shoulder.z,
    elXL: L.elbow.x,
    elZL: L.elbow.z,
    elXR: R.elbow.x,
    elZR: R.elbow.z,
  }
}

// Avanzamento di una ripetizione nel tempo: 0 → 1 → 0, morbido (come un'altalena)
export const repProgress = (seconds, period) => (1 - Math.cos((2 * PI * seconds) / period)) / 2
