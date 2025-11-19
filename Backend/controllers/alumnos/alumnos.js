const db = require('../../config/dataBase');

// 📋 Obtener todos los alumnos
const MostrarAlumnos = (req, res) => {
  const query = `
    SELECT 
      a.id_alumno,
      a.legajo,
      a.nombre,
      a.apellido,
      a.dni,
      a.fecha_nacimiento,
      a.id_usuario,
      a.id_curso,
      a.id_tutor,
      CONCAT(c.anio, ' ', c.division, ' ', c.turno) AS curso,
      CONCAT(t.nombre, ' ', t.apellido) AS tutor
    FROM alumnos a
    LEFT JOIN cursos c ON a.id_curso = c.id_curso
    LEFT JOIN padres_tutores t ON a.id_tutor = t.id_tutor
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error al obtener alumnos:", err);
      return res.status(500).json({ error: "Error al obtener alumnos" });
    }
    res.json(results);
  });
};


// 🔍 Obtener alumno por ID
const MostrarAlumnoPorId = (req, res) => {
  const { id } = req.params;
  const query = `
    SELECT 
      a.id_alumno,
      a.legajo,
      a.nombre,
      a.apellido,
      a.dni,
      a.fecha_nacimiento,
      a.id_usuario,
      a.id_curso,
      a.id_tutor,
      c.nombre AS curso,
      CONCAT(t.nombre, ' ', t.apellido) AS tutor
    FROM alumnos a
    LEFT JOIN cursos c ON a.id_curso = c.id_curso
    LEFT JOIN padres_tutores t ON a.id_tutor = t.id_tutor
    WHERE a.id_alumno = ?
  `;

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error('❌ Error al obtener alumno:', err);
      return res.status(500).json({ error: 'Error al obtener alumno' });
    }
    if (result.length === 0)
      return res.status(404).json({ message: 'Alumno no encontrado' });
    res.json(result[0]);
  });
};

// ➕ Crear nuevo alumno
const CrearAlumno = (req, res) => {
  const { legajo, nombre, apellido, dni, fecha_nacimiento, id_usuario, id_curso, id_tutor } = req.body;

  if (!nombre || !apellido || !dni)
    return res.status(400).json({ message: 'Faltan datos obligatorios' });

  const query = `
    INSERT INTO alumnos (legajo, nombre, apellido, dni, fecha_nacimiento, id_usuario, id_curso, id_tutor)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [legajo, nombre, apellido, dni, fecha_nacimiento, id_usuario, id_curso, id_tutor],
    (err, result) => {
      if (err) {
        console.error('❌ Error al crear alumno:', err);
        return res.status(500).json({ error: 'Error al crear alumno' });
      }
      res.status(201).json({ message: 'Alumno creado correctamente', id: result.insertId });
    }
  );
};

// ✏️ Actualizar alumno
const ActualizarAlumno = (req, res) => {
  const { id } = req.params;
  const { legajo, nombre, apellido, dni, fecha_nacimiento, id_usuario, id_curso, id_tutor } = req.body;

  const query = `
    UPDATE alumnos
    SET legajo = ?, nombre = ?, apellido = ?, dni = ?, fecha_nacimiento = ?, id_usuario = ?, id_curso = ?, id_tutor = ?
    WHERE id_alumno = ?
  `;

  db.query(
    query,
    [legajo, nombre, apellido, dni, fecha_nacimiento, id_usuario, id_curso, id_tutor, id],
    (err, result) => {
      if (err) {
        console.error('❌ Error al actualizar alumno:', err);
        return res.status(500).json({ error: 'Error al actualizar alumno' });
      }
      if (result.affectedRows === 0)
        return res.status(404).json({ message: 'Alumno no encontrado' });
      res.json({ message: 'Alumno actualizado correctamente' });
    }
  );
};

// 🗑️ Eliminar alumno
const EliminarAlumno = (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM alumnos WHERE id_alumno = ?';

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error('❌ Error al eliminar alumno:', err);
      return res.status(500).json({ error: 'Error al eliminar alumno' });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: 'Alumno no encontrado' });
    res.json({ message: 'Alumno eliminado correctamente' });
  });
};

module.exports = {
  MostrarAlumnos,
  MostrarAlumnoPorId,
  CrearAlumno,
  ActualizarAlumno,
  EliminarAlumno
};
