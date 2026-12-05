// ⭐ Radio web: una stazione per genere.
// "urls" = indirizzi dello stream audio: se il primo non va, si prova il secondo (riserva).
// Devono essere HTTPS: l'app è su un sito HTTPS e il browser blocca gli stream "http://".
// Le stazioni sono prese dal catalogo pubblico radio-browser.info: per cambiarne una basta
// sostituire l'indirizzo (prima provalo nel browser: deve partire l'audio).
// Attenzione: alcune radio (es. SomaFM) non si lasciano suonare dentro altri siti.
export const STATIONS = [
  {
    id: 'hiphop',
    genre: 'Hip hop classic',
    name: 'RPR1 Old School Hip Hop',
    urls: ['https://streams.rpr1.de/rpr-hiphop-128-mp3', 'https://r.bgp.rodeo/listen/west_coast/radio.mp3'],
  },
  {
    id: 'dance',
    genre: 'Dance',
    name: 'Intense Radio · We love Dance',
    urls: ['https://secure.live-streams.nl/main', 'https://breakz-high.rautemusik.fm/'],
  },
  {
    id: 'reggae',
    genre: 'Reggae',
    name: 'Reggae.fr',
    urls: ['https://listen.radioking.com/radio/50473/stream/87415', 'https://ouifmganja.ice.infomaniak.ch/ouifmganja-128.mp3'],
  },
  {
    id: 'house',
    genre: 'House',
    name: 'Technolovers House',
    urls: ['https://stream.technolovers.fm/house', 'https://stream.technolovers.fm/deep-house'],
  },
  {
    id: 'trap',
    genre: 'Trap USA',
    name: 'TRAP.radio',
    urls: ['https://trapradio.streamingmedia.it/play', 'https://stream.technolovers.fm/trap'],
  },
]
