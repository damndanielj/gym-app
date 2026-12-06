# Momentum — istruzioni del progetto

**Momentum**: app web per la palestra, pensata prima di tutto per il telefono e installabile come PWA.
Schermate: **Home** (personaggio 3D a tutto schermo con nuvoletta di frasi, 4 riquadri ai bordi con
streak/forza/tempo medio/allenamenti e routine di 5 esercizi che cambia ogni volta), **Esercizi** (libreria
di 39 esercizi per gruppo muscolare, ognuno si può fare da solo), **Profilo** (andamento con grafici),
**Personalizza** (stili e colori, la telecamera inquadra la parte modificata), **Resoconto** della routine,
**Esercizio** (l'eroe mostra il movimento in 3D; cronometro della serie e recupero a conto alla rovescia),
**Complimenti** a fine routine ed **Evoluzione** (le 5 forme del corpo per livello). All'apertura c'è
una schermata di caricamento (in index.html e poi Splash.jsx). Tema scuro verde neon e tema chiaro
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
  models/character.glb      ⭐ l'eroe 3D (generato con Higgsfield/Meshy, con scheletro); se manca → manichino
  icons/                    ⭐ il logo (braccio con freccia) in tutte le misure: 192, 512, maskable,
                            apple-touch-icon 180, favicon-32
  hero/stage-1…5.webp       immagini delle 5 forme del personaggio (scheda Evoluzione)
src/
  main.jsx                  avvio dell'app
  App.jsx                   scelte del personaggio (colori, stile) + quale schermata mostrare
  styles.css                tutti gli stili; colori dei temi scuro/chiaro come variabili in :root
  config/
    characterParts.js       ⭐ parti, nomi da cercare nel GLB, palette, colori di default, modello, idle
    wardrobe.js             ⭐ guardaroba: stili di capelli, maglie, pantaloni, scarpe, accessori
    phrases.js              ⭐ le frasi della nuvoletta (+ ogni quanto cambiano)
    exercises.js            ⭐ 39 esercizi (categoria, pesi, a tempo), routineFor(n), limiti − / +, kg
    progress.js             ⭐ livelli, forme del corpo (STAGES), streak, giorni di pausa, attesa 12 ore
  hooks/
    useLocalState.js        come useState ma salvato in localStorage
    useSavedColors.js       colori in localStorage (chiave gymapp.characterColors) + reset
    useTheme.js             tema chiaro/scuro (data-theme su <html>, chiave gymapp.theme)
    useModelExists.js       controlla se il GLB esiste (richiesta HEAD)
    useNow.js               ora attuale ogni 250 ms per i timer + formatTime (75 → "1:15")
    useProgress.js          ⭐ XP, storico allenamenti, streak, calo dopo la pausa, forma mostrata
  three/
    Hero3D.jsx              personaggio pronto all'uso: GLB o manichino, attesa, errori
    CharacterViewer.jsx     Canvas, luci, rotazione/zoom; inquadrature FOCUS (home, full, hair, top…)
    GlbCharacter.jsx        carica il GLB, lo scala e lo muove con le pose (respiro, esercizi, festa)
    glbRig.js               ⭐ trova le ossa del modello (nomi in BONE_NAMES) e le ruota secondo le pose
    findPart.js             riconosce la parte dal nome di materiale o mesh
    Mannequin.jsx           manichino con articolazioni: stile + muscoli + aura + movimenti esercizi
    poses.js                ⭐ movimenti 3D degli esercizi (angoli di anca, ginocchio, spalla, gomito…)
    ErrorBoundary.jsx       se il GLB è rotto → manichino + messaggio
  screens/
    Home.jsx                personaggio a tutto schermo, nuvoletta, livello, routine, menu
    Evolution.jsx           pannello con le 5 forme: superate, attuale, da sbloccare
    ThoughtBubble.jsx       nuvoletta: frasi mescolate, nessuna ripetizione finché non escono tutte
    Customize.jsx           sezione → stile → colore; pannello che scorre, "Salva" fisso
    RoutinePreview.jsx      resoconto prima di iniziare: elenco esercizi, minuti, serie, "Inizia"
    Exercise.jsx            fasi: caricamento → pronto (valori e peso modificabili) → serie → recupero
    Congrats.jsx            fine allenamento: tempo, kg sollevati, esercizi, serie, streak, livelli, forma
    Library.jsx             tab Esercizi: tutti gli esercizi per categoria (toccandone uno si fa da solo)
    Profile.jsx             tab Profilo: numeri, grafici a barre (kg e tempo), calendario 4 settimane
    Tabbar.jsx              barra in basso: Eroe · Esercizi · Profilo
  dev/
    PoseLab.jsx             solo in sviluppo: ?posa=squat&p=1&cam=side mostra una posa ferma
    Splash.jsx              schermata di caricamento all'apertura
    Icons.jsx               icone SVG
    LoadingOverlay.jsx      schermata di attesa con percentuale
vite.config.js              React + PWA; base './' per funzionare anche in sottocartella
```

## Logo e icona dell'app

- Il logo è l'icona scelta dall'utente (braccio spigoloso con pugno e bicipite, l'avambraccio diventa
  una freccia che sale), ricolorata in verde neon su nero con l'AI (Higgsfield nano_banana) senza
  cambiarne la forma. Si riconosce anche a 29 px e su fondi chiari.
- È uguale ovunque: icona sul telefono, scheda del browser, avvio (index.html) e Splash.jsx.
  Il fondo resta nero anche nel tema chiaro.
- Per cambiarlo, rigenera i PNG alle stesse misure da un'immagine 1024 px. La versione maskable (Android)
  ha il disegno ridotto all'80% al centro, perché Android può ritagliare l'icona a cerchio.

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
| `gymapp.done` | XP: +1 per esercizio, + bonus streak, − i livelli persi in pausa (da qui il livello) |
| `gymapp.plans` | serie, ripetizioni (o secondi), recupero e peso in kg scelti, per esercizio |
| `gymapp.history` | allenamenti fatti: data, secondi, kg sollevati, esercizi, serie (ultimi 300) |
| `gymapp.routineIndex` | numero della prossima routine (+1 a ogni routine finita) |
| `gymapp.form` | forma mostrata e da quando ne è stata raggiunta una nuova (attesa di 12 ore) |
| `gymapp.hero` | eroe scelto (id di config/heroes.js) |
| `gymapp.radio` | ultima stazione radio scelta |
| `gymapp.decay` | livelli già tolti per l'ultima pausa (così non si tolgono due volte) |

## Livelli ed evoluzione

- Ogni `EXERCISES_PER_LEVEL` (2) XP → +1 livello. Ogni esercizio finito vale 1 XP.
- **Streak**: giorni di fila con almeno un allenamento. A fine allenamento bonus di +1 XP dal 2° giorno
  di fila, fino a +4 (`STREAK_BONUS_MAX`).
- **Pausa**: 2 giorni senza allenarsi sono concessi (`REST_DAYS_ALLOWED`); da lì ogni giorno fermo
  toglie un livello (anche la forma può scendere, subito). In Home compare un avviso giallo.
- **Forma nuova**: quando il livello raggiunge una forma nuova, l'eroe cambia aspetto solo dopo
  12 ore (`FORM_DELAY_HOURS`); intanto Home, Evoluzione e Complimenti mostrano "tra X h".
- Ogni 5 livelli il corpo cambia forma: Magro (1–5), Snello (6–10), Allenato (11–15),
  Super allenato (16–20), Leggendario (21+, con aura verde).
- Tutto si regola in `src/config/progress.js`; `muscle` ingrandisce busto, braccia e gambe del manichino.

## Inquadrature della telecamera

In `CharacterViewer.jsx`, `FOCUS` dice per ogni sezione dove guardare (`target`) e da che distanza.
In Personalizza la sezione aperta (capelli, maglia, …) sceglie l'inquadratura; se l'utente tocca
il personaggio l'animazione si ferma. In Home, avvicinandosi con lo zoom il punto guardato sale verso il viso.

## Esercizi, routine e peso

- `config/exercises.js`: 39 esercizi in 6 categorie (petto, gambe, schiena, spalle, braccia,
  addome e cardio). `weighted` = con i manubri (compare "Peso": parte da 0 kg, passi di 2,5),
  `timed` = a tempo (plank, sedia al muro: le ripetizioni sono secondi, conto alla rovescia).
- `routineFor(n)`: la routine n° n prende un esercizio per categoria (spalle e braccia a turno),
  scorrendo la lista: finita una routine, la prossima cambia.
- Kg sollevati = serie × ripetizioni × peso. Finiscono nei Complimenti, nello storico, nel Profilo
  e nel riquadro "Forza" della Home (media degli ultimi 10 allenamenti).

## Radio

- Pulsante radio in Home (in alto) e nell'esercizio: apre il pannello con 5 generi (hip hop classic,
  dance, reggae, house, trap USA). Un solo lettore per tutta l'app (`hooks/useRadio.js`): la musica
  continua cambiando schermata; sull'iPhone compare nel Centro di controllo (Media Session).
- Stazioni in `config/radio.js`, ognuna con un indirizzo di riserva. Solo stream **HTTPS**; alcune
  radio (es. SomaFM) non si lasciano suonare dentro altri siti: provale sempre dall'app.
- Non parte mai da sola (i browser lo vietano): la stazione scelta resta salvata in `gymapp.radio`.

## Movimenti 3D e timer

- `three/poses.js`: ogni esercizio è una funzione `p → angoli` (p = 0 partenza, 1 massima contrazione).
  Il manichino ripete il movimento con il ritmo di `secondsPerRep`; nelle pose in piedi i piedi
  restano a terra da soli (`plantFeet`). Attrezzi: manubri, panca, panca con schienale, panca
  inclinata, tappetino, muro. `left`/`right` danno valori diversi ai due lati (affondi, skip…),
  `twist` ruota il busto, `hipZ` apre le gambe, `ankle` porta sulle punte, `hold` = posa ferma.
- I manubri stanno nel palmo: nell'eroe 3D sono spostati di `GRIP` (8,5 cm) oltre l'osso della mano.
- Per controllare una posa: `npm run dev` e apri `/?posa=<id>&p=0` (partenza) o `&p=1` (massimo),
  con `&cam=side|front|back` per il punto di vista. Solo in sviluppo, non va nell'app pubblicata.
- In "pronto" e durante la serie l'eroe si muove; durante il recupero sta fermo.
- I timer usano `Date.now()` (non un contatore): restano giusti anche se il telefono va in pausa.
  A fine recupero parte da sola la serie dopo, con una vibrazione dove supportata (Android).

## Scelta dell'eroe

- `config/heroes.js`: elenco degli eroi (nome, look, file del modello in `public/models/`,
  miniatura in `public/hero/pick-*.webp`). Ora: Kai (`character.glb`), Leo (`hero-tuta.glb`,
  tuta verde), Dre (`hero-lottatore.glb`, body nero e azzurro).
- In Home il pulsante verde a destra apre "Scegli il tuo eroe"; la scelta vale in tutta l'app
  (contesto React `HeroModelContext`) ed è salvata in `gymapp.hero`. Livello e progressi non cambiano.
- Ogni eroe è fatto come il primo (immagine in posa A → Meshy con scheletro → texture 1024 px)
  e si muove con le stesse pose.

## L'eroe 3D (public/models/character.glb)

- Creato così: immagine dell'eroe in posa "A" (Higgsfield, nano_banana) → modello 3D con scheletro
  (Higgsfield, `meshy_v7_image_to_3d`, 25.000 triangoli, `enable_rigging`) → texture ridotta a
  1024 px con `gltf-transform resize` (da 4,5 a 1,75 MB).
- Ha i colori "dipinti" nella texture (un solo materiale): **non si personalizza**. Per questo il
  pulsante Personalizza compare solo quando il modello manca (manichino).
- Non usa animazioni già pronte: `glbRig.js` ruota le ossa con le stesse pose del manichino
  (`poses.js`), quindi ogni nuovo esercizio aggiunto in `poses.js` funziona anche sull'eroe.
- Muscoli per livello: il corpo viene allargato un po' (`muscle`), l'aura leggendaria è un alone verde.
- Per cambiare eroe basta sostituire il file: lo scheletro deve avere nomi tipo Mixamo/Meshy
  (`Spine`, `LeftUpLeg`, `LeftArm`, …); se i nomi sono diversi aggiungili in `BONE_NAMES`.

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

## App online (GitHub Pages)

- Indirizzo: **https://damndanielj.github.io/gym-app/** (repository pubblico).
- Si aggiorna da sola: a ogni push su `main` il flusso `.github/workflows/pages.yml` fa
  `npm ci` + `npm run build` e pubblica `dist/` (1-2 minuti). Si segue nella scheda Actions.
- Sull'iPhone: aprila in Safari → Condividi → "Aggiungi alla schermata Home": si apre a tutto
  schermo come un'app e funziona anche offline.

## Anteprima online

L'anteprima di claude.ai non accetta file `.glb`: per lei si fa una build a parte con il modello in
formato glTF JSON (stesso modello, dati dentro il file):
`VITE_MODEL_EXT=json npx vite build --outDir <cartella>` e poi si converte ogni `<eroe>.glb` →
`models/<eroe>.json` (buffer incorporato in base64). L'app vera usa i `.glb`.

La build (`dist/`) funziona anche dentro una sottocartella grazie a `base: './'`. L'anteprima
condivisa come pagina claude.ai è solo per guardarla: lì il service worker non è attivo.
