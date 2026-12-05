// La radio: un solo lettore audio per tutta l'app, così la musica continua cambiando schermata.
// - play(id) avvia una stazione; se lo stream non risponde prova l'indirizzo di riserva
// - toggle() pausa/riprendi; stop() spegne
// - sulla schermata di blocco del telefono compaiono nome e pulsanti (Media Session, dove supportata)
// La stazione scelta resta salvata (gymapp.radio), ma non parte da sola: i browser lo vietano.
import { useCallback, useEffect, useRef, useState } from 'react'
import { STATIONS } from '../config/radio.js'
import useLocalState from './useLocalState.js'

const isStation = (id) => STATIONS.some((s) => s.id === id)

export default function useRadio() {
  const audio = useRef(null)
  const [stationId, setStationId] = useLocalState('gymapp.radio', STATIONS[0].id, isStation)
  // status: 'off' | 'loading' | 'playing' | 'paused' | 'error'
  const [status, setStatus] = useState('off')
  const tryIndex = useRef(0)
  const station = STATIONS.find((s) => s.id === stationId) || STATIONS[0]

  // crea il lettore una volta sola
  if (!audio.current && typeof Audio !== 'undefined') {
    audio.current = new Audio()
    audio.current.preload = 'none'
  }

  const start = useCallback((st, index) => {
    const a = audio.current
    tryIndex.current = index
    a.src = st.urls[index]
    setStatus('loading')
    a.play().catch(() => {}) // gli errori arrivano dall'evento "error" qui sotto
  }, [])

  // eventi del lettore: suona, in pausa, errore (→ indirizzo di riserva)
  useEffect(() => {
    const a = audio.current
    if (!a) return
    const onPlaying = () => setStatus('playing')
    const onWaiting = () => setStatus((s) => (s === 'playing' ? 'loading' : s))
    const onPause = () => setStatus((s) => (s === 'off' ? s : 'paused'))
    const onError = () => {
      if (!a.getAttribute('src')) return
      const st = STATIONS.find((s) => s.urls.includes(a.src)) || station
      if (tryIndex.current + 1 < st.urls.length) start(st, tryIndex.current + 1)
      else setStatus('error')
    }
    a.addEventListener('playing', onPlaying)
    a.addEventListener('waiting', onWaiting)
    a.addEventListener('pause', onPause)
    a.addEventListener('error', onError)
    return () => {
      a.removeEventListener('playing', onPlaying)
      a.removeEventListener('waiting', onWaiting)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('error', onError)
    }
  }, [start, station])

  const play = useCallback(
    (id) => {
      const st = STATIONS.find((s) => s.id === id) || STATIONS[0]
      setStationId(st.id)
      start(st, 0)
    },
    [setStationId, start],
  )

  const stop = useCallback(() => {
    const a = audio.current
    setStatus('off')
    a.pause()
    a.removeAttribute('src') // chiude lo stream (non scarica più dati)
    a.load()
  }, [])

  const toggle = useCallback(() => {
    if (status === 'playing' || status === 'loading') {
      // pausa su una radio = spegni (alla ripresa si riparte "in diretta")
      audio.current.pause()
      audio.current.removeAttribute('src')
      audio.current.load()
      setStatus('paused')
    } else play(stationId)
  }, [status, play, stationId])

  // schermata di blocco / Centro di controllo: nome della stazione e play/pausa
  useEffect(() => {
    const ms = navigator.mediaSession
    if (!ms || status === 'off') return
    try {
      ms.metadata = new window.MediaMetadata({ title: station.genre, artist: station.name, album: 'Radio palestra' })
      ms.setActionHandler('play', () => play(station.id))
      ms.setActionHandler('pause', toggle)
      ms.setActionHandler('stop', stop)
    } catch {
      // browser senza Media Session completa: pazienza, la radio funziona lo stesso
    }
  }, [status, station, play, toggle, stop])

  const on = status === 'playing' || status === 'loading'
  return { station, status, on, play, stop, toggle }
}
