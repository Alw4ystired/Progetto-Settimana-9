import { Component } from 'react'
import { Row, Col, Spinner, Alert, Carousel } from 'react-bootstrap'
import { OMDB_URL } from '../config.js'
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
const cercaSuOmdb = async (testo) => {
    const response = await fetch(OMDB_URL + encodeURIComponent(testo))
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const dati = await response.json()
    // OMDb risponde 200 anche quando non trova niente: lo dice dentro il JSON
    if (dati.Response === 'False') {
        if (dati.Error === 'Movie not found!') return []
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

    componentDidMount() {
        this.caricaFilm()
    }

    caricaFilm = async () => {
        const { query, soloSaga } = this.props
        this.setState({ isLoading: true, errore: null, avviso: null })
        try {
            let films = await cercaSuOmdb(query)
            let avviso = null

            if (soloSaga) {
                // righe delle saghe: solo i film della saga
                films = films.filter((film) => faParteDellaSaga(film.Title, query))
            } else if (films.length === 0) {
                // ricerca senza risultati: riprovo con la parola più lunga
                const parola = parolaPiuLunga(query)
                // se il testo era una parola sola, riprovare sarebbe la stessa fetch
                if (parola !== query) {
                    films = await cercaSuOmdb(parola)
                    if (films.length > 0) {
                        avviso = `Nessun risultato per "${query}". Ti mostro i risultati per "${parola}".`
                    }
                }
            }

            if (films.length === 0) {
                avviso = `Nessun risultato per "${query}": controlla come l'hai scritto.`
            }

            this.setState({ films, avviso })
        } catch (err) {
            this.setState({ errore: err.message })
        } finally {
            this.setState({ isLoading: false })
        }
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
                        <div className="poster-info">
                            <span className="poster-titolo">{film.Title}</span>
                            <span className="poster-anno">{film.Year}</span>
                        </div>
                    </div>
                </Col>
            ))}
        </Row>
    )

    // Se i film non stanno in una slide, carosello con slide da perSlide film, altrimenti una riga semplice, senza frecce
    renderCarosello = (perSlide) => {
        const { films } = this.state
        if (films.length <= perSlide) return this.renderRiga(films, perSlide)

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
                    />
                )}
            </section>
        )
    }
}

export default MovieRow
