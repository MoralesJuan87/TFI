import React, { useEffect, useState } from "react";

const CrudNotificaciones = ({ idTutor }) => {
  const API_URL = "http://localhost:8000/api/notificaciones";
  const [notificaciones, setNotificaciones] = useState([]);

  useEffect(() => {
    if (!idTutor) return;
    fetch(`${API_URL}/${idTutor}`)
      .then((res) => res.json())
      .then(setNotificaciones)
      .catch((err) => console.error("Error al cargar notificaciones:", err));
  }, [idTutor]);

  return (
    <section className="section">
      <h3>🔔 Notificaciones</h3>
      <div className="grid">
        {notificaciones.length > 0 ? (
          notificaciones.map((n) => (
            <div className="card" key={n.id_notificacion}>
              <h4>{n.titulo}</h4>
              <p>{n.mensaje}</p>
            </div>
          ))
        ) : (
          <p>No hay notificaciones nuevas.</p>
        )}
      </div>
    </section>
  );
};

export default CrudNotificaciones;
