// frontend/src/components/ProtectedRoute.jsx

import React from 'react';
import { useAuth } from '../context/useAuth';
import { Navigate, Outlet } from 'react-router-dom';

export const ProtectedRoute = () => {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/" replace />; 
    }

    return <Outlet />;
};