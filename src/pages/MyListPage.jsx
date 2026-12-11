import PageHeader from '../components/PageHeader.jsx'
import MovieRow from '../components/RigaFilm.jsx'

// Pagina "My List" (rotta "/my-list"): i titoli salvati, oppure un messaggio se la lista è vuota.
// È il vecchio renderMiaLista di App, spostato in un componente suo.
const MyListPage = ({ miaLista, onToggleLista }) => (
  <>
    <PageHeader titolo="My List" />

    {miaLista.length === 0 ? (
      <p className="text-secondary">
        Your list is empty. Tap ♡ on a movie to add it here.
      </p>
    ) : (
      <MovieRow
        title="Saved titles"
        films={miaLista}
        griglia
        miaLista={miaLista}
        onToggleLista={onToggleLista}
      />
    )}
  </>
)

export default MyListPage