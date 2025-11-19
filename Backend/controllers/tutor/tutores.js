const db = require('../../config/dataBase');

// ✅ Obtener todos los tutores
const MostrarTutores = (req, res) => {
  db.query('SELECT * FROM padres_tutores', (err, results) => {
    if (err) {
      console.error('❌ Error al obtener los tutores:', err);
      return res.status(500).json({ error: 'Error al obtener los tutores' });
    }
    res.json(results);
  });
};

// ✅ Obtener tutor por ID
const ObtenerTutorPorId = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM padres_tutores WHERE id_padres_tutores = ?', [id], (err, results) => {
    if (err) {
      console.error('❌ Error al obtener tutor:', err);
      return res.status(500).json({ error: 'Error al obtener tutor' });
    }
    if (results.length === 0) return res.status(404).json({ error: 'Tutor no encontrado' });
    res.json(results[0]);
  });
};

// ✅ Crear nuevo tutor
const AgregarTutor = (req, res) => {
  const { nombre, apellido, telefono, email, id_usuario } = req.body;
  if (!nombre || !apellido || !telefono || !email) {
    return res.status(400).json({ error: 'Faltan datos obligatorios' });
  }

  const query = `
    INSERT INTO padres_tutores (nombre, apellido, telefono, email, id_usuario)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [nombre, apellido, telefono, email, id_usuario || null], (err, result) => {
    if (err) {
      console.error('❌ Error al agregar tutor:', err);
      return res.status(500).json({ error: 'Error al agregar tutor' });
    }
    res.status(201).json({ message: 'Tutor agregado exitosamente', id_tutor: result.insertId });
  });
};

// ✅ Actualizar tutor
const ActualizarTutor = (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, telefono, email } = req.body;

  const query = `
    UPDATE padres_tutores
    SET nombre = ?, apellido = ?, telefono = ?, email = ?
    WHERE id_tutor = ?
  `;

  db.query(query, [nombre, apellido, telefono, email, id], (err, result) => {
    if (err) {
      console.error('❌ Error al actualizar tutor:', err);
      return res.status(500).json({ error: 'Error al actualizar tutor' });
    }
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Tutor no encontrado' });
    res.json({ message: 'Tutor actualizado exitosamente' });
  });
};

// ✅ Eliminar tutor
const EliminarTutor = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM padres_tutores WHERE id_padres_tutores = ?', [id], (err, result) => {
    if (err) {
      console.error('❌ Error al eliminar tutor:', err);
      return res.status(500).json({ error: 'Error al eliminar tutor' });
    }
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Tutor no encontrado' });
    res.json({ message: 'Tutor eliminado exitosamente' });
  });
};

// ✅ Obtener alumnos asociados a un tutor
const ObtenerAlumnosPorTutor = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT a.id_alumno, a.nombre, a.apellido, a.legajo, a.id_curso
    FROM alumnos a
    INNER JOIN padres_tutores t ON a.id_tutor = t.id_tutor
    WHERE t.id_tutor = ?
  `;

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("❌ Error al obtener alumnos del tutor:", err);
      return res.status(500).json({ error: "Error al obtener los alumnos del tutor" });
    }
    res.json(results);
  });
};

// ✅ Obtener notificaciones de un tutor
const ObtenerNotificacionesPorTutor = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT id_notificacion, titulo, mensaje, fecha_envio, leido
    FROM notificaciones
    WHERE id_padres_tutores = ?
    ORDER BY fecha_envio DESC
  `;

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('❌ Error al obtener notificaciones:', err);
      return res.status(500).json({ error: 'Error al obtener notificaciones' });
    }
    res.json(results);
  });
};

// ✅ Marcar notificación como leída
const MarcarNotificacionLeida = (req, res) => {
  const { id } = req.params;

  db.query('UPDATE notificaciones SET leido = 1 WHERE id_notificacion = ?', [id], (err, result) => {
    if (err) {
      console.error('❌ Error al actualizar notificación:', err);
      return res.status(500).json({ error: 'Error al marcar la notificación como leída' });
    }
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Notificación no encontrada' });
    res.json({ message: 'Notificación marcada como leída' });
  });
};

module.exports = {
  MostrarTutores,
  ObtenerTutorPorId,
  AgregarTutor,
  ActualizarTutor,
  EliminarTutor,
  ObtenerAlumnosPorTutor,
  ObtenerNotificacionesPorTutor,
  MarcarNotificacionLeida,
};
