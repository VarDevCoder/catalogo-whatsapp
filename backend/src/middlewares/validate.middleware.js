/**
 * Middleware de validación con Zod.
 * Recibe un schema y valida req.body antes de pasar al controller.
 */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Datos inválidos',
        details: result.error.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      },
    });
  }

  // Reemplazar body con datos validados y transformados
  req.body = result.data;
  next();
};
