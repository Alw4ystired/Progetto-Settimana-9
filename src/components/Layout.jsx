import { Outlet } from 'react-router'
import { Container } from 'react-bootstrap'
import MyNavbar from './MyNavbar.jsx'
import MyFooter from './MyFooter.jsx'

// Struttura comune a tutte le pagine: navbar e footer restano sempre uguali,
// al posto di <Outlet /> React Router mette la pagina della rotta attuale.
// onSearch arriva da App e viene passata alla navbar, come prima.
const Layout = ({ onSearch }) => (
  <>
    <MyNavbar onSearch={onSearch} />
    <Container fluid className="px-4">
      <Outlet />
    </Container>
    <MyFooter />
  </>
)

export default Layout