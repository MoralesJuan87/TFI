// frontend/src/components/Registro.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; 
import "../CSS/Login.css"; 
import logo from "../assets/icono.PNG"; 

const Registro = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ 
        nombre: "", 
        apellido: "", 
        email: "", 
        password: "", 
        confirmPassword: "",
        id_rol: "1"
    });
    
    const [errorRegistro, setErrorRegistro] = useState('');
    const [mensajeExito, setMensajeExito] = useState('');

    const [roles, setRoles] = useState([
        { id: 1, nombre: "Alumno" },
        { id: 2, nombre: "Tutor" },
        { id: 3, nombre: "Profesor" },
        { id: 4, nombre: "Directivo" }
    ]);

    useEffect(() => {
        const cargarRoles = async () => {
            try {
                const res = await axios.get("http://localhost:8000/api/roles");
                if (Array.isArray(res.data)) setRoles(res.data);
            } catch (err) {
                console.warn("Usando roles por defecto");
            }
        };
        cargarRoles();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrorRegistro('');
        setMensajeExito('');

        if (formData.password !== formData.confirmPassword) {
            setErrorRegistro("Las contraseñas no coinciden.");
            return;
        }

        const userData = {
            nombre: formData.nombre,
            apellido: formData.apellido,
            email: formData.email,
            password: formData.password,
            id_rol: parseInt(formData.id_rol, 10),
            estado: 'Activo'
        };

        try {
            // REGISTRO NORMAL
            const { data } = await axios.post("http://localhost:8000/api/usuarios/registro", userData);

            const nuevoUsuarioId = data?.usuario?.id;

            // 🔵 SI ES PROFESOR O TUTOR → Mandar solicitud al admin
            if (userData.id_rol === 3) {
                await axios.post("http://localhost:8000/api/profesores/pendientes", {
                    id_usuario: nuevoUsuarioId,
                    nombre: userData.nombre,
                    apellido: userData.apellido,
                });
            }

            if (userData.id_rol === 2) {
                await axios.post("http://localhost:8000/api/tutores/pendientes", {
                    id_usuario: nuevoUsuarioId,
                    nombre: userData.nombre,
                    apellido: userData.apellido,
                });
            }

            setMensajeExito("Registro exitoso. Serás redirigido al inicio de sesión.");

            setTimeout(() => navigate('/'), 2000);

        } catch (error) {
            console.error("Error en el registro:", error);
            setErrorRegistro(error.response?.data?.error || "Error al registrar el usuario.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <img src={logo} alt="Logo" className="login-logo" />
                <h2>Registrarse</h2>

                {mensajeExito && <p style={{ color: 'green' }}>{mensajeExito}</p>}
                {errorRegistro && <p style={{ color: 'red' }}>{errorRegistro}</p>}

                <form onSubmit={handleSubmit}>
                    <label>Nombre</label>
                    <input name="nombre" value={formData.nombre} onChange={handleChange} required />

                    <label>Apellido</label>
                    <input name="apellido" value={formData.apellido} onChange={handleChange} required />

                    <label>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />

                    <label>Contraseña</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} required />

                    <label>Confirmar Contraseña</label>
                    <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />

                    <label>Rol</label>
                    <select name="id_rol" value={formData.id_rol} onChange={handleChange}>
                        {roles.map(r => (
                            <option key={r.id} value={r.id}>{r.nombre}</option>
                        ))}
                    </select>

                    <button type="submit">Crear Cuenta</button>
                </form>

                <p className="register-text">
                    ¿Ya tenés cuenta? <a onClick={() => navigate('/')}>Inicia Sesión</a>
                </p>
            </div>
        </div>
    );
};

export default Registro;