import PageHeader from '../components/PageHeader.jsx'
import MovieRow from '../components/RigaFilm.jsx'

// fuori dal componente: non cambia
const saghe = ['Harry Potter', 'Avengers', 'Star Wars', 'Saw']

// Pagina dei film (rotte "/" e "/movies"): eventuali risultati della ricerca e poi le saghe.
// È il vecchio renderHome di App, spostato in un componente suo.
const MoviesPage = ({ ricerca, miaLista, onToggleLista }) => (
  <>
    <PageHeader titolo="Movies" />

    {/* key = ricerca: a ogni nuova ricerca la riga viene rimontata e rifà la fetch */}
    {ricerca && (
      <MovieRow
        key={ricerca}
        title={`Results for "${ricerca}"`}
        query={ricerca}
        miaLista={miaLista}
        onToggleLista={onToggleLista}
      />
    )}

    {saghe.map((saga) => (
      <MovieRow
        key={saga}
        title={saga}
        query={saga}
        soloSaga
        miaLista={miaLista}
        onToggleLista={onToggleLista}
      />
    ))}
  </>
)

export default MoviesPage