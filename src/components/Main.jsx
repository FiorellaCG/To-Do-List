import React, { useState } from 'react';
import Todolist from './Todolist';
import Lista from './lista';
import Contador from './Contador';
import '../styles/main.css';

function TareasPage() {
  const [reloadKey, setReloadKey] = useState(0);
  const [tareas, setTareas] = useState([]);
  const handleSaved = () => setReloadKey(k => k + 1);

  return (
    <>
      <Todolist onSaved={handleSaved} setTareas={setTareas} />
      <Lista reloadKey={reloadKey} tareas={tareas} />
      <Contador tareas={tareas} />
      
    </>
  );
}

export default TareasPage;


