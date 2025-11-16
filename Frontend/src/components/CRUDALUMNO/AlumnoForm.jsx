// frontend/src/components/AlumnoForm.jsx - Lógica Completa para CREAR y EDITAR

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { API_ENDPOINTS } from '../../constants/apiConstants';
import { formatDateForInput, getErrorMessage } from '../../utils/authHelpers';

export const AlumnoForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    
    const [formData, setFormData] = useState({
        legajo: '', 
        nombre: '', 
        apellido: '', 
        dni: '', 
        fecha_nacimiento: ''
    });
    const [mensaje, setMensaje] = useState(null);
    const [cargando, setCargando] = useState(id ? true : false);

    // 1. Efecto para Cargar Datos en MODO EDICIÓN
    useEffect(() => {
        if (id) {
            const fetchAlumno = async () => {
                try {
                    // Llama a la ruta GET que configuraste en backend/routers/alumno/alumno.js (GET por ID)
                    const response = await axios.get(API_ENDPOINTS.ALUMNO_BY_ID(id));
                    const data = response.data;
                    
                    // Formatear la fecha para el input type="date"
                    data.fecha_nacimiento = formatDateForInput(data.fecha_nacimiento);
                    setFormData(data);
                    setCargando(false);
                } catch (error) {
                    console.error("Error al cargar alumno:", error);
                    setMensaje({ type: 'error', text: getErrorMessage(error) });
                    setCargando(false);
                }
            };
            fetchAlumno();
        }
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 2. Función de Envío Única para CREAR o EDITAR
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje(null);

        try {
            if (id) {
                // MODO EDICIÓN: Usamos PUT/PATCH
                const response = await axios.put(API_ENDPOINTS.ALUMNO_BY_ID(id), formData); 
                setMensaje({ type: 'success', text: response.data.message || 'Alumno actualizado exitosamente.' });
            } else {
                // MODO CREACIÓN: Usamos POST
                const response = await axios.post(API_ENDPOINTS.ALUMNOS, formData); 
                setMensaje({ type: 'success', text: response.data.message || 'Alumno agregado exitosamente.' });
            }
            
            // Redirigir a la lista de alumnos
            setTimeout(() => {
                navigate('/alumnos');
            }, 1500);

        } catch (error) {
            console.error("Error al procesar alumno:", error);
            setMensaje({ type: 'error', text: getErrorMessage(error) });
        }
    };

    // 3. Renderizado del Formulario
    if (cargando) {
        return <div className="form-container">Cargando datos...</div>;
    }

    return (
        <div className="form-container">
            <h2>{id ? `Editar Alumno ID: ${id}` : 'Crear Nuevo Alumno'}</h2>
            {mensaje && (
                <p style={{ color: mensaje.type === 'success' ? 'green' : 'red', fontWeight: 'bold' }}>
                    {mensaje.text}
                </p>
            )}
            <form onSubmit={handleSubmit}>
                {/* Inputs para cada campo */}
                <label>Legajo:</label> <input type="text" name="legajo" value={formData.legajo} onChange={handleChange} required />
                <label>Nombre:</label> <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
                <label>Apellido:</label> <input type="text" name="apellido" value={formData.apellido} onChange={handleChange} required />
                <label>DNI:</label> <input type="text" name="dni" value={formData.dni} onChange={handleChange} required />
                <label>Fecha Nacimiento:</label> <input type="date" name="fecha_nacimiento" value={formData.fecha_nacimiento} onChange={handleChange} required />
                
                <button type="submit">{id ? 'Guardar Cambios' : 'Guardar Alumno'}</button>
                <button type="button" onClick={() => navigate('/alumnos')} style={{ marginLeft: '10px' }}>Cancelar</button>
            </form>
        </div>
    );
};