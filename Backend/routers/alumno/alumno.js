const express = require('express');
const router = express.Router();

const {
  MostrarAlumnos,
  MostrarAlumnoPorId,
  CrearAlumno,
  ActualizarAlumno,
  EliminarAlumno
} = require('../../controllers/alumnos/alumnos');

router.get('/', MostrarAlumnos);
router.get('/:id', MostrarAlumnoPorId);
router.post('/', CrearAlumno);
router.put('/:id', ActualizarAlumno);
router.delete('/:id', EliminarAlumno);

module.exports = router;
