import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem("usuario");
    if (!usuarioGuardado) {
      navigate("/login", { replace: true });
      return;
    }

    const usuario = JSON.parse(usuarioGuardado);
    const rol = Number(usuario.rol ?? usuario.id_rol);

    switch (rol) {
      case 1: navigate("/alumnoPanel", { replace: true }); break;
      case 2: navigate("/tutor", { replace: true }); break;
      case 3: navigate("/profesor", { replace: true }); break;
      case 4: navigate("/AdminPanel", { replace: true }); break;
      default: navigate("/login", { replace: true });
    }
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Cargando tu panel...</h1>
      <p>Un momento por favor.</p>
    </div>
  );
};

export default Home;
export { Home };