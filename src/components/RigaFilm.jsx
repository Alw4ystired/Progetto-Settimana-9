import { Component } from 'react'
import { Row, Col, Spinner, Alert, Carousel } from 'react-bootstrap'
import { OMDB_URL, OMDB_SERIE_URL } from '../config.js'
import CommentArea from './CommentArea.jsx'

// Una versione del carosello per ogni dimensione dello schermo.
// Classi Bootstrap che la mostrano solo a quella dimensione
// perSlide: quante locandine per slide (e per riga)
const VERSIONI_CAROSELLO = [
    { classe: 'd-sm-none', perSlide: 2 }, // xs: telefoni (< 576px)
    { classe: 'd-none d-sm-block d-md-none', perSlide: 3 }, // sm: telefoni grandi (576-767px)
    { classe: 'd-none d-md-block d-lg-none', perSlide: 4 }, // md: tablet (768-991px)
    { classe: 'd-none d-lg-block d-xl-none', perSlide: 5 }, // lg: desktop piccolo (992-1199px)
    { classe: 'd-none d-xl-block', perSlide: 6 }, // xl: desktop grande (≥ 1200px)
]

// tiene solo i film della saga: "Saw II" sì, "I Saw the Devil" no
const faParteDellaSaga = (titolo, saga) => {
    const t = titolo.toLowerCase()
    const s = saga.toLowerCase()
    return t.startsWith(s) || t.startsWith('the ' + s)
}

// [1,2,3,4,5,6,7,8] → [[1,2,3,4,5,6], [7,8]]: ogni gruppo diventa una slide
const dividiInGruppi = (array, dimensione) => {
    const gruppi = []
    for (let i = 0; i < array.length; i += dimensione) {
        gruppi.push(array.slice(i, i + dimensione))
    }
    return gruppi
}

// Cuori del bottone "My List" sulle locandine.
// \uFE0E dice al browser di disegnare ♥ come testo e non come emoji:
// così prende il colore del CSS (rosso) invece di quello dell'emoji.
const CUORE_VUOTO = '♡'
const CUORE_PIENO = '♥\uFE0E'

// Restituisce la parola più lunga di un testo.
// Esempio: "harry poter" → "harry", "hary potter" → "potter".
// Serve per il secondo tentativo di ricerca: se il testo completo non trova
// niente, si riprova con la parola più lunga, che di solito è quella più
// importante del titolo (e magari è scritta giusta).
// A parità di lunghezza vince la prima parola.
const parolaPiuLunga = (testo) => {
    let piuLunga = ''
    for (const parola of testo.split(' ')) {
        if (parola.length > piuLunga.length) piuLunga = parola
    }
    return piuLunga
}

// Fa una sola ricerca su OMDb e restituisce l'array dei film trovati.
// - nessun film trovato  → restituisce [] (non è un errore, è un risultato vuoto)
// - errore HTTP o di OMDb (chiave sbagliata, limite raggiunto, troppi risultati)
//   → lancia un Error, che finisce nel catch di caricaFilm
// Toglie già i film senza locandina (Poster: "N/A").
// È separata da caricaFilm perché viene usata due volte:
// per la ricerca normale e per il secondo tentativo.
const cercaSuOmdb = async (testo, url) => {
    const response = await fetch(url + encodeURIComponent(testo))
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const dati = await response.json()
    // OMDb risponde 200 anche quando non trova niente: lo dice dentro il JSON
    if (dati.Response === 'False') {
        // "Movie not found!" per i film, "Series not found!" per le serie
        if (dati.Error.endsWith('not found!')) return []
        throw new Error(dati.Error)
    }
    return dati.Search.filter((film) => film.Poster !== 'N/A')
}

class MovieRow extends Component {
    state = {
        films: [],
        isLoading: false,
        errore: null, // se qualcosa si è rotto (rete, server, chiave): Alert giallo
        avviso: null, // se è tutto ok ma c'è da informare l'utente: Alert grigio
        filmSelezionato: null,
    }

    // se i film arrivano già pronti dalle props (riga "My List") non serve la fetch
    componentDidMount() {
        if (!this.props.films) this.caricaFilm()
    }

    caricaFilm = async () => {
        const { query, soloSaga, tipo } = this.props
        // tipo="series" (pagina TV Shows) cerca serie, altrimenti film
        const url = tipo === 'series' ? OMDB_SERIE_URL : OMDB_URL
        this.setState({ isLoading: true, errore: null, avviso: null })
        try {
            let films = await cercaSuOmdb(query, url)
            let avviso = null

            if (soloSaga) {
                // righe delle saghe: solo i film della saga
                films = films.filter((film) => faParteDellaSaga(film.Title, query))
            } else if (films.length === 0) {
                // ricerca senza risultati: riprovo con la parola più lunga
                const parola = parolaPiuLunga(query)
                // se il testo era una parola sola, riprovare sarebbe la stessa fetch
                if (parola !== query) {
                    films = await cercaSuOmdb(parola, url)
                    if (films.length > 0) {
                        avviso = `No results for "${query}". Showing results for "${parola}".`
                    }
                }
            }

            if (films.length === 0) {
                avviso = `No results for "${query}": check your spelling.`
            }

            this.setState({ films, avviso })
        } catch (err) {
            this.setState({ errore: err.message })
        } finally {
            this.setState({ isLoading: false })
        }
    }

    // true se il film è già in "My List" (la lista arriva da App come prop)
    isNellaLista = (film) => this.props.miaLista.some((f) => f.imdbID === film.imdbID)

    // Click sul cuore: aggiunge o toglie il film da "My List".
    // stopPropagation ferma il click qui: senza, arriverebbe anche al poster-box
    // che sta sotto e aprirebbe la modale.
    clickCuore = (e, film) => {
        e.stopPropagation()
        this.props.onToggleLista(film)
    }

    // Una riga di locandine: perRiga = quante colonne (2, 3, 4, 5 o 6).
    // Ogni locandina è dentro un contenitore (poster-box) che contiene anche il riquadro con titolo e anno, compare all'hover
    renderRiga = (lista, perRiga) => (
        <Row xs={perRiga} className="g-2">
            {lista.map((film) => (
                <Col key={film.imdbID}>
                    <div
                        className="poster-box"
                        onClick={() => this.setState({ filmSelezionato: film })}
                    >
                        <img src={film.Poster} alt={film.Title} className="poster" />

                        {/* cuore in alto a destra: vuoto = non in lista, pieno e rosso = in lista */}
                        <button
                            type="button"
                            className={this.isNellaLista(film) ? 'cuore-btn attivo' : 'cuore-btn'}
                            onClick={(e) => this.clickCuore(e, film)}
                            aria-label={this.isNellaLista(film) ? 'Remove from My List' : 'Add to My List'}
                        >
                            {this.isNellaLista(film) ? CUORE_PIENO : CUORE_VUOTO}
                        </button>

                        <div className="poster-info">
                            <span className="poster-titolo">{film.Title}</span>
                            <span className="poster-anno">{film.Year}</span>
                        </div>
                    </div>
                </Col>
            ))}
        </Row>
    )

    // Se i film non stanno in una slide, carosello con slide da perSlide film, altrimenti una riga semplice, senza frecce.
    // Con la prop griglia (pagina "My List") niente carosello: la Row va a capo da sola su più righe.
    renderCarosello = (perSlide) => {
        // film dalle props ("My List") oppure dallo state (fetch di OMDb)
        const films = this.props.films || this.state.films
        if (this.props.griglia || films.length <= perSlide) return this.renderRiga(films, perSlide)

        return (
            <Carousel interval={null} indicators={false} className="carosello-film">
                {dividiInGruppi(films, perSlide).map((gruppo) => (
                    <Carousel.Item key={gruppo[0].imdbID}>
                        {this.renderRiga(gruppo, perSlide)}
                    </Carousel.Item>
                ))}
            </Carousel>
        )
    }

    render() {
        const { isLoading, errore, filmSelezionato, avviso } = this.state

        return (
            <section className="mb-4">
                <h4 className="mb-2">{this.props.title}</h4>

                {isLoading && (
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Caricamento...</span>
                    </Spinner>
                )}

                {errore && (
                    <Alert variant="warning">Errore nel caricamento: {errore}</Alert>
                )}

                {avviso && (
                    <Alert variant="secondary" className="py-2 small">{avviso}</Alert>
                )}

                {/* tre versioni del carosello: Bootstrap ne mostra una sola, in base alla larghezza dello schermo */}
                {VERSIONI_CAROSELLO.map((versione) => (
                    <div key={versione.classe} className={versione.classe}>
                        {this.renderCarosello(versione.perSlide)}
                    </div>
                ))}

                {filmSelezionato && (
                    <CommentArea
                        film={filmSelezionato}
                        show
                        onHide={() => this.setState({ filmSelezionato: null })}
                        miaLista={this.props.miaLista}
                        onToggleLista={this.props.onToggleLista}
                    />
                )}
            </section>
        )
    }
}

export default MovieRow
