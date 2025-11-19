import React, { useState } from "react";
import {
  BookOpen,
  ClipboardList,
  FileText,
  Bell,
  User,
  LogOut,
  Menu,
} from "lucide-react";
import "../../CSS/panelprofesores.css";

import Materiales from "./Crudmateriales";
import Asistencia from "./Crudasitencia";
import Tareas from "./Crudtareas";
import Notificaciones from "./Crudnotificaciones";
import Perfil from "./Crudperfil";

const PanelProfesor = () => {
  const [seccionActiva, setSeccionActiva] = useState("materiales");
  const [sidebarAbierta, setSidebarAbierta] = useState(true);

  const renderSeccion = () => {
    switch (seccionActiva) {
      case "materiales":
        return <Materiales />;
      case "asistencia":
        return <Asistencia />;
      case "tareas":
        return <Tareas />;
      case "notificaciones":
        return <Notificaciones />;
      case "perfil":
        return <Perfil />;
      default:
        return <Materiales />;
    }
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarAbierta ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <h2>Profesor</h2>
          <button
            className="menu-btn"
            onClick={() => setSidebarAbierta(!sidebarAbierta)}
          >
            <Menu size={22} />
          </button>
        </div>

        <ul>
          <li onClick={() => setSeccionActiva("materiales")}>
            <BookOpen /> Materiales
          </li>
          <li onClick={() => setSeccionActiva("asistencia")}>
            <ClipboardList /> Asistencia
          </li>
          <li onClick={() => setSeccionActiva("tareas")}>
            <FileText /> Tareas
          </li>
          <li onClick={() => setSeccionActiva("notificaciones")}>
            <Bell /> Notificaciones
          </li>
          <li onClick={() => setSeccionActiva("perfil")}>
            <User /> Perfil
          </li>
          <li className="logout">
            <LogOut /> Cerrar sesión
          </li>
        </ul>
      </aside>

      {/* Contenido principal */}
      <main className="contenido">{renderSeccion()}</main>
    </div>
  );
};

export default PanelProfesor;
export{PanelProfesor};