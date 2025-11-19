import React, { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../App";
import "../../CSS/tutor.css";

const PanelTutor = () => {
  const [activeSection, setActiveSection] = useState("asistencia");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedAlumno, setSelectedAlumno] = useState(null);
  const [alumnos, setAlumnos] = useState([]);
  const [asistencias, setAsistencias] = useState([]);
  const [calificaciones, setCalificaciones] = useState([]);
  const [tareas, setTareas] = useState([]);
  const [notificaciones, setNotificaciones] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const [idTutor, setIdTutor] = useState(() => {
    // Intentar sacar id_tutor del contexto auth o del localStorage
    try {
      const authUser = JSON.parse(localStorage.getItem("usuario") || "null");
      if (authUser && authUser.id_tutor) return authUser.id_tutor;
      const idFromStorage = localStorage.getItem("id_tutor");
      if (idFromStorage) return Number(idFromStorage);
      return null;
    } catch {
      return null;
    }
  });

  const auth = useAuth();
  const navigate = useNavigate();

  // Redirigir si no es tutor o no tiene token válido
  useEffect(() => {
    const roleStr = (localStorage.getItem("role") || "").toString();
    const role = roleStr ? Number(roleStr) : null;
    if (!auth?.token && !localStorage.getItem("token")) {
      navigate("/", { replace: true });
      return;
    }
    // Si hay rol pero no es tutor -> mandar a home
    if (role && role !== 2) {
      navigate("/home", { replace: true });
      return;
    }
  }, [auth?.token, navigate]);

  // Si no tenemos idTutor, intentamos volver a obtenerlo desde el backend usando id_usuario
  useEffect(() => {
    const asegurarseIdTutor = async () => {
      if (idTutor) return;
      try {
        const authUser = JSON.parse(localStorage.getItem("usuario") || "null");
        const id_usuario = authUser?.id_usuario || authUser?.id;
        if (!id_usuario) return;

        const base = import.meta.env.VITE_API_URL || "http://localhost:8000";
        const url = `${base}/api/tutores/por-usuario/${id_usuario}`; // endpoint que devuelve tutor por id_usuario
        const res = await fetch(url, { headers: localStorage.getItem("token") ? { Authorization: `Bearer ${localStorage.getItem("token")}` } : {} });
        if (!res.ok) return;
        const data = await res.json();
        // Esperamos { id_tutor: 14, id_usuario: 26, nombre: "..."}
        if (data && (data.id_tutor || data.id)) {
          const resolvedId = data.id_tutor || data.id;
          setIdTutor(resolvedId);
          localStorage.setItem("id_tutor", String(resolvedId));
        }
      } catch (err) {
        console.warn("No se pudo resolver id_tutor automáticamente:", err);
      }
    };
    asegurarseIdTutor();
  }, [idTutor]);

  // === Obtener alumnos del tutor ===
  useEffect(() => {
    if (!idTutor) return; // esperamos a tener idTutor real
    const cargarAlumnos = async () => {
      try {
        const base = import.meta.env.VITE_API_URL || "http://localhost:8000";
        const url = `${base}/api/tutores/${idTutor}/alumnos`;
        let res = await fetch(url, { headers: localStorage.getItem("token") ? { Authorization: `Bearer ${localStorage.getItem("token")}` } : {} });
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const data = await res.json();
        const arrayAlumnos = Array.isArray(data) ? data : [data];
        setAlumnos(arrayAlumnos);
        if (arrayAlumnos.length > 0) setSelectedAlumno(arrayAlumnos[0]);
        console.log("👩‍🎓 Alumnos recibidos:", arrayAlumnos);
      } catch (err) {
        console.error("❌ Error al cargar alumnos:", err);
      }
    };
    cargarAlumnos();
  }, [idTutor]);

  // === Cargar datos del alumno seleccionado ===
  useEffect(() => {
    if (!selectedAlumno?.id_alumno) return;

    const cargarDatosAlumno = async () => {
      try {
        const base = import.meta.env.VITE_API_URL || "http://localhost:8000";
        const helpers = [
          { key: 'asistencias', url: `${base}/api/asistencias/${selectedAlumno.id_alumno}` },
          { key: 'calificaciones', url: `${base}/api/calificaciones/${selectedAlumno.id_alumno}` },
          { key: 'tareas', url: `${base}/api/tareas/${selectedAlumno.id_alumno}` },
          { key: 'notificaciones', url: `${base}/api/notificaciones/${idTutor}` }
        ];

        for (const h of helpers) {
          let res = await fetch(h.url, { headers: localStorage.getItem("token") ? { Authorization: `Bearer ${localStorage.getItem("token")}` } : {} });
          if (!res.ok) {
            console.warn(`No se pudieron obtener ${h.key}: ${res.status}`);
            continue;
          }
          const data = await res.json();
          const arr = Array.isArray(data) ? data : [data];
          if (h.key === 'asistencias') setAsistencias(arr);
          if (h.key === 'calificaciones') setCalificaciones(arr);
          if (h.key === 'tareas') setTareas(arr);
          if (h.key === 'notificaciones') {
            const noLeidas = arr.filter((n) => Number(n.leido) === 0);
            setNotificaciones(noLeidas);
          }
        }
      } catch (err) {
        console.error("❌ Error al cargar datos del alumno:", err);
      }
    };

    cargarDatosAlumno();
  }, [selectedAlumno, idTutor]);

  // Helper para mostrar valores que pueden ser objetos
  const renderValor = (v) => {
    if (v === null || v === undefined) return "—";
    if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") return v;
    if (typeof v === "object") {
      if (v.texto) return String(v.texto);
      if (v.mensaje) return String(v.mensaje);
      if (v.nombre) return String(v.nombre);
      try {
        return JSON.stringify(v);
      } catch {
        return String(v);
      }
    }
    return String(v);
  };

  // === Marcar notificación como leída ===
  const marcarComoLeida = async (id_notificacion) => {
    try {
      const base = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const url = `${base}/api/notificaciones/${id_notificacion}/leido`;
      const res = await fetch(url, { 
        method: "PATCH", 
        headers: { 
          "Content-Type": "application/json", 
          ...(localStorage.getItem("token") ? { Authorization: `Bearer ${localStorage.getItem("token")}` } : {})
        }, 
        body: JSON.stringify({ leido: 1 }) 
      });
      if (res.ok) {
        setNotificaciones((prev) =>
          prev.filter((n) => n.id_notificacion !== id_notificacion)
        );
      }
    } catch (error) {
      console.error("❌ Error al marcar notificación como leída:", error);
    }
  };

  return (
    <div className="container">
      <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>

      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <h2>Aula Virtual</h2>
        <ul>
          <li>
            <button onClick={() => setActiveSection("asistencia")} className={activeSection === "asistencia" ? "active" : ""}>Asistencia</button>
          </li>
          <li>
            <button onClick={() => setActiveSection("calificaciones")} className={activeSection === "calificaciones" ? "active" : ""}>Calificaciones</button>
          </li>
          <li>
            <button onClick={() => setActiveSection("tareas")} className={activeSection === "tareas" ? "active" : ""}>Tareas</button>
          </li>
        </ul>
      </aside>

      <main className="main-content">
        <div className="header">
          <h1>BIENVENIDO/A <span>TUTOR/A DE {renderValor(selectedAlumno?.nombre) || "—"}</span></h1>

          <div className="notification-wrapper">
            <button className={`notification-bell ${notificaciones.length > 0 ? "new" : ""}`} onClick={() => setShowNotifications(!showNotifications)}>
              <Bell size={24} />
              {notificaciones.length > 0 && <span className="notification-badge">{notificaciones.length}</span>}
            </button>

            {showNotifications && (
              <div className="notification-dropdown">
                {notificaciones.length > 0 ? (
                  notificaciones.map((n) => (
                    <div key={n.id_notificacion} className="notification-item" onClick={() => marcarComoLeida(n.id_notificacion)}>
                      <p><strong>{renderValor(n.titulo) || "Nueva notificación"}</strong></p>
                      <p>{renderValor(n.mensaje)}</p>
                      <small>{renderValor(n.fecha_envio) ? new Date(renderValor(n.fecha_envio)).toLocaleString("es-AR") : "—"}</small>
                    </div>
                  ))
                ) : (
                  <p className="no-notif">No hay notificaciones nuevas</p>
                )}
              </div>
            )}
          </div>

          <div className="alumno-selector">
            <label htmlFor="alumno">Cambiar alumno:</label>
            <select
              id="alumno"
              value={selectedAlumno?.id_alumno || ""}
              onChange={(e) => {
                const alumno = alumnos.find(a => a.id_alumno === parseInt(e.target.value));
                setSelectedAlumno(alumno);
              }}
            >
              {alumnos.map((alumno) => (
                <option key={alumno.id_alumno} value={alumno.id_alumno}>{renderValor(alumno.nombre)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="content-section">
          {activeSection === "asistencia" && (
            <>
              <h2>Asistencias</h2>
              {asistencias.length > 0 ? (
                <table className="data-table">
                  <thead><tr><th>Fecha</th><th>Curso</th><th>Estado</th></tr></thead>
                  <tbody>
                    {asistencias.map((a) => (<tr key={a.id_asistencia}><td>{renderValor(a.fecha)}</td><td>{renderValor(a.curso)}</td><td>{renderValor(a.estado)}</td></tr>))}
                  </tbody>
                </table>
              ) : <p>No hay registros de asistencia</p>}
            </>
          )}

          {activeSection === "calificaciones" && (
            <>
              <h2>Calificaciones</h2>
              {calificaciones.length > 0 ? (
                <ul>{calificaciones.map((c) => (<li key={c.id_calificacion}>{renderValor(c.materia)}: {renderValor(c.nota)}</li>))}</ul>
              ) : <p>No hay calificaciones registradas</p>}
            </>
          )}

          {activeSection === "tareas" && (
            <>
              <h2>Tareas</h2>
              {tareas.length > 0 ? (
                <ul>{tareas.map((t) => (<li key={t.id_tarea}><strong>{renderValor(t.titulo)}</strong> - Entrega: {renderValor(t.fecha_entrega)}</li>))}</ul>
              ) : <p>No hay tareas asignadas</p>}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default PanelTutor;
export { PanelTutor };
