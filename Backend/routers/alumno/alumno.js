const express = require('express');
const router = express.Router();
const verifyToken = require('../../middleware/auth'); // ⬅️ Importar middleware

const {
    MostrarAlumnos,
    ObtenerAlumnoPorId,
    AgregarAlumno,
    ActualizarAlumno,
    EliminarAlumno
} = require('../../controllers/alumnos/alumnos');

// Rutas para alumnos

router.get('/', verifyToken, MostrarAlumnos); // ⬅️ Aplicar protección
router.get('/:id', verifyToken, ObtenerAlumnoPorId); // ⬅️ Aplicar protección
router.post('/', verifyToken, AgregarAlumno);
router.put('/:id', verifyToken, ActualizarAlumno);
router.delete('/:id', verifyToken, EliminarAlumno);

module.exports = router;