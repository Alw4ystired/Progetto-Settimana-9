import { Component } from 'react'
import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import MoviesPage from './pages/MoviesPage.jsx'
import TvShowsPage from './pages/TvShowsPage.jsx'
import MyListPage from './pages/MyListPage.jsx'
import NotFound from './pages/NotFound.jsx'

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
  }

  // Chiamata dalla navbar: con testo mostra i risultati, con testo vuoto li toglie.
  // A portare l'utente sulla pagina dei film ci pensa la navbar con useNavigate.
  avviaRicerca = (testo) => {
    this.setState({ ricerca: testo })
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

  render() {
    const { ricerca, miaLista } = this.state

    // la pagina dei film serve due volte (Home e Movies): la preparo una volta sola
    const paginaFilm = (
      <MoviesPage
        ricerca={ricerca}
        miaLista={miaLista}
        onToggleLista={this.toggleMiaLista}
      />
    )

    return (
      <Routes>
        {/* Route "genitore": Layout (navbar + footer) resta fisso, le pagine figlie compaiono nel suo <Outlet /> */}
        <Route path="/" element={<Layout onSearch={this.avviaRicerca} />}>
          {/* index = la pagina di "/" (Home) */}
          <Route index element={paginaFilm} />
          <Route path="movies" element={paginaFilm} />
          <Route
            path="tv-shows"
            element={<TvShowsPage miaLista={miaLista} onToggleLista={this.toggleMiaLista} />}
          />
          <Route
            path="my-list"
            element={<MyListPage miaLista={miaLista} onToggleLista={this.toggleMiaLista} />}
          />
          {/* "*" = qualsiasi indirizzo che non corrisponde a nessuna Route sopra: pagina 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    )
  }
}

export default App
