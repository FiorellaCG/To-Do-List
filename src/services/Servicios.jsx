async function getTareas() {
    try {
        const response = await fetch('http://localhost:3001/tareas', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const tarea = await response.json()
        return tarea

    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        throw error;
    }
}

async function postTareas(objTarea) {
    try {
        const response = await fetch("http://localhost:3001/tareas", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(objTarea)
        })

        const tarea = await response.json()
        return tarea

    } catch (error) {
        console.error("Hay un error al crear la tarea ", error);
        throw error
    }
}

async function putTareas(id, datos) {
  try {
    const getRes = await fetch(`http://localhost:3001/tareas/${id}`);
    if (!getRes.ok) throw new Error("Error al leer el recurso actual");
    const actual = await getRes.json();

    const cuerpo = { ...actual, ...datos };

    const response = await fetch(`http://localhost:3001/tareas/${id}`, {
      method: "PATCH", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo),
    });

    if (!response.ok) throw new Error("Error al actualizar");
    return await response.json();
  } catch (error) {
    console.error("Hay un error al actualizar en putTareas:", error);
    throw error;
  }
}

async function deleteTareas(id) {
  try {
    const respuesta = await fetch(`http://localhost:3001/tareas/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" }
    });
    return respuesta.ok;
  } catch (error) {
    console.error("Error al eliminar tarea:", error);
    return false;
  }
}


export default { getTareas, postTareas, putTareas, deleteTareas }