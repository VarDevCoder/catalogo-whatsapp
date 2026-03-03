/**
 * Middleware global de manejo de errores.
 * SIEMPRE debe ser el último middleware registrado.
 */
export const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  const message = status === 500 ? 'Error interno del servidor' : err.message;

  // Loguear errores 500 internamente
  if (status === 500) {
    console.error(`[ERROR] ${req.method} ${req.path}:`, err);
  }

  res.status(status).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message,
    },
  });
};
