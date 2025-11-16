// backend/middleware/auth.js

const jwt = require('jsonwebtoken');
// Usamos process.env para acceder a la clave del archivo .env
const SECRET_KEY = process.env.JWT_SECRET; 

if (!SECRET_KEY) {
    console.error("CRITICAL ERROR: JWT_SECRET not defined.");
    // Esto es vital para detener el servidor si la clave no está configurada
    process.exit(1); 
}

const verifyToken = (req, res, next) => {
    // 1. Obtener el token del header Authorization
    const authHeader = req.headers.authorization; 

    // Revisar si el header existe y si es del tipo 'Bearer <token>'
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // 401: No autorizado
        return res.status(401).json({ error: 'Acceso denegado. No se proporcionó token.' });
    }

    // Extraer solo el token (omitir 'Bearer ')
    const token = authHeader.split(' ')[1];

    try {
        // 2. Verificar el token usando la clave secreta
        const decoded = jwt.verify(token, SECRET_KEY);
        
        // 3. Adjuntar la información del usuario al request (útil para saber quién hizo la petición)
        req.usuario = decoded; 
        
        // 4. Continuar con la ejecución de la ruta
        next(); 
    } catch (err) {
        // 403: Prohibido (Token inválido o expirado)
        return res.status(403).json({ error: 'Token inválido o expirado.' });
    }
};

module.exports = verifyToken;