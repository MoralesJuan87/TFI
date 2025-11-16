const db = require('../../config/dataBase');

// Obtener todos los profesores
const MostrarProfesores = (req, res) => {
    db.query('SELECT * FROM docentes', (err, results) => {
        if (err) return res.status(500).json({ error: 'Error al obtener los profesores' });
        res.json(results);
    });
};

// Obtener un profesor por ID
const ObtenerProfesorPorId = (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM docentes WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Error al obtener el profesor' });
        if (!results || results.length === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
        res.json(results[0]);
    });
};

// Agregar un nuevo profesor
const AgregarProfesor = (req, res) => {
    const { nombre, apellido, titulo, especialidad } = req.body;

    if (!nombre || !apellido) {
        return res.status(400).json({ error: 'Faltan datos obligatorios: nombre y apellido' });
    }

    db.query(
        'INSERT INTO docentes (nombre, apellido, titulo, especialidad) VALUES (?, ?, ?, ?)',
        [nombre, apellido, titulo || null, especialidad || null],
        (err, results) => {
            if (err) return res.status(500).json({ error: 'Error al agregar el profesor' });
            res.status(201).json({ message: 'Profesor agregado exitosamente', id: results.insertId });
        }
    );
};

// Actualizar un profesor
const ActualizarProfesor = (req, res) => {
    const { id } = req.params;
    const { nombre, apellido, titulo, especialidad } = req.body;

    // Opcional: validar al menos un campo para actualizar
    if (!nombre && !apellido && !titulo && !especialidad) {
        return res.status(400).json({ error: 'Se requiere al menos un campo para actualizar' });
    }

    db.query(
        'UPDATE docentes SET nombre = ?, apellido = ?, titulo = ?, especialidad = ? WHERE id = ?',
        [nombre || null, apellido || null, titulo || null, especialidad || null, id],
        (err, results) => {
            if (err) return res.status(500).json({ error: 'Error al actualizar el profesor' });
            if (results.affectedRows === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
            res.json({ message: 'Profesor actualizado exitosamente' });
        }
    );
};

// Eliminar un profesor
const EliminarProfesor = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM docentes WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Error al eliminar el profesor' });
        if (results.affectedRows === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
        res.json({ message: 'Profesor eliminado exitosamente' });
    });
};

module.exports = {
    MostrarProfesores,
    ObtenerProfesorPorId,
    AgregarProfesor,
    ActualizarProfesor,
    EliminarProfesor
};