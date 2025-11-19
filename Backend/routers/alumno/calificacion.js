const express = require('express');
const router = express.Router();

const {
  ObtenerCalificaciones,
  ObtenerCalificacionesPorAlumno,
  RegistrarCalificacion,
  ActualizarCalificacion,
  EliminarCalificacion
} = require('../../controllers/alumnos/calificaciones');

// 📘 Todas las calificaciones
router.get('/', ObtenerCalificaciones);
router.get('/:id', ObtenerCalificacionesPorAlumno);
router.post('/', RegistrarCalificacion);
router.put('/:id', ActualizarCalificacion);
router.delete('/:id', EliminarCalificacion);

module.exports = router;
