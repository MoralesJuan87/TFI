// frontend/src/main.jsx (VERSIÓN FINAL CON AUTH)

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // ⬅️ IMPORTAR AuthProvider

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> 
      {/* ⚠️ ENVOLVEMOS LA APP CON EL PROVEEDOR DE AUTENTICACIÓN ⚠️ */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);