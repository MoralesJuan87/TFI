const db = require('../../config/dataBase');

// 📘 Obtener TODAS las asistencias
const ObtenerAsistencias = (req, res) => {
 const query = `
  SELECT 
    a.id_asistencia,
    a.fecha,
    a.estado,
    a.id_alumno,
    a.id_curso,
    CONCAT(c.anio, '° ', c.division, ' - ', c.turno) AS curso,
    CONCAT(al.nombre, ' ', al.apellido) AS alumno
  FROM asistencias a
  INNER JOIN cursos c ON a.id_curso = c.id_curso
  INNER JOIN alumnos al ON a.id_alumno = al.id_alumno
  ORDER BY a.fecha DESC
`;


  db.query(query, (err, results) => {
    if (err) {
      console.error('❌ Error al obtener asistencias:', err);
      return res.status(500).json({ error: 'Error al obtener asistencias' });
    }
    res.status(200).json(results);
  });
};

// 📗 Obtener asistencias por ID de alumno
const ObtenerAsistenciasPorAlumnoId = (req, res) => {
  const { id } = req.params;
const query = `
  SELECT 
    a.id_asistencia,
    a.fecha,
    a.estado,
    CONCAT(c.anio, '° ', c.division, ' - ', c.turno) AS curso
  FROM asistencias a
  INNER JOIN cursos c ON a.id_curso = c.id_curso
  WHERE a.id_alumno = ?
  ORDER BY a.fecha DESC
`;


  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).json({ error: 'Error al obtener las asistencias del alumno' });
    }
    res.status(200).json(results);
  });
};

// 📅 Obtener asistencias por curso y (opcionalmente) por fecha
const ObtenerAsistenciasPorCursoYFecha = (req, res) => {
  const { id_curso } = req.params;
  const { fecha } = req.query;
let query = `
  SELECT 
    a.id_asistencia,
    a.fecha,
    a.estado,
    a.id_alumno,
    CONCAT(c.anio, '° ', c.division, ' - ', c.turno) AS curso,
    CONCAT(al.nombre, ' ', al.apellido) AS alumno
  FROM asistencias a
  INNER JOIN cursos c ON a.id_curso = c.id_curso
  INNER JOIN alumnos al ON a.id_alumno = al.id_alumno
  WHERE a.id_curso = ?
`;


  const params = [id_curso];

  if (fecha) {
    query += ' AND a.fecha = ?';
    params.push(fecha);
  }

  query += ' ORDER BY a.fecha DESC';

  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Error al filtrar asistencias:', err);
      return res.status(500).json({ error: 'Error al obtener las asistencias filtradas' });
    }

    res.status(200).json(results);
  });
};

// ➕ Registrar nueva asistencia (con validación de duplicados)
const RegistrarAsistencia = (req, res) => {
  const { id_alumno, id_curso, fecha, estado } = req.body;

  if (!id_alumno || !id_curso || !fecha || !estado) {
    return res.status(400).json({
      error: 'Todos los campos son obligatorios: id_alumno, id_curso, fecha, estado'
    });
  }

  const estadosValidos = ['Presente', 'Ausente', 'Tarde'];
  if (!estadosValidos.includes(estado)) {
    return res.status(400).json({
      error: 'Estado inválido. Debe ser: Presente, Ausente o Tarde'
    });
  }

  // 🛑 Verificar duplicado antes de insertar
  const verificarQuery = `
    SELECT * FROM asistencias 
    WHERE id_alumno = ? AND id_curso = ? AND fecha = ?
  `;

  db.query(verificarQuery, [id_alumno, id_curso, fecha], (err, rows) => {
    if (err) {
      console.error('Error al verificar duplicado:', err);
      return res.status(500).json({ error: 'Error al verificar asistencia existente' });
    }

    if (rows.length > 0) {
      return res.status(400).json({
        error: '⚠️ Ya existe una asistencia para este alumno, curso y fecha'
      });
    }

    // Si no existe, insertar
    const insertQuery = `
      INSERT INTO asistencias (id_alumno, id_curso, fecha, estado)
      VALUES (?, ?, ?, ?)
    `;

    db.query(insertQuery, [id_alumno, id_curso, fecha, estado], (err, result) => {
      if (err) {
        console.error('Error al registrar asistencia:', err);
        return res.status(500).json({ error: 'Error al registrar la asistencia' });
      }

      res.status(201).json({
        message: '✅ Asistencia registrada correctamente',
        id_asistencia: result.insertId
      });
    });
  });
};

// ✏️ Actualizar asistencia existente
const ActualizarAsistencia = (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  const estadosValidos = ['Presente', 'Ausente', 'Tarde'];
  if (!estado || !estadosValidos.includes(estado)) {
    return res.status(400).json({
      error: 'Estado inválido. Debe ser: Presente, Ausente o Tarde'
    });
  }

  const query = `
    UPDATE asistencias SET estado = ? WHERE id_asistencia = ?
  `;

  db.query(query, [estado, id], (err, result) => {
    if (err) {
      console.error('Error al actualizar asistencia:', err);
      return res.status(500).json({ error: 'Error al actualizar la asistencia' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Asistencia no encontrada' });
    }

    res.json({ message: '✅ Asistencia actualizada correctamente' });
  });
};

// 🗑️ Eliminar asistencia
const EliminarAsistencia = (req, res) => {
  const { id } = req.params;

  const query = 'DELETE FROM asistencias WHERE id_asistencia = ?';

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error('Error al eliminar asistencia:', err);
      return res.status(500).json({ error: 'Error al eliminar la asistencia' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Asistencia no encontrada' });
    }

    res.json({ message: '✅ Asistencia eliminada correctamente' });
  });
};

module.exports = {
  ObtenerAsistencias,
  ObtenerAsistenciasPorAlumnoId,
  ObtenerAsistenciasPorCursoYFecha,
  RegistrarAsistencia,
  ActualizarAsistencia,
  EliminarAsistencia
};
