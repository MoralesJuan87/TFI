// frontend/src/App.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import AppRoutes from "./routers/Routers";
import { Navigate } from "react-router-dom"; // <-- FALTABA ESTO

// Contexto de autenticación
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [validating, setValidating] = useState(!!token);

  useEffect(() => {
    if (!token) {
      setValidating(false);
      return;
    }

    let mounted = true;
    setValidating(true);

    // ✅ FETCH CORREGIDO
    fetch("http://localhost:8000/api/auth/validate", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!mounted) return;
        if (!res.ok) {
          localStorage.removeItem("token");
          setToken(null);
        }
        setValidating(false);
      })
      .catch(() => {
        if (!mounted) return;
        localStorage.removeItem("token");
        setToken(null);
        setValidating(false);
      });

    return () => {
      mounted = false;
    };
  }, [token]);

  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const fetchWithAuth = (url, opts = {}) => {
    const headers = {
      ...(opts.headers || {}),
      Authorization: token ? `Bearer ${token}` : "",
    };
    return fetch(url, { ...opts, headers });
  };

  return (
    <AuthContext.Provider
      value={{ token, login, logout, validating, fetchWithAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Rutas protegidas
const ProtectedRoute = ({ children }) => {
  const { token, validating } = useAuth();

  if (validating) return <div>Validando sesión...</div>;
  if (!token) return <Navigate to="/login" replace />;

  return children;
};

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
