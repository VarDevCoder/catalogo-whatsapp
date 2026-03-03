import { z } from 'zod';

export const updateTenantSchema = z.object({
  name: z.string().min(1).max(100).trim().optional(),
  description: z.string().max(500).trim().optional(),
  whatsapp: z.string().min(8).max(20).trim().optional(),
  logoUrl: z.string().url().optional().nullable(),
});
