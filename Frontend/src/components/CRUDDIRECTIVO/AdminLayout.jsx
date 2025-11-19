import React from "react";
import { Outlet, Link } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <ul>
          <li><Link to="/AdminPanel">Inicio</Link></li>
          <li><Link to="/AdminPanel/usuarios">Usuarios</Link></li>
          <li><Link to="/AdminPanel/academico">Académico</Link></li>
          <li><Link to="/AdminPanel/reportes">Reportes</Link></li>
        </ul>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
export {AdminLayout};