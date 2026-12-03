// Trova a quale parte del personaggio appartiene una mesh del modello GLB,
// guardando prima il nome del MATERIALE e poi quello della MESH.
// I nomi da cercare sono in src/config/characterParts.js.
import { PARTS } from '../config/characterParts.js'

// Restituisce l'id della parte (es. 'top') oppure null se non la riconosce.
export function findPartId(meshName = '', materialName = '') {
  // Prima il materiale (di solito è il nome più affidabile), poi la mesh
  for (const name of [materialName, meshName]) {
    const lower = name.toLowerCase()
    if (!lower) continue
    for (const part of PARTS) {
      if (part.names.some((n) => lower.includes(n.toLowerCase()))) return part.id
    }
  }
  return null
}
