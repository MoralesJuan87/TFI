const db = require('../../config/dataBase');

// 📘 Obtener TODAS las calificaciones
const ObtenerCalificaciones = (req, res) => {
  const query = `
    SELECT 
      c.id_calificacion,
      c.id_alumno,
      c.id_asignacion,
      c.nota,
      c.tipo_evaluacion,
      c.fecha,
      CONCAT(a.nombre, ' ', a.apellido) AS alumno,
      m.nombre AS materia
    FROM calificaciones c
    INNER JOIN alumnos a ON c.id_alumno = a.id_alumno
    INNER JOIN asignaciones ag ON c.id_asignacion = ag.id_asignacion
    INNER JOIN materias m ON ag.id_materia = m.id_materia
    ORDER BY c.fecha DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error al obtener calificaciones:", err);
      return res.status(500).json({ error: "Error al obtener calificaciones" });
    }
    res.status(200).json(results);
  });
};

// 📗 Obtener calificaciones por ID de alumno
const ObtenerCalificacionesPorAlumno = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT 
      c.id_calificacion,
      c.id_asignacion,
      c.nota,
      c.tipo_evaluacion,
      c.fecha,
      m.nombre AS materia
    FROM calificaciones c
    INNER JOIN asignaciones ag ON c.id_asignacion = ag.id_asignacion
    INNER JOIN materias m ON ag.id_materia = m.id_materia
    WHERE c.id_alumno = ?
    ORDER BY c.fecha DESC
  `;

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("❌ Error al obtener calificaciones del alumno:", err);
      return res.status(500).json({ error: "Error al obtener calificaciones del alumno" });
    }
    res.status(200).json(results);
  });
};

// ➕ Registrar nueva calificación
const RegistrarCalificacion = (req, res) => {
  const { id_alumno, id_asignacion, nota, tipo_evaluacion, fecha } = req.body;

  if (!id_alumno || !id_asignacion || !nota || !tipo_evaluacion || !fecha) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  const query = `
    INSERT INTO calificaciones (id_alumno, id_asignacion, nota, tipo_evaluacion, fecha)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [id_alumno, id_asignacion, nota, tipo_evaluacion, fecha], (err, result) => {
    if (err) {
      console.error("❌ Error al registrar calificación:", err);
      return res.status(500).json({ error: "Error al registrar la calificación" });
    }

    res.status(201).json({
      message: "✅ Calificación registrada correctamente",
      id_calificacion: result.insertId
    });
  });
};

// ✏️ Actualizar calificación
const ActualizarCalificacion = (req, res) => {
  const { id } = req.params;
  const { nota, tipo_evaluacion, fecha } = req.body;

  const query = `
    UPDATE calificaciones
    SET nota = ?, tipo_evaluacion = ?, fecha = ?
    WHERE id_calificacion = ?
  `;

  db.query(query, [nota, tipo_evaluacion, fecha, id], (err, result) => {
    if (err) {
      console.error("❌ Error al actualizar calificación:", err);
      return res.status(500).json({ error: "Error al actualizar la calificación" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Calificación no encontrada" });
    }

    res.json({ message: "✅ Calificación actualizada correctamente" });
  });
};

// 🗑️ Eliminar calificación
const EliminarCalificacion = (req, res) => {
  const { id } = req.params;

  const query = `DELETE FROM calificaciones WHERE id_calificacion = ?`;

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("❌ Error al eliminar calificación:", err);
      return res.status(500).json({ error: "Error al eliminar la calificación" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Calificación no encontrada" });
    }

    res.json({ message: "🗑️ Calificación eliminada correctamente" });
  });
};

module.exports = {
  ObtenerCalificaciones,
  ObtenerCalificacionesPorAlumno,
  RegistrarCalificacion,
  ActualizarCalificacion,
  EliminarCalificacion
};
