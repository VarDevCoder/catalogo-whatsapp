import { describe, it, expect, beforeAll } from 'vitest';
import supertest from 'supertest';
import { app } from '../../src/index.js';

const request = supertest(app);

const testUser = {
  email: 'auth-test@test.com',
  password: 'password123',
  name: 'Auth Test',
  tenantName: 'Auth Test Shop',
  whatsapp: '+595981000001',
};

describe('POST /api/v1/auth/register', () => {
  it('registra un nuevo usuario y retorna tokens', async () => {
    const res = await request
      .post('/api/v1/auth/register')
      .send(testUser);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.refreshToken).toBeDefined();
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.tenant.slug).toBe('auth-test-shop');
  });

  it('retorna 409 si el email ya existe', async () => {
    const res = await request
      .post('/api/v1/auth/register')
      .send(testUser);

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it('retorna 400 sin datos requeridos', async () => {
    const res = await request
      .post('/api/v1/auth/register')
      .send({ email: 'bad' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});

describe('POST /api/v1/auth/login', () => {
  it('retorna tokens con credenciales válidas', async () => {
    const res = await request
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: testUser.password });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
  });

  it('retorna 401 con password incorrecto', async () => {
    const res = await request
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: 'wrongpassword' });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('retorna 401 con email inexistente', async () => {
    const res = await request
      .post('/api/v1/auth/login')
      .send({ email: 'noexiste@test.com', password: 'password123' });

    expect(res.status).toBe(401);
  });
});

describe('GET /api/v1/auth/me', () => {
  let token;

  beforeAll(async () => {
    const res = await request
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: testUser.password });
    token = res.body.data.accessToken;
  });

  it('retorna datos del usuario con token válido', async () => {
    const res = await request
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(testUser.email);
    expect(res.body.data.tenant).toBeDefined();
  });

  it('retorna 401 sin token', async () => {
    const res = await request.get('/api/v1/auth/me');
    expect(res.status).toBe(401);
  });

  it('retorna 401 con token inválido', async () => {
    const res = await request
      .get('/api/v1/auth/me')
      .set('Authorization', 'Bearer token-falso-invalido');

    expect(res.status).toBe(401);
  });
});

describe('POST /api/v1/auth/refresh', () => {
  let refreshToken;

  beforeAll(async () => {
    const res = await request
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: testUser.password });
    refreshToken = res.body.data.refreshToken;
  });

  it('renueva el access token', async () => {
    const res = await request
      .post('/api/v1/auth/refresh')
      .send({ refreshToken });

    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeDefined();
  });

  it('retorna 401 con refresh token inválido', async () => {
    const res = await request
      .post('/api/v1/auth/refresh')
      .send({ refreshToken: 'token-invalido' });

    expect(res.status).toBe(401);
  });
});
