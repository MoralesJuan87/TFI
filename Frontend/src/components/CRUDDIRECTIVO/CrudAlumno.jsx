import React, { useState, useEffect } from "react";
import axios from "axios";

const CrudAlumno = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [tutores, setTutores] = useState([]);
  const [form, setForm] = useState({
    legajo: "",
    nombre: "",
    apellido: "",
    dni: "",
    fecha_nacimiento: "",
    id_curso: "",
    id_tutor: ""
  });
  const [editando, setEditando] = useState(null);

  const API_URL = "http://localhost:8000/api";

  // 📥 Obtener alumnos
  const obtenerAlumnos = async () => {
    try {
      const res = await axios.get(`${API_URL}/alumnos`);
      setAlumnos(res.data);
    } catch (err) {
      console.error("Error al obtener alumnos:", err.response?.data || err.message);
    }
  };

  // 📥 Obtener cursos
  const obtenerCursos = async () => {
    try {
      const res = await axios.get(`${API_URL}/cursos`);
      setCursos(res.data);
    } catch (err) {
      console.error("Error al obtener cursos:", err.response?.data || err.message);
    }
  };

  // 📥 Obtener tutores
  const obtenerTutores = async () => {
    try {
      const res = await axios.get(`${API_URL}/tutores`);
      setTutores(res.data);
    } catch (err) {
      console.error("Error al obtener tutores:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    obtenerAlumnos();
    obtenerCursos();
    obtenerTutores();
  }, []);

  // 📝 Manejar cambios en el formulario
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  // ➕ Crear o actualizar alumno
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editando) {
        await axios.put(`${API_URL}/alumnos/${editando}`, form);
        setEditando(null);
      } else {
        await axios.post(`${API_URL}/alumnos`, form);
      }
      setForm({ legajo: "", nombre: "", apellido: "", dni: "", fecha_nacimiento: "", id_curso: "", id_tutor: "" });
      obtenerAlumnos();
    } catch (err) {
      console.error("Error al guardar alumno:", err.response?.data || err.message);
    }
  };

  // ✏️ Editar alumno
  const handleEdit = alumno => {
    setForm({
      legajo: alumno.legajo,
      nombre: alumno.nombre,
      apellido: alumno.apellido,
      dni: alumno.dni,
      fecha_nacimiento: alumno.fecha_nacimiento,
      id_curso: alumno.id_curso || "",
      id_tutor: alumno.id_tutor || ""
    });
    setEditando(alumno.id_alumno);
  };

  // 🗑️ Eliminar alumno
  const handleDelete = async id => {
    if (window.confirm("¿Seguro que quieres eliminar este alumno?")) {
      try {
        await axios.delete(`${API_URL}/alumnos/${id}`);
        obtenerAlumnos();
      } catch (err) {
        console.error("Error al eliminar alumno:", err.response?.data || err.message);
      }
    }
  };

  return (
    <div>
      <h2>CRUD Alumnos</h2>
      <form onSubmit={handleSubmit}>
        <input name="legajo" placeholder="Legajo" value={form.legajo} onChange={handleChange} />
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
        <input name="apellido" placeholder="Apellido" value={form.apellido} onChange={handleChange} />
        <input name="dni" placeholder="DNI" value={form.dni} onChange={handleChange} />
        <input type="date" name="fecha_nacimiento" value={form.fecha_nacimiento} onChange={handleChange} />
        
        <select name="id_curso" value={form.id_curso} onChange={handleChange}>
          <option value="">Seleccionar curso</option>
          {cursos.map(c => <option key={c.id_curso} value={c.id_curso}>{c.nombre}</option>)}
        </select>

        <select name="id_tutor" value={form.id_tutor} onChange={handleChange}>
          <option value="">Seleccionar tutor</option>
          {tutores.map(t => <option key={t.id_tutor} value={t.id_tutor}>{t.nombre} {t.apellido}</option>)}
        </select>

        <button type="submit">{editando ? "Actualizar" : "Crear"}</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>Legajo</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>DNI</th>
            <th>Fecha Nac.</th>
            <th>Curso</th>
            <th>Tutor</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {alumnos.map(a => (
            <tr key={a.id_alumno}>
              <td>{a.legajo}</td>
              <td>{a.nombre}</td>
              <td>{a.apellido}</td>
              <td>{a.dni}</td>
              <td>{a.fecha_nacimiento}</td>
              <td>{a.curso}</td>
              <td>{a.tutor}</td>
              <td>
                <button onClick={() => handleEdit(a)}>Editar</button>
                <button onClick={() => handleDelete(a.id_alumno)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CrudAlumno;
