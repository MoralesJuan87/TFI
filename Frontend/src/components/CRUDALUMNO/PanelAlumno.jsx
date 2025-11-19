import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../App";
import Navbar from "./Navbar";
import Crudmateria from "./Crudmateria";
import CrudTarea from "./CrudTarea";
import CrudNotificaciones from "./CrudNotificaciones";
import "../../CSS/alumno.css";

const PanelAlumno = () => {
  const [activeSection, setActiveSection] = useState("materias");
  const [usuario, setUsuario] = useState(null);
  const auth = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioGuardado = JSON.parse(localStorage.getItem("usuario") || "{}");
    setUsuario(usuarioGuardado);

    const role = Number(usuarioGuardado.rol ?? usuarioGuardado.id_rol ?? 0);
    if (!auth?.token || role !== 4) {
      navigate("/login", { replace: true });
    }
  }, [auth?.token, navigate]);

  const sections = [
    { id: "materias", label: "Materias" },
    { id: "tareas", label: "Tareas" },
    { id: "notificaciones", label: "Notificaciones" },
  ];

  return (
    <div className="panel-container">
      <Navbar usuario={usuario} />

      <div className="panel-sidebar">
        {sections.map((sec) => (
          <button
            key={sec.id}
            className={activeSection === sec.id ? "active" : ""}
            onClick={() => setActiveSection(sec.id)}
          >
            {sec.label}
          </button>
        ))}
      </div>

      <div className="panel-content">
        {activeSection === "materias" && <Crudmateria />}
        {activeSection === "tareas" && <CrudTarea />}
        {activeSection === "notificaciones" && <CrudNotificaciones />}
      </div>
    </div>
  );
};

export default PanelAlumno;
export { PanelAlumno };