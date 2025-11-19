import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../CSS/Login.css";
import logo from "../assets/icono.PNG";
import { User, Lock } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [captchaValido, setCaptchaValido] = useState(false);
  const [errorLogin, setErrorLogin] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCaptchaChange = (value) => setCaptchaValido(!!value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorLogin("");

    if (!captchaValido) {
      setErrorLogin("Por favor verifica el captcha antes de continuar.");
      return;
    }

    try {
      const response = await axios.post("/api/usuarios/login", formData);
      const data = response.data;
      const token = data.token;
      const usuario = data.usuario;
      const role = usuario?.rol ?? usuario?.id_rol ?? "";

      if (!usuario) throw new Error("No se obtuvo información del usuario.");

      localStorage.setItem("token", token);
      const usuarioObj = {
        id_usuario: data?.id_usuario || data?.user?.id_usuario || data?.id,
        id_tutor: data?.id_tutor || data?.user?.id_tutor,
        nombre: data?.nombre || data?.user?.nombre || "",
        apellido: data?.apellido || data?.user?.apellido || "",
        email: data?.email || data?.user?.email || "",
        rol: role,
        id_rol: role,
      };
      localStorage.setItem("usuario", JSON.stringify(usuarioObj));
      localStorage.setItem("role", role);

      const r = role.toString().toLowerCase();
      if (r.includes("alum")) navigate("/alumnoPanel");
      else if (r.includes("tutor")) navigate("/tutor");
      else if (r.includes("direct") || r.includes("admin")) navigate("/AdminPanel");
      else if (r.includes("prof")) navigate("/profesor");
      else navigate("/home");
    } catch (error) {
      console.error(error);
      setErrorLogin(
        error.response?.data?.error || "Credenciales inválidas o error de servidor."
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={logo} alt="Logo" className="login-logo" />
        <h2>Iniciar Sesión</h2>
        {errorLogin && <p className="error">{errorLogin}</p>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label>Correo electrónico</label>
            <User />
          </div>
          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
              required
            />
            <label>Contraseña</label>
            <Lock />
          </div>
          <ReCAPTCHA
            sitekey="6LcIcPErAAAAAEItNKo6udqJR4WpWmoa8xiBt1mD"
            onChange={handleCaptchaChange}
          />
          <button type="submit">Entrar</button>
        </form>
        <p>
          ¿No tienes cuenta? <a onClick={() => navigate("/registro")}>Regístrate</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
export { Login };