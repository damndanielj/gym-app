// ⭐ Catalogo degli stili del personaggio (il "guardaroba").
// Per ogni sezione: le opzioni tra cui scegliere e quale parte colorare (vedi characterParts.js).
// Per aggiungere uno stile: aggiungi { id, label } qui e disegnalo in three/Mannequin.jsx
// (se non lo disegni, il manichino usa la forma più simile).
// Nota: gli stili cambiano la forma del MANICHINO. Con un modello GLB vero cambiano solo i colori,
// finché non avremo un modello con i pezzi intercambiabili.

export const WARDROBE = [
  {
    id: 'hair',
    label: 'Capelli',
    title: 'Taglio',
    colorPart: 'hair',
    options: [
      { id: 'spinati', label: 'Spinati' },
      { id: 'corti', label: 'Corti' },
      { id: 'lunghi', label: 'Lunghi' },
      { id: 'rasta', label: 'Rasta' },
      { id: 'frangia', label: 'Frangia' },
      { id: 'cresta', label: 'Cresta' },
      { id: 'codino', label: 'Codino' },
      { id: 'afro', label: 'Afro' },
      { id: 'rasato', label: 'Rasato' },
    ],
  },
  {
    id: 'top',
    label: 'Maglia',
    title: 'Tipo di maglia',
    colorPart: 'top',
    options: [
      { id: 'gi', label: 'Gi da lotta' },
      { id: 'tshirt', label: 'T-shirt' },
      { id: 'canotta', label: 'Canotta' },
      { id: 'lunga', label: 'Maniche lunghe' },
      { id: 'felpa', label: 'Felpa' },
      { id: 'gilet', label: 'Gilet' },
      { id: 'giubbotto', label: 'Giubbotto' },
      { id: 'camicia', label: 'Camicia' },
      { id: 'nessuna', label: 'A torso nudo' },
    ],
  },
  {
    id: 'pants',
    label: 'Pantaloni',
    title: 'Tipo di pantaloni',
    colorPart: 'pants',
    options: [
      { id: 'lunghi', label: 'Lunghi' },
      { id: 'corti', label: 'Pantaloncini' },
      { id: 'tuta', label: 'Tuta' },
      { id: 'jeans', label: 'Jeans' },
      { id: 'leggings', label: 'Leggings' },
      { id: 'costume', label: 'Costume' },
    ],
  },
  {
    id: 'shoes',
    label: 'Scarpe',
    title: 'Tipo di scarpe',
    colorPart: 'shoes',
    options: [
      { id: 'sneakers', label: 'Sneakers' },
      { id: 'running', label: 'Running' },
      { id: 'stivali', label: 'Stivali' },
      { id: 'lotta', label: 'Da lotta' },
      { id: 'infradito', label: 'Infradito' },
      { id: 'scalzo', label: 'Scalzo' },
    ],
  },
  {
    id: 'acc',
    label: 'Accessori',
    title: 'Accessori (anche più di uno)',
    multi: true, // qui si possono attivare più opzioni insieme
    // il colore scelto va sia alla cintura (sash) sia ai polsini (wristbands)
    colorPart: 'wristbands',
    alsoColor: ['sash'],
    options: [
      { id: 'polsini', label: 'Polsini' },
      { id: 'cintura', label: 'Cintura' },
      { id: 'fascia', label: 'Fascia testa' },
      { id: 'guanti', label: 'Guanti' },
      { id: 'occhiali', label: 'Occhiali' },
    ],
  },
]

// Stile iniziale del personaggio (e quello a cui torna "Ripristina")
export const DEFAULT_WARDROBE = {
  hair: 'spinati',
  top: 'gi',
  pants: 'lunghi',
  shoes: 'sneakers',
  acc: ['polsini', 'cintura'],
}

// Controlla che uno stile salvato sia ancora valido (es. dopo aver tolto un'opzione dal catalogo)
export function isValidWardrobe(w) {
  if (!w || typeof w !== 'object') return false
  return WARDROBE.every((section) => {
    const ids = section.options.map((o) => o.id)
    const v = w[section.id]
    return section.multi ? Array.isArray(v) && v.every((x) => ids.includes(x)) : ids.includes(v)
  })
}
