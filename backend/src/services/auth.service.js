import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma.js';
import { env } from '../config/env.js';

/**
 * Genera un slug URL-friendly a partir de un nombre.
 */
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quitar acentos
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
};

/**
 * Genera access y refresh tokens para un usuario.
 */
const generateTokens = (user) => {
  const payload = { userId: user.id, tenantId: user.tenantId, role: user.role };
  const accessToken = jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
  const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN });
  return { accessToken, refreshToken };
};

/**
 * Registra un nuevo negocio (tenant) y su usuario administrador.
 */
export const register = async ({ email, password, name, tenantName, whatsapp }) => {
  // Verificar email duplicado
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    const err = new Error('El email ya está registrado');
    err.statusCode = 409;
    err.code = 'EMAIL_EXISTS';
    throw err;
  }

  // Generar slug único
  let slug = generateSlug(tenantName);
  const slugExists = await prisma.tenant.findUnique({ where: { slug } });
  if (slugExists) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  // Crear tenant + usuario en transacción
  const result = await prisma.$transaction(async (tx) => {
    const tenant = await tx.tenant.create({
      data: { name: tenantName, slug, whatsapp },
    });

    const user = await tx.user.create({
      data: { email, password: hashedPassword, name, tenantId: tenant.id, role: 'admin' },
    });

    return {
      tenant: { id: tenant.id, name: tenant.name, slug: tenant.slug },
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    };
  });

  const tokens = generateTokens({ id: result.user.id, tenantId: result.tenant.id, role: result.user.role });

  return { ...tokens, user: result.user, tenant: result.tenant };
};

/**
 * Autentica un usuario con email y contraseña.
 */
export const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { tenant: true },
  });

  // Mensaje genérico para no revelar si el email existe
  if (!user) {
    const err = new Error('Credenciales inválidas');
    err.statusCode = 401;
    err.code = 'INVALID_CREDENTIALS';
    throw err;
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    const err = new Error('Credenciales inválidas');
    err.statusCode = 401;
    err.code = 'INVALID_CREDENTIALS';
    throw err;
  }

  if (!user.tenant.active) {
    const err = new Error('Cuenta suspendida');
    err.statusCode = 403;
    err.code = 'ACCOUNT_SUSPENDED';
    throw err;
  }

  const tokens = generateTokens(user);

  return {
    ...tokens,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  };
};

/**
 * Renueva el access token usando un refresh token válido.
 */
export const refresh = async (refreshToken) => {
  try {
    const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
    const payload = { userId: decoded.userId, tenantId: decoded.tenantId, role: decoded.role };
    const accessToken = jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
    return { accessToken };
  } catch {
    const err = new Error('Refresh token inválido o expirado');
    err.statusCode = 401;
    err.code = 'INVALID_REFRESH_TOKEN';
    throw err;
  }
};

/**
 * Obtiene los datos del usuario autenticado.
 */
export const me = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true, role: true, tenant: { select: { id: true, name: true, slug: true, plan: true } } },
  });

  if (!user) {
    const err = new Error('Usuario no encontrado');
    err.statusCode = 404;
    err.code = 'USER_NOT_FOUND';
    throw err;
  }

  return user;
};
