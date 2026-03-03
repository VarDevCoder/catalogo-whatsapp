import prisma from '../utils/prisma.js';

/**
 * Obtiene los datos públicos de un negocio por slug.
 */
export const getBySlug = async (slug) => {
  const tenant = await prisma.tenant.findUnique({
    where: { slug },
    select: {
      id: true, name: true, slug: true, description: true,
      whatsapp: true, logoUrl: true,
    },
  });

  if (!tenant || !tenant) {
    const err = new Error('Catálogo no encontrado');
    err.statusCode = 404;
    err.code = 'CATALOG_NOT_FOUND';
    throw err;
  }

  return tenant;
};

/**
 * Obtiene los productos públicos (disponibles) agrupados por categoría.
 */
export const getProducts = async (slug) => {
  const tenant = await prisma.tenant.findUnique({ where: { slug } });

  if (!tenant || !tenant.active) {
    const err = new Error('Catálogo no encontrado');
    err.statusCode = 404;
    err.code = 'CATALOG_NOT_FOUND';
    throw err;
  }

  // Categorías activas con sus productos disponibles
  const categories = await prisma.category.findMany({
    where: { tenantId: tenant.id, active: true },
    orderBy: { order: 'asc' },
    include: {
      products: {
        where: { available: true },
        orderBy: [{ order: 'asc' }, { name: 'asc' }],
        select: {
          id: true, name: true, description: true, price: true,
          imageUrl: true, featured: true,
        },
      },
    },
  });

  return categories;
};

/**
 * Obtiene el detalle de un producto público.
 */
export const getProduct = async (slug, productId) => {
  const tenant = await prisma.tenant.findUnique({ where: { slug } });

  if (!tenant || !tenant.active) {
    const err = new Error('Catálogo no encontrado');
    err.statusCode = 404;
    err.code = 'CATALOG_NOT_FOUND';
    throw err;
  }

  const product = await prisma.product.findFirst({
    where: { id: productId, tenantId: tenant.id, available: true },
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
