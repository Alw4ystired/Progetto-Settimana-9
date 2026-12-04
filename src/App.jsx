import { Container } from 'react-bootstrap'
import MyNavbar from './components/MyNavbar.jsx'
import PageHeader from './components/PageHeader.jsx'
import MoviesRow from './components/MoviesRow.jsx'
import MyFooter from './components/MyFooter.jsx'

// fuori dal componente: non cambia
const saghe = ['Harry Potter', 'Avengers', 'Star Wars']

const App = () => (
  <>
    <MyNavbar />
    <Container fluid className="px-4">
      <PageHeader />
      {saghe.map((saga) => (
        <MoviesRow key={saga} title={saga} />
      ))}
    </Container>
    <MyFooter />
  </>
)

export default App