import { beforeAll, afterAll } from 'vitest';
import prisma from '../src/utils/prisma.js';

// Limpiar datos de test antes de cada suite
beforeAll(async () => {
  // Eliminar en orden por dependencias
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.tenant.deleteMany({});
});

// Cerrar conexión de Prisma al finalizar
afterAll(async () => {
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.tenant.deleteMany({});
  await prisma.$disconnect();
});
