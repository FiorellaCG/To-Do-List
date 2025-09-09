import React, { useEffect, useState } from 'react';
import Servicios from '../services/Servicios';
import '../styles/lista.css';

function Lista({ reloadKey }) {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    Servicios.getTareas()
      .then(setTareas)
      .catch(err => console.error('Error al obtener tareas:', err));
  }, [reloadKey]);

  //Completada
  const tareaCompletada = async (id, nuevoValor) => {
    try {
      await Servicios.putTareas(id, { completada: nuevoValor });
      setTareas(prev =>
        prev.map(t => (t.id === id ? { ...t, completada: nuevoValor } : t))
      );
    } catch (e) {
      console.error('Error al actualizar tarea:', e);
    }
  };

  //Eliminar tarea
  const eliminarTarea = async (id) => {
    try {
      const ok = await Servicios.deleteTareas(id);
      if (ok) {
        setTareas(prev => prev.filter(t => t.id !== id));
      }
    } catch (e) {
      console.error('Error al eliminar tarea:', e);
    }
  };

  return (

    
    <div className='lista-tareas'>
      <h2>Lista de Tareas</h2>
      <ul>
        {tareas.map(t => (
          <li key={t.id}>
            <label style={{ cursor: 'pointer' }}>
              <input  type="checkbox" checked={t.completada} onChange={e => tareaCompletada(t.id, e.target.checked)} />
              <span style={t.completada ? { textDecoration: 'line-through', opacity: 0.7 } : undefined}>
                {t.tarea}
              </span>
            </label>
            <button onClick={() => eliminarTarea(t.id)} className='btnEliminar'> Eliminar </button>
          </li>
        ))}
      </ul>
      
    </div>
  );
}

export default Lista;




