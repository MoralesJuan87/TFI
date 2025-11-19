import React, { useEffect, useState } from "react";

const CrudAsistencias = ({ alumno }) => {
  const [asistencias, setAsistencias] = useState([]);

  useEffect(() => {
    if (!alumno) return;
    fetch(`http://localhost:8000/api/asistencias/${alumno.id_alumno}`)
      .then((res) => res.json())
      .then(setAsistencias)
      .catch((err) => console.error("Error en asistencias:", err));
  }, [alumno]);

  return (
    <section className="section">
      <h3>📋 Asistencia</h3>
      <div className="grid">
        {asistencias.length > 0 ? (
          asistencias.map((a) => (
            <div className="card" key={a.id_materia}>
              <h4>{a.materia}</h4>
              <p>{a.presentes} de {a.total} asistencias</p>
            </div>
          ))
        ) : (
          <p>No hay registros de asistencia.</p>
        )}
      </div>
    </section>
  );
};

export default CrudAsistencias;
