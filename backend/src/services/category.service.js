import prisma from '../utils/prisma.js';

/**
 * Lista las categorías del tenant, ordenadas por 'order'.
 */
export const list = async (tenantId) => {
  const categories = await prisma.category.findMany({
    where: { tenantId },
    orderBy: { order: 'asc' },
    include: { _count: { select: { products: true } } },
  });

  return categories;
};

/**
 * Obtiene una categoría por ID verificando tenant ownership.
 */
export const getById = async (tenantId, id) => {
  const category = await prisma.category.findFirst({
    where: { id, tenantId },
    include: { _count: { select: { products: true } } },
  });

  if (!category) {
    const err = new Error('Categoría no encontrada');
    err.statusCode = 404;
    err.code = 'CATEGORY_NOT_FOUND';
    throw err;
  }

  return category;
};

/**
 * Crea una categoría para el tenant.
 */
export const create = async (tenantId, data) => {
  return prisma.category.create({
    data: { ...data, tenantId },
  });
};

/**
 * Actualiza una categoría verificando tenant ownership.
 */
export const update = async (tenantId, id, data) => {
  // Verificar que existe y pertenece al tenant
  const existing = await prisma.category.findFirst({ where: { id, tenantId } });
  if (!existing) {
    const err = new Error('Categoría no encontrada');
    err.statusCode = 404;
    err.code = 'CATEGORY_NOT_FOUND';
    throw err;
  }

  return prisma.category.update({ where: { id }, data });
};

/**
 * Elimina una categoría verificando tenant ownership.
 */
export const remove = async (tenantId, id) => {
  const existing = await prisma.category.findFirst({ where: { id, tenantId } });
  if (!existing) {
    const err = new Error('Categoría no encontrada');
    err.statusCode = 404;
    err.code = 'CATEGORY_NOT_FOUND';
    throw err;
  }

  // Verificar que no tiene productos asociados
  const productCount = await prisma.product.count({ where: { categoryId: id } });
  if (productCount > 0) {
    const err = new Error('No se puede eliminar una categoría con productos asociados');
    err.statusCode = 400;
    err.code = 'CATEGORY_HAS_PRODUCTS';
    throw err;
  }

  return prisma.category.delete({ where: { id } });
};
