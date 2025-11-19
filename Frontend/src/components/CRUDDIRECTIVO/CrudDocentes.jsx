import React, { useState, useEffect } from "react";

const CrudDocentes = () => {
  const [docentes, setDocentes] = useState([]);
  const [pendientes, setPendientes] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    titulo: "",
    especialidad: "",
    id_usuario: "",
  });

  const [editando, setEditando] = useState(null);

  const API = "http://localhost:8000/api/profesores";

  const cargarDocentes = async () => {
    const res = await fetch(API);
    setDocentes(await res.json());
  };

  const cargarPendientes = async () => {
    const res = await fetch(`${API}/pendientes`);
    setPendientes(await res.json());
  };

  useEffect(() => {
    cargarDocentes();
    cargarPendientes();
  }, []);

  const aprobarProfesor = async (p) => {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: p.nombre,
        apellido: p.apellido,
        id_usuario: p.id_usuario,
        titulo: "",
        especialidad: ""
      }),
    });

    await fetch(`${API}/pendientes/${p.id}`, { method: "DELETE" });

    cargarDocentes();
    cargarPendientes();
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editando ? "PUT" : "POST";
    const url = editando ? `${API}/${editando}` : API;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ nombre: "", apellido: "", titulo: "", especialidad: "", id_usuario: "" });
    setEditando(null);
    cargarDocentes();
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar docente?")) {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      cargarDocentes();
    }
  };

  return (
    <div className="crud-panel">

      <h2>Solicitudes de Profesores</h2>
      <table className="crud-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>ID Usuario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pendientes.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.apellido}</td>
              <td>{p.id_usuario}</td>
              <td>
                <button onClick={() => aprobarProfesor(p)}>Aprobar ✔</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Profesores Registrados</h2>

      <form className="crud-form" onSubmit={handleSubmit}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input name="apellido" placeholder="Apellido" value={form.apellido} onChange={handleChange} required />
        <input name="titulo" placeholder="Título" value={form.titulo} onChange={handleChange} required />
        <input name="especialidad" placeholder="Especialidad" value={form.especialidad} onChange={handleChange} required />
        <input name="id_usuario" type="number" placeholder="ID Usuario" value={form.id_usuario} onChange={handleChange} />

        <button type="submit">{editando ? "Actualizar" : "Agregar"}</button>
      </form>

      <table className="crud-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Título</th>
            <th>Especialidad</th>
            <th>ID Usuario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {docentes.map((d) => (
            <tr key={d.id_docente}>
              <td>{d.nombre}</td>
              <td>{d.apellido}</td>
              <td>{d.titulo}</td>
              <td>{d.especialidad}</td>
              <td>{d.id_usuario}</td>
              <td>
                <button onClick={() => { setForm(d); setEditando(d.id_docente); }}>✏️</button>
                <button onClick={() => handleDelete(d.id_docente)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default CrudDocentes;
