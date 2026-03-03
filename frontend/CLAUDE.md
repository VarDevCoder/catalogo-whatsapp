# Frontend — Catalogo WhatsApp

## Stack
- React 19 + Vite 7 + Tailwind CSS v4
- React Router v7, Axios, React Hot Toast, Lucide React

## Estructura
- `src/services/` — llamadas API (axios con interceptores JWT)
- `src/context/` — AuthContext con login/register/logout
- `src/pages/auth/` — Login, Register
- `src/pages/admin/` — Dashboard, Categories, Products, Settings
- `src/pages/catalog/` — Catalogo publico (sin auth)
- `src/components/` — AdminLayout, ProtectedRoute, ConfirmModal

## Rutas
- `/login`, `/register` — auth publica
- `/admin` — dashboard (protegido)
- `/admin/categories` — CRUD categorias
- `/admin/products` — CRUD productos
- `/admin/settings` — config del negocio
- `/c/:slug` — catalogo publico del cliente

## API
- Base URL: `VITE_API_URL` (default: http://localhost:3000/api/v1)
- Proxy en Vite: `/api` -> backend
- Token refresh automatico via interceptores

## Comandos
- `npm run dev` — dev server en :5173
- `npm run build` — build produccion
