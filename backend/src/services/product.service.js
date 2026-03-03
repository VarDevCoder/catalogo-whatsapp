import prisma from '../utils/prisma.js';

const MAX_PAGE_SIZE = 100;

/**
 * Lista productos del tenant con paginación y filtros opcionales.
 */
export const list = async (tenantId, { page = 1, limit = 20, categoryId, available }) => {
  const take = Math.min(Number(limit), MAX_PAGE_SIZE);
  const skip = (Number(page) - 1) * take;

  const where = { tenantId };
  if (categoryId) where.categoryId = categoryId;
  if (available !== undefined) where.available = available === 'true';

  const [data, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: { select: { id: true, name: true } } },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
      skip,
      take,
    }),
    prisma.product.count({ where }),
  ]);

  return { data, meta: { page: Number(page), limit: take, total } };
};

/**
 * Obtiene un producto por ID verificando tenant ownership.
 */
export const getById = async (tenantId, id) => {
  const product = await prisma.product.findFirst({
    where: { id, tenantId },
    include: { category: { select: { id: true, name: true } } },
  });

  if (!product) {
    const err = new Error('Producto no encontrado');
    err.statusCode = 404;
    err.code = 'PRODUCT_NOT_FOUND';
    throw err;
  }

  return product;
};

/**
 * Crea un producto para el tenant.
 */
export const create = async (tenantId, data) => {
  // Verificar que la categoría pertenece al tenant
  const category = await prisma.category.findFirst({
    where: { id: data.categoryId, tenantId },
  });

  if (!category) {
    const err = new Error('Categoría no encontrada');
    err.statusCode = 400;
    err.code = 'INVALID_CATEGORY';
    throw err;
  }

  return prisma.product.create({
    data: { ...data, tenantId },
    include: { category: { select: { id: true, name: true } } },
  });
};

/**
 * Actualiza un producto verificando tenant ownership.
 */
export const update = async (tenantId, id, data) => {
  const existing = await prisma.product.findFirst({ where: { id, tenantId } });
  if (!existing) {
    const err = new Error('Producto no encontrado');
    err.statusCode = 404;
    err.code = 'PRODUCT_NOT_FOUND';
    throw err;
  }

  // Si cambia la categoría, verificar que pertenece al tenant
  if (data.categoryId) {
    const category = await prisma.category.findFirst({
      where: { id: data.categoryId, tenantId },
    });
    if (!category) {
      const err = new Error('Categoría no encontrada');
      err.statusCode = 400;
      err.code = 'INVALID_CATEGORY';
      throw err;
    }
  }

  return prisma.product.update({
    where: { id },
    data,
    include: { category: { select: { id: true, name: true } } },
  });
};

/**
 * Elimina un producto verificando tenant ownership.
 */
export const remove = async (tenantId, id) => {
  const existing = await prisma.product.findFirst({ where: { id, tenantId } });
  if (!existing) {
    const err = new Error('Producto no encontrado');
    err.statusCode = 404;
    err.code = 'PRODUCT_NOT_FOUND';
    throw err;
  }

  return prisma.product.delete({ where: { id } });
};
