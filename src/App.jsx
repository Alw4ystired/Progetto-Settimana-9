import { Component } from 'react'
import { Container } from 'react-bootstrap'
import MyNavbar from './components/MyNavbar.jsx'
import PageHeader from './components/PageHeader.jsx'
import MovieRow from './components/RigaFilm.jsx' // Avevo fatto confusione con lo scaffolding e non riuscivo ad importare in nessun modo un file che avevo creato con nome MoviesRow.jsx, ho creato un nuovo file con nome RigaFilm.jsx ma ho lasciato come era il codice all'interno, quindi il componente si chiama ancora MovieRow
import MyFooter from './components/MyFooter.jsx'

// fuori dal componente: non cambia
const saghe = ['Harry Potter', 'Avengers', 'Star Wars', 'Saw']

class App extends Component {
  state = { ricerca: '' }

  avviaRicerca = (testo) => {
    this.setState({ ricerca: testo })
  }

  render() {
    const { ricerca } = this.state

    return (
      <>
        <MyNavbar onSearch={this.avviaRicerca} />
        <Container fluid className="px-4">
          <PageHeader />

          {/* key = ricerca: a ogni nuova ricerca la riga viene rimontata e rifà la fetch */}
          {ricerca && (
            <MovieRow key={ricerca} title={`Risultati per "${ricerca}"`} query={ricerca} />
          )}

          {saghe.map((saga) => (
            <MovieRow key={saga} title={saga} query={saga} soloSaga />
          ))}
        </Container>
        <MyFooter />
      </>
    )
  }
}

export default App