// frontend/src/App.jsx (VERSIÓN FINAL CON PROTECCIÓN JWT)

import { Routes, Route } from "react-router-dom";
import { Login } from "./Pages/Login";
import { Home } from "./Pages/Home";
import { Registro } from "./Pages/Registro";
import { ProtectedRoute } from "./components/ProtectedRoute"; // ⬅️ IMPORTAR COMPONENTE DE PROTECCIÓN

// Componentes del CRUD de Alumnos
import { AlumnosList } from "./components/CRUDALUMNO/AlumnosList";
import { AlumnoForm } from "./components/CRUDALUMNO/AlumnoForm";

// Componentes del CRUD de Profesores
import { ProfesoresList } from "./components/CRUDPROFESOR/ProfesoresList";
import { ProfesorForm } from "./components/CRUDPROFESOR/ProfesorForm";


function App() {
  return (
    <Routes>
      
      {/* 🛑 RUTAS PÚBLICAS (Accesibles sin Login) */}
      <Route path="/" element={<Login />} /> 
      <Route path="/registro" element={<Registro />} /> 
      

      {/* 🔐 RUTAS PROTEGIDAS (Requieren Token JWT) */}
      <Route element={<ProtectedRoute />}>
          
          <Route path="/home" element={<Home />} /> 

          {/* RUTAS DE ALUMNOS (Protegidas) */}
          <Route path="/alumnos" element={<AlumnosList />} />
          <Route path="/alumnos/crear" element={<AlumnoForm />} />
          <Route path="/alumnos/editar/:id" element={<AlumnoForm />} />

          {/* RUTAS DE PROFESORES (Protegidas) */}
          <Route path="/profesores" element={<ProfesoresList />} />
          <Route path="/profesores/crear" element={<ProfesorForm />} />
          <Route path="/profesores/editar/:id" element={<ProfesorForm />} />
          
      </Route>

      {/* CATCH-ALL */}
      <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
    </Routes>
  );
}
export default App;