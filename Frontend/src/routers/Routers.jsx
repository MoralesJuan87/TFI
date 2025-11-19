import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Páginas
import Login from "../Pages/Login";
import Registro from "../Pages/Registro";
import Home from "../Pages/Home";

// Paneles según rol
import { PanelAlumno } from "../components/CRUDALUMNO/PanelAlumno";
import { PanelTutor } from "../components/CRUDTUTOR/PanelTutor";
import { PanelProfesor } from "../components/CRUDPROFESOR/PanelProfesores";

// Admin
import AdminLayout from "../components/CRUDDIRECTIVO/AdminLayout";
import AdminHome from "../components/CRUDDIRECTIVO/AdminHome";
import UsuariosPage from "../components/CRUDDIRECTIVO/UsuariosPage";
import AcademicoPage from "../components/CRUDDIRECTIVO/AcademicoPage";
import ReportesPage from "../components/CRUDDIRECTIVO/ReportesPage";

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/home" element={<Home />} />

      <Route path="/alumnoPanel" element={<PanelAlumno />} />
      <Route path="/tutor" element={<PanelTutor />} />
      <Route path="/profesor" element={<PanelProfesor />} />

      {/* PANEL ADMIN */}
      <Route path="/AdminPanel" element={<AdminLayout />}>
        <Route index element={<AdminHome />} />
        <Route path="usuarios" element={<UsuariosPage />} />
        <Route path="academico" element={<AcademicoPage />} />
        <Route path="reportes" element={<ReportesPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<h1>404 - Página no encontrada</h1>} />

    </Routes>
  );
};

export default AppRoutes;
