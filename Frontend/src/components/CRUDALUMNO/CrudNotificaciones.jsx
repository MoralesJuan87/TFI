import React, { useEffect, useState } from "react";
import Card from "./Card";

const CrudNotificaciones = () => {
  const [notificaciones, setNotificaciones] = useState([]);

  useEffect(() => {
    // Fetch a notificaciones desde API
    setNotificaciones([
      { id: 1, titulo: "Aviso importante", mensaje: "No hay clases el lunes" },
      { id: 2, titulo: "Entrega de notas", mensaje: "Las notas se publican el viernes" },
    ]);
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "20px" }}>
      {notificaciones.map((n) => (
        <Card
          key={n.id}
          title={n.titulo}
          content={<p>{n.mensaje}</p>}
        />
      ))}
    </div>
  );
};

export default CrudNotificaciones;
