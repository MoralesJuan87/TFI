import React, { useState, useEffect } from "react";

const API_NOTIFICACIONES = "http://localhost:8000/api/notificaciones";
const API_USUARIOS = "http://localhost:8000/api/usuarios"; // para listar destinatarios

const Notificaciones = () => {
  const [destinatarios, setDestinatarios] = useState([]);
  const [rol, setRol] = useState("alumno");
  const [mensaje, setMensaje] = useState("");
  const [notificaciones, setNotificaciones] = useState([]);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const idProfesor = localStorage.getItem("id_usuario");

  // Obtener usuarios por rol (alumnos, tutores, profesores)
  const obtenerDestinatarios = async () => {
    try {
      const res = await fetch(`${API_USUARIOS}?rol=${rol}`);
      if (!res.ok) throw new Error("Error al obtener destinatarios");
      const data = await res.json();
      setDestinatarios(data);
    } catch (err) {
      setError(err.message);
    }
  };

  // Obtener historial de notificaciones
  const obtenerNotificaciones = async () => {
    try {
      const res = await fetch(`${API_NOTIFICACIONES}/${idProfesor}`);
      if (!res.ok) throw new Error("Error al obtener notificaciones");
      const data = await res.json();
      setNotificaciones(data);
    } catch (err) {
      setError(err.message);
    }
  };

  // Enviar notificación
  const enviarNotificacion = async (e) => {
    e.preventDefault();
    const destinatarioSelect = document.getElementById("destinatario");
    const id_destinatario = destinatarioSelect.value;

    if (!id_destinatario || !mensaje) {
      setError("Selecciona destinatario y escribe un mensaje");
      return;
    }

    const body = {
      id_emisor: idProfesor,
      id_receptor: id_destinatario,
      rol_destinatario: rol,
      mensaje,
    };

    try {
      const res = await fetch(API_NOTIFICACIONES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Error al enviar notificación");
      setOk("✅ Notificación enviada con éxito");
      setMensaje("");
      obtenerNotificaciones();
    } catch (err) {
      setError(err.message);
    }
  };

  // Eliminar notificación
  const eliminarNotificacion = async (id) => {
    if (!window.confirm("¿Eliminar esta notificación?")) return;
    try {
      const res = await fetch(`${API_NOTIFICACIONES}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error al eliminar notificación");
      setNotificaciones(notificaciones.filter((n) => n.id_notificacion !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    obtenerDestinatarios();
    obtenerNotificaciones();
  }, [rol]);

  return (
    <div className="panel-notificaciones">
      <h2>🔔 Enviar Notificaciones</h2>

      <form className="form-notificacion" onSubmit={enviarNotificacion}>
        <div className="fila">
          <label>Enviar a:</label>
          <select value={rol} onChange={(e) => setRol(e.target.value)}>
            <option value="alumno">Alumnos</option>
            <option value="tutor">Tutores</option>
            <option value="profesor">Profesores</option>
          </select>
        </div>

        <div className="fila">
          <label>Destinatario:</label>
          <select id="destinatario">
            <option value="">Seleccionar</option>
            {destinatarios.map((d) => (
              <option key={d.id_usuario} value={d.id_usuario}>
                {d.nombre} {d.apellido}
              </option>
            ))}
          </select>
        </div>

        <textarea
          placeholder="Escribe el mensaje..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        ></textarea>

        <button type="submit">Enviar Notificación</button>
      </form>

      {ok && <p className="mensaje-ok">{ok}</p>}
      {error && <p className="mensaje-error">{error}</p>}

      <h3>📜 Historial de Notificaciones Enviadas</h3>
      {notificaciones.length === 0 ? (
        <p>No se han enviado notificaciones aún.</p>
      ) : (
        <table className="tabla-notificaciones">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Destinatario</th>
              <th>Mensaje</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {notificaciones.map((n) => (
              <tr key={n.id_notificacion}>
                <td>{n.fecha_envio}</td>
                <td>{n.nombre_receptor}</td>
                <td>{n.mensaje}</td>
                <td>
                  <button
                    className="btn-eliminar"
                    onClick={() => eliminarNotificacion(n.id_notificacion)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Notificaciones;
