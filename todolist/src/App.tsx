
import './App.scss'
import { useEffect, useState } from 'react';
import Item from './components/Item/Item';
import FormTask from './components/form/Form';
import Menu from './components/menu/Menu';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';  
import Container from 'react-bootstrap/Container';
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton';
import Modal from 'react-bootstrap/Modal';
import { menuStore } from './store/menuStore';
import { useTaskStore } from './store/taskStore';
import { useGoalStore } from './store/goalStore';
import { initializeTasks } from './store/taskStore';
import { initializeGoals } from './store/goalStore';


function App() {

  const tasks = useTaskStore((state) => state.tasks);

  const goals = useGoalStore((state) => state.goals);

  const isActiveMenu = menuStore((state) => state.menu.active);

  useEffect(() => {
    initializeTasks();
    initializeGoals();
  }, []);

  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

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

            {isActiveMenu === 'tasks' ? (
            tasks.map((task) => (
              <Item key={task._id} {...task} />
            ))
            ) : (
              goals.map((goal) => (
                <Item key={goal._id} {...goal} />
            ))
            )}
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
      <FormTask onAdd={handleCloseModal} />
    </Modal.Body>
  </Modal>



</div>
);
}


export default App
