import React, { useState, useEffect } from "react";

const CrudMateriales = () => {
  const [materiales, setMateriales] = useState([]);
  const [form, setForm] = useState({ titulo: "", descripcion: "", archivo: "" });
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const API_URL = "http://localhost:8000/api/materiales";

  const cargarMateriales = () => {
    const idDocente = localStorage.getItem("id_docente");
    if (!idDocente) {
      setError("⚠️ No se encontró el ID del docente en localStorage");
      return;
    }

    fetch(`${API_URL}/${idDocente}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Respuesta inválida del servidor");
        setMateriales(data);
      })
      .catch((err) => setError(`Error al cargar materiales: ${err.message}`));
  };

  useEffect(() => {
    cargarMateriales();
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
      .then((res) => {
        if (!res.ok) throw new Error("Error al guardar");
        return res.json();
      })
      .then(() => {
        setMensaje(editando ? "Material actualizado" : "Material agregado");
        setForm({ titulo: "", descripcion: "", archivo: "" });
        setEditando(null);
        cargarMateriales();
      })
      .catch((err) => setError(`Error al guardar material: ${err.message}`));
  };

  const eliminarMaterial = (id) => {
    if (!window.confirm("¿Eliminar material?")) return;
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Error al eliminar");
        setMensaje("Material eliminado");
        cargarMateriales();
      })
      .catch((err) => setError(`Error al eliminar material: ${err.message}`));
  };

  const editarMaterial = (m) => {
    setEditando(m.id_material);
    setForm({ titulo: m.titulo, descripcion: m.descripcion, archivo: m.archivo });
  };

  return (
    <div className="container">
      <h2>📚 Materiales</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {mensaje && <p style={{ color: "green" }}>{mensaje}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="titulo"
          placeholder="Título"
          value={form.titulo}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="archivo"
          placeholder="URL del archivo"
          value={form.archivo}
          onChange={handleChange}
          required
        />
        <button type="submit">{editando ? "Actualizar" : "Agregar"}</button>
      </form>

      <table border="1" cellPadding="6" style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Título</th>
            <th>Descripción</th>
            <th>Archivo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(materiales) && materiales.length > 0 ? (
            materiales.map((m) => (
              <tr key={m.id_material}>
                <td>{m.titulo}</td>
                <td>{m.descripcion}</td>
                <td>
                  <a href={m.archivo} target="_blank" rel="noopener noreferrer">
                    Ver
                  </a>
                </td>
                <td>
                  <button onClick={() => editarMaterial(m)}>✏️</button>
                  <button onClick={() => eliminarMaterial(m.id_material)}>🗑️</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No hay materiales disponibles.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CrudMateriales;
