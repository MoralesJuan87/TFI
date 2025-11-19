const express = require('express');
const router = express.Router();
const {
  ObtenerAsistencias,
  ObtenerAsistenciasPorAlumnoId,
  ObtenerAsistenciasPorCursoYFecha,
  RegistrarAsistencia,
  ActualizarAsistencia,
  EliminarAsistencia
} = require('../../controllers/alumnos/asistencia');

// Rutas
router.get('/', ObtenerAsistencias);
router.get('/:id', ObtenerAsistenciasPorAlumnoId);
router.get('/curso/:id_curso', ObtenerAsistenciasPorCursoYFecha); // <-- FIX
router.post('/', RegistrarAsistencia);
router.put('/:id', ActualizarAsistencia);
router.delete('/:id', EliminarAsistencia);


module.exports = router;
