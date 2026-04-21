import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function FormTask() {
  return (
   <div className='space form-margin'>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Descripción</Form.Label>
          <Form.Control as="textarea" rows={3} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Fecha Límite</Form.Label>
          <Form.Control type="date" />
        </Form.Group>
      </Form>

        <Button variant="primary" type="submit">
          Agregar
        </Button>

    </div>
  );
}

export default FormTask;