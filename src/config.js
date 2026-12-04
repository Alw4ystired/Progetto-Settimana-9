export const OMDB_URL = 'https://www.omdbapi.com/?apikey=7d15f131&type=movie&s='

export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const TOKEN = import.meta.env.VITE_API_TOKEN;

export const authHeaders = () => ({ Authorization: `Bearer ${TOKEN}` })