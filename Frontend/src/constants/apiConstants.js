
export const API_BASE_URL = '/api';

export const API_ENDPOINTS = {
    // Autenticación
    LOGIN: `${API_BASE_URL}/usuarios/login`,
    REGISTRO: `${API_BASE_URL}/usuarios/registro`,
    
    // Alumnos
    ALUMNOS: `${API_BASE_URL}/alumnos`,
    ALUMNO_BY_ID: (id) => `${API_BASE_URL}/alumnos/${id}`,
    
    // Profesores
    PROFESORES: `${API_BASE_URL}/profesores`,
    PROFESOR_BY_ID: (id) => `${API_BASE_URL}/profesores/${id}`,
    
    // Tutores
    TUTOR_ALUMNOS: (idTutor) => `${API_BASE_URL}/tutores/${idTutor}/alumnos`,
    ASISTENCIAS: (idAlumno) => `${API_BASE_URL}/asistencias/${idAlumno}`,
    CALIFICACIONES: (idAlumno) => `${API_BASE_URL}/calificaciones/${idAlumno}`,
    TAREAS: (idAlumno) => `${API_BASE_URL}/tareas/${idAlumno}`,
    NOTIFICACIONES: (idTutor) => `${API_BASE_URL}/notificaciones/${idTutor}`,
};
