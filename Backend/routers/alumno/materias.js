const express = require('express');
const router = express.Router();

const {
    MostrarMaterias,
    MostrarMateriaPorId,
    CrearMateria,
    ActualizarMateria,
    EliminarMateria
} = require('../../controllers/alumnos/materia');

router.get('/', MostrarMaterias);
router.get('/:id', MostrarMateriaPorId);
router.post('/', CrearMateria);
router.put('/:id', ActualizarMateria);
router.delete('/:id', EliminarMateria);

module.exports = router;
