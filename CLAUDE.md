# Gym App — istruzioni del progetto

App web per la palestra, pensata prima di tutto per il telefono e installabile come PWA.
Prima schermata: **"Il mio personaggio"**, un personaggio 3D da ruotare e personalizzare nei colori.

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
  App.jsx                   componente principale (per ora una sola schermata)
  styles.css                tutti gli stili, colori come variabili in :root
  config/
    characterParts.js       ⭐ UNICO file con: parti, nomi da cercare nel GLB, palette,
                               colori di default, percorso del modello, nomi dell'animazione idle
  hooks/
    useSavedColors.js       colori in localStorage (chiave gymapp.characterColors) + reset
    useModelExists.js       controlla se il GLB esiste (richiesta HEAD)
  three/
    CharacterViewer.jsx     Canvas, luci, ombra a terra, rotazione e zoom limitati
    GlbCharacter.jsx        carica il GLB, trova le parti, applica i colori, scala, avvia idle
    findPart.js             riconosce la parte dal nome di materiale o mesh
    Mannequin.jsx           manichino di capsule e sfere con le stesse parti
    ErrorBoundary.jsx       se il GLB è rotto → manichino + messaggio
  screens/
    MyCharacter.jsx         schermata "Il mio personaggio"
    ColorPanel.jsx          scelta parte + 8 colori + selettore libero
    LoadingOverlay.jsx      schermata di attesa con percentuale
vite.config.js              React + PWA; base './' per funzionare anche in sottocartella
```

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
