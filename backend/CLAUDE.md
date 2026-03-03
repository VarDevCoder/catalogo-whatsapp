# Catálogo WhatsApp — Backend

## Qué es
API REST para catálogo digital de negocios pequeños con pedidos por WhatsApp.

## Stack
- Express + Prisma ORM + PostgreSQL + JWT + Zod + bcrypt

## Estructura
- `src/routes/` — Definición de endpoints y middlewares
- `src/controllers/` — Recibe req/res, delega al service
- `src/services/` — Lógica de negocio + queries Prisma
- `src/middlewares/` — Auth, validación, error handler
- `src/schemas/` — Schemas de validación con Zod
- `src/utils/` — Prisma singleton, helpers de respuesta
- `src/config/` — Variables de entorno validadas

## Comandos
- `npm run dev` — Servidor de desarrollo (nodemon)
- `npm run test` — Tests con Vitest
- `npm run db:migrate` — Migración de Prisma
- `npm run db:studio` — UI de la base de datos

## Patrón
Route → Controller → Service → Prisma
- Routes NO contienen lógica
- Controllers NO acceden a Prisma
- Services NO acceden a req/res

## Multi-tenant
- Cada query filtra por tenantId extraído del JWT
- Tenant isolation es NO negociable
