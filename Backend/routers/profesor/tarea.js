const express = require('express');
const router = express.Router();

const {
    MostrarTareas,
    MostrarTareaPorId,
    CrearTarea,
    ActualizarTarea,
    EliminarTarea
} = require('../../controllers/profesores/tarea');

router.get('/', MostrarTareas);
router.get('/:id', MostrarTareaPorId);
router.post('/', CrearTarea);
router.put('/:id', ActualizarTarea);
router.delete('/:id', EliminarTarea);

module.exports = router;
