import React, { useEffect, useState } from "react";

const CrudCalificaciones = ({ alumno }) => {
  const [calificaciones, setCalificaciones] = useState([]);

  useEffect(() => {
    if (!alumno) return;
    fetch(`http://localhost:8000/api/calificaciones/${alumno.id_alumno}`)
      .then((res) => res.json())
      .then(setCalificaciones)
      .catch((err) => console.error("Error en calificaciones:", err));
  }, [alumno]);

  return (
    <section className="section">
      <h3>📚 Calificaciones</h3>
      <div className="grid">
        {calificaciones.length > 0 ? (
          calificaciones.map((c) => (
            <div className="card" key={c.id_materia}>
              <h4>{c.materia}</h4>
              <p>Promedio: {c.promedio}</p>
            </div>
          ))
        ) : (
          <p>No hay calificaciones registradas.</p>
        )}
      </div>
    </section>
  );
};

export default CrudCalificaciones;
