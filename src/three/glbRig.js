// Muove lo scheletro di un modello GLB con le stesse pose del manichino (three/poses.js).
//
// Idea: per ogni osso (busto, cosce, stinchi, braccia, avambracci) calcoliamo in che direzione
// deve puntare e lo ruotiamo da solo, partendo dalla sua posa di riposo (la "A" del modello).
// Così funziona con qualunque scheletro "umano", senza animazioni già pronte.
import { Euler, Quaternion, Vector3 } from 'three'

// ⭐ Nomi delle ossa da cercare (in minuscolo, senza spazi/trattini/punti).
// Se un programma usa nomi diversi, aggiungili qui.
const BONE_NAMES = {
  spine: ['spine', 'spine01', 'spine02', 'spine1'], // si usa il primo dal bacino in su
  leftUpLeg: ['leftupleg', 'lthigh', 'leftthigh', 'upperlegl', 'thighl'],
  leftLeg: ['leftleg', 'lcalf', 'leftcalf', 'lowerlegl', 'calfl', 'shinl'],
  leftFoot: ['leftfoot', 'lfoot', 'footl'],
  rightUpLeg: ['rightupleg', 'rthigh', 'rightthigh', 'upperlegr', 'thighr'],
  rightLeg: ['rightleg', 'rcalf', 'rightcalf', 'lowerlegr', 'calfr', 'shinr'],
  rightFoot: ['rightfoot', 'rfoot', 'footr'],
  leftArm: ['leftarm', 'lupperarm', 'leftupperarm', 'upperarml'],
  leftForeArm: ['leftforearm', 'lforearm', 'lowerarml', 'forearml'],
  leftHand: ['lefthand', 'lhand', 'handl'],
  rightArm: ['rightarm', 'rupperarm', 'rightupperarm', 'upperarmr'],
  rightForeArm: ['rightforearm', 'rforearm', 'lowerarmr', 'forearmr'],
  rightHand: ['righthand', 'rhand', 'handr'],
}

const clean = (name) => name.toLowerCase().replace(/^mixamorig:?/, '').replace(/[\s_.:-]/g, '')

// Trova le ossa del modello. Restituisce null se manca qualcosa di importante.
export function findBones(scene) {
  const all = []
  scene.traverse((o) => o.isBone && all.push(o))
  const bones = {}
  for (const [role, names] of Object.entries(BONE_NAMES)) {
    // il primo osso (in ordine di gerarchia) il cui nome corrisponde
    bones[role] = all.find((b) => names.includes(clean(b.name))) || null
  }
  const missing = Object.entries(bones).filter(([, b]) => !b).map(([r]) => r)
  return { bones, missing, ok: missing.length === 0 }
}

const tmpQ = new Quaternion()
const tmpQ2 = new Quaternion()
const tmpV = new Vector3()
const tmpV2 = new Vector3()

// Posizione/rotazione di un oggetto rispetto alla scena del modello (non al mondo)
function sceneQuat(obj, scene, out) {
  obj.getWorldQuaternion(out)
  return out.premultiply(scene.getWorldQuaternion(tmpQ2).invert())
}
function scenePos(obj, scene, out) {
  obj.getWorldPosition(out)
  return scene.worldToLocal(out)
}

// Fotografa la posa di riposo (va chiamata col modello fermo, prima delle animazioni)
export function captureRest(scene, bones) {
  scene.updateMatrixWorld(true)
  const rest = {}
  for (const [role, bone] of Object.entries(bones)) {
    rest[role] = { local: bone.quaternion.clone(), world: sceneQuat(bone, scene, new Quaternion()) }
  }
  // direzione di braccia e avambracci a riposo (da un'articolazione alla successiva)
  const dir = (a, b) => scenePos(bones[b], scene, new Vector3()).sub(scenePos(bones[a], scene, new Vector3())).normalize()
  rest.dirs = {
    leftArm: dir('leftArm', 'leftForeArm'),
    leftForeArm: dir('leftForeArm', 'leftHand'),
    rightArm: dir('rightArm', 'rightForeArm'),
    rightForeArm: dir('rightForeArm', 'rightHand'),
  }
  return rest
}

// Rimette tutte le ossa controllate nella posa di riposo
export function resetRest(bones, rest) {
  for (const role of Object.keys(bones)) bones[role].quaternion.copy(rest[role].local)
}

// Ruota un osso finché, rispetto alla scena, ha la rotazione "targetScene"
function setSceneRotation(bone, targetScene, scene) {
  // rotazione locale = (rotazione del genitore)^-1 × rotazione voluta
  sceneQuat(bone.parent, scene, tmpQ).invert()
  bone.quaternion.copy(tmpQ.multiply(targetScene))
  bone.updateMatrixWorld(true)
}

const qX = (angle) => new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), angle)
const DOWN = new Vector3(0, -1, 0)

// Applica una posa (angoli "piatti" di getPose in poses.js, già ammorbiditi) allo scheletro.
// Nel modello (che guarda verso +Z) il lato sinistro sta verso +X: per questo sign = +1 a sinistra.
export function applyPose(scene, bones, rest, a) {
  // busto: inclinazione in avanti (X) e rotazione su se stesso (Y)
  const torso = new Quaternion().setFromEuler(new Euler(a.torso, a.twist || 0, 0))
  setSceneRotation(bones.spine, torso.clone().multiply(rest.spine.world), scene)

  for (const [side, sign, S] of [['left', 1, 'L'], ['right', -1, 'R']]) {
    // gambe: coscia (anca, più apertura laterale), stinco (anca + ginocchio), piede
    const hip = a[`hip${S}`]
    const open = sign * (a[`hipZ${S}`] || 0)
    const thigh = new Quaternion().setFromEuler(new Euler(hip, 0, open, 'ZYX'))
    const shin = new Quaternion().setFromEuler(new Euler(hip + a[`knee${S}`], 0, open, 'ZYX'))
    setSceneRotation(bones[`${side}UpLeg`], thigh.multiply(rest[`${side}UpLeg`].world.clone()), scene)
    setSceneRotation(bones[`${side}Leg`], shin.clone().multiply(rest[`${side}Leg`].world), scene)
    // piede: piatto a terra se in piedi (o sulle punte con "ankle"), altrimenti segue lo stinco
    const foot = (a.plantFeet ? new Quaternion() : shin).multiply(qX(a.ankle || 0))
    setSceneRotation(bones[`${side}Foot`], foot.multiply(rest[`${side}Foot`].world.clone()), scene)

    // braccia: direzione voluta = busto × spalla × (giù), avambraccio = busto × spalla × gomito × (giù)
    // z positivo apre il braccio verso l'esterno
    const sh = new Quaternion().setFromEuler(new Euler(a[`shX${S}`], 0, sign * a[`shZ${S}`]))
    const el = new Quaternion().setFromEuler(new Euler(a[`elX${S}`], 0, sign * a[`elZ${S}`]))
    const upper = tmpV.copy(DOWN).applyQuaternion(sh).applyQuaternion(torso)
    const lower = tmpV2.copy(DOWN).applyQuaternion(el).applyQuaternion(sh).applyQuaternion(torso)

    // ruotiamo l'osso dalla sua direzione a riposo (girata col busto) a quella voluta
    const armRest = rest.dirs[`${side}Arm`].clone().applyQuaternion(torso)
    const armDelta = new Quaternion().setFromUnitVectors(armRest, upper).multiply(torso)
    setSceneRotation(bones[`${side}Arm`], armDelta.clone().multiply(rest[`${side}Arm`].world), scene)

    const foreRest = rest.dirs[`${side}ForeArm`].clone().applyQuaternion(torso)
    const foreDelta = new Quaternion().setFromUnitVectors(foreRest, lower).multiply(torso)
    setSceneRotation(bones[`${side}ForeArm`], foreDelta.clone().multiply(rest[`${side}ForeArm`].world), scene)
    setSceneRotation(bones[`${side}Hand`], foreDelta.multiply(rest[`${side}Hand`].world.clone()), scene)
  }
}
