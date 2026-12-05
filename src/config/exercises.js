// ⭐ Elenco degli esercizi con i consigli di esecuzione.
// Per aggiungere un esercizio copia un blocco e cambia i testi.
// "recommended" = esecuzione consigliata (l'utente può cambiarla, ma la vede sempre sotto).
export const EXERCISES = [
  {
    id: 'panca-piana',
    name: 'Panca piana',
    muscles: 'Petto · Tricipiti · Spalle',
    recommended: { sets: 4, reps: 10, rest: 90 }, // rest in secondi
    steps: [
      'Sdraiati con gli occhi sotto il bilanciere, scapole strette e piedi ben piantati a terra.',
      'Impugna il bilanciere poco più largo delle spalle e staccalo con le braccia tese.',
      'Scendi controllato fino a sfiorare il petto, gomiti a circa 45° dal busto.',
      'Spingi espirando fino a braccia tese, senza staccare i glutei dalla panca.',
    ],
    mistake: 'gomiti aperti a 90°: affaticano le spalle. Tienili a circa 45° dal busto.',
  },
]

// Limiti dei valori modificabili (− / +)
export const LIMITS = {
  sets: { min: 1, max: 10, step: 1 },
  reps: { min: 1, max: 50, step: 1 },
  rest: { min: 10, max: 300, step: 10 },
}
