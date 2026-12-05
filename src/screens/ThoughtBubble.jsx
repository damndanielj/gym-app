// Nuvoletta con il "pensiero" del personaggio.
// Le frasi si mescolano come un mazzo di carte: escono tutte una volta sola,
// poi il mazzo si rimescola (evitando di ripetere subito l'ultima uscita).
// Cambia da sola ogni PHRASE_INTERVAL_MS, oppure quando la tocchi.
import { useCallback, useEffect, useState } from 'react'
import { PHRASES, PHRASE_INTERVAL_MS } from '../config/phrases.js'

// Mescola gli indici 0..n-1 (algoritmo di Fisher-Yates)
function shuffled(n, avoidFirst) {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  if (n > 1 && a[0] === avoidFirst) a.push(a.shift())
  return a
}

export default function ThoughtBubble() {
  const [deck, setDeck] = useState(() => ({ order: shuffled(PHRASES.length), pos: 0 }))

  const next = useCallback(() => {
    setDeck((d) =>
      d.pos + 1 < d.order.length ? { ...d, pos: d.pos + 1 } : { order: shuffled(PHRASES.length, d.order[d.pos]), pos: 0 },
    )
  }, [])

  // cambio automatico: il timer riparte da zero dopo ogni cambio (anche se tocchi)
  useEffect(() => {
    const id = setTimeout(next, PHRASE_INTERVAL_MS)
    return () => clearTimeout(id)
  }, [deck, next])

  const phrase = PHRASES[deck.order[deck.pos]]

  return (
    // key = posizione: a ogni frase nuova il pulsante "rinasce" e rifà l'animazione di comparsa
    <button key={`${deck.pos}-${phrase}`} className="thought" onClick={next} aria-live="polite">
      {phrase}
      <span className="visually-hidden"> (tocca per un altro pensiero)</span>
    </button>
  )
}
