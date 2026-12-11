import { Button } from 'react-bootstrap'
import { useNavigate, useLocation } from 'react-router'

// Pagina 404: compare per ogni indirizzo che non corrisponde a nessuna rotta (Route path="*").
// useLocation legge l'indirizzo attuale, useNavigate cambia pagina da codice.
const NotFound = () => {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="text-center py-5">
      <h1>404</h1>
      <p className="text-secondary">
        The page <code>{location.pathname}</code> doesn't exist.
      </p>
      <Button variant="danger" className="me-2" onClick={() => navigate('/')}>
        Back to Home
      </Button>
      <Button variant="outline-light" onClick={() => navigate(-1)}>
        Go back
      </Button>
    </div>
  )
}

export default NotFound