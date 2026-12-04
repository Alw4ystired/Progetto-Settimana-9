import { Container, Row, Col, Button } from 'react-bootstrap'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const colonne = [
  ['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
  ['Audio Description', 'Investor Relations', 'Legal Notices'],
  ['Help Center', 'Jobs', 'Cookie Preferences'],
  ['Gift Cards', 'Terms of Use', 'Corporate Information'],
]

const MyFooter = () => (
  <footer className="netflix-footer py-5">
    <Container>
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={7}>
          <div className="d-flex gap-3 fs-5 mb-3">
            <a href="#" className="footer-link"><FaFacebook /></a>
            <a href="#" className="footer-link"><FaInstagram /></a>
            <a href="#" className="footer-link"><FaTwitter /></a>
            <a href="#" className="footer-link"><FaYoutube /></a>
          </div>
          <Row xs={2} md={4}>
            {colonne.map((colonna) => (
              <Col key={colonna[0]}>
                {colonna.map((link) => (
                  <p key={link} className="mb-2">
                    <a href="#" className="footer-link">{link}</a>
                  </p>
                ))}
              </Col>
            ))}
          </Row>
          <Button variant="outline-secondary" size="sm" className="service-btn my-3">
            Service Code
          </Button>
          <p className="small mb-0">© 1997-2026 Netflix, Inc.</p>
        </Col>
      </Row>
    </Container>
  </footer>
)

export default MyFooter