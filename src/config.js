// indirizzo base di OMDb con la chiave: le due URL sotto partono da qui
const OMDB_BASE = 'https://www.omdbapi.com/?apikey=7d15f131'

// ricerca per testo, solo serie TV
export const OMDB_SERIE_URL = OMDB_BASE + '&type=series&s='

// ricerca per testo: restituisce una lista di film (Title, Year, Poster, imdbID)
export const OMDB_URL = 'https://www.omdbapi.com/?apikey=7d15f131&type=movie&s='

// dettagli di UN film tramite il suo imdbID: trama, durata, generi, regista, cast, voto
export const OMDB_DETTAGLI_URL = OMDB_BASE + '&plot=short&i='

export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const TOKEN = import.meta.env.VITE_API_TOKEN;

export const authHeaders = () => ({ Authorization: `Bearer ${TOKEN}` })