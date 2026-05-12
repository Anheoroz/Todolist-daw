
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


function App() {

  const [showModal, setShowModal] = useState(false)
  const handleOpenModal = () => setShowModal(true)
  const handleCloseModal = () => setShowModal(false)

  const tasks = useTaskStore((state) => state.tasks);
  const goals = useGoalStore((state) => state.goals);
  const isActiveMenu = menuStore((state) => state.menu.active);

useEffect(() => {
  useTaskStore.getState().setTasks([
    { id: 1, name: 'Tarea 1', description: 'Descripción de la tarea 1', dueDate: '2024-12-31' },
    { id: 2, name: 'Tarea 2', description: 'Descripción de la tarea 2', dueDate: '2024-11-30' },
  ]);

  useGoalStore.getState().setGoals([
    { id: 1, name: 'Meta 1', description: 'Descripción de la meta 1', dueDate: '2025-01-31' },
    { id: 2, name: 'Meta 2', description: 'Descripción de la meta 2', dueDate: '2025-02-28' },
  ]);

  menuStore.getState().setActive('tasks');
}, []);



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
              <Item key={task.id} {...task} />
            ))
            ) : (
              goals.map((goal) => (
                <Item key={goal.id} {...goal} />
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
