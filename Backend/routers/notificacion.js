const express = require('express');
const router = express.Router();

const {
  MostrarNotificaciones,
  MostrarNotificacionPorId,
  CrearNotificacion,
  ActualizarNotificacion,
  EliminarNotificacion,
  MarcarComoLeida
} = require('../controllers/notificaciones');

router.get('/', MostrarNotificaciones);
router.get('/:id', MostrarNotificacionPorId);
router.post('/', CrearNotificacion); // ✅ CREA NOTIFICACIÓN
router.put('/:id', ActualizarNotificacion);
router.delete('/:id', EliminarNotificacion);
router.put('/:id/leida', MarcarComoLeida);

module.exports = router;
