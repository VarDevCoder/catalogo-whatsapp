# Producto 01: Catálogo WhatsApp

## Descripción
Catálogo digital para negocios pequeños que permite mostrar productos y recibir pedidos por WhatsApp.

## Precio: $10-30/mes

## Estructura
- `backend/` — API REST (Express + Prisma + PostgreSQL)
- `frontend/` — React + Vite + Tailwind CSS
- `docs/` — Documentación de la API

## Base de datos
- PostgreSQL: `catalogo_whatsapp`
- Modelos: Tenant, User, Category, Product

## Flujo principal
1. Dueño se registra → crea catálogo → agrega productos
2. Comparte link del catálogo con clientes
3. Cliente abre link → ve productos → pide por WhatsApp
