// Restituisce l'ora attuale (in millisecondi) e ridisegna il componente ogni 250 ms.
// I timer si calcolano come "adesso − inizio": così restano giusti anche se il telefono
// mette in pausa la pagina (schermo spento, app in background).
import { useEffect, useState } from 'react'

export default function useNow(active = true) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [active])
  return now
}

// 75 secondi → "1:15"
export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// 754 secondi → "13 min" (0 → "–")
export const minutesLabel = (sec) => (sec ? `${Math.max(1, Math.round(sec / 60))} min` : '–')
