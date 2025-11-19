const express = require("express");
const router = express.Router();

const {
  MostrarCursos,
  MostrarCursoPorId,
  CrearCurso,
  ActualizarCurso,
  EliminarCurso
} = require("../../controllers/alumnos/curso");

// 🔹 Rutas CRUD Cursos
router.get("/", MostrarCursos);
router.get("/:id", MostrarCursoPorId);
router.post("/", CrearCurso);
router.put("/:id", ActualizarCurso);
router.delete("/:id", EliminarCurso);

module.exports = router;
