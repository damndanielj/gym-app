# Gym App — istruzioni del progetto

App web per la palestra, pensata prima di tutto per il telefono e installabile come PWA.
Schermate: **Home** (personaggio 3D a tutto schermo con nuvoletta di frasi), **Personalizza** (stili e
colori) ed **Esercizio** (tutorial con serie/ripetizioni/recupero). Tema scuro verde neon e tema chiaro
invertito.

L'utente è un graphic designer alle prime armi con la programmazione:
- spiega in breve, in italiano, cosa fai a ogni passo e perché;
- codice semplice, commenti in italiano, niente librerie superflue;
- un commit Git per ogni passo funzionante, con messaggi chiari in italiano.

## Stack

| Pacchetto | Versione | Ruolo |
|---|---|---|
| vite | 8.4.1 | server di sviluppo e build (serve Node ≥ 22.12) |
| @vitejs/plugin-react | 6.3.1 | supporto React in Vite |
| react, react-dom | 19.3.1 | interfaccia (R3F 9 richiede React ≥19 <19.4) |
| three | 0.187.0 | motore 3D |
| @react-three/fiber | 9.8.2 | three.js come componenti React |
| @react-three/drei | 10.7.9 | aiuti: useGLTF, useAnimations, OrbitControls, ContactShadows, useProgress |
| vite-plugin-pwa | 2.0.0 | manifest e service worker |

JavaScript (non TypeScript). Stato con `useState` e `localStorage`, nessuna libreria di stato.
Le versioni sono fissate (senza `^`): per aggiornarle controlla prima la compatibilità con
`npm view <pacchetto> peerDependencies`.

## Comandi

```bash
npm install          # la prima volta, installa i pacchetti
npm run dev          # server di sviluppo su http://localhost:5173
npm run build        # crea la versione finale in dist/
npm run preview      # prova la versione finale (service worker incluso) su http://localhost:4173
```

## Struttura delle cartelle

```
public/
  models/character.glb      modello del personaggio (se manca → manichino provvisorio)
  icons/                    icone PWA (192, 512, maskable, apple-touch-icon)
src/
  main.jsx                  avvio dell'app
  App.jsx                   scelte del personaggio (colori, stile) + quale schermata mostrare
  styles.css                tutti gli stili; colori dei temi scuro/chiaro come variabili in :root
  config/
    characterParts.js       ⭐ parti, nomi da cercare nel GLB, palette, colori di default, modello, idle
    wardrobe.js             ⭐ guardaroba: stili di capelli, maglie, pantaloni, scarpe, accessori
    phrases.js              ⭐ le frasi della nuvoletta (+ ogni quanto cambiano)
    exercises.js            ⭐ esercizi: passi, errore comune, esecuzione consigliata, limiti − / +
  hooks/
    useLocalState.js        come useState ma salvato in localStorage
    useSavedColors.js       colori in localStorage (chiave gymapp.characterColors) + reset
    useTheme.js             tema chiaro/scuro (data-theme su <html>, chiave gymapp.theme)
    useModelExists.js       controlla se il GLB esiste (richiesta HEAD)
  three/
    Hero3D.jsx              personaggio pronto all'uso: GLB o manichino, attesa, errori
    CharacterViewer.jsx     Canvas, luci, ombra, rotazione/zoom; inquadrature 'full' e 'close'
    GlbCharacter.jsx        carica il GLB, trova le parti, applica i colori, scala, avvia idle
    findPart.js             riconosce la parte dal nome di materiale o mesh
    Mannequin.jsx           manichino che cambia forma in base allo stile scelto
    ErrorBoundary.jsx       se il GLB è rotto → manichino + messaggio
  screens/
    Home.jsx                personaggio a tutto schermo, nuvoletta, allenamento di oggi, menu
    ThoughtBubble.jsx       nuvoletta: frasi mescolate, nessuna ripetizione finché non escono tutte
    Customize.jsx           sezione → stile → colore; pannello che scorre, "Salva" fisso
    Exercise.jsx            serie/ripetizioni/recupero modificabili + consigliata, passi, errore
    Icons.jsx               icone SVG
    LoadingOverlay.jsx      schermata di attesa con percentuale
vite.config.js              React + PWA; base './' per funzionare anche in sottocartella
```

## Regole di layout per il telefono

- L'app è alta esattamente come lo schermo (`100dvh`): **la pagina non scorre**, scorrono solo le
  parti interne (`.sheet-scroll`).
- I pulsanti di conferma stanno in una `.footer-bar` **fuori** dalla parte che scorre: restano
  sempre visibili in basso (anche con la "tacca" dell'iPhone, grazie a `safe-area-inset`).
- Pulsanti e caselle toccabili almeno 44×44 px.

## Dati salvati sul telefono (localStorage)

| Chiave | Contenuto |
|---|---|
| `gymapp.characterColors` | colori delle parti |
| `gymapp.wardrobe` | stili scelti (capelli, maglia, pantaloni, scarpe, accessori) |
| `gymapp.theme` | `dark` o `light` |
| `gymapp.plan.<id esercizio>` | serie, ripetizioni e recupero scelti dall'utente |

## Convenzione dei nomi dei materiali

Il codice riconosce ogni parte cercando una parola nel **nome del materiale** e, se non la trova,
nel **nome della mesh**. Il confronto ignora maiuscole e minuscole e accetta nomi che *contengono*
la parola (`Top_Material.001` → `top`).

Nomi consigliati per i materiali (in inglese, minuscolo):

| Parte | Nome del materiale | Modificabile dall'utente |
|---|---|---|
| Capelli | `hair` | sì |
| Maglia / giacca | `top` | sì |
| Pantaloni | `pants` | sì |
| Cintura / fascia in vita | `sash` | sì |
| Polsini | `wristbands` | sì |
| Scarpe | `shoes` | sì |
| Pelle (viso, braccia, mani) | `skin` | no |

Regole:
- **un materiale per parte**: se maglia e pantaloni condividono un materiale, non si possono colorare
  separatamente;
- le parti si controllano in ordine (hair, top, pants, sash, wristbands, shoes, skin): la prima che
  corrisponde vince, quindi evita nomi ambigui come `body_top`;
- se il programma esporta nomi diversi, **aggiungili alla lista `names`** della parte in
  `src/config/characterParts.js`. Non serve toccare altro codice.

## Come aggiungere un nuovo modello GLB

1. **Esporta in GLB** da Tripo, Meshy o Blender (formato binario `.glb`, non `.gltf`).
2. **Controlla le parti in Blender.** I generatori AI spesso esportano *una sola mesh con un'unica
   texture*: così non ci sono parti da colorare. In quel caso, in Blender:
   - in Edit Mode seleziona le facce di ogni parte e assegnale a un **materiale separato**
     (pannello Material → `+` → Assign);
   - rinomina i materiali con i nomi della tabella sopra.
   Il colore scelto nell'app **moltiplica** l'eventuale texture: per colori fedeli usa texture chiare
   o grigie sulle parti modificabili.
3. **Animazione idle (facoltativa).** Nomina la clip con una parola che contenga `idle`
   (es. `Idle`, `Idle_Loop`). Se il file ha una sola animazione, parte quella.
   I nomi accettati sono in `IDLE_ANIMATION_NAMES`.
4. **Scala e posizione non contano**: il codice porta il modello a 1,8 m, con i piedi a terra e al
   centro. Il personaggio deve però guardare verso **+Z** (il "davanti" standard di glTF).
5. **Mettilo in `public/models/character.glb`** (nome esatto) e ricarica l'app.
6. **Verifica.** Se una parte modificabile non viene trovata, sopra il personaggio compare l'avviso
   "Nel modello non trovo: …": aggiungi il nome mancante in `characterParts.js`.
   Per vedere tutti i nomi presenti nel file puoi trascinarlo su https://gltf-viewer.donmccurdy.com
   (scheda della struttura della scena).
7. **Peso.** Per il telefono resta sotto i 5–10 MB e i 50k triangoli. Se è più pesante, comprimilo
   con https://gltf.report (Draco o Meshopt). I file Draco sono supportati: `useGLTF` scarica il
   decoder dal CDN di Google, quindi serve la rete la prima volta.

## Aprire l'app sul telefono (stessa rete Wi-Fi)

1. Sul computer: `npm run dev`. Il server è già configurato per essere visibile in rete
   (`server.host: true` in `vite.config.js`) e stampa una riga `Network: http://192.168.x.x:5173/`.
2. Se non la vedi, trova l'indirizzo IP del computer:
   - Mac: `ipconfig getifaddr en0`
   - Windows: `ipconfig` → "Indirizzo IPv4"
3. Sul telefono (stessa Wi-Fi) apri `http://<indirizzo IP>:5173`.
   Se non si apre, consenti Node.js nel firewall del computer (Windows lo chiede la prima volta).

Nota: su `http://192.168…` l'app funziona, ma l'**installazione come PWA** e la cache offline
richiedono HTTPS. Si provano solo dopo averla pubblicata su un sito HTTPS (Netlify, Vercel,
GitHub Pages) oppure in locale su `localhost` con `npm run preview`.

## Anteprima online

La build (`dist/`) funziona anche dentro una sottocartella grazie a `base: './'`. L'anteprima
condivisa come pagina claude.ai è solo per guardarla: lì il service worker non è attivo.
