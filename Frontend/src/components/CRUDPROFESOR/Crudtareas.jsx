import React, { useState, useEffect } from "react";

const CrudTareas = () => {
  const [tareas, setTareas] = useState([]);
  const [form, setForm] = useState({ titulo: "", descripcion: "", fecha_entrega: "" });
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const API_URL = "http://localhost:8000/api/tareas";

  const cargarTareas = () => {
    const idDocente = localStorage.getItem("id_docente");
    if (!idDocente) {
      setError("⚠️ No se encontró el ID del docente en localStorage");
      return;
    }

    fetch(`${API_URL}/${idDocente}`)
      .then((res) => res.json())
      .then(setTareas)
      .catch(() => setError("Error al cargar tareas"));
  };

  useEffect(() => {
    cargarTareas();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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
        setMensaje(editando ? "Tarea actualizada" : "Tarea agregada");
        setForm({ titulo: "", descripcion: "", fecha_entrega: "" });
        setEditando(null);
        cargarTareas();
      })
      .catch(() => setError("Error al guardar tarea"));
  };

  const eliminarTarea = (id) => {
    if (!window.confirm("¿Eliminar tarea?")) return;
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => {
        setMensaje("Tarea eliminada");
        cargarTareas();
      })
      .catch(() => setError("Error al eliminar tarea"));
  };

  const editarTarea = (t) => {
    setEditando(t.id_tarea);
    setForm({ titulo: t.titulo, descripcion: t.descripcion, fecha_entrega: t.fecha_entrega });
  };

  return (
    <div className="container">
      <h2>📝 Tareas</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {mensaje && <p style={{ color: "green" }}>{mensaje}</p>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="titulo" placeholder="Título" value={form.titulo} onChange={handleChange} required />
        <input type="text" name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} required />
        <input type="date" name="fecha_entrega" value={form.fecha_entrega} onChange={handleChange} required />
        <button type="submit">{editando ? "Actualizar" : "Agregar"}</button>
      </form>

      <table border="1" cellPadding="6" style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Título</th>
            <th>Descripción</th>
            <th>Entrega</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {tareas.map((t) => (
            <tr key={t.id_tarea}>
              <td>{t.titulo}</td>
              <td>{t.descripcion}</td>
              <td>{t.fecha_entrega}</td>
              <td>
                <button onClick={() => editarTarea(t)}>✏️</button>
                <button onClick={() => eliminarTarea(t.id_tarea)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CrudTareas;
