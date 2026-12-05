// ⭐ Regole dei livelli e delle forme del corpo dell'eroe.
// Ogni EXERCISES_PER_LEVEL esercizi completati → +1 livello.
// Ogni 5 livelli il corpo cambia forma (STAGES).

export const EXERCISES_PER_LEVEL = 2

// Forme del corpo. "muscle" cambia lo spessore del manichino (-0.15 = magro, 0.45 = molto muscoloso).
// "image" = ritaglio della scheda evoluzione in public/hero/
export const STAGES = [
  { fromLevel: 1, name: 'Magro', muscle: -0.15, image: 'hero/stage-1.webp' },
  { fromLevel: 6, name: 'Snello', muscle: 0, image: 'hero/stage-2.webp' },
  { fromLevel: 11, name: 'Allenato', muscle: 0.2, image: 'hero/stage-3.webp' },
  { fromLevel: 16, name: 'Super allenato', muscle: 0.4, image: 'hero/stage-4.webp' },
  { fromLevel: 21, name: 'Leggendario', muscle: 0.45, legendary: true, image: 'hero/stage-5.webp' },
]

// Dal numero di esercizi completati calcola livello, forma e avanzamento verso il prossimo livello
export function levelInfo(done) {
  const level = 1 + Math.floor(done / EXERCISES_PER_LEVEL)
  const stageIndex = STAGES.reduce((acc, s, i) => (level >= s.fromLevel ? i : acc), 0)
  return {
    level,
    stageIndex,
    stage: STAGES[stageIndex],
    toNext: EXERCISES_PER_LEVEL - (done % EXERCISES_PER_LEVEL), // esercizi che mancano
    progress: (done % EXERCISES_PER_LEVEL) / EXERCISES_PER_LEVEL, // 0..1
  }
}

// ⭐ Streak, pause e cambio di forma
export const STREAK_BONUS_MAX = 4 // XP extra a fine allenamento: +1 dal 2° giorno di fila, fino a +4
export const REST_DAYS_ALLOWED = 2 // giorni senza allenamento "gratis": dopo, ogni giorno fermo = -1 livello
export const FORM_DELAY_HOURS = 12 // dopo aver raggiunto una forma nuova, l'eroe cambia aspetto dopo 12 ore

// Numero del giorno (secondo l'ora del telefono): due orari dello stesso giorno danno lo stesso numero
export function dayNumber(ts) {
  const d = new Date(ts)
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
}

// Giorni di fila con almeno un allenamento (conta se l'ultimo è di oggi o di ieri)
export function streakOf(history, now) {
  const days = new Set(history.map((h) => dayNumber(h.at)))
  let day = dayNumber(now)
  if (!days.has(day)) day -= 1
  let n = 0
  while (days.has(day)) {
    n += 1
    day -= 1
  }
  return n
}

// XP extra per la streak (streak = giorni di fila contando anche oggi)
export const streakBonus = (streak) => Math.min(STREAK_BONUS_MAX, Math.max(0, streak - 1))
