import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Email inválido').trim().toLowerCase(),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  name: z.string().min(1, 'El nombre es requerido').max(100).trim(),
  tenantName: z.string().min(1, 'El nombre del negocio es requerido').max(100).trim(),
  whatsapp: z.string().min(8, 'Número de WhatsApp inválido').max(20).trim(),
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido').trim().toLowerCase(),
  password: z.string().min(1, 'La contraseña es requerida'),
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token requerido'),
});
