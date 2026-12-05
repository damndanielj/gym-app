// ⭐ Esercizi e routine.
// Per aggiungere un esercizio copia un blocco e cambia i testi.
// "recommended" = esecuzione consigliata (l'utente può cambiarla, ma la vede sempre sotto).
// "secondsPerRep" serve solo a stimare la durata della routine.
export const EXERCISES = [
  {
    id: 'panca-piana',
    name: 'Panca piana',
    muscles: 'Petto · Tricipiti · Spalle',
    recommended: { sets: 3, reps: 10, rest: 45 }, // rest in secondi
    secondsPerRep: 3,
    steps: [
      'Sdraiati con gli occhi sotto il bilanciere, scapole strette e piedi ben piantati a terra.',
      'Impugna il bilanciere poco più largo delle spalle e staccalo con le braccia tese.',
      'Scendi controllato fino a sfiorare il petto, gomiti a circa 45° dal busto.',
      'Spingi espirando fino a braccia tese, senza staccare i glutei dalla panca.',
    ],
    mistake: 'gomiti aperti a 90°: affaticano le spalle. Tienili a circa 45° dal busto.',
  },
  {
    id: 'squat',
    name: 'Squat',
    muscles: 'Gambe · Glutei · Core',
    recommended: { sets: 3, reps: 12, rest: 45 },
    secondsPerRep: 3,
    steps: [
      'Piedi alla larghezza delle spalle, punte leggermente in fuori.',
      'Petto alto e schiena neutra: porta i fianchi indietro come per sederti.',
      'Scendi finché le cosce sono almeno parallele al pavimento, ginocchia in linea con le punte.',
      'Risali spingendo con tutto il piede, espirando.',
    ],
    mistake: 'ginocchia che cadono verso l’interno: spingile in fuori, in linea con le punte dei piedi.',
  },
  {
    id: 'rematore',
    name: 'Rematore con manubrio',
    muscles: 'Dorsali · Bicipiti',
    recommended: { sets: 3, reps: 10, rest: 40 },
    secondsPerRep: 3,
    steps: [
      'Appoggia ginocchio e mano dello stesso lato sulla panca, schiena piatta.',
      'Con l’altra mano tieni il manubrio a braccio teso, sotto la spalla.',
      'Tira il manubrio verso il fianco portando il gomito indietro, vicino al corpo.',
      'Scendi lento fino a braccio teso. Finite le ripetizioni, cambia lato.',
    ],
    mistake: 'ruotare il busto per tirare su il peso: il busto resta fermo, lavora solo il braccio.',
  },
  {
    id: 'lento-avanti',
    name: 'Lento avanti con manubri',
    muscles: 'Spalle · Tricipiti',
    recommended: { sets: 3, reps: 10, rest: 40 },
    secondsPerRep: 3,
    steps: [
      'Seduto con schienale dritto, manubri all’altezza delle spalle, palmi in avanti.',
      'Addome contratto, schiena appoggiata allo schienale.',
      'Spingi i manubri in alto fin quasi a toccarli sopra la testa.',
      'Scendi controllato fino all’altezza delle orecchie.',
    ],
    mistake: 'inarcare la schiena per spingere di più: usa un peso più leggero e tieni l’addome contratto.',
  },
  {
    id: 'crunch',
    name: 'Crunch',
    muscles: 'Addominali',
    recommended: { sets: 3, reps: 15, rest: 30 },
    secondsPerRep: 2,
    steps: [
      'Sdraiato a terra, ginocchia piegate e piedi appoggiati.',
      'Mani dietro la testa senza tirare il collo, gomiti aperti.',
      'Solleva le spalle da terra contraendo l’addome, espirando.',
      'Torna giù lento, senza appoggiare del tutto la testa.',
    ],
    mistake: 'tirare la testa con le mani: il collo resta rilassato, sale solo il busto.',
  },
]

// La routine del giorno: 5 esercizi, in quest'ordine
export const ROUTINE = ['panca-piana', 'squat', 'rematore', 'lento-avanti', 'crunch']

// Limiti dei valori modificabili (− / +)
export const LIMITS = {
  sets: { min: 1, max: 10, step: 1 },
  reps: { min: 1, max: 50, step: 1 },
  rest: { min: 10, max: 300, step: 5 },
}

// Durata stimata di un esercizio in secondi: (ripetizioni × secondi + recupero) × serie
export function exerciseSeconds(ex, plan = ex.recommended) {
  return plan.sets * (plan.reps * ex.secondsPerRep + plan.rest)
}

// Durata stimata dell'intera routine, in minuti arrotondati
export function routineMinutes(plans = {}) {
  const total = ROUTINE.reduce((sum, id) => {
    const ex = EXERCISES.find((e) => e.id === id)
    return sum + exerciseSeconds(ex, plans[id] || ex.recommended)
  }, 0)
  return Math.round(total / 60)
}
