// =====================================================================
//  CONFIGURAZIONE DEL PERSONAGGIO — l'unico file da modificare se
//  Tripo, Meshy o un altro programma esportano nomi diversi.
// =====================================================================

// Percorso del modello 3D. Il file va messo in public/models/character.glb.
// import.meta.env.BASE_URL tiene conto della cartella in cui è pubblicata l'app.
// VITE_MODEL_FILE serve solo per l'anteprima su claude.ai, che non accetta .glb (lì si usa la versione JSON)
export const MODEL_URL = `${import.meta.env.BASE_URL}models/${import.meta.env.VITE_MODEL_FILE || 'character.glb'}`

// Chiave usata per salvare i colori scelti nella memoria del browser (localStorage).
export const STORAGE_KEY = 'gymapp.characterColors'

// Le parti del personaggio.
// - id:        nome interno della parte (non cambiarlo)
// - label:     nome mostrato nell'app
// - names:     nomi da cercare nel modello GLB, nel nome del MATERIALE o della MESH.
//              Il confronto ignora maiuscole/minuscole e funziona anche se il nome
//              "contiene" la parola (es. "Top_Material.001" trova "top").
//              Metti prima i nomi più precisi.
// - editable:  true = l'utente può cambiarne il colore dall'app
// - default:   colore iniziale (formato esadecimale #rrggbb)
export const PARTS = [
  { id: 'hair', label: 'Capelli', names: ['hair', 'capelli'], editable: true, default: '#1b1b1f' },
  { id: 'top', label: 'Maglia', names: ['top', 'shirt', 'jacket', 'gi', 'torso_cloth'], editable: true, default: '#1f4fd8' },
  { id: 'pants', label: 'Pantaloni', names: ['pants', 'trousers', 'legs_cloth'], editable: true, default: '#2a2d3a' },
  { id: 'sash', label: 'Cintura', names: ['sash', 'belt', 'obi'], editable: true, default: '#e3262f' },
  { id: 'wristbands', label: 'Polsini', names: ['wristband', 'wrist', 'polsin'], editable: true, default: '#e3262f' },
  { id: 'shoes', label: 'Scarpe', names: ['shoes', 'shoe', 'boots', 'feet'], editable: true, default: '#151515' },
  // La pelle non si cambia dall'app, ma va riconosciuta per non scambiarla con altre parti.
  { id: 'skin', label: 'Pelle', names: ['skin', 'body', 'head', 'face'], editable: false, default: '#d9a07a' },
]

// Gli 8 colori rapidi mostrati per ogni parte modificabile.
export const PALETTE = [
  '#151515', // nero
  '#f2f2f2', // bianco
  '#e3262f', // rosso
  '#ff8a1f', // arancio
  '#ffc83d', // oro
  '#3dff7f', // verde neon
  '#1f4fd8', // blu
  '#7d3cc8', // viola
  '#8a5a3b', // marrone
  '#e26bb0', // rosa
]

// Colori di partenza (calcolati dalla lista sopra): { hair: '#1b1b1f', top: '#1f4fd8', ... }
export const DEFAULT_COLORS = Object.fromEntries(PARTS.map((p) => [p.id, p.default]))

// Nome (o parte del nome) dell'animazione da riprodurre in loop, se il GLB ne contiene una.
export const IDLE_ANIMATION_NAMES = ['idle', 'breath', 'stand']
