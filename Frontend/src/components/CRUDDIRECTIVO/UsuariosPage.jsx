// src/components/CRUDDIRECTIVO/UsuariosPage.jsx
import React, { useState } from "react";
import CrudDocentes from "../CRUDDIRECTIVO/CrudDocentes";
import CrudAlumnos from "../CRUDDIRECTIVO/CrudAlumno";
import "../../CSS/directivo.css";

const UsuariosPage = () => {
  const [tab, setTab] = useState("docentes");

  return (
    <div>
      <div style={{display:"flex", gap:12, marginBottom:16}}>
        <button className={tab==="docentes"?"tab-active":"tab"} onClick={()=>setTab("docentes")}>Docentes</button>
        <button className={tab==="alumnos"?"tab-active":"tab"} onClick={()=>setTab("alumnos")}>Alumnos</button>
        <button className={tab==="tutores"?"tab-active":"tab"} onClick={()=>setTab("tutores")}>Tutores</button>
      </div>

      {tab==="docentes" && <CrudDocentes />}
      {tab==="alumnos" && <CrudAlumnos />}
      {tab==="tutores" && (
        <div style={{padding:20}}>
          <h3>Gestión de Tutores (Placeholder)</h3>
          <p>Aquí podés añadir el CRUD de tutores o integrarlo si lo tenés.</p>
        </div>
      )}
    </div>
  );
};

export default UsuariosPage;
export {UsuariosPage};