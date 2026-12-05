// ⭐ Progressi dell'utente: XP (esercizi fatti), storico degli allenamenti, streak di giorni,
// calo se ci si ferma troppo e attesa di 12 ore prima che l'eroe cambi forma.
// Tutto salvato sul telefono (localStorage).
import { useEffect, useState } from 'react'
import useLocalState from './useLocalState.js'
import {
  EXERCISES_PER_LEVEL,
  FORM_DELAY_HOURS,
  REST_DAYS_ALLOWED,
  STAGES,
  dayNumber,
  levelInfo,
  streakBonus,
  streakOf,
} from '../config/progress.js'

const isCount = (v) => Number.isInteger(v) && v >= 0
const isList = (v) => Array.isArray(v) && v.every((h) => h && typeof h.at === 'number')
const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v)
const HOUR = 3600 * 1000

// Ora attuale, aggiornata ogni minuto (basta per streak e attese in ore)
function useMinute() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60 * 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

export default function useProgress() {
  const now = useMinute()
  // XP: +1 per ogni esercizio completato, + bonus streak; da qui livello e forma
  const [done, setDone] = useLocalState('gymapp.done', 0, isCount)
  // allenamenti fatti: { at, seconds, kg, exercises, sets }
  const [history, setHistory] = useLocalState('gymapp.history', [], isList)
  // numero della prossima routine (cambia a ogni routine finita)
  const [routineIndex, setRoutineIndex] = useLocalState('gymapp.routineIndex', 0, isCount)
  // forma mostrata e, se ne è stata raggiunta una nuova, da quando (per l'attesa di 12 ore)
  const [form, setForm] = useLocalState('gymapp.form', { shown: levelInfo(done).stageIndex, since: 0 }, isObject)
  // livelli già tolti per l'ultima pausa (per non toglierli due volte)
  const [decay, setDecay] = useLocalState('gymapp.decay', { from: 0, days: 0 }, isObject)

  const info = levelInfo(done)
  const streak = streakOf(history, now)
  const last = history[history.length - 1]
  const idleDays = last ? dayNumber(now) - dayNumber(last.at) : 0
  const lostDays = Math.max(0, idleDays - REST_DAYS_ALLOWED)

  // Pausa troppo lunga: ogni giorno oltre i 2 consentiti toglie un livello (una volta sola per giorno)
  useEffect(() => {
    if (!last) return
    const from = dayNumber(last.at)
    const applied = decay.from === from ? decay.days : 0
    if (lostDays > applied) {
      setDone((d) => Math.max(0, d - (lostDays - applied) * EXERCISES_PER_LEVEL))
      setDecay({ from, days: lostDays })
    }
  }, [last, lostDays, decay, setDone, setDecay])

  // Forma dell'eroe: se scende cambia subito, se sale cambia dopo FORM_DELAY_HOURS ore
  const target = info.stageIndex
  useEffect(() => {
    if (target < form.shown) setForm({ shown: target, since: 0 })
    else if (target > form.shown && !form.since) setForm({ shown: form.shown, since: Date.now() })
    else if (target > form.shown && now - form.since >= FORM_DELAY_HOURS * HOUR) setForm({ shown: target, since: 0 })
    else if (target === form.shown && form.since) setForm({ shown: target, since: 0 })
  }, [target, form, now, setForm])

  const shown = Math.min(form.shown, STAGES.length - 1)
  const pendingHours = target > shown ? Math.max(1, Math.ceil((form.since + FORM_DELAY_HOURS * HOUR - now) / HOUR)) : 0

  // Allenamento finito: lo salviamo nello storico e diamo il bonus streak. Restituisce il bonus.
  const finishWorkout = ({ seconds, kg, exercises, sets, routine }) => {
    const entry = { at: Date.now(), seconds: Math.round(seconds), kg, exercises, sets }
    const nextHistory = [...history, entry].slice(-300)
    const bonus = streakBonus(streakOf(nextHistory, entry.at))
    setHistory(nextHistory)
    setDone((d) => d + bonus)
    if (routine) setRoutineIndex((n) => n + 1)
    return { bonus, streak: streakOf(nextHistory, entry.at) }
  }

  // Statistiche per il profilo e i riquadri della home (ultimi 10 allenamenti)
  const recent = history.slice(-10)
  const avg = (key) => (recent.length ? recent.reduce((s, h) => s + h[key], 0) / recent.length : 0)

  return {
    done,
    addXp: (n = 1) => setDone((d) => d + n),
    info, // livello vero
    stage: STAGES[shown], // forma mostrata (può essere in attesa)
    stageShown: shown,
    pendingStage: target > shown ? STAGES[target] : null,
    pendingHours,
    history,
    streak,
    idleDays,
    lostDays,
    routineIndex,
    finishWorkout,
    stats: {
      workouts: history.length,
      avgSeconds: avg('seconds'),
      avgKg: avg('kg'),
      totalKg: history.reduce((s, h) => s + h.kg, 0),
    },
  }
}
