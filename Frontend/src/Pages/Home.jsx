// frontend/src/Pages/Home.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth'; // ⬅️ Importar el hook

export const Home = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth(); // ⬅️ Obtener los datos del usuario y las funciones de sesión

    // Función para manejar el cierre de sesión
    const handleLogout = () => {
        logout(); // Limpia el Token y el localStorage
        navigate('/'); // Redirige al usuario a la página de Login
    };
    
    // Obtener solo el nombre del usuario logueado
    const userName = user?.nombre || 'Administrador'; 

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            {/* ⬅️ Saludo personalizado */}
            <h1>Bienvenido, {userName}</h1> 
            <p>Panel de Administración Escolar</p>
            
            <div style={{ marginTop: '30px', display: 'flex', gap: '20px', justifyContent: 'center' }}>
                <h2>Módulos</h2>
                
                {/* Gestión de Alumnos */}
                <Link 
                    to="/alumnos" 
                    style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}
                >
                    Gestión de Alumnos
                </Link>

                {/* Gestión de Profesores */}
                <Link 
                    to="/profesores" 
                    style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px' }}
                >
                    Gestión de Profesores
                </Link>
            </div>
            
            {/* ⬅️ Botón de Cierre de Sesión */}
            <button 
                onClick={handleLogout} 
                style={{ marginTop: '50px', padding: '10px 30px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
                Cerrar Sesión
            </button>
        </div>
    );
};