import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Item.scss';

function Item() {
  return (
    <Card>
      <Card.Body>
        <Card.Text className="fw-bold">
          Descripcion
        </Card.Text>
        <Card.Text>
          Descripción 1
        </Card.Text>
        <Card.Text className="fw-bold">
          Fecha de Vencimiento
        </Card.Text>
        <Card.Text>
          15/05/2026
        </Card.Text>
      </Card.Body>
      <Card.Body>
        <Button>Eliminar</Button>
      </Card.Body>
    </Card>
  );
}

export default Item;