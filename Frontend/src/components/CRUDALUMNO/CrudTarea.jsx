import React, { useEffect, useState } from "react";
import Card from "./Card";

const CrudTareas = () => {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    // Fetch a tareas desde API
    setTareas([
      { id: 1, titulo: "Ejercicio 1", fecha: "2025-11-20" },
      { id: 2, titulo: "Proyecto Final", fecha: "2025-11-25" },
    ]);
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "20px" }}>
      {tareas.map((t) => (
        <Card
          key={t.id}
          title={t.titulo}
          content={<p>Fecha de entrega: {t.fecha}</p>}
        />
      ))}
    </div>
  );
};

export default CrudTareas;
