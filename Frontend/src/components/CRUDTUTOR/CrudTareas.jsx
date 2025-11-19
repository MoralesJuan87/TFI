import React, { useEffect, useState } from "react";

const CrudTareas = ({ alumno }) => {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    if (!alumno) return;
    fetch(`http://localhost:8000/api/tareas/${alumno.id_alumno}`)
      .then((res) => res.json())
      .then(setTareas)
      .catch((err) => console.error("Error en tareas:", err));
  }, [alumno]);

  return (
    <section className="section">
      <h3>📝 Tareas</h3>
      <div className="grid">
        {tareas.length > 0 ? (
          tareas.map((t) => (
            <div className="card" key={t.id_tarea}>
              <h4>{t.titulo}</h4>
              <p>{t.estado}</p>
            </div>
          ))
        ) : (
          <p>No hay tareas disponibles.</p>
        )}
      </div>
    </section>
  );
};

export default CrudTareas;
