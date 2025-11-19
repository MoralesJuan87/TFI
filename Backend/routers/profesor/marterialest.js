const express = require('express');
const router = express.Router();

const {
      ObtenerMaterialesPorDocenteId,
  CrearMaterial,
  ActualizarMaterial,
  EliminarMaterial,
} = require('../../controllers/profesores/materiales');

router.get('/:id', ObtenerMaterialesPorDocenteId);

router.post('/', CrearMaterial);
router.put('/:id', ActualizarMaterial);
router.delete('/:id', EliminarMaterial);

module.exports = router;
