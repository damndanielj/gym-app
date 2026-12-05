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
