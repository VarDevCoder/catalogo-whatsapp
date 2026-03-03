import prisma from '../utils/prisma.js';

/**
 * Obtiene los datos del tenant del usuario autenticado.
 */
export const get = async (tenantId) => {
  const tenant = await prisma.tenant.findUnique({
    where: { id: tenantId },
    select: {
      id: true, name: true, slug: true, description: true,
      whatsapp: true, logoUrl: true, plan: true, active: true,
      createdAt: true,
    },
  });

  if (!tenant) {
    const err = new Error('Negocio no encontrado');
    err.statusCode = 404;
    err.code = 'TENANT_NOT_FOUND';
    throw err;
  }

  return tenant;
};

/**
 * Actualiza los datos del tenant.
 */
export const update = async (tenantId, data) => {
  const tenant = await prisma.tenant.update({
    where: { id: tenantId },
    data,
    select: {
      id: true, name: true, slug: true, description: true,
      whatsapp: true, logoUrl: true, plan: true,
    },
  });

  return tenant;
};
