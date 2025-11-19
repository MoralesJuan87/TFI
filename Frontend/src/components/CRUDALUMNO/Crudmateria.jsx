import React, { useEffect, useState } from "react";
import Card from "../Card";

const CrudMaterias = () => {
  const [materias, setMaterias] = useState([]);

  useEffect(() => {
    // Aquí iría tu fetch a la API de materias
    setMaterias([
      { id: 1, nombre: "Matemática", profesor: "Juan Pérez" },
      { id: 2, nombre: "Lengua", profesor: "Ana Gómez" },
      { id: 3, nombre: "Historia", profesor: "Luis Díaz" },
    ]);
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "20px" }}>
      {materias.map((m) => (
        <Card
          key={m.id}
          title={m.nombre}
          content={<p>Profesor: {m.profesor}</p>}
        />
      ))}
    </div>
  );
};

export default CrudMaterias;
