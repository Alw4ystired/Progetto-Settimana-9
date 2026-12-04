import { Row } from 'react-bootstrap'

const MovieRow = ({ title }) => (
  <section className="mb-4">
    <h4 className="mb-2">{title}</h4>
    <Row xs={2} sm={3} md={4} lg={6} className="g-2">
      {/* fetch da aggiungere */}
    </Row>
  </section>
)

export default MovieRow