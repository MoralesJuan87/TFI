export const getErrorMessage = (error) => {
    return error.response?.data?.error || 
           error.response?.data?.message || 
           'Error desconocido. Por favor, inténtalo de nuevo.';
};

export const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
        return new Date(dateString).toLocaleDateString('es-AR');
    } catch {
        return '-';
    }
};

export const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    try {
        return dateString.split('T')[0];
    } catch {
        return '';
    }
};

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePasswordMatch = (password, confirmPassword) => {
    return password === confirmPassword && password.length > 0;
};
