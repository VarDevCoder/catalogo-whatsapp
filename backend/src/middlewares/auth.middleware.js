import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Middleware de autenticación JWT.
 * Extrae el token del header Authorization y agrega req.user.
 */
export const auth = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: { code: 'NO_TOKEN', message: 'Token de acceso requerido' },
    });
  }

  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.user = decoded; // { userId, tenantId, role }
    next();
  } catch {
    return res.status(401).json({
      success: false,
      error: { code: 'INVALID_TOKEN', message: 'Token inválido o expirado' },
    });
  }
};

/**
 * Middleware de autorización por roles.
 * Uso: authorize('admin') o authorize('admin', 'user')
 */
export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      error: { code: 'FORBIDDEN', message: 'No tiene permisos para esta acción' },
    });
  }
  next();
};
