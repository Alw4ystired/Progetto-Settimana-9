import { Navbar, Nav, Container } from 'react-bootstrap'
import { FaBell, FaUser } from 'react-icons/fa'

const links = ['Home', 'TV Shows', 'Movies', 'Recently Added', 'My List']

const MyNavbar = () => (
  <Navbar expand="lg" className="netflix-nav">
    <Container fluid className="px-4">
      <Navbar.Brand className="me-5">
        <img src="/logo-netflix.png" alt="Netflix" className="netflix-logo" />
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="netflix-navbar" />
      <Navbar.Collapse id="netflix-navbar">
        <Nav className="me-auto">
          {links.map((link) => (
            <Nav.Link key={link} href="#" active={link === 'TV Shows'}>
              {link}
            </Nav.Link>
          ))}
        </Nav>
        <div className="d-flex align-items-center gap-4">
          <span className="nav-icon kids">KIDS</span>
          <span className="nav-icon"><FaBell /></span>
          <span className="nav-icon"><FaUser /></span>
        </div>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNavbar