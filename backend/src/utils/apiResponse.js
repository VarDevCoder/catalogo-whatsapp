/**
 * Respuesta exitosa estandarizada
 */
export const success = (res, data = null, meta = null, statusCode = 200) => {
  const response = { success: true, data };
  if (meta) response.meta = meta;
  return res.status(statusCode).json(response);
};

/**
 * Respuesta de error estandarizada
 */
export const error = (res, message, statusCode = 400, code = 'BAD_REQUEST', details = null) => {
  const response = {
    success: false,
    error: { code, message },
  };
  if (details) response.error.details = details;
  return res.status(statusCode).json(response);
};
