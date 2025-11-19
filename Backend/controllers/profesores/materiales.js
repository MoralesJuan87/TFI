const db = require('../../config/dataBase'); 



// ✅ Obtener materiales de un docente
const ObtenerMaterialesPorDocenteId = (req, res) => {
  const { id_docente } = req.params;

  const query = `
    SELECT id_material, titulo, descripcion, archivo
    FROM materiales
    WHERE id_docente = ?;
  `;

  db.query(query, [id_docente], (err, results) => {
    if (err) {
      console.error("Error al obtener materiales:", err);
      return res.status(500).json({ error: "Error al obtener materiales" });
    }

    if (results.length === 0) {
      return res.status(404).json({ mensaje: "No hay materiales para este docente" });
    }

    res.json(results);
  });
};

// ✅ Crear material
const CrearMaterial = (req, res) => {
  const { titulo, descripcion, archivo, id_docente } = req.body;
  const query = `
    INSERT INTO materiales (titulo, descripcion, archivo, id_docente)
    VALUES (?, ?, ?, ?)
  `;

  db.query(query, [titulo, descripcion, archivo, id_docente], (err, result) => {
    if (err) {
      console.error("Error al crear material:", err);
      return res.status(500).json({ error: "Error al crear material" });
    }
    res.json({ mensaje: "Material creado con éxito", id_material: result.insertId });
  });
};

// ✅ Actualizar material
const ActualizarMaterial = (req, res) => {
  const { id_material } = req.params;
  const { titulo, descripcion, archivo } = req.body;

  const query = `
    UPDATE materiales
    SET titulo = ?, descripcion = ?, archivo = ?
    WHERE id_material = ?
  `;

  db.query(query, [titulo, descripcion, archivo, id_material], (err) => {
    if (err) {
      console.error("Error al actualizar material:", err);
      return res.status(500).json({ error: "Error al actualizar material" });
    }
    res.json({ mensaje: "Material actualizado correctamente" });
  });
};

// ✅ Eliminar material
const EliminarMaterial = (req, res) => {
  const { id_material } = req.params;

  const query = `DELETE FROM materiales WHERE id_material = ?`;

  db.query(query, [id_material], (err) => {
    if (err) {
      console.error("Error al eliminar material:", err);
      return res.status(500).json({ error: "Error al eliminar material" });
    }
    res.json({ mensaje: "Material eliminado correctamente" });
  });
};

module.exports = {
  ObtenerMaterialesPorDocenteId,
  CrearMaterial,
  ActualizarMaterial,
  EliminarMaterial,
};
