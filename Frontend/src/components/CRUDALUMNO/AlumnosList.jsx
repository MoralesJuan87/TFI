// frontend/src/components/AlumnosList.jsx (VERSION CON CONSTANTES Y HELPERS)

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../../constants/apiConstants';
import { formatDate, getErrorMessage } from '../../utils/authHelpers';

export const AlumnosList = () => {
    const [alumnos, setAlumnos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const fetchAlumnos = useCallback(async () => {
        try {
            const response = await axios.get(API_ENDPOINTS.ALUMNOS);
            setAlumnos(response.data);
            setLoading(false);
            setError(null);
        } catch (err) {
            console.error("Error al obtener alumnos:", err);
            setError('No se pudieron cargar los datos de alumnos.');
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAlumnos();
    }, [fetchAlumnos]);

    if (loading) return <p>Cargando lista de alumnos...</p>;
    if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

    const handleDelete = async (id) => {
        if (!window.confirm("¿Estás seguro de que deseas eliminar este alumno?")) {
            return;
        }

        try {
            await axios.delete(API_ENDPOINTS.ALUMNO_BY_ID(id));
            fetchAlumnos(); 
            alert("Alumno eliminado exitosamente.");
        } catch (error) {
            console.error("Error al eliminar alumno:", error);
            alert(getErrorMessage(error));
        }
    };

    return (
        <div>
            <h2>📝 Listado de Alumnos</h2>
            <button onClick={() => navigate('/alumnos/crear')}>
                + Agregar Nuevo Alumno
            </button>
            <table>
                <thead>
                    <tr>
                        <th>Legajo</th>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>DNI</th>
                        <th>Fecha Nac.</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {alumnos.map(alumno => {
                        const idKey = alumno.id || alumno.id_alumno;
                        return (
                            <tr key={idKey}>
                                <td>{alumno.legajo || '-'}</td>
                                <td>{alumno.nombre}</td>
                                <td>{alumno.apellido}</td>
                                <td>{alumno.dni || '-'}</td>
                                <td>{formatDate(alumno.fecha_nacimiento)}</td>
                                <td>
                                    <button onClick={() => navigate(`/alumnos/editar/${idKey}`)} style={{marginRight: '10px'}}>
                                        Editar
                                    </button>
                                    <button onClick={() => handleDelete(idKey)}>
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            {alumnos.length === 0 && <p>No hay alumnos registrados.</p>}
        </div>
    );
};