import React, { useState, useEffect } from "react";
const CrudNotificaciones = () => {
  const API_URL = "http://localhost:8000/api/notificaciones";

  const [notificaciones, setNotificaciones] = useState([]);
  const [nuevaNotificacion, setNuevaNotificacion] = useState({
    titulo: "",
    mensaje: "",
    fecha_envio: "",
    destinatario: "",
  });
  const [editando, setEditando] = useState(null);

  // === Obtener notificaciones del backend ===
  const fetchNotificaciones = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setNotificaciones(data);
    } catch (error) {
      console.error("❌ Error al obtener notificaciones:", error);
    }
  };

  useEffect(() => {
    fetchNotificaciones();
  }, []);

  // === Manejar cambios de input ===
  const handleChange = (e) => {
    setNuevaNotificacion({
      ...nuevaNotificacion,
      [e.target.name]: e.target.value,
    });
  };

  // === Crear o actualizar notificación ===
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const method = editando ? "PUT" : "POST";
      const url = editando ? `${API_URL}/${editando}` : API_URL;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaNotificacion),
      });

      if (!res.ok) throw new Error("Error en la solicitud");

      await fetchNotificaciones(); // recargar lista

      setNuevaNotificacion({
        titulo: "",
        mensaje: "",
        fecha_envio: "",
        destinatario: "",
      });
      setEditando(null);

      alert(
        editando
          ? "✅ Notificación actualizada correctamente"
          : "✅ Notificación creada con éxito"
      );
    } catch (error) {
      console.error("❌ Error al guardar notificación:", error);
      alert("❌ Ocurrió un error al guardar la notificación");
    }
  };

  // === Editar notificación ===
  const handleEdit = (notificacion) => {
    setNuevaNotificacion({
      titulo: notificacion.titulo,
      mensaje: notificacion.mensaje,
      fecha_envio: notificacion.fecha_envio,
      destinatario: notificacion.destinatario,
    });
    setEditando(notificacion.id_notificacion);
  };

  // === Eliminar notificación ===
  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta notificación?")) return;

    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      await fetchNotificaciones();
      alert("🗑️ Notificación eliminada correctamente");
    } catch (error) {
      console.error("❌ Error al eliminar notificación:", error);
    }
  };

  return (
    <div >
      <h1  >📢 Gestión de Notificaciones</h1>

      {/* === Formulario === */}
      <form onSubmit={handleSubmit}> 
        <label>Título</label>
        <input
          type="text"
          name="titulo"
          value={nuevaNotificacion.titulo}
          onChange={handleChange}
          required
         
        />

        <label>Mensaje</label>
        <textarea
          name="mensaje"
          value={nuevaNotificacion.mensaje}
          onChange={handleChange}
          rows="4"
          required
          
        ></textarea>

        <label>Fecha de envío</label>
        <input
          type="date"
          name="fecha_envio"
          value={nuevaNotificacion.fecha_envio}
          onChange={handleChange}
          required
          
        />

        <label>Destinatario</label>
        <select
          name="destinatario"
          value={nuevaNotificacion.destinatario}
          onChange={handleChange}
          required
        
        >
          <option value="">Seleccionar destinatario</option>
          <option value="Todos">Todos</option>
          <option value="Docentes">Docentes</option>
          <option value="Tutores">Tutores</option>
          <option value="Alumnos">Alumnos</option>
        </select>

        <button
          type="submit"
          
        >
          {editando ? "Actualizar Notificación" : "Crear Notificación"}
        </button>
      </form>

      {/* === Tabla === */}
      <table
       
      >
        <thead>
          <tr >
            <th>Título</th>
            <th>Mensaje</th>
            <th>Fecha</th>
            <th>Destinatario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {notificaciones.length === 0 ? (
            <tr>
              <td colSpan="5" >
                No hay notificaciones registradas
              </td>
            </tr>
          ) : (
            notificaciones.map((n) => (
              <tr key={n.id_notificacion}>
                <td>{n.titulo}</td>
                <td>{n.mensaje}</td>
                <td>{n.fecha_envio}</td>
                <td>{n.destinatario}</td>
                <td>
                  <button
                    onClick={() => handleEdit(n)}
                   
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(n.id_notificacion)}
                    
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CrudNotificaciones;
