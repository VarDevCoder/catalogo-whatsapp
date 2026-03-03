import { describe, it, expect, beforeAll } from 'vitest';
import supertest from 'supertest';
import { app } from '../../src/index.js';

const request = supertest(app);

let token;
let categoryId;
let productId;

const testUser = {
  email: 'product-test@test.com',
  password: 'password123',
  name: 'Product Test',
  tenantName: 'Product Test Shop',
  whatsapp: '+595981000002',
};

// Setup: registrar usuario y crear categoría
beforeAll(async () => {
  const registerRes = await request
    .post('/api/v1/auth/register')
    .send(testUser);
  token = registerRes.body.data.accessToken;

  const catRes = await request
    .post('/api/v1/categories')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Bebidas', description: 'Bebidas frías y calientes' });
  categoryId = catRes.body.data.id;
});

describe('POST /api/v1/products', () => {
  it('crea un producto con datos válidos', async () => {
    const res = await request
      .post('/api/v1/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Coca Cola 500ml',
        description: 'Bebida gaseosa',
        price: 5000,
        categoryId,
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Coca Cola 500ml');
    expect(res.body.data.category.name).toBe('Bebidas');
    productId = res.body.data.id;
  });

  it('retorna 400 sin nombre', async () => {
    const res = await request
      .post('/api/v1/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ price: 5000, categoryId });

    expect(res.status).toBe(400);
  });

  it('retorna 401 sin token', async () => {
    const res = await request
      .post('/api/v1/products')
      .send({ name: 'Test', price: 1000, categoryId });

    expect(res.status).toBe(401);
  });
});

describe('GET /api/v1/products', () => {
  it('lista productos del tenant', async () => {
    const res = await request
      .get('/api/v1/products')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.meta).toBeDefined();
    expect(res.body.meta.total).toBeGreaterThan(0);
  });
});

describe('GET /api/v1/products/:id', () => {
  it('obtiene un producto por ID', async () => {
    const res = await request
      .get(`/api/v1/products/${productId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(productId);
  });

  it('retorna 404 con ID inexistente', async () => {
    const res = await request
      .get('/api/v1/products/00000000-0000-0000-0000-000000000000')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});

describe('PUT /api/v1/products/:id', () => {
  it('actualiza un producto', async () => {
    const res = await request
      .put(`/api/v1/products/${productId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ price: 6000, featured: true });

    expect(res.status).toBe(200);
    expect(Number(res.body.data.price)).toBe(6000);
    expect(res.body.data.featured).toBe(true);
  });
});

describe('DELETE /api/v1/products/:id', () => {
  it('elimina un producto', async () => {
    const res = await request
      .delete(`/api/v1/products/${productId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.message).toBe('Producto eliminado');
  });

  it('retorna 404 al intentar eliminar producto ya eliminado', async () => {
    const res = await request
      .delete(`/api/v1/products/${productId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});
