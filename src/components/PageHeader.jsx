import { Dropdown } from 'react-bootstrap'
import { BsGridFill, BsGrid3X3GapFill } from 'react-icons/bs'

const generi = ['Comedy', 'Drama', 'Fantasy', 'Thriller']

// titolo: arriva da App ("Movies" oppure "My List")
const PageHeader = ({ titolo }) => (
  <div className="d-flex justify-content-between align-items-center my-4">
    <div className="d-flex align-items-center">
      <h2 className="mb-0 me-4">{titolo}</h2>
      <Dropdown>
        <Dropdown.Toggle variant="dark" size="sm" className="genres-btn">
          Genres
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {generi.map((genere) => (
            <Dropdown.Item key={genere} href="#">{genere}</Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </div>
    <div className="d-flex gap-3 fs-4">
      <BsGridFill />
      <BsGrid3X3GapFill />
    </div>
  </div>
)

export default PageHeader