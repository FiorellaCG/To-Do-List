import React from 'react';
import '../styles/contador.css';

function Contador({ tareas }) {
  const total = tareas.length;
  const finalizadas = tareas.filter(t => t.completada).length;
  const porcentaje = total ? Math.round((finalizadas / total) * 100) : 0;

  return (
    <div className="contador">
      <div className="contador__texto">
        <span className="contador__titulo">Progreso</span>
        <span className="contador__detalle">{finalizadas} de {total} ({porcentaje}%)</span>
      </div>

      {/* Anillo de progreso con número al centro */}
      <div className="contador__ring" style={{ '--p': `${porcentaje}` }}>
        <span className="contador__ring-num">{finalizadas}</span>
      </div>
    </div>
  );
}

export default Contador;


