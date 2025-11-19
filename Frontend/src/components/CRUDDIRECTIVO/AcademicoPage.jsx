// src/components/CRUDDIRECTIVO/AcademicoPage.jsx
import React, { useState } from "react";
import CrudMaterias from "../CRUDDIRECTIVO/CrudMaterias";
import CrudNotificaciones from "../CRUDDIRECTIVO/CrudNotificaciones";
import "../../CSS/directivo.css";

const AcademicoPage = () => {
  const [tab, setTab] = useState("materias");

  return (
    <div>
      <div style={{display:"flex", gap:12, marginBottom:16}}>
        <button className={tab==="materias"?"tab-active":"tab"} onClick={()=>setTab("materias")}>Materias</button>
        <button className={tab==="notificaciones"?"tab-active":"tab"} onClick={()=>setTab("notificaciones")}>Notificaciones</button>
      </div>

      {tab==="materias" && <CrudMaterias />}
      {tab==="notificaciones" && <CrudNotificaciones />}
    </div>
  );
};

export default AcademicoPage;
export {AcademicoPage};