const db = require('../../config/dataBase');

// 📌 Obtener todos los cursos
const MostrarCursos = (req, res) => {
  const query = `
    SELECT 
      id_curso,
      anio,
      division,
      turno,
      CONCAT(anio, ' ', division, ' ', turno) AS curso_completo
    FROM cursos
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error al obtener cursos:", err);
      return res.status(500).json({ error: "Error al obtener cursos" });
    }
    res.json(results);
  });
};

// 📌 Obtener curso por ID
const MostrarCursoPorId = (req, res) => {
  const { id } = req.params;

  db.query('SELECT * FROM cursos WHERE id_curso = ?', [id], (err, results) => {
    if (err) {
      console.error("❌ Error al obtener curso:", err);
      return res.status(500).json({ error: "Error al obtener curso" });
    }
    if (results.length === 0)
      return res.status(404).json({ message: "Curso no encontrado" });

    res.json(results[0]);
  });
};

// 📌 Crear curso
const CrearCurso = (req, res) => {
  const { anio, division, turno } = req.body;

  if (!anio || !division || !turno) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  const query = `
    INSERT INTO cursos (anio, division, turno)
    VALUES (?, ?, ?)
  `;

  db.query(query, [anio, division, turno], (err, result) => {
    if (err) {
      console.error("❌ Error al crear curso:", err);
      return res.status(500).json({ error: "Error al crear curso" });
    }
    res.status(201).json({
      message: "Curso creado correctamente",
      id_curso: result.insertId
    });
  });
};

// 📌 Actualizar curso
const ActualizarCurso = (req, res) => {
  const { id } = req.params;
  const { anio, division, turno } = req.body;

  const query = `
    UPDATE cursos
    SET anio = ?, division = ?, turno = ?
    WHERE id_curso = ?
  `;

  db.query(query, [anio, division, turno, id], (err, result) => {
    if (err) {
      console.error("❌ Error al actualizar curso:", err);
      return res.status(500).json({ error: "Error al actualizar curso" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Curso no encontrado" });
    }

    res.json({ message: "Curso actualizado correctamente" });
  });
};

// 📌 Eliminar curso
const EliminarCurso = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM cursos WHERE id_curso = ?", [id], (err, result) => {
    if (err) {
      console.error("❌ Error al eliminar curso:", err);
      return res.status(500).json({ error: "Error al eliminar curso" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Curso no encontrado" });
    }

    res.json({ message: "Curso eliminado correctamente" });
  });
};

module.exports = {
  MostrarCursos,
  MostrarCursoPorId,
  CrearCurso,
  ActualizarCurso,
  EliminarCurso
};
