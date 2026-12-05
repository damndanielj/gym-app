// Come useState, ma il valore resta salvato nella memoria del browser (localStorage):
// chiudi e riapri l'app e lo ritrovi.
// "validate" (facoltativa) controlla che il valore letto sia ancora valido; se no usa il default.
import { useEffect, useState } from 'react'

export default function useLocalState(key, defaultValue, validate = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) {
        const saved = JSON.parse(raw)
        if (validate(saved)) return saved
      }
    } catch {
      // memoria non disponibile (navigazione privata) o dati rovinati: si usa il default
    }
    return defaultValue
  })

  // a ogni cambio salviamo il nuovo valore
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // se non si può salvare, l'app funziona lo stesso (solo senza memoria)
    }
  }, [key, value])

  return [value, setValue]
}
