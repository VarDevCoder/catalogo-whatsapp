# Catálogo WhatsApp

Catálogo digital para negocios pequeños en Latinoamérica. Muestra productos con fotos y precios, y permite recibir pedidos directamente por WhatsApp.

## Quick Start

### Backend
```bash
cd backend
npm install
cp .env.example .env  # configurar variables
npm run db:migrate
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Stack
- **Backend**: Node.js + Express + Prisma + PostgreSQL
- **Frontend**: React + Vite + Tailwind CSS
- **Auth**: JWT (access + refresh tokens)
