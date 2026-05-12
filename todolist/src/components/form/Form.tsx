import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.scss'
import { useTaskStore } from '../../store/taskStore';
import { useGoalStore } from '../../store/goalStore';
import { menuStore } from '../../store/menuStore';
import { useRef } from 'react';

type FormTaksProps = {
  onAdd?: () => void;
}

function FormTask({ onAdd }: FormTaksProps) {

const inputRefname = useRef(null as HTMLInputElement | null);
const inputRefDescription = useRef(null as HTMLTextAreaElement | null);
const inputRefDueDate = useRef(null as HTMLInputElement | null);
const isActiveMenu = menuStore((state) => state.menu.active);
const addTask = useTaskStore((state) => state.addTask);
const addGoal = useGoalStore((state) => state.addGoal);

  const handleSubmit = (e: any) => {
    e.preventDefault();

const name = inputRefname.current?.value;
const description = inputRefDescription.current?.value;
const dueDate = inputRefDueDate.current?.value;

if (name && description && dueDate) {
    if (isActiveMenu === 'tasks') {
        addTask({ id: Date.now(), name, description, dueDate });
    } else {
        addGoal({ id: Date.now(), name, description, dueDate });
    }

    if (onAdd) {
        onAdd()
    }
  }
  }
  
  return (
   <div className='space form-margin'>
    <Form onSubmit= {handleSubmit}>

        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" ref={inputRefname} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Descripción</Form.Label>
          <Form.Control as="textarea" rows={3} ref={inputRefDescription} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Fecha Límite</Form.Label>
          <Form.Control type="date" ref={inputRefDueDate} />
        </Form.Group>
      
        <Button variant="primary" type="submit">
          Agregar
        </Button>
      </Form>
    </div>
    
  );
}

export default FormTask;