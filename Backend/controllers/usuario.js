// controllers/usuarios.js  (o donde tengas AutenticarUsuario)
const db = require('../config/dataBase');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const saltRounds = parseInt(process.env.SALT_ROUNDS, 10) || 10;
const SECRET_KEY = process.env.JWT_SECRET || "CLAVE_SECRETA_SUPER_SEGURA";

const AutenticarUsuario = (req, res) => {
  const { email, password } = req.body;
  const contraseña_texto_plano = password || req.body.contrasena;

  if (!email || !contraseña_texto_plano) {
    return res.status(400).json({ error: 'Faltan credenciales de acceso.' });
  }

  db.query(
    'SELECT id_usuario, nombre, apellido, email, id_rol, `contraseña` FROM usuarios WHERE email = ?',
    [email],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Error interno del servidor.' });
      if (results.length === 0) return res.status(401).json({ error: 'Credenciales inválidas.' });

      const usuario = results[0];

      bcrypt.compare(contraseña_texto_plano, usuario.contraseña, (err, esIgual) => {
        if (err) return res.status(500).json({ error: 'Error al verificar la contraseña.' });
        if (!esIgual) return res.status(401).json({ error: 'Credenciales inválidas.' });

        // BUSCAMOS si existe un registro en padres_tutores para este usuario
        db.query(
          'SELECT id_tutor FROM padres_tutores WHERE id_usuario = ? LIMIT 1',
          [usuario.id_usuario],
          (err2, tutorResults) => {
            if (err2) {
              // No bloqueamos login por este error; solo logueamos y devolvemos sin id_tutor
              console.error('Error buscando id_tutor:', err2);
            }

            const id_tutor = (Array.isArray(tutorResults) && tutorResults.length > 0) ? tutorResults[0].id_tutor : null;

            // Generar token con id_usuario, id_tutor y rol
            const payload = {
              id_usuario: usuario.id_usuario,
              rol: usuario.id_rol,
              nombre: usuario.nombre,
              id_tutor // puede ser null
            };

            const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '2h' });

            res.json({
              message: 'Inicio de sesión exitoso',
              token,
              usuario: {
                id_usuario: usuario.id_usuario,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                rol: usuario.id_rol,
                id_tutor // null si no tiene uno
              }
            });
          }
        );
      });
    }
  );
};

module.exports = {
  AutenticarUsuario,
  // ... otros exports
};


// ============================================================================
// RESTO DE LOS CRUD (SIN CAMBIOS IMPORTANTES)
// ============================================================================

const MostrarUsuarios = (req, res) => {
    db.query('SELECT * FROM usuarios', (err, results) => {
        if (err) return res.status(500).json({ error: 'Error al obtener los usuarios' });
        res.json(results);
    });
};

const ObtenerUsuarioPorId = (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM usuarios WHERE id_usuario = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Error al obtener el usuario' });
        if (results.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
        res.json(results[0]);
    });
};

const AgregarUsuario = (req, res) => {
    const { nombre, apellido, email, password, contrasena, id_rol, estado } = req.body;
    const contraseña_texto_plano = password || contrasena;
    const estadoFinal = estado || 'Activo';

    if (!nombre || !apellido || !email || !contraseña_texto_plano || !id_rol) {
        return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    db.query('SELECT id_rol FROM roles WHERE id_rol = ?', [id_rol], (err, roleResults) => {
        if (err) return res.status(500).json({ error: 'Error al verificar el rol' });
        if (roleResults.length === 0) {
            return res.status(400).json({ error: `El rol con id_rol=${id_rol} no existe` });
        }

        db.query('SELECT id_usuario FROM usuarios WHERE email = ?', [email], (err, emailResults) => {
            if (err) return res.status(500).json({ error: 'Error al verificar el email' });
            if (emailResults.length > 0) {
                return res.status(409).json({ error: 'El email ya está registrado' });
            }

            bcrypt.hash(contraseña_texto_plano, saltRounds, (err, hash) => {
                if (err) return res.status(500).json({ error: 'Error al cifrar la contraseña' });

                db.query(
                    'INSERT INTO usuarios (nombre, apellido, email, `contraseña`, id_rol, estado) VALUES (?, ?, ?, ?, ?, ?)',
                    [nombre, apellido, email, hash, id_rol, estadoFinal],
                    (err, results) => {
                        if (err) return res.status(500).json({ error: 'Error al agregar el usuario' });
                        res.status(201).json({ message: 'Usuario agregado exitosamente', id: results.insertId });
                    }
                );
            });
        });
    });
};

const ActualizarUsuario = (req, res) => {
    const { id } = req.params;
    const { nombre, apellido, email, password, contrasena, id_rol, estado } = req.body;
    const contraseña = password || contrasena;

    const fields = [];
    const values = [];

    if (nombre !== undefined) { fields.push('nombre = ?'); values.push(nombre); }
    if (apellido !== undefined) { fields.push('apellido = ?'); values.push(apellido); }
    if (email !== undefined) { fields.push('email = ?'); values.push(email); }
    if (id_rol !== undefined) { fields.push('id_rol = ?'); values.push(id_rol); }
    if (estado !== undefined) { fields.push('estado = ?'); values.push(estado); }

    const doUpdate = (finalFields, finalValues) => {
        if (finalFields.length === 0) {
            return res.status(400).json({ error: 'No hay campos para actualizar' });
        }

        const sql = `UPDATE usuarios SET ${finalFields.join(', ')} WHERE id_usuario = ?`;
        finalValues.push(id);

        db.query(sql, finalValues, (err) => {
            if (err) return res.status(500).json({ error: 'Error al actualizar el usuario' });
            res.json({ message: 'Usuario actualizado exitosamente' });
        });
    };

    if (contraseña !== undefined) {
        bcrypt.hash(contraseña, saltRounds, (err, hash) => {
            if (err) return res.status(500).json({ error: 'Error al cifrar la contraseña' });
            fields.push('`contraseña` = ?');
            values.push(hash);
            doUpdate(fields, values);
        });
    } else {
        doUpdate(fields, values);
    }
};

const EliminarUsuario = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM usuarios WHERE id_usuario = ?', [id], (err) => {
        if (err) return res.status(500).json({ error: 'Error al eliminar el usuario' });
        res.json({ message: 'Usuario eliminado exitosamente' });
    });
};

module.exports = {
    MostrarUsuarios,
    ObtenerUsuarioPorId,
    AgregarUsuario,
    ActualizarUsuario,
    EliminarUsuario,
    AutenticarUsuario
};
