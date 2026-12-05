// Manichino provvisorio: usato finché non esiste public/models/character.glb.
// È fatto di forme semplici (capsule, sfere, cilindri, coni) ma ha le stesse parti del modello finale
// (hair, top, pants, sash, wristbands, shoes, skin) e cambia forma in base allo stile scelto
// (capelli, maglia, pantaloni, scarpe, accessori: vedi config/wardrobe.js).
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DEFAULT_WARDROBE } from '../config/wardrobe.js'
import { getPose, repProgress, THIGH } from './poses.js'

// Un pezzo del manichino: una mesh col colore della sua parte.
// "part" è il nome della parte, usato anche come nome della mesh.
function Piece({ part, colors, opacity = 1, children, ...props }) {
  return (
    <mesh name={part} {...props}>
      {children}
      <meshStandardMaterial color={colors[part]} roughness={0.7} transparent={opacity < 1} opacity={opacity} />
    </mesh>
  )
}

// Un pezzo con un colore fisso (occhi, occhiali, cerniere…)
function Detail({ color, children, ...props }) {
  return (
    <mesh {...props}>
      {children}
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  )
}

const DEG = Math.PI / 180

// Un manubrio: barra + due dischi (si mette nella mano)
export function Dumbbell() {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <Detail color="#9aa3a0">
        <cylinderGeometry args={[0.015, 0.015, 0.28, 10]} />
      </Detail>
      {[-0.11, 0.11].map((y) => (
        <Detail key={y} color="#1b1f1d" position={[0, y, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.06, 18]} />
        </Detail>
      ))}
    </group>
  )
}

// Attrezzi fissi a terra (panca, panca con schienale, tappetino)
export function Props({ list }) {
  return (
    <>
      {list.includes('bench') && (
        <group>
          <Detail color="#26302b" position={[0, 0.44, -0.4]}>
            <boxGeometry args={[0.32, 0.08, 1.15]} />
          </Detail>
          {[-0.85, 0.05].map((z) => (
            <Detail key={z} color="#111" position={[0, 0.2, z]}>
              <boxGeometry args={[0.22, 0.4, 0.08]} />
            </Detail>
          ))}
        </group>
      )}
      {list.includes('seat') && (
        <group>
          <Detail color="#26302b" position={[0, 0.36, -0.48]}>
            <boxGeometry args={[0.4, 0.08, 0.42]} />
          </Detail>
          <Detail color="#26302b" position={[0, 0.85, -0.72]} rotation={[-0.08, 0, 0]}>
            <boxGeometry args={[0.36, 0.9, 0.07]} />
          </Detail>
          <Detail color="#111" position={[0, 0.16, -0.5]}>
            <boxGeometry args={[0.22, 0.32, 0.22]} />
          </Detail>
        </group>
      )}
      {list.includes('incline') && (
        <group>
          <Detail color="#26302b" position={[0, 0.4, -0.45]}>
            <boxGeometry args={[0.4, 0.08, 0.45]} />
          </Detail>
          <Detail color="#26302b" position={[0, 0.85, -0.9]} rotation={[-0.6, 0, 0]}>
            <boxGeometry args={[0.36, 1.0, 0.07]} />
          </Detail>
          <Detail color="#111" position={[0, 0.18, -0.55]}>
            <boxGeometry args={[0.22, 0.36, 0.3]} />
          </Detail>
        </group>
      )}
      {list.includes('wall') && (
        <Detail color="#2b3530" position={[0, 1.1, -0.62]}>
          <boxGeometry args={[1.6, 2.2, 0.1]} />
        </Detail>
      )}
      {list.includes('mat') && (
        <Detail color="#1d6b3c" position={[0, 0.005, -0.1]}>
          <boxGeometry args={[0.7, 0.01, 2.1]} />
        </Detail>
      )}
    </>
  )
}

// Porta "value" verso "target" con un movimento morbido (k = 0…1)
const ease = (value, target, k) => value + (target - value) * k

// muscle: -0.15 (magro) … 0.45 (molto muscoloso), vedi config/progress.js
// legendary: forma finale con aura verde neon
// exercise: id dell'esercizio da mimare (vedi three/poses.js), oppure 'idle' / 'celebrate'
// moving: true = ripete il movimento; false = resta fermo in posizione di partenza
// tempo: secondi per ripetizione
export default function Mannequin({
  colors,
  wardrobe = DEFAULT_WARDROBE,
  muscle = 0,
  legendary = false,
  exercise = 'idle',
  moving = false,
  tempo = 3,
  fixedP,
}) {
  const root = useRef()
  const body = useRef()
  const aura = useRef()
  // articolazioni: [sinistra, destra]
  const hips = [useRef(), useRef()]
  const knees = [useRef(), useRef()]
  const ankles = [useRef(), useRef()]
  const shoulders = [useRef(), useRef()]
  const elbows = [useRef(), useRef()]
  const repTime = useRef(0) // secondi di movimento accumulati
  const m = 1 + muscle // fattore di spessore dei muscoli
  const armOpen = Math.max(0, muscle) * 0.15 // con più muscoli le braccia stanno più larghe

  const props = getPose(exercise, 0).props

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime()
    // "Respiro" finto: il busto si muove di pochissimo
    if (body.current) body.current.scale.y = 1 + Math.sin(t * 1.8) * 0.008
    // l'aura "pulsa" leggermente
    if (aura.current) aura.current.scale.setScalar(1 + Math.sin(t * 4) * 0.03)

    // Avanzamento della ripetizione: si muove solo se moving, altrimenti torna alla partenza
    if (moving) repTime.current += Math.min(dt, 0.1)
    else repTime.current = 0
    const pose = getPose(exercise, fixedP ?? repProgress(repTime.current, exercise === 'celebrate' ? 0.9 : tempo))

    // movimento morbido verso la posa (anche quando si cambia esercizio)
    const k = 1 - Math.exp(-dt * 12)
    const r = root.current
    if (!r) return
    r.rotation.x = ease(r.rotation.x, pose.rx, k)
    r.position.y = ease(r.position.y, pose.y, k)
    r.position.z = ease(r.position.z, pose.z, k)
    body.current.rotation.x = ease(body.current.rotation.x, pose.torso, k)
    body.current.rotation.y = ease(body.current.rotation.y, pose.twist || 0, k)
    // i = 0 → gamba/braccio a destra del personaggio (x negativa), i = 1 → a sinistra (x positiva)
    ;[0, 1].forEach((i) => {
      const side = i === 0 ? -1 : 1
      const S = i === 0 ? 'R' : 'L'
      const hip = pose[`hip${S}`]
      const knee = pose[`knee${S}`]
      hips[i].current.rotation.x = ease(hips[i].current.rotation.x, hip, k)
      hips[i].current.rotation.z = ease(hips[i].current.rotation.z, side * (pose[`hipZ${S}`] || 0), k)
      knees[i].current.rotation.x = ease(knees[i].current.rotation.x, knee, k)
      // la caviglia compensa: il piede resta parallelo al pavimento (ankle = sulle punte)
      const foot = (pose.plantFeet ? -(hip + knee) : 0) + (pose.ankle || 0)
      ankles[i].current.rotation.x = ease(ankles[i].current.rotation.x, foot, k)
      const s = shoulders[i].current
      s.rotation.x = ease(s.rotation.x, pose[`shX${S}`], k)
      s.rotation.z = ease(s.rotation.z, side * (pose[`shZ${S}`] + armOpen), k)
      const e = elbows[i].current
      e.rotation.x = ease(e.rotation.x, pose[`elX${S}`], k)
      e.rotation.z = ease(e.rotation.z, side * pose[`elZ${S}`], k)
    })
  })

  const { hair, top, pants, shoes } = wardrobe
  const acc = wardrobe.acc || []
  const has = (a) => acc.includes(a)

  // Maglia: che pezzi copre
  const torsoPart = top === 'nessuna' ? 'skin' : 'top'
  const upperArmPart = ['canotta', 'gilet', 'nessuna'].includes(top) ? 'skin' : 'top'
  const forearmPart = ['gi', 'lunga', 'felpa', 'giubbotto', 'camicia'].includes(top) ? 'top' : 'skin'

  // Pantaloni: lunghi, corti o solo costume
  const legsPart = ['corti', 'costume'].includes(pants) ? 'skin' : 'pants'
  const legScale = pants === 'leggings' ? 0.88 : 1
  // Scarpe: a piedi nudi o infradito → piede color pelle
  const footPart = ['scalzo', 'infradito'].includes(shoes) ? 'skin' : 'shoes'

  // Capelli: quasi tutti hanno la "calotta" di base
  const withCap = !['afro', 'cresta'].includes(hair)

  // Misure in metri: alto circa 1,8 m, piedi a y = 0, faccia verso +Z
  return (
    <>
    <Props list={props} />
    <group ref={root}>
      {/* --- Gambe: anca → coscia → ginocchio → stinco → caviglia → piede --- */}
      {[-0.1, 0.1].map((x, i) => (
        <group key={`leg${x}`} ref={hips[i]} position={[x, 0.93, 0]}>
          <Piece part={legsPart} colors={colors} position={[0, -0.215, 0]} scale={[legScale * m, 1, legScale * m]}>
            <capsuleGeometry args={[0.075, 0.29, 6, 16]} />
          </Piece>
          {/* pantaloncini: solo la parte alta delle gambe */}
          {pants === 'corti' && (
            <Piece part="pants" colors={colors} position={[0, -0.18, 0]}>
              <capsuleGeometry args={[0.085, 0.22, 6, 16]} />
            </Piece>
          )}
          {/* tuta: riga bianca sul lato esterno */}
          {pants === 'tuta' && (
            <Detail color="#f2f2f2" position={[Math.sign(x) * 0.074, -0.215, 0]}>
              <boxGeometry args={[0.008, 0.4, 0.03]} />
            </Detail>
          )}
          <group ref={knees[i]} position={[0, -THIGH, 0]}>
            <Piece part={legsPart} colors={colors} position={[0, -0.2, 0]} scale={[legScale * m, 1, legScale * m]}>
              <capsuleGeometry args={[0.07, 0.27, 6, 16]} />
            </Piece>
            {pants === 'tuta' && (
              <Detail color="#f2f2f2" position={[Math.sign(x) * 0.07, -0.2, 0]}>
                <boxGeometry args={[0.008, 0.38, 0.03]} />
              </Detail>
            )}
            {/* caviglia: posizioni dei piedi misurate da qui (y = 0,07 m da terra) */}
            <group ref={ankles[i]} position={[0, -0.43, 0]}>
              <Piece part={footPart} colors={colors} position={[0, -0.02, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
                <capsuleGeometry args={[shoes === 'scalzo' ? 0.045 : 0.055, 0.14, 6, 12]} />
              </Piece>
              {shoes === 'stivali' && (
                <Piece part="shoes" colors={colors} position={[0, 0.09, 0]}>
                  <cylinderGeometry args={[0.085, 0.08, 0.24, 16]} />
                </Piece>
              )}
              {shoes === 'lotta' && (
                <Piece part="shoes" colors={colors} position={[0, 0.04, 0]}>
                  <cylinderGeometry args={[0.08, 0.075, 0.12, 16]} />
                </Piece>
              )}
              {shoes === 'infradito' && (
                <Piece part="shoes" colors={colors} position={[0, -0.062, 0.05]}>
                  <boxGeometry args={[0.1, 0.016, 0.26]} />
                </Piece>
              )}
              {shoes === 'running' && (
                <Detail color="#3dff7f" position={[0, -0.04, 0.05]}>
                  <boxGeometry args={[0.115, 0.02, 0.2]} />
                </Detail>
              )}
            </group>
          </group>
        </group>
      ))}
      {/* bacino: per il costume è più piccolo */}
      <Piece
        part="pants"
        colors={colors}
        position={[0, 0.93, 0]}
        scale={pants === 'costume' ? [1.32, 0.55, 0.92] : [1.35, 0.8, 0.95]}
      >
        <sphereGeometry args={[0.13, 24, 16]} />
      </Piece>

      {/* --- Busto, braccia, testa: si muovono insieme col "respiro" --- */}
      <group ref={body} position={[0, 0.98, 0]}>
        {/* Busto */}
        <Piece part={torsoPart} colors={colors} position={[0, 0.27, 0]} scale={[(top === 'canotta' ? 1.15 : 1.25) * (1 + muscle * 0.6), 1, 0.75 * (1 + muscle * 0.5)]}>
          <capsuleGeometry args={[0.15, 0.3, 8, 20]} />
        </Piece>
        {/* scollo a V del gi e apertura del gilet: si vede la pelle */}
        {top === 'gi' && (
          <Piece part="skin" colors={colors} position={[0, 0.47, 0.1]} rotation={[-0.25, 0, 45 * DEG]}>
            <boxGeometry args={[0.07, 0.07, 0.02]} />
          </Piece>
        )}
        {top === 'gilet' && (
          <Piece part="skin" colors={colors} position={[0, 0.3, 0.112]}>
            <boxGeometry args={[0.06, 0.42, 0.01]} />
          </Piece>
        )}
        {/* cappuccio della felpa e colletto di giubbotto/camicia */}
        {['felpa', 'giubbotto', 'camicia'].includes(top) && (
          <Piece
            part="top"
            colors={colors}
            position={top === 'felpa' ? [0, 0.55, -0.05] : [0, 0.56, 0]}
            rotation={[Math.PI / 2 + (top === 'felpa' ? 0.5 : 0), 0, 0]}
          >
            <torusGeometry args={[top === 'felpa' ? 0.09 : 0.065, top === 'felpa' ? 0.04 : 0.022, 10, 24]} />
          </Piece>
        )}
        {/* cerniera del giubbotto / bottoni della camicia */}
        {top === 'giubbotto' && (
          <Detail color="#0a0a0a" position={[0, 0.28, 0.113]}>
            <boxGeometry args={[0.012, 0.46, 0.01]} />
          </Detail>
        )}
        {top === 'camicia' &&
          [0.42, 0.32, 0.22, 0.12].map((y) => (
            <Detail key={`btn${y}`} color="#0a0a0a" position={[0, y, 0.113]}>
              <sphereGeometry args={[0.01, 8, 6]} />
            </Detail>
          ))}

        {/* Cintura */}
        {has('cintura') && (
          <Piece part="sash" colors={colors} position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.25, 0.78, 1]}>
            <torusGeometry args={[0.15, 0.03, 10, 32]} />
          </Piece>
        )}

        {/* Braccia: braccio, avambraccio, polsino, mano */}
        {[-1, 1].map((side, i) => (
          // spalla: la rotazione la decide la posa (useFrame qui sopra)
          <group key={`arm${side}`} ref={shoulders[i]} position={[side * 0.25 * (1 + muscle * 0.45), 0.43, 0]} rotation={[0, 0, side * (0.12 + armOpen)]}>
            <Piece part={upperArmPart} colors={colors} position={[0, -0.12, 0]} scale={[m * m, 1, m * m]}>
              <capsuleGeometry args={[0.058, 0.16, 6, 14]} />
            </Piece>
            {/* T-shirt: manica corta un po' più larga del braccio */}
            {top === 'tshirt' && (
              <Piece part="top" colors={colors} position={[0, -0.08, 0]}>
                <cylinderGeometry args={[0.068, 0.072, 0.14, 16]} />
              </Piece>
            )}
            {/* gomito → avambraccio, polsino, mano */}
            <group ref={elbows[i]} position={[0, -0.25, 0]}>
              <Piece part={forearmPart} colors={colors} position={[0, -0.13, 0]} scale={[m, 1, m]}>
                <capsuleGeometry args={[0.048, 0.22, 6, 14]} />
              </Piece>
              {has('polsini') && (
                <Piece part="wristbands" colors={colors} position={[0, -0.22, 0]}>
                  <cylinderGeometry args={[0.058, 0.058, 0.06, 16]} />
                </Piece>
              )}
              <Piece part={has('guanti') ? 'wristbands' : 'skin'} colors={colors} position={[0, -0.31, 0]}>
                <sphereGeometry args={[0.055, 16, 12]} />
              </Piece>
              {props.includes('dumbbells') && (
                <group position={[0, -0.32, 0]}>
                  <Dumbbell />
                </group>
              )}
            </group>
          </group>
        ))}

        {/* Collo e testa */}
        <Piece part="skin" colors={colors} position={[0, 0.6, 0]}>
          <capsuleGeometry args={[0.05, 0.06, 6, 12]} />
        </Piece>
        <Piece part="skin" colors={colors} position={[0, 0.76, 0]} scale={[0.9, 1.05, 0.95]}>
          <sphereGeometry args={[0.13, 28, 20]} />
        </Piece>

        {/* Faccia: occhi e sopracciglia (o occhiali) */}
        {has('occhiali') ? (
          <group position={[0, 0.775, 0.118]}>
            {[-1, 1].map((s) => (
              <Detail key={`lens${s}`} color="#0a0a0a" position={[s * 0.045, 0, 0]}>
                <boxGeometry args={[0.065, 0.04, 0.02]} />
              </Detail>
            ))}
            <Piece part="wristbands" colors={colors}>
              <boxGeometry args={[0.16, 0.008, 0.012]} />
            </Piece>
          </group>
        ) : (
          [-1, 1].map((s) => (
            <group key={`eye${s}`} position={[s * 0.043, 0.775, 0.112]}>
              <Detail color="#0a0a0a" scale={[0.8, 1.15, 0.5]}>
                <sphereGeometry args={[0.02, 12, 10]} />
              </Detail>
              <Detail color="#0a0a0a" position={[0, 0.035, 0.004]} rotation={[0, 0, s * -0.25]}>
                <boxGeometry args={[0.04, 0.009, 0.01]} />
              </Detail>
            </group>
          ))
        )}

        {/* Fascia in testa */}
        {has('fascia') && (
          <Piece part="wristbands" colors={colors} position={[0, 0.83, 0]} rotation={[Math.PI / 2 - 0.12, 0, 0]} scale={[0.92, 1, 1]}>
            <torusGeometry args={[0.122, 0.017, 8, 28]} />
          </Piece>
        )}

        {/* ---------- Capelli ---------- */}
        {withCap && (
          <Piece
            part="hair"
            colors={colors}
            opacity={hair === 'rasato' ? 0.45 : 1}
            position={[0, 0.8, -0.015]}
            scale={hair === 'rasato' ? [0.92, 0.8, 0.95] : [0.95, 0.85, 0.98]}
          >
            <sphereGeometry args={[0.135, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          </Piece>
        )}

        {hair === 'spinati' &&
          [
            [-0.09, 0.9, 0, 0, 0.6],
            [0.09, 0.9, 0, 0, -0.6],
            [0, 0.96, 0.01, 0, 0],
            [-0.05, 0.93, -0.07, -0.5, 0.3],
            [0.05, 0.93, -0.07, -0.5, -0.3],
            [0, 0.86, -0.12, -1.1, 0],
          ].map(([x, y, z, rx, rz], i) => (
            <Piece key={`spike${i}`} part="hair" colors={colors} position={[x, y, z]} rotation={[rx, 0, rz]}>
              <coneGeometry args={[0.05, 0.17, 8]} />
            </Piece>
          ))}

        {hair === 'lunghi' && (
          <>
            <Piece part="hair" colors={colors} position={[0, 0.63, -0.075]}>
              <boxGeometry args={[0.27, 0.36, 0.08]} />
            </Piece>
            {[-1, 1].map((s) => (
              <Piece key={`side${s}`} part="hair" colors={colors} position={[s * 0.125, 0.68, -0.01]}>
                <boxGeometry args={[0.05, 0.26, 0.13]} />
              </Piece>
            ))}
          </>
        )}

        {hair === 'rasta' &&
          [60, 95, 130, 165, 195, 230, 265, 300].map((a) => (
            <Piece
              key={`dread${a}`}
              part="hair"
              colors={colors}
              position={[Math.sin(a * DEG) * 0.125, 0.66, Math.cos(a * DEG) * 0.125]}
            >
              <cylinderGeometry args={[0.02, 0.016, 0.3, 8]} />
            </Piece>
          ))}

        {hair === 'frangia' && (
          <Piece part="hair" colors={colors} position={[0, 0.86, 0.095]} rotation={[-0.35, 0, 0]}>
            <boxGeometry args={[0.2, 0.06, 0.05]} />
          </Piece>
        )}

        {hair === 'cresta' && (
          <Piece part="hair" colors={colors} position={[0, 0.93, -0.02]}>
            <boxGeometry args={[0.035, 0.12, 0.26]} />
          </Piece>
        )}

        {hair === 'codino' && (
          <>
            <Piece part="hair" colors={colors} position={[0, 0.8, -0.155]}>
              <sphereGeometry args={[0.045, 14, 10]} />
            </Piece>
            <Piece part="hair" colors={colors} position={[0, 0.7, -0.17]} rotation={[0.25, 0, 0]}>
              <capsuleGeometry args={[0.03, 0.12, 6, 10]} />
            </Piece>
          </>
        )}

        {hair === 'afro' && (
          <Piece part="hair" colors={colors} position={[0, 0.88, -0.07]} scale={[1.05, 0.85, 0.85]}>
            <sphereGeometry args={[0.19, 24, 18]} />
          </Piece>
        )}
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
