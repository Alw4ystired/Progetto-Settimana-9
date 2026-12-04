import { Component } from 'react'
import { Container } from 'react-bootstrap'
import MyNavbar from './components/MyNavbar.jsx'
import PageHeader from './components/PageHeader.jsx'
import MovieRow from './components/RigaFilm.jsx' // Avevo fatto confusione con lo scaffolding e non riuscivo ad importare in nessun modo un file che avevo creato con nome MoviesRow.jsx, ho creato un nuovo file con nome RigaFilm.jsx ma ho lasciato come era il codice all'interno, quindi il componente si chiama ancora MovieRow
import MyFooter from './components/MyFooter.jsx'

// fuori dal componente: non cambia
const saghe = ['Harry Potter', 'Avengers', 'Star Wars', 'Saw']

// nome con cui "My List" viene salvata nel localStorage del browser
const CHIAVE_MIA_LISTA = 'netflix-mia-lista'

// Legge "My List" salvata nel browser.
// localStorage salva solo stringhe: la lista è salvata come JSON e qui ritorna un array.
// Alla prima visita non c'è niente: getItem restituisce null, quindi si parte da [].
// Il try/catch protegge da un valore rovinato che JSON.parse non riesce a leggere.
const leggiMiaLista = () => {
  try {
    return JSON.parse(localStorage.getItem(CHIAVE_MIA_LISTA)) || []
  } catch {
    return []
  }
}

class App extends Component {
  state = {
    ricerca: '',
    // la lista parte da quella salvata, così sopravvive al ricaricamento della pagina
    miaLista: leggiMiaLista(),
    // false = home con le saghe, true = solo "My List" (si cambia dai link della navbar)
    mostraMiaLista: false,
  }

  // Una nuova ricerca riporta alla home, dove compaiono i risultati.
  // Con testo vuoto (X o Invio a vuoto) toglie solo i risultati e non cambia pagina.
  avviaRicerca = (testo) => {
    if (testo) {
      this.setState({ ricerca: testo, mostraMiaLista: false })
    } else {
      this.setState({ ricerca: '' })
    }
  }

  // Chiamata dai link della navbar: "My List" mostra la lista, tutti gli altri riportano alla home
  cambiaPagina = (link) => {
    this.setState({ mostraMiaLista: link === 'My List' })
  }

  // Aggiunge il film a "My List" se non c'è, lo toglie se c'è già (stesso bottone). Crea sempre un array nuovo, senza modificare lo state, e lo salva anche nel localStorage.
  toggleMiaLista = (film) => {
    const { miaLista } = this.state
    const presente = miaLista.some((f) => f.imdbID === film.imdbID)
    const nuovaLista = presente
      ? miaLista.filter((f) => f.imdbID !== film.imdbID)
      : [...miaLista, film]

    this.setState({ miaLista: nuovaLista })
    localStorage.setItem(CHIAVE_MIA_LISTA, JSON.stringify(nuovaLista))
  }

  // Pagina "My List": i film salvati in griglia, oppure un messaggio se la lista è vuota
  renderMiaLista = () => {
    const { miaLista } = this.state

    if (miaLista.length === 0) {
      return (
        <p className="text-secondary">
          Your list is empty. Tap ♡ on a movie to add it here.
        </p>
      )
    }

    return (
      <MovieRow
        title="Saved titles"
        films={miaLista}
        griglia
        miaLista={miaLista}
        onToggleLista={this.toggleMiaLista}
      />
    )
  }

  // Home: eventuali risultati della ricerca e poi le righe delle saghe
  renderHome = () => {
    const { ricerca, miaLista } = this.state

    return (
      <>
        {/* key = ricerca: a ogni nuova ricerca la riga viene rimontata e rifà la fetch */}
        {ricerca && (
          <MovieRow
            key={ricerca}
            title={`Risultati per "${ricerca}"`}
            query={ricerca}
            miaLista={miaLista}
            onToggleLista={this.toggleMiaLista}
          />
        )}

        {saghe.map((saga) => (
          <MovieRow
            key={saga}
            title={saga}
            query={saga}
            soloSaga
            miaLista={miaLista}
            onToggleLista={this.toggleMiaLista}
          />
        ))}
      </>
    )
  }

  render() {
    const { mostraMiaLista } = this.state
    // la "pagina" attuale: decide il link acceso in navbar e il titolo in alto
    const paginaAttiva = mostraMiaLista ? 'My List' : 'Movies'

    return (
      <>
        <MyNavbar
          onSearch={this.avviaRicerca}
          paginaAttiva={paginaAttiva}
          onCambiaPagina={this.cambiaPagina}
        />
        <Container fluid className="px-4">
          <PageHeader titolo={paginaAttiva} />

          {/* niente pagina HTML nuova: cambia solo cosa viene renderizzato qui */}
          {mostraMiaLista ? this.renderMiaLista() : this.renderHome()}
        </Container>
        <MyFooter />
      </>
    )
  }
}

export default App
