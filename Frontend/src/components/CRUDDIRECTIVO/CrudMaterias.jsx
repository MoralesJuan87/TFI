import React, { useState, useEffect } from "react";


const CrudMaterias = () => {
  const [materias, setMaterias] = useState([]);
  const [nombre, setNombre] = useState("");
  const [carga, setCarga] = useState("");
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState(null);

  const API_URL = "http://localhost:8000/api/materias";

  const obtenerMaterias = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setMaterias(data);
    } catch {
      setError("Error al cargar las materias");
    }
  };

  useEffect(() => {
    obtenerMaterias();
  }, []);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    const materia = { nombre_materia: nombre, carga_horaria: parseInt(carga) };
    try {
      const url = editando ? `${API_URL}/${editando}` : API_URL;
      const method = editando ? "PUT" : "POST";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(materia),
      });

      setNombre("");
      setCarga("");
      setEditando(null);
      obtenerMaterias();
      setError(null);
    } catch {
      setError("Error al guardar la materia");
    }
  };

  const eliminarMateria = async (id) => {
    if (window.confirm("¿Eliminar esta materia?")) {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      obtenerMaterias();
    }
  };

  return (
    <div className="crud-panel">
      <h2>Gestión de Materias</h2>
      {error && <div className="error-msg">{error}</div>}

      <form className="crud-form" onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Nombre de la materia"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Carga horaria"
          value={carga}
          onChange={(e) => setCarga(e.target.value)}
          min="1"
          required
        />
        <button type="submit">{editando ? "Actualizar" : "Agregar"}</button>
      </form>

      <table className="crud-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Carga Horaria</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {materias.map((m) => (
            <tr key={m.id_materia}>
              <td>{m.id_materia}</td>
              <td>{m.nombre_materia}</td>
              <td>{m.carga_horaria}</td>
              <td>
                <button onClick={() => {
                  setEditando(m.id_materia);
                  setNombre(m.nombre_materia);
                  setCarga(m.carga_horaria);
                }}>✏️</button>
                <button onClick={() => eliminarMateria(m.id_materia)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CrudMaterias;
