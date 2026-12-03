// Controlla se il file del modello esiste, senza scaricarlo (richiesta "HEAD").
// Risultato: 'checking' (sto controllando) | 'yes' (c'è) | 'no' (manca: usa il manichino)
import { useEffect, useState } from 'react'
import { MODEL_URL } from '../config/characterParts.js'

export default function useModelExists() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let cancelled = false
    fetch(MODEL_URL, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        // Alcuni server, se il file manca, rispondono con la pagina HTML dell'app invece di un errore:
        // per questo controlliamo anche che la risposta NON sia una pagina HTML.
        const type = res.headers.get('content-type') || ''
        const found = res.ok && !type.includes('text/html')
        if (!cancelled) setStatus(found ? 'yes' : 'no')
      })
      .catch(() => !cancelled && setStatus('no')) // niente rete o file irraggiungibile
    return () => {
      cancelled = true
    }
  }, [])

  return status
}
