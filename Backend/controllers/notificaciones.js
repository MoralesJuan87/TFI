const db = require('../config/dataBase'); 



// Obtener todas las notificaciones
const MostrarNotificaciones = (req, res) => {
  db.query("SELECT * FROM notificaciones", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Obtener notificación por ID
const MostrarNotificacionPorId = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM notificaciones WHERE id_notificacion = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ mensaje: "No encontrada" });
    res.json(results[0]);
  });
};

// Crear nueva notificación ✅
const CrearNotificacion = (req, res) => {
  const { titulo, mensaje, fecha_envio, destinatario } = req.body;

  if (!titulo || !mensaje || !fecha_envio || !destinatario) {
    return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
  }

  const sql = "INSERT INTO notificaciones (titulo, mensaje, fecha_envio, destinatario) VALUES (?, ?, ?, ?)";
  db.query(sql, [titulo, mensaje, fecha_envio, destinatario], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ mensaje: "Notificación creada correctamente", id: result.insertId });
  });
};

// Actualizar notificación
const ActualizarNotificacion = (req, res) => {
  const { id } = req.params;
  const { titulo, mensaje, fecha_envio, destinatario } = req.body;
  const sql = "UPDATE notificaciones SET titulo=?, mensaje=?, fecha_envio=?, destinatario=? WHERE id_notificacion=?";
  db.query(sql, [titulo, mensaje, fecha_envio, destinatario, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: "Notificación actualizada" });
  });
};

// Eliminar notificación
const EliminarNotificacion = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM notificaciones WHERE id_notificacion = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: "Notificación eliminada" });
  });
};

// Marcar como leída (opcional)
const MarcarComoLeida = (req, res) => {
  const { id } = req.params;
  db.query("UPDATE notificaciones SET leida = 1 WHERE id_notificacion = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: "Notificación marcada como leída" });
  });
};

module.exports = {
  MostrarNotificaciones,
  MostrarNotificacionPorId,
  CrearNotificacion,
  ActualizarNotificacion,
  EliminarNotificacion,
  MarcarComoLeida,
};
