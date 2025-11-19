import React, { useState, useEffect } from "react";

const CrudAsistencia = () => {
  const [asistencias, setAsistencias] = useState([]);
  const [form, setForm] = useState({ id_curso: "", fecha: "", estado: "Presente" });
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const API_URL = "http://localhost:8000/api/asistencias";

  const cargarAsistencias = () => {
    const idDocente = localStorage.getItem("id_docente");
    if (!idDocente) {
      setError("⚠️ No se encontró el ID del docente en localStorage");
      return;
    }

    fetch(`${API_URL}/${idDocente}`)
      .then((res) => res.json())
      .then(setAsistencias)
      .catch(() => setError("Error al cargar asistencias"));
  };

  useEffect(() => {
    cargarAsistencias();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const metodo = editando ? "PUT" : "POST";
    const url = editando ? `${API_URL}/${editando}` : API_URL;

    fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        setMensaje(editando ? "Asistencia actualizada" : "Asistencia agregada");
        setForm({ id_curso: "", fecha: "", estado: "Presente" });
        setEditando(null);
        cargarAsistencias();
      })
      .catch(() => setError("Error al guardar asistencia"));
  };

  const eliminarAsistencia = (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta asistencia?")) return;

    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => {
        setMensaje("Asistencia eliminada");
        cargarAsistencias();
      })
      .catch(() => setError("Error al eliminar asistencia"));
  };

  const editarAsistencia = (a) => {
    setEditando(a.id_asistencia);
    setForm({
      id_curso: a.id_curso,
      fecha: a.fecha.split("T")[0],
      estado: a.estado,
    });
  };

  return (
    <div className="container">
      <h2>📋 Asistencias</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {mensaje && <p style={{ color: "green" }}>{mensaje}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="id_curso"
          placeholder="ID del curso"
          value={form.id_curso}
          onChange={handleChange}
          required
        />
        <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required />
        <select name="estado" value={form.estado} onChange={handleChange}>
          <option>Presente</option>
          <option>Ausente</option>
          <option>Tarde</option>
        </select>
        <button type="submit">{editando ? "Actualizar" : "Agregar"}</button>
      </form>

      <table border="1" cellPadding="6" style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Curso</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {asistencias.map((a) => (
            <tr key={a.id_asistencia}>
              <td>{a.fecha}</td>
              <td>{a.curso}</td>
              <td>{a.estado}</td>
              <td>
                <button onClick={() => editarAsistencia(a)}>✏️</button>
                <button onClick={() => eliminarAsistencia(a.id_asistencia)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CrudAsistencia;
