import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100).trim(),
  description: z.string().max(500).trim().optional(),
  price: z.number().positive('El precio debe ser mayor a 0'),
  imageUrl: z.string().url().optional().nullable(),
  categoryId: z.string().uuid('ID de categoría inválido'),
  available: z.boolean().optional(),
  featured: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
});

export const updateProductSchema = z.object({
  name: z.string().min(1).max(100).trim().optional(),
  description: z.string().max(500).trim().optional().nullable(),
  price: z.number().positive().optional(),
  imageUrl: z.string().url().optional().nullable(),
  categoryId: z.string().uuid().optional(),
  available: z.boolean().optional(),
  featured: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
});
