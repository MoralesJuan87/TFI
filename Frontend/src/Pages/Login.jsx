// frontend/src/Pages/Login.jsx (VERSIÓN FINAL Y CORREGIDA)

import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/useAuth";
import { API_ENDPOINTS } from "../constants/apiConstants";
import { getErrorMessage } from "../utils/authHelpers";
import "../components/style.css";
import logo from "../assets/icono.PNG";

export const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [captchaValido, setCaptchaValido] = useState(false);
  const [errorLogin, setErrorLogin] = useState('');
  const [cargando, setCargando] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorLogin(''); 
  };

  const handleCaptchaChange = (value) => {
    if (value) {
      setCaptchaValido(true);
      setErrorLogin('');
    } else {
      setCaptchaValido(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorLogin('');

    if (!captchaValido) {
      setErrorLogin("Por favor verifica el captcha antes de continuar.");
      return;
    }

    setCargando(true);
    
    try {
        const response = await axios.post(API_ENDPOINTS.LOGIN, {
            email: formData.email,
            password: formData.password
        });

        if (response.data && response.data.token) {
            login(response.data); 
            navigate('/home');
        } else {
            setErrorLogin('Respuesta del servidor inválida');
        }
    } catch (error) {
        console.error("Error en la autenticación:", error);
        setErrorLogin(getErrorMessage(error));
    } finally {
        setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={logo} alt="Logo" className="login-logo" />
        <h2>Iniciar Sesión</h2>
        <p>Accedé a tu cuenta</p>
        
        {errorLogin && (
          <p style={{ color: 'red', textAlign: 'center', fontWeight: 'bold', margin: '10px 0' }}>
            {errorLogin}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label>Correo electrónico</label>
          <input
            type="email"
            name="email"
            placeholder="tu@correo.com"
            value={formData.email}
            onChange={handleChange}
            disabled={cargando}
            required
          />

          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            placeholder="*******"
            value={formData.password}
            onChange={handleChange}
            disabled={cargando}
            required
          />

          <div className="captcha-container">
            <ReCAPTCHA
              sitekey="6LcIcPErAAAAAEItNKo6udqJR4WpWmoa8xiBt1mD"
              onChange={handleCaptchaChange}
            />
          </div>

          <button 
            type="submit" 
            disabled={cargando || !captchaValido}
            style={{ opacity: (cargando || !captchaValido) ? 0.7 : 1 }}
          >
            {cargando ? 'Iniciando sesión...' : 'Entrar'}
          </button>
        </form>

        <p className="register-text">
          ¿No tenés cuenta? {' '}
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              navigate('/registro');
            }}
          >
            Registrate
          </a>
        </p>
      </div>
    </div>
  );
};