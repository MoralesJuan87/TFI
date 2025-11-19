require('dotenv').config();

const express = require('express');
const cors = require('cors');
const tutorRoutes = require('./routers/tutor/tutor');
const profesorRoutes = require('./routers/profesor/profesor');
const alumnoRoutes = require('./routers/alumno/alumno');    
const usuarioRoutes = require('./routers/usuarios');
const eventsRoutes = require('./routers/evento');
const notificacionRoutes = require('./routers/notificacion');
const materialRoutes = require('./routers/profesor/marterialest');
const materiasRoutes = require('./routers/alumno/materias');
const asistenciasRoutes = require('../Backend/routers/alumno/asistencias'); 
const tareaRoutes = require('./routers/profesor/tarea');
const cursosRoutes =  require('./routers/alumno/cursos');
const calificacionRoutes = require('./routers/alumno/calificacion');
const rolesRoutes = require('../Backend/routers/rol');
const authRoutes = require('./routers/authRoutes');
const app = express();
app.use(cors());
app.use(express.json());


// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/calificaciones' , calificacionRoutes);
app.use('/api/cursos', cursosRoutes);
app.use('/api/materiales', materialRoutes);
app.use('/api/tareas', tareaRoutes);
app.use('/api/materias', materiasRoutes);
app.use('/api/asistencias', asistenciasRoutes);
app.use('/api/notificaciones', notificacionRoutes);
app.use('/api/eventos', eventsRoutes);
app.use('/api/tutores', tutorRoutes);
app.use('/api/profesores', profesorRoutes);
app.use('/api/alumnos', alumnoRoutes);
app.use('/api/usuarios', usuarioRoutes);

// Puerto de escucha
app.listen(8000, () => console.log('Servidor corriendo en el puerto 8000'));