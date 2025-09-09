import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Servicios from '../services/Servicios';
import '../styles/todolist.css';

function Todolist({ onSaved }) {
  const navigate = useNavigate();
  const [tarea, setTarea] = useState('');

  const cargarTareas = async () => {
    if (!tarea.trim()) return;
    try {
      const nuevaTarea = { tarea: tarea.trim(), completada: false };
      await Servicios.postTareas(nuevaTarea);
      setTarea('');
      onSaved?.(); // <- avisa al padre
    } catch (error) {
      console.error('Error al guardar tarea:', error);
    }
  };

  return (
    <div className='todolist-container'>
      <input className="input-tarea" type="text" id="tarea" name="tarea" placeholder="Añadir nueva tarea"
        value={tarea} onChange={(e) => setTarea(e.target.value)} />
        <br /> <br />
      <button onClick={cargarTareas}>Añadir Tarea</button>
    </div>
  );
}

export default Todolist;

