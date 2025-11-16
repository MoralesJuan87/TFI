import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const ProfesoresList = () => {
    const [profesores, setProfesores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const fetchProfesores = useCallback(async () => {
        try {
            const res = await axios.get('/api/profesores');
            setProfesores(res.data);
            setLoading(false);
            setError(null);
        } catch (err) {
            console.error('Error al obtener profesores:', err);
            setError('No se pudieron cargar los profesores');
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchProfesores(); }, [fetchProfesores]);

    const handleDelete = async (id) => {
        if (!window.confirm('¿Eliminar este profesor?')) return;
        try {
            await axios.delete(`/api/profesores/${id}`);
            fetchProfesores();
            alert('Profesor eliminado');
        } catch (err) {
            console.error('Error al eliminar profesor:', err);
            alert('Error al eliminar');
        }
    };

    if (loading) return <p>Cargando profesores...</p>;
    if (error) return <p style={{color: 'red'}}>Error: {error}</p>;

    return (
        <div>
            <h2>Profesores</h2>
            <button onClick={() => navigate('/profesores/crear')}>+ Nuevo Profesor</button>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>Título</th>
                        <th>Especialidad</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {profesores.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.nombre}</td>
                            <td>{p.apellido}</td>
                            <td>{p.titulo}</td>
                            <td>{p.especialidad}</td>
                            <td>
                                <button onClick={() => navigate(`/profesores/editar/${p.id}`)} style={{marginRight:8}}>Editar</button>
                                <button onClick={() => handleDelete(p.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {profesores.length === 0 && <p>No hay profesores registrados.</p>}
        </div>
    );
};
