// frontend/src/context/AuthContext.jsx

import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

// Crear el Contexto
export const AuthContext = createContext();

// Proveedor del Contexto
export const AuthProvider = ({ children }) => {
    const [authData, setAuthData] = useState(() => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');

        return { 
            token: token || null, 
            user: user ? JSON.parse(user) : null 
        };
    });
    
    const login = (data) => {
        setAuthData({ token: data.token, user: data.usuario });
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.usuario));
    };

    const logout = () => {
        setAuthData({ token: null, user: null });
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    useEffect(() => {
        const requestInterceptor = axios.interceptors.request.use(
            config => {
                config.headers = config.headers || {};
                
                if (authData.token) {
                    config.headers.Authorization = `Bearer ${authData.token}`;
                } else {
                    delete config.headers.Authorization;
                }

                return config;
            },
            error => Promise.reject(error)
        );

        const responseInterceptor = axios.interceptors.response.use(
            response => response,
            error => {
                if (error.response && error.response.status === 401) {
                    setAuthData({ token: null, user: null });
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                }
                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.request.eject(requestInterceptor);
            axios.interceptors.response.eject(responseInterceptor);
        };
    }, [authData.token]);

    const value = {
        user: authData.user,
        isAuthenticated: !!authData.token,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// 🔥 ESTE ERA EL QUE TE FALTABA 🔥
export const useAuth = () => useContext(AuthContext);
