const express = require("express");
const router = express.Router();
const {
  MostrarTutores,
  ObtenerTutorPorId,
  AgregarTutor,
  ActualizarTutor,
  EliminarTutor,
  ObtenerAlumnosPorTutor,
  ObtenerNotificacionesPorTutor,
  MarcarNotificacionLeida
} = require("../../controllers/tutor/tutores");

// 🔹 CRUD principal
// 🔹 Alumnos de un tutor
router.get("/:id/alumnos", ObtenerAlumnosPorTutor);

// 🔹 Notificaciones del tutor
router.get("/notificaciones/:id", ObtenerNotificacionesPorTutor);
router.patch("/notificaciones/:id/leido", MarcarNotificacionLeida);

// 🔹 CRUD principal
router.get("/", MostrarTutores);
router.get("/:id", ObtenerTutorPorId);
router.post("/", AgregarTutor);
router.put("/:id", ActualizarTutor);
router.delete("/:id", EliminarTutor);

module.exports = router;
