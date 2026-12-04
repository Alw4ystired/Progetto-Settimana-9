import { Component } from 'react'
import { Modal, Form, Button, Alert, ListGroup, Badge, Spinner, Row, Col } from 'react-bootstrap'
import { FaStar, FaPlus, FaCheck } from 'react-icons/fa'
import { COMMENTS_URL, OMDB_DETTAGLI_URL, authHeaders } from '../config.js'

const statoForm = { comment: '', rate: '1' }

// Dice se OMDb ha davvero quel dato. Quando un'informazione manca, OMDb non la toglie ma scrive "N/A", con questa funzione mostro solo i campi che hanno un valore vero.
const haValore = (valore) => valore && valore !== 'N/A'

class CommentArea extends Component {
  state = {
    // recensioni del film: le carica componentDidMount
    commenti: [],
    isLoading: false,
    errore: null,
    inviato: false,
    nuovo: statoForm,
    // dettagli del film (OMDb): stati separati, così un errore sui dettagli non si confonde con un errore sulle recensioni
    dettagli: null,
    isLoadingDettagli: false,
    erroreDettagli: null,
  }

  // la modale viene montata quando clicchi un film: qui partono insieme la GET dei dettagli e quella delle recensioni
  componentDidMount() {
    this.caricaDettagli()
    this.caricaCommenti()
  }

  // Chiede a OMDb i dettagli del film cliccato (trama, durata, generi, cast...).
  // OMDb non vuole il token, quindi niente authHeaders.
  caricaDettagli = async () => {
    this.setState({ isLoadingDettagli: true, erroreDettagli: null })
    try {
      const response = await fetch(OMDB_DETTAGLI_URL + this.props.film.imdbID)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const dati = await response.json()
      // come per la ricerca: OMDb risponde 200 anche quando qualcosa va storto
      if (dati.Response === 'False') throw new Error(dati.Error)
      this.setState({ dettagli: dati })
    } catch (err) {
      this.setState({ erroreDettagli: err.message })
    } finally {
      this.setState({ isLoadingDettagli: false })
    }
  }

  caricaCommenti = async () => {
    this.setState({ isLoading: true, errore: null })
    try {
      const response = await fetch(COMMENTS_URL + this.props.film.imdbID, {
        headers: authHeaders(),
      })
      if (response.status === 401) throw new Error('invalid or expired token')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const commenti = await response.json()
      this.setState({ commenti })
    } catch (err) {
      this.setState({ errore: `Loading failed: ${err.message}` })
    } finally {
      this.setState({ isLoading: false })
    }
  }

  // un solo handler per testo e valutazione: usa il name del campo
  handleChange = (e) => {
    const { name, value } = e.target
    this.setState((prev) => ({
      nuovo: { ...prev.nuovo, [name]: value },
      inviato: false,
    }))
  }

  handleSubmit = async (e) => {
    e.preventDefault()
    this.setState({ errore: null, inviato: false })
    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({
          comment: this.state.nuovo.comment,
          rate: Number(this.state.nuovo.rate),
          elementId: this.props.film.imdbID,
        }),
      })
      if (response.status === 401) throw new Error('invalid or expired token')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const salvato = await response.json()
      // aggiorna lo stato senza mutarlo e svuota il form
      this.setState((prev) => ({
        commenti: [...prev.commenti, salvato],
        nuovo: statoForm,
        inviato: true,
      }))
    } catch (err) {
      this.setState({ errore: `Submit failed: ${err.message}` })
    }
  }

  eliminaCommento = async (id) => {
    this.setState({ errore: null, inviato: false })
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      if (response.status === 401) throw new Error('you can only delete your own reviews')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      this.setState((prev) => ({
        commenti: prev.commenti.filter((c) => c._id !== id),
      }))
    } catch (err) {
      this.setState({ errore: `Delete failed: ${err.message}` })
    }
  }

  // Parte alta della modale: locandina a sinistra, informazioni a destra. Titolo e locandina arrivano subito dalle props il resto compare quando arriva la risposta di OMDb
  renderDettagli = () => {
    const { film, miaLista, onToggleLista } = this.props
    const { dettagli, isLoadingDettagli, erroreDettagli } = this.state
    // il film è già nella lista? decide testo e aspetto del bottone
    const nellaLista = miaLista.some((f) => f.imdbID === film.imdbID)

    return (
      <Row className="g-3 mb-3">
        <Col xs={4}>
          <img src={film.Poster} alt={film.Title} className="dettagli-poster" />
        </Col>

        <Col xs={8}>
          <h5 className="mb-2">{film.Title}</h5>

          {/* aggiunge o toglie il film da "My List" (la lista vive in App) */}
          <Button
            size="sm"
            variant={nellaLista ? 'light' : 'outline-light'}
            className="mb-2"
            onClick={() => onToggleLista(film)}
          >
            {nellaLista ? <FaCheck className="me-1" /> : <FaPlus className="me-1" />}
            {nellaLista ? 'In My List' : 'My List'}
          </Button>


          {isLoadingDettagli && (
            <Spinner animation="border" size="sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          )}

          {erroreDettagli && (
            <Alert variant="warning" className="py-2 small">
              Details unavailable: {erroreDettagli}
            </Alert>
          )}

          {dettagli && (
            <>
              {/* anno · durata · classificazione, saltando quelli "N/A" */}
              <p className="small text-secondary mb-2">
                {[dettagli.Year, dettagli.Runtime, dettagli.Rated].filter(haValore).join(' · ')}
              </p>

              {haValore(dettagli.imdbRating) && (
                <p className="small mb-2">
                  <FaStar className="text-warning me-1" />
                  {dettagli.imdbRating}/10 on IMDb
                </p>
              )}

              {/* "Action, Adventure, Sci-Fi" → un Badge per ogni genere */}
              {haValore(dettagli.Genre) && (
                <div className="d-flex flex-wrap gap-1 mb-2">
                  {dettagli.Genre.split(', ').map((genere) => (
                    <Badge key={genere} bg="secondary">{genere}</Badge>
                  ))}
                </div>
              )}

              {haValore(dettagli.Plot) && <p className="small mb-2">{dettagli.Plot}</p>}

              {haValore(dettagli.Director) && (
                <p className="small text-secondary mb-1">
                  <strong>Director:</strong> {dettagli.Director}
                </p>
              )}

              {haValore(dettagli.Actors) && (
                <p className="small text-secondary mb-0">
                  <strong>Cast:</strong> {dettagli.Actors}
                </p>
              )}
            </>
          )}
        </Col>
      </Row>
    )
  }

  render() {
    const { commenti, isLoading, errore, inviato, nuovo } = this.state
    const { show, onHide } = this.props

    return (
      <Modal show={show} onHide={onHide} centered size="lg" contentClassName="modal-nero">
        <Modal.Header closeButton>
          <Modal.Title className="fs-6">Movie reviews</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {this.renderDettagli()}

          <hr className="border-secondary" />

          <Form onSubmit={this.handleSubmit}>
            <Form.Group className="mb-2" controlId="comment">
              <Form.Label className="small">Review</Form.Label>
              <Form.Control
                name="comment"
                size="sm"
                placeholder="Write your review here"
                value={nuovo.comment}
                onChange={this.handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-2" controlId="rate">
              <Form.Label className="small">Rating</Form.Label>
              <Form.Select
                name="rate"
                size="sm"
                value={nuovo.rate}
                onChange={this.handleChange}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </Form.Select>
            </Form.Group>

            <Button type="submit" size="sm">Submit</Button>
          </Form>

          {inviato && (
            <Alert variant="success" className="mt-3 mb-0 py-2 small">
              Review submitted!
            </Alert>
          )}
          {errore && (
            <Alert variant="danger" className="mt-3 mb-0 py-2 small">
              {errore}
            </Alert>
          )}

          <h6 className="mt-3 small fw-semibold">Reviews</h6>

          {isLoading && (
            <Spinner animation="border" size="sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          )}

          {!isLoading && !errore && commenti.length === 0 && (
            <p className="small text-secondary mb-0">No reviews yet.</p>
          )}

          {commenti.length > 0 && (
            <ListGroup>
              {commenti.map((c) => (
                <ListGroup.Item
                  key={c._id}
                  className="d-flex align-items-center gap-2 small"
                >
                  <Badge bg="warning" text="dark">{c.rate}</Badge>
                  <div className="flex-grow-1">
                    <div>{c.comment}</div>
                    <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                      {c.author}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => this.eliminaCommento(c._id)}
                  >
                    Delete
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Modal.Body>
      </Modal>
    )
  }
}

export default CommentArea