
import './App.scss'
import { useState } from 'react';
import Item from './components/Item/Item';
import FormTask from './components/form/Form';
import Menu from './components/menu/Menu';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';  
import Container from 'react-bootstrap/Container';
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton';
import Modal from 'react-bootstrap/Modal';

function App() {

  const [showModal, setShowModal] = useState(false)
  const handleOpenModal = () => setShowModal(true)
  const handleCloseModal = () => setShowModal(false)

  return (
  <div className="App">
    <Menu />

    <Container>
      <Row>
        <Col className="d-none d-md-block">
          <FormTask />
        </Col>
      
        <Col>
        <div className="d-md-none overlapping-div" onClick={handleOpenModal}>
                  <AddingMobileButton />
        </div>

          <Row>
            <div className="scrolling">
              <Item />
              <Item />
              <Item />
              <Item />

            </div>
          </Row>
        </Col>
    </Row>
  </Container>

  <Modal show={showModal} onHide={handleCloseModal} centered>
    <Modal.Header closeButton>
      <Modal.Title>Agregar tareas</Modal.Title>
    </Modal.Header>

    <Modal.Body>
      <FormTask />
    </Modal.Body>
  </Modal>



</div>
);
}


export default App
