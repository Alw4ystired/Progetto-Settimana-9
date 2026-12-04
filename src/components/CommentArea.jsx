import { Component } from 'react'
import { Modal, Form, Button, Alert, ListGroup, Badge, Spinner } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config.js'

const statoForm = { comment: '', rate: '1' }

class CommentArea extends Component {
  state = {
    commenti: [],
    isLoading: false,
    errore: null,
    inviato: false,
    nuovo: statoForm,
  }

  // la modale viene montata quando clicchi un film: qui parte la GET
  componentDidMount() {
    this.caricaCommenti()
  }

  caricaCommenti = async () => {
    this.setState({ isLoading: true, errore: null })
    try {
      const response = await fetch(COMMENTS_URL + this.props.film.imdbID, {
        headers: authHeaders(),
      })
      if (response.status === 401) throw new Error('token non valido o scaduto')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const commenti = await response.json()
      this.setState({ commenti })
    } catch (err) {
      this.setState({ errore: `Errore nel caricamento: ${err.message}` })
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
      if (response.status === 401) throw new Error('token non valido o scaduto')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const salvato = await response.json()
      // aggiorna lo stato senza mutarlo e svuota il form
      this.setState((prev) => ({
        commenti: [...prev.commenti, salvato],
        nuovo: statoForm,
        inviato: true,
      }))
    } catch (err) {
      this.setState({ errore: `Invio non riuscito: ${err.message}` })
    }
  }

  eliminaCommento = async (id) => {
    this.setState({ errore: null, inviato: false })
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      if (response.status === 401) throw new Error('puoi eliminare solo le tue recensioni')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      this.setState((prev) => ({
        commenti: prev.commenti.filter((c) => c._id !== id),
      }))
    } catch (err) {
      this.setState({ errore: `Eliminazione non riuscita: ${err.message}` })
    }
  }

  render() {
    const { commenti, isLoading, errore, inviato, nuovo } = this.state
    const { show, onHide } = this.props

    return (
      <Modal show={show} onHide={onHide} centered contentClassName="modal-nero">
        <Modal.Header closeButton>
          <Modal.Title className="fs-6">Recensioni del film</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={this.handleSubmit}>
            <Form.Group className="mb-2" controlId="comment">
              <Form.Label className="small">Recensione</Form.Label>
              <Form.Control
                name="comment"
                size="sm"
                placeholder="Inserisci qui il testo"
                value={nuovo.comment}
                onChange={this.handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-2" controlId="rate">
              <Form.Label className="small">Valutazione</Form.Label>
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

            <Button type="submit" size="sm">Invia</Button>
          </Form>

          {inviato && (
            <Alert variant="success" className="mt-3 mb-0 py-2 small">
              Recensione inviata!
            </Alert>
          )}
          {errore && (
            <Alert variant="danger" className="mt-3 mb-0 py-2 small">
              {errore}
            </Alert>
          )}

          <h6 className="mt-3 small fw-semibold">Recensioni</h6>

          {isLoading && (
            <Spinner animation="border" size="sm" role="status">
              <span className="visually-hidden">Caricamento...</span>
            </Spinner>
          )}

          {!isLoading && !errore && commenti.length === 0 && (
            <p className="small text-secondary mb-0">Ancora nessuna recensione.</p>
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
                    Elimina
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