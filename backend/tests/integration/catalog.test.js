import { describe, it, expect, beforeAll } from 'vitest';
import supertest from 'supertest';
import { app } from '../../src/index.js';

const request = supertest(app);

let slug;

const testUser = {
  email: 'catalog-test@test.com',
  password: 'password123',
  name: 'Catalog Test',
  tenantName: 'Panaderia Don Juan',
  whatsapp: '+595981000003',
};

// Setup: registrar, crear categoría y productos
beforeAll(async () => {
  const registerRes = await request
    .post('/api/v1/auth/register')
    .send(testUser);

  const token = registerRes.body.data.accessToken;
  slug = registerRes.body.data.tenant.slug;

  // Crear categoría
  const catRes = await request
    .post('/api/v1/categories')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Panes', order: 0 });

  const categoryId = catRes.body.data.id;

  // Crear productos
  await request
    .post('/api/v1/products')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Pan Francés', price: 500, categoryId, available: true });

  await request
    .post('/api/v1/products')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Medialunas', price: 1500, categoryId, available: true });

  // Producto no disponible (no debe aparecer en catálogo público)
  await request
    .post('/api/v1/products')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Pan Integral (agotado)', price: 800, categoryId, available: false });
});

describe('GET /api/v1/catalog/:slug', () => {
  it('retorna datos del negocio por slug (sin auth)', async () => {
    const res = await request.get(`/api/v1/catalog/${slug}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Panaderia Don Juan');
    expect(res.body.data.whatsapp).toBe('+595981000003');
  });

  it('retorna 404 con slug inexistente', async () => {
    const res = await request.get('/api/v1/catalog/slug-que-no-existe');

    expect(res.status).toBe(404);
  });
});

describe('GET /api/v1/catalog/:slug/products', () => {
  it('retorna productos agrupados por categoría (solo disponibles)', async () => {
    const res = await request.get(`/api/v1/catalog/${slug}/products`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);

    // La categoría "Panes" debe existir con productos
    const panesCategory = res.body.data.find((c) => c.name === 'Panes');
    expect(panesCategory).toBeDefined();

    // Solo productos disponibles (2 de 3)
    expect(panesCategory.products.length).toBe(2);

    // El producto agotado NO debe aparecer
    const agotado = panesCategory.products.find((p) => p.name.includes('agotado'));
    expect(agotado).toBeUndefined();
  });
});

describe('GET /api/v1/catalog/:slug/products/:id', () => {
  let productId;

  beforeAll(async () => {
    const res = await request.get(`/api/v1/catalog/${slug}/products`);
    productId = res.body.data[0].products[0].id;
  });

  it('retorna detalle de un producto público', async () => {
    const res = await request.get(`/api/v1/catalog/${slug}/products/${productId}`);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(productId);
    expect(res.body.data.category).toBeDefined();
  });

  it('retorna 404 con producto inexistente', async () => {
    const res = await request.get(`/api/v1/catalog/${slug}/products/00000000-0000-0000-0000-000000000000`);

    expect(res.status).toBe(404);
  });
});
