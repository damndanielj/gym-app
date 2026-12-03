// Hook che gestisce i colori del personaggio:
// - all'avvio li legge dalla memoria del browser (localStorage)
// - a ogni cambio li salva di nuovo, così restano anche dopo aver chiuso l'app
// - reset() torna ai colori di default
import { useEffect, useState } from 'react'
import { DEFAULT_COLORS, STORAGE_KEY } from '../config/characterParts.js'

// Accetta solo colori validi nel formato #rrggbb
const isHexColor = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)

// Legge i colori salvati. Se non ci sono, o sono rovinati, usa quelli di default.
function loadColors() {
  const colors = { ...DEFAULT_COLORS }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    for (const part of Object.keys(colors)) {
      if (isHexColor(saved[part])) colors[part] = saved[part]
    }
  } catch {
    // memoria non disponibile (es. navigazione privata) o dati non leggibili: teniamo i default
  }
  return colors
}

export default function useSavedColors() {
  // useState con una funzione: loadColors viene chiamata una volta sola, all'avvio
  const [colors, setColors] = useState(loadColors)

  // Ogni volta che "colors" cambia, lo salviamo
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(colors))
    } catch {
      // se il salvataggio non è possibile l'app continua a funzionare, solo senza memoria
    }
  }, [colors])

  // Cambia il colore di una sola parte, lasciando invariate le altre
  const setColor = (part, color) => {
    if (isHexColor(color)) setColors((prev) => ({ ...prev, [part]: color.toLowerCase() }))
  }

  const reset = () => setColors({ ...DEFAULT_COLORS })

  return { colors, setColor, reset }
}
