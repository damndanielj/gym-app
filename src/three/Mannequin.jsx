// Manichino provvisorio: usato finché non esiste public/models/character.glb.
// È fatto solo di capsule, sfere e cilindri, ma ha le stesse parti del modello finale
// (hair, top, pants, sash, wristbands, shoes, skin), così i colori si provano già adesso.
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

// Un pezzo del manichino: una mesh con il colore della sua parte.
// "part" è il nome della parte, usato anche come nome della mesh.
function Piece({ part, colors, children, ...props }) {
  return (
    <mesh name={part} castShadow {...props}>
      {children}
      <meshStandardMaterial color={colors[part]} roughness={0.7} />
    </mesh>
  )
}

export default function Mannequin({ colors }) {
  const body = useRef()

  // "Respiro" finto: il busto si muove di pochissimo, ogni fotogramma.
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (body.current) body.current.scale.y = 1 + Math.sin(t * 1.8) * 0.008
  })

  // Le misure sono in metri: il manichino è alto circa 1,8 m e appoggia i piedi a y = 0.
  return (
    <group>
      {/* --- Gambe e bacino (pants) --- */}
      {[-0.1, 0.1].map((x) => (
        <Piece key={`leg${x}`} part="pants" colors={colors} position={[x, 0.5, 0]}>
          <capsuleGeometry args={[0.075, 0.72, 6, 16]} />
        </Piece>
      ))}
      <Piece part="pants" colors={colors} position={[0, 0.93, 0]} scale={[1.35, 0.8, 0.95]}>
        <sphereGeometry args={[0.13, 24, 16]} />
      </Piece>

      {/* --- Scarpe (shoes) --- */}
      {[-0.1, 0.1].map((x) => (
        <Piece key={`shoe${x}`} part="shoes" colors={colors} position={[x, 0.05, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.055, 0.14, 6, 12]} />
        </Piece>
      ))}

      {/* --- Busto, cintura, braccia, testa: si muovono insieme col "respiro" --- */}
      <group ref={body} position={[0, 0.98, 0]}>
        {/* Busto (top) */}
        <Piece part="top" colors={colors} position={[0, 0.27, 0]} scale={[1.25, 1, 0.75]}>
          <capsuleGeometry args={[0.15, 0.3, 8, 20]} />
        </Piece>

        {/* Cintura (sash): un anello attorno alla vita */}
        <Piece part="sash" colors={colors} position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.25, 0.78, 1]}>
          <torusGeometry args={[0.15, 0.03, 10, 32]} />
        </Piece>

        {/* Braccia: spalla e manica (top), avambraccio e mano (skin), polsino (wristbands) */}
        {[-1, 1].map((side) => (
          <group key={`arm${side}`} position={[side * 0.25, 0.43, 0]} rotation={[0, 0, side * 0.12]}>
            <Piece part="top" colors={colors} position={[0, -0.12, 0]}>
              <capsuleGeometry args={[0.058, 0.16, 6, 14]} />
            </Piece>
            <Piece part="skin" colors={colors} position={[0, -0.38, 0]}>
              <capsuleGeometry args={[0.048, 0.22, 6, 14]} />
            </Piece>
            <Piece part="wristbands" colors={colors} position={[0, -0.47, 0]}>
              <cylinderGeometry args={[0.058, 0.058, 0.06, 16]} />
            </Piece>
            <Piece part="skin" colors={colors} position={[0, -0.56, 0]}>
              <sphereGeometry args={[0.055, 16, 12]} />
            </Piece>
          </group>
        ))}

        {/* Collo e testa (skin) */}
        <Piece part="skin" colors={colors} position={[0, 0.6, 0]}>
          <capsuleGeometry args={[0.05, 0.06, 6, 12]} />
        </Piece>
        <Piece part="skin" colors={colors} position={[0, 0.76, 0]} scale={[0.9, 1.05, 0.95]}>
          <sphereGeometry args={[0.13, 28, 20]} />
        </Piece>

        {/* Capelli (hair): una calotta sulla testa + qualche ciuffo a sfera */}
        <Piece part="hair" colors={colors} position={[0, 0.8, -0.015]} scale={[0.95, 0.85, 0.98]}>
          <sphereGeometry args={[0.135, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        </Piece>
        {[
          [-0.07, 0.9, -0.02],
          [0.07, 0.9, -0.02],
          [0, 0.93, -0.05],
          [0, 0.86, -0.11],
        ].map((pos, i) => (
          <Piece key={`tuft${i}`} part="hair" colors={colors} position={pos}>
            <sphereGeometry args={[0.055, 14, 10]} />
          </Piece>
        ))}
      </group>
    </group>
  )
}
