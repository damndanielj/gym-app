// ⭐ Esercizi e routine.
// Per aggiungere un esercizio copia un blocco, cambia i testi e aggiungi il suo movimento in three/poses.js
// (con lo stesso id). Campi:
//   category      → gruppo (vedi CATEGORIES): serve per la libreria e per comporre le routine
//   recommended   → esecuzione consigliata (l'utente può cambiarla, ma la vede sempre sotto)
//   secondsPerRep → ritmo del movimento 3D e stima della durata
//   weighted      → true = si usano i manubri: compare il peso in kg (si parte da 0, passi di 2,5)
//   timed         → true = esercizio a tempo (plank…): "reps" sono i secondi da tenere la posizione

export const CATEGORIES = [
  { id: 'petto', name: 'Petto' },
  { id: 'gambe', name: 'Gambe e glutei' },
  { id: 'schiena', name: 'Schiena' },
  { id: 'spalle', name: 'Spalle' },
  { id: 'braccia', name: 'Braccia' },
  { id: 'core', name: 'Addome e cardio' },
]

const rec = (sets, reps, rest) => ({ sets, reps, rest }) // rest in secondi

export const EXERCISES = [
  // ---------------- PETTO ----------------
  {
    id: 'panca-piana',
    category: 'petto',
    name: 'Panca piana con manubri',
    muscles: 'Petto · Tricipiti · Spalle',
    recommended: rec(3, 10, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Sdraiati sulla panca con un manubrio per mano, piedi ben piantati a terra.',
      'Parti con le braccia tese sopra il petto, scapole strette.',
      'Scendi controllato finché i gomiti sono poco sotto la panca, a circa 45° dal busto.',
      'Spingi espirando fino a braccia tese.',
    ],
    mistake: 'gomiti aperti a 90°: affaticano le spalle. Tienili a circa 45° dal busto.',
  },
  {
    id: 'panca-inclinata',
    category: 'petto',
    name: 'Panca inclinata con manubri',
    muscles: 'Petto alto · Spalle · Tricipiti',
    recommended: rec(3, 10, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Schienale inclinato a 30–45°, schiena e glutei ben appoggiati.',
      'Manubri all’altezza del petto, palmi in avanti.',
      'Spingi in alto e un po’ verso il centro, fino a braccia tese.',
      'Scendi lento fino all’altezza del petto.',
    ],
    mistake: 'schienale troppo alto: oltre 45° lavorano più le spalle che il petto.',
  },
  {
    id: 'croci',
    category: 'petto',
    name: 'Croci con manubri',
    muscles: 'Petto',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Sdraiato sulla panca, manubri sopra il petto con i palmi che si guardano.',
      'Gomiti appena piegati e bloccati in quella posizione.',
      'Apri le braccia ad arco finché senti allungare il petto.',
      'Richiudi lo stesso arco “abbracciando un albero”.',
    ],
    mistake: 'piegare e stendere i gomiti: diventa una spinta. L’angolo dei gomiti resta fisso.',
  },
  {
    id: 'piegamenti',
    category: 'petto',
    name: 'Piegamenti',
    muscles: 'Petto · Tricipiti · Core',
    recommended: rec(3, 10, 45),
    secondsPerRep: 2,
    steps: [
      'Mani a terra poco più larghe delle spalle, corpo dritto dalla testa ai talloni.',
      'Addome e glutei contratti.',
      'Scendi piegando i gomiti finché il petto sfiora il pavimento.',
      'Spingi e torna su. Se è troppo difficile, appoggia le ginocchia.',
    ],
    mistake: 'fianchi che cadono verso terra: contrai addome e glutei, il corpo è una tavola.',
  },
  {
    id: 'pullover',
    category: 'petto',
    name: 'Pullover con manubri',
    muscles: 'Petto · Dorsali',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Sdraiato sulla panca, manubri sopra il petto a braccia quasi tese.',
      'Porta i manubri indietro, dietro la testa, con un arco lento.',
      'Scendi finché senti allungare petto e dorsali, senza inarcare la schiena.',
      'Riporta i manubri sopra il petto.',
    ],
    mistake: 'scendere troppo e inarcare la schiena: fermati quando le braccia sono in linea con il busto.',
  },
  {
    id: 'floor-press',
    category: 'petto',
    name: 'Distensioni a terra',
    muscles: 'Petto · Tricipiti',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Sdraiato a terra, ginocchia piegate, un manubrio per mano.',
      'Gomiti appoggiati a terra a circa 45° dal busto.',
      'Spingi i manubri in alto fino a braccia tese.',
      'Scendi finché i gomiti toccano appena il pavimento.',
    ],
    mistake: 'far rimbalzare i gomiti a terra: appoggiali piano, poi spingi.',
  },

  // ---------------- GAMBE ----------------
  {
    id: 'squat',
    category: 'gambe',
    name: 'Squat',
    muscles: 'Quadricipiti · Glutei · Core',
    recommended: rec(3, 12, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Piedi alla larghezza delle spalle, punte leggermente in fuori.',
      'Petto alto e schiena neutra: porta i fianchi indietro come per sederti.',
      'Scendi finché le cosce sono almeno parallele al pavimento, ginocchia in linea con le punte.',
      'Risali spingendo con tutto il piede, espirando.',
    ],
    mistake: 'ginocchia che cadono verso l’interno: spingile in fuori, in linea con le punte dei piedi.',
  },
  {
    id: 'squat-sumo',
    category: 'gambe',
    name: 'Squat sumo',
    muscles: 'Glutei · Interno coscia · Quadricipiti',
    recommended: rec(3, 12, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Piedi molto larghi, punte bene in fuori.',
      'Manubri tra le gambe a braccia tese, busto dritto.',
      'Scendi spingendo le ginocchia verso l’esterno.',
      'Risali stringendo i glutei.',
    ],
    mistake: 'busto che si piega in avanti: resta dritto, scendi con i fianchi.',
  },
  {
    id: 'affondi',
    category: 'gambe',
    name: 'Affondi',
    muscles: 'Quadricipiti · Glutei',
    recommended: rec(3, 10, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, un manubrio per mano lungo i fianchi.',
      'Fai un passo lungo in avanti.',
      'Scendi finché entrambe le ginocchia sono a 90°, il ginocchio dietro sfiora terra.',
      'Spingi con il piede davanti e torna su. Alterna le gambe.',
    ],
    mistake: 'ginocchio davanti che supera molto la punta: fai un passo più lungo.',
  },
  {
    id: 'stacco-rumeno',
    category: 'gambe',
    name: 'Stacco rumeno',
    muscles: 'Femorali · Glutei · Lombari',
    recommended: rec(3, 10, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, manubri davanti alle cosce, ginocchia appena piegate.',
      'Porta i fianchi indietro e scendi con i manubri vicini alle gambe.',
      'Fermati quando senti tirare dietro le cosce, schiena sempre dritta.',
      'Torna su spingendo i fianchi in avanti.',
    ],
    mistake: 'schiena curva: tieni il petto aperto e scendi solo finché resta dritta.',
  },
  {
    id: 'ponte-glutei',
    category: 'gambe',
    name: 'Ponte per glutei',
    muscles: 'Glutei · Femorali',
    recommended: rec(3, 15, 45),
    secondsPerRep: 2,
    steps: [
      'Sdraiato a terra, ginocchia piegate, piedi vicini ai glutei.',
      'Braccia lungo i fianchi, palmi a terra.',
      'Spingi con i talloni e solleva il bacino fino a fare una linea spalle-ginocchia.',
      'Stringi i glutei un secondo in alto e scendi lento.',
    ],
    mistake: 'inarcare la schiena in alto: sali solo fino alla linea dritta.',
  },
  {
    id: 'polpacci',
    category: 'gambe',
    name: 'Sollevamenti sulle punte',
    muscles: 'Polpacci',
    recommended: rec(3, 20, 30),
    secondsPerRep: 2,
    weighted: true,
    steps: [
      'In piedi, piedi alla larghezza dei fianchi.',
      'Sali sulle punte il più in alto possibile.',
      'Tieni un istante in alto.',
      'Scendi lento fino a talloni a terra.',
    ],
    mistake: 'andare troppo veloci “rimbalzando”: sali e scendi controllato.',
  },
  {
    id: 'sedia-muro',
    category: 'gambe',
    name: 'Sedia al muro',
    muscles: 'Quadricipiti · Glutei',
    recommended: rec(3, 30, 45),
    secondsPerRep: 3,
    timed: true,
    steps: [
      'Schiena appoggiata al muro, piedi un passo avanti.',
      'Scivola giù finché le ginocchia sono a 90°, come seduto.',
      'Resta fermo nella posizione respirando con calma.',
      'Risali lungo il muro quando finisce il tempo.',
    ],
    mistake: 'ginocchia oltre le punte: allontana i piedi dal muro.',
  },
  {
    id: 'goblet-squat',
    category: 'gambe',
    name: 'Goblet squat',
    muscles: 'Quadricipiti · Glutei · Core',
    recommended: rec(3, 12, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Tieni un manubrio davanti al petto con entrambe le mani.',
      'Piedi poco più larghi delle spalle.',
      'Scendi tra le ginocchia tenendo il busto alto.',
      'Risali spingendo con tutto il piede.',
    ],
    mistake: 'manubrio che si allontana dal petto: tienilo stretto, aiuta a stare dritti.',
  },

  // ---------------- SCHIENA ----------------
  {
    id: 'rematore',
    category: 'schiena',
    name: 'Rematore con manubri',
    muscles: 'Dorsali · Bicipiti',
    recommended: rec(3, 10, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, ginocchia piegate, busto inclinato in avanti e schiena piatta.',
      'Manubri a braccia tese sotto le spalle.',
      'Tira i manubri verso i fianchi portando i gomiti indietro, vicino al corpo.',
      'Scendi lento fino a braccia tese.',
    ],
    mistake: 'tirare con lo slancio del busto: il busto resta fermo, lavorano le braccia e la schiena.',
  },
  {
    id: 'rematore-un-braccio',
    category: 'schiena',
    name: 'Rematore a un braccio',
    muscles: 'Dorsali · Bicipiti',
    recommended: rec(3, 10, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Busto inclinato, una mano appoggiata a una panca o al ginocchio.',
      'Con l’altra mano tieni il manubrio a braccio teso.',
      'Tira il manubrio verso il fianco, gomito vicino al corpo.',
      'Scendi lento. Finite le ripetizioni, cambia lato.',
    ],
    mistake: 'ruotare il busto per alzare il peso: le spalle restano parallele al pavimento.',
  },
  {
    id: 'superman',
    category: 'schiena',
    name: 'Superman',
    muscles: 'Lombari · Glutei',
    recommended: rec(3, 12, 30),
    secondsPerRep: 3,
    steps: [
      'A pancia in giù sul tappetino, braccia tese in avanti.',
      'Solleva insieme braccia, petto e gambe di qualche centimetro.',
      'Tieni un secondo guardando il pavimento.',
      'Scendi lento.',
    ],
    mistake: 'alzare la testa e guardare avanti: il collo resta in linea con la schiena.',
  },
  {
    id: 'good-morning',
    category: 'schiena',
    name: 'Good morning',
    muscles: 'Lombari · Femorali · Glutei',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    steps: [
      'In piedi, mani dietro la testa, ginocchia appena piegate.',
      'Porta i fianchi indietro e piega il busto in avanti, schiena dritta.',
      'Scendi finché il busto è quasi parallelo a terra.',
      'Torna su spingendo i fianchi in avanti.',
    ],
    mistake: 'schiena che si incurva: scendi meno, la schiena resta sempre piatta.',
  },
  {
    id: 'stacco',
    category: 'schiena',
    name: 'Stacco con manubri',
    muscles: 'Schiena · Glutei · Gambe',
    recommended: rec(3, 10, 75),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Manubri a terra ai lati dei piedi, piedi alla larghezza dei fianchi.',
      'Piega gambe e fianchi, schiena dritta, e afferra i manubri.',
      'Alzati spingendo con le gambe, manubri vicini al corpo.',
      'Torna giù con lo stesso movimento.',
    ],
    mistake: 'tirare con la schiena curva: petto aperto e spinta dalle gambe.',
  },
  {
    id: 'alzate-posteriori',
    category: 'schiena',
    name: 'Alzate posteriori',
    muscles: 'Spalle posteriori · Alta schiena',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Busto inclinato in avanti, schiena piatta, manubri sotto il petto.',
      'Gomiti appena piegati.',
      'Apri le braccia di lato fino all’altezza delle spalle.',
      'Scendi lento.',
    ],
    mistake: 'usare manubri troppo pesanti e lo slancio: qui basta poco peso.',
  },

  // ---------------- SPALLE ----------------
  {
    id: 'lento-avanti',
    category: 'spalle',
    name: 'Lento avanti con manubri',
    muscles: 'Spalle · Tricipiti',
    recommended: rec(3, 10, 60),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Seduto con schienale dritto, manubri all’altezza delle spalle, palmi in avanti.',
      'Addome contratto, schiena appoggiata allo schienale.',
      'Spingi i manubri in alto fin quasi a toccarli sopra la testa.',
      'Scendi controllato fino all’altezza delle orecchie.',
    ],
    mistake: 'inarcare la schiena per spingere di più: usa un peso più leggero e tieni l’addome contratto.',
  },
  {
    id: 'alzate-laterali',
    category: 'spalle',
    name: 'Alzate laterali',
    muscles: 'Spalle',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, manubri lungo i fianchi, gomiti appena piegati.',
      'Alza le braccia di lato fino all’altezza delle spalle.',
      'Tieni un istante.',
      'Scendi lento.',
    ],
    mistake: 'alzare le spalle verso le orecchie: tienile basse, sale solo il braccio.',
  },
  {
    id: 'alzate-frontali',
    category: 'spalle',
    name: 'Alzate frontali',
    muscles: 'Spalle anteriori',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, manubri davanti alle cosce.',
      'Alza le braccia tese in avanti fino all’altezza delle spalle.',
      'Tieni un istante.',
      'Scendi lento.',
    ],
    mistake: 'dondolare con il busto: resta fermo, usa un peso più leggero.',
  },
  {
    id: 'arnold-press',
    category: 'spalle',
    name: 'Arnold press',
    muscles: 'Spalle · Tricipiti',
    recommended: rec(3, 10, 60),
    secondsPerRep: 4,
    weighted: true,
    steps: [
      'Seduto, manubri davanti al viso con i palmi verso di te.',
      'Spingi in alto ruotando i polsi: in cima i palmi guardano avanti.',
      'Arriva a braccia quasi tese sopra la testa.',
      'Torna giù ruotando al contrario.',
    ],
    mistake: 'scendere troppo veloce: la rotazione va fatta lenta in tutte e due le direzioni.',
  },
  {
    id: 'tirate-mento',
    category: 'spalle',
    name: 'Tirate al mento',
    muscles: 'Spalle · Trapezi',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, manubri davanti alle cosce.',
      'Tira i manubri verso l’alto, vicino al corpo, guidando con i gomiti.',
      'Fermati quando i gomiti sono all’altezza delle spalle.',
      'Scendi lento.',
    ],
    mistake: 'gomiti più alti delle spalle: può irritarle, fermati prima.',
  },

  // ---------------- BRACCIA ----------------
  {
    id: 'curl-bicipiti',
    category: 'braccia',
    name: 'Curl per bicipiti',
    muscles: 'Bicipiti',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, manubri lungo i fianchi, palmi in avanti.',
      'Gomiti fermi vicino al busto.',
      'Piega le braccia portando i manubri verso le spalle.',
      'Scendi lento fino a braccia tese.',
    ],
    mistake: 'spostare i gomiti in avanti o dondolare: si muove solo l’avambraccio.',
  },
  {
    id: 'curl-martello',
    category: 'braccia',
    name: 'Curl a martello',
    muscles: 'Bicipiti · Avambracci',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'In piedi, manubri lungo i fianchi con i palmi che si guardano.',
      'Gomiti fermi vicino al busto.',
      'Piega le braccia tenendo i palmi uno verso l’altro.',
      'Scendi lento.',
    ],
    mistake: 'ruotare i polsi: i palmi restano rivolti l’uno verso l’altro.',
  },
  {
    id: 'estensioni-tricipiti',
    category: 'braccia',
    name: 'Estensioni sopra la testa',
    muscles: 'Tricipiti',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Seduto con schienale, manubri sopra la testa a braccia tese.',
      'Gomiti stretti e rivolti in avanti.',
      'Piega i gomiti portando i manubri dietro la testa.',
      'Torna su fino a braccia tese.',
    ],
    mistake: 'gomiti che si aprono: tienili vicini alla testa.',
  },
  {
    id: 'kickback',
    category: 'braccia',
    name: 'Kickback',
    muscles: 'Tricipiti',
    recommended: rec(3, 12, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Busto inclinato in avanti, schiena piatta.',
      'Braccia vicine al corpo, gomiti piegati a 90° e alti.',
      'Stendi le braccia indietro fino a tenderle.',
      'Torna a 90° lentamente.',
    ],
    mistake: 'gomiti che scendono: il braccio resta fermo, si muove solo l’avambraccio.',
  },
  {
    id: 'curl-concentrato',
    category: 'braccia',
    name: 'Curl concentrato',
    muscles: 'Bicipiti',
    recommended: rec(3, 10, 45),
    secondsPerRep: 3,
    weighted: true,
    steps: [
      'Seduto, busto in avanti, gomito appoggiato all’interno della coscia.',
      'Manubrio a braccio teso verso terra.',
      'Piega il braccio portando il manubrio verso la spalla.',
      'Scendi lento. Finite le ripetizioni, cambia braccio.',
    ],
    mistake: 'staccare il gomito dalla coscia: resta appoggiato per tutto il movimento.',
  },

  // ---------------- ADDOME E CARDIO ----------------
  {
    id: 'crunch',
    category: 'core',
    name: 'Crunch',
    muscles: 'Addominali',
    recommended: rec(3, 15, 30),
    secondsPerRep: 2,
    steps: [
      'Sdraiato a terra, ginocchia piegate e piedi appoggiati.',
      'Mani dietro la testa senza tirare il collo, gomiti aperti.',
      'Solleva le spalle da terra contraendo l’addome, espirando.',
      'Torna giù lento, senza appoggiare del tutto la testa.',
    ],
    mistake: 'tirare la testa con le mani: il collo resta rilassato, sale solo il busto.',
  },
  {
    id: 'plank',
    category: 'core',
    name: 'Plank',
    muscles: 'Addominali · Core · Spalle',
    recommended: rec(3, 30, 30),
    secondsPerRep: 3,
    timed: true,
    steps: [
      'Avambracci a terra, gomiti sotto le spalle.',
      'Gambe tese, appoggiato sulle punte dei piedi.',
      'Corpo dritto dalla testa ai talloni, addome e glutei contratti.',
      'Resta fermo respirando con calma.',
    ],
    mistake: 'bacino troppo alto o troppo basso: il corpo deve essere una linea dritta.',
  },
  {
    id: 'sit-up',
    category: 'core',
    name: 'Sit-up',
    muscles: 'Addominali · Flessori dell’anca',
    recommended: rec(3, 12, 30),
    secondsPerRep: 3,
    steps: [
      'Sdraiato a terra, ginocchia piegate, piedi appoggiati.',
      'Braccia tese in avanti.',
      'Sali con il busto fino a sederti, espirando.',
      'Torna giù lento, vertebra dopo vertebra.',
    ],
    mistake: 'darsi lo slancio con le braccia: sali con la forza dell’addome.',
  },
  {
    id: 'russian-twist',
    category: 'core',
    name: 'Russian twist',
    muscles: 'Obliqui · Addominali',
    recommended: rec(3, 20, 30),
    secondsPerRep: 2,
    steps: [
      'Seduto a terra, ginocchia piegate, busto inclinato indietro.',
      'Mani unite davanti al petto.',
      'Ruota il busto a destra e poi a sinistra.',
      'Ogni rotazione conta come una ripetizione.',
    ],
    mistake: 'muovere solo le braccia: ruotano le spalle, insieme alle mani.',
  },
  {
    id: 'leg-raises',
    category: 'core',
    name: 'Sollevamento gambe',
    muscles: 'Addominali bassi',
    recommended: rec(3, 12, 30),
    secondsPerRep: 3,
    steps: [
      'Sdraiato a terra, gambe tese, braccia lungo i fianchi.',
      'Schiena bassa schiacciata sul tappetino.',
      'Alza le gambe tese fino alla verticale.',
      'Scendi lento senza toccare terra.',
    ],
    mistake: 'schiena che si stacca dal pavimento: scendi meno con le gambe.',
  },
  {
    id: 'mountain-climber',
    category: 'core',
    name: 'Mountain climber',
    muscles: 'Core · Cardio · Spalle',
    recommended: rec(3, 20, 30),
    secondsPerRep: 1,
    steps: [
      'In posizione di piegamento, braccia tese.',
      'Porta un ginocchio verso il petto.',
      'Cambia gamba velocemente, come se corressi.',
      'Ogni gamba conta come una ripetizione.',
    ],
    mistake: 'bacino troppo alto: tieni il corpo basso e dritto.',
  },
  {
    id: 'bicycle-crunch',
    category: 'core',
    name: 'Crunch bicicletta',
    muscles: 'Obliqui · Addominali',
    recommended: rec(3, 20, 30),
    secondsPerRep: 2,
    steps: [
      'Sdraiato a terra, mani dietro la testa, gambe sollevate.',
      'Porta un ginocchio verso il petto e ruota il busto verso di lui.',
      'Stendi quella gamba e cambia lato, come pedalando.',
      'Ogni lato conta come una ripetizione.',
    ],
    mistake: 'tirare il collo con le mani: ruotano le spalle, la testa segue.',
  },
  {
    id: 'jumping-jack',
    category: 'core',
    name: 'Jumping jack',
    muscles: 'Cardio · Gambe · Spalle',
    recommended: rec(3, 30, 30),
    secondsPerRep: 1,
    steps: [
      'In piedi, gambe unite, braccia lungo i fianchi.',
      'Salta aprendo le gambe e portando le braccia sopra la testa.',
      'Salta di nuovo tornando a gambe unite.',
      'Tieni un ritmo costante.',
    ],
    mistake: 'atterrare sui talloni: atterra morbido sull’avampiede.',
  },
  {
    id: 'skip-sul-posto',
    category: 'core',
    name: 'Skip sul posto',
    muscles: 'Cardio · Gambe · Core',
    recommended: rec(3, 30, 30),
    secondsPerRep: 1,
    steps: [
      'In piedi, braccia piegate.',
      'Corri sul posto portando le ginocchia all’altezza dei fianchi.',
      'Muovi le braccia insieme alle gambe.',
      'Ogni gamba conta come una ripetizione.',
    ],
    mistake: 'busto che si piega indietro: resta dritto e contrai l’addome.',
  },
]

// Trova un esercizio dal suo id
export const getExercise = (id) => EXERCISES.find((e) => e.id === id)

// Esercizi di una categoria
export const byCategory = (cat) => EXERCISES.filter((e) => e.category === cat)

// ⭐ Routine che cambia ogni volta: 5 esercizi, uno per gruppo (spalle e braccia si alternano).
// n = numero della routine (0, 1, 2…): avanza di 1 a ogni routine completata.
export function routineFor(n) {
  const pick = (cat, i) => {
    const list = byCategory(cat)
    return list[((i % list.length) + list.length) % list.length].id
  }
  const arms = n % 2 === 0 ? pick('spalle', n / 2) : pick('braccia', (n - 1) / 2)
  return [pick('petto', n), pick('gambe', n), pick('schiena', n), arms, pick('core', n)]
}

// Limiti dei valori modificabili (− / +)
export const LIMITS = {
  sets: { min: 1, max: 10, step: 1 },
  reps: { min: 1, max: 50, step: 1 },
  secs: { min: 10, max: 300, step: 5 }, // esercizi a tempo
  rest: { min: 10, max: 300, step: 5 },
  kg: { min: 0, max: 300, step: 2.5 }, // peso: si parte sempre da 0, passi di 2,5 kg
}

// Valori dell'utente per un esercizio (o quelli consigliati), con il peso (0 se mai scelto)
export function planFor(ex, plans = {}) {
  return { ...ex.recommended, kg: 0, ...(plans[ex.id] || {}) }
}

// Durata stimata di un esercizio in secondi: (ripetizioni × secondi + recupero) × serie
export function exerciseSeconds(ex, plan = ex.recommended) {
  const work = ex.timed ? plan.reps : plan.reps * ex.secondsPerRep
  return plan.sets * (work + plan.rest)
}

// Durata stimata di un elenco di esercizi, in minuti arrotondati
export function routineMinutes(list, plans = {}) {
  const total = list.reduce((sum, id) => {
    const ex = getExercise(id)
    return sum + exerciseSeconds(ex, planFor(ex, plans))
  }, 0)
  return Math.round(total / 60)
}

// Kg sollevati: serie fatte × ripetizioni × peso (il peso totale che si usa, es. 2 manubri da 5 = 10)
export function liftedKg(ex, plan, setsDone) {
  if (!ex.weighted || !plan.kg || ex.timed) return 0
  return setsDone * plan.reps * plan.kg
}

// "12.5" → "12,5"
export const formatKg = (kg) => String(Math.round(kg * 10) / 10).replace('.', ',')
