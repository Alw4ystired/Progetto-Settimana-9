import { useState } from 'react'
import { Navbar, Nav, Container, Form, Button } from 'react-bootstrap'
import { Link, NavLink, useNavigate, useLocation } from 'react-router'
import { FaBell, FaUser, FaTimes } from 'react-icons/fa'

// Link della navbar: "to" è la rotta di destinazione.
// "Recently Added" non ha una pagina: to = null, resta solo grafico.
const links = [
  { nome: 'Home', to: '/' },
  { nome: 'TV Shows', to: '/tv-shows' },
  { nome: 'Movies', to: '/movies' },
  { nome: 'Recently Added', to: null },
  { nome: 'My List', to: '/my-list' },
]

const MyNavbar = ({ onSearch }) => {
  const [testo, setTesto] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  // Invio o bottone Search: con testo cerca, con campo vuoto cancella la ricerca.
  // I risultati compaiono nella pagina dei film: se sono su un'altra pagina, ci vado.
  const handleSubmit = (e) => {
    e.preventDefault()
    const ricerca = testo.trim()
    onSearch(ricerca)
    const suPaginaFilm = location.pathname === '/' || location.pathname === '/movies'
    if (ricerca && !suPaginaFilm) navigate('/')
  }

  // X: svuota il campo e toglie i risultati
  const pulisciRicerca = () => {
    setTesto('')
    onSearch('')
  }

  return (
    <Navbar expand="lg" className="netflix-nav">
      <Container fluid className="px-4">
        {/* il logo riporta alla pagina principale, senza ricaricare */}
        <Navbar.Brand as={Link} to="/" className="me-5">
          <img src="/logo-netflix.png" alt="Netflix" className="netflix-logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="netflix-navbar" />
        <Navbar.Collapse id="netflix-navbar">
              <Nav className="me-auto">
            {/* NavLink aggiunge da solo la classe "active" al link della pagina attuale */}
            {links.map((link) =>
              link.to ? (
                <Nav.Link key={link.nome} as={NavLink} to={link.to} end>
                  {link.nome}
                </Nav.Link>
              ) : (
                <Nav.Link key={link.nome} href="#" onClick={(e) => e.preventDefault()}>
                  {link.nome}
                </Nav.Link>
              ),
            )}
          </Nav>

          <Form className="d-flex me-4" onSubmit={handleSubmit}>
            <div className="search-box">
              <Form.Control
                size="sm"
                placeholder="Search movies or TV shows"
                className="search-input"
                value={testo}
                onChange={(e) => setTesto(e.target.value)}
              />
              {/* la X compare solo se nel campo c'è del testo */}
              {testo && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={pulisciRicerca}
                  aria-label="Clear search"
                >
                  <FaTimes />
                </button>
              )}
            </div>
            {/* ho messo submit al bottone, funziona anche lui per la ricerca */}
            <Button type="submit" size="sm" variant="outline-light" className="rounded-0 ms-2">
              Search
            </Button>
          </Form>

          <div className="d-flex align-items-center gap-4">
            <span className="nav-icon kids">KIDS</span>
            <span className="nav-icon"><FaBell /></span>
            <span className="nav-icon"><FaUser /></span>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNavbar