import { Component } from 'react'
import { Navbar, Nav, Container, Form, Button } from 'react-bootstrap'
import { FaBell, FaUser, FaTimes } from 'react-icons/fa'

const links = ['Home', 'TV Shows', 'Movies', 'Recently Added', 'My List']

class MyNavbar extends Component {
  state = { testo: '' }

  // Invio o bottone Cerca: con testo cerca, con campo vuoto cancella la ricerca
  handleSubmit = (e) => {
    e.preventDefault()
    this.props.onSearch(this.state.testo.trim())
  }

  // X: svuota il campo e toglie i risultati
  pulisciRicerca = () => {
    this.setState({ testo: '' })
    this.props.onSearch('')
  }

  render() {
    return (
      <Navbar expand="lg" className="netflix-nav">
        <Container fluid className="px-4">
          <Navbar.Brand className="me-5">
            <img src="/logo-netflix.png" alt="Netflix" className="netflix-logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="netflix-navbar" />
          <Navbar.Collapse id="netflix-navbar">
            <Nav className="me-auto">
              {/* acceso il link della pagina attuale; il click lo comunica ad App */}
              {links.map((link) => (
                <Nav.Link
                  key={link}
                  href="#"
                  active={link === this.props.paginaAttiva}
                  onClick={() => this.props.onCambiaPagina(link)}
                >
                  {link}
                </Nav.Link>
              ))}
            </Nav>

            <Form className="d-flex me-4" onSubmit={this.handleSubmit}>
              <div className="search-box">
                <Form.Control
                  size="sm"
                  placeholder="Search movies or TV shows"
                  className="search-input"
                  value={this.state.testo}
                  onChange={(e) => this.setState({ testo: e.target.value })}
                />
                {/* la X compare solo se nel campo c'è del testo */}
                {this.state.testo && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={this.pulisciRicerca}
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
}

export default MyNavbar