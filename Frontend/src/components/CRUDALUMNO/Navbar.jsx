import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ usuario }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    localStorage.removeItem("role");
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar">
      <h2>Panel Alumno</h2>
      <div className="user-info">
        <span>
          {usuario?.nombre} {usuario?.apellido}
        </span>
        <button onClick={handleLogout} className="logout-btn">
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
export { Navbar };