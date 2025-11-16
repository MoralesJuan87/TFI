import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export const ProfesorForm = () => {
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [titulo, setTitulo] = useState('');
    const [especialidad, setEspecialidad] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            // Cargar datos del profesor para editar
            axios.get(`/api/profesores/${id}`)
                .then(res => {
                    const p = res.data;
                    setNombre(p.nombre || '');
                    setApellido(p.apellido || '');
                    setTitulo(p.titulo || '');
                    setEspecialidad(p.especialidad || '');
                })
                .catch(err => {
                    console.error('Error al cargar profesor:', err);
                    alert('No se pudo cargar el profesor');
                    navigate('/profesores');
                });
        }
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!nombre || !apellido) {
            alert('Nombre y apellido son obligatorios');
            return;
        }
        setLoading(true);
        try {
            if (id) {
                await axios.put(`/api/profesores/${id}`, { nombre, apellido, titulo, especialidad });
                alert('Profesor actualizado');
            } else {
                await axios.post('/api/profesores', { nombre, apellido, titulo, especialidad });
                alert('Profesor creado');
            }
            navigate('/profesores');
        } catch (err) {
            console.error('Error al guardar profesor:', err);
            alert('Error al guardar');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>{id ? 'Editar Profesor' : 'Crear Profesor'}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nombre</label>
                    <input value={nombre} onChange={e => setNombre(e.target.value)} />
                </div>
                <div>
                    <label>Apellido</label>
                    <input value={apellido} onChange={e => setApellido(e.target.value)} />
                </div>
                <div>
                    <label>Título</label>
                    <input value={titulo} onChange={e => setTitulo(e.target.value)} />
                </div>
                <div>
                    <label>Especialidad</label>
                    <input value={especialidad} onChange={e => setEspecialidad(e.target.value)} />
                </div>
                <div style={{marginTop:10}}>
                    <button type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
                    <button type="button" onClick={() => navigate('/profesores')} style={{marginLeft:8}}>Cancelar</button>
                </div>
            </form>
        </div>
    );
};
