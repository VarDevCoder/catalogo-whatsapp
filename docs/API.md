# API REST — Catálogo WhatsApp

Base URL: `http://localhost:3000/api/v1`

## Autenticación

Todas las rutas protegidas requieren header:
```
Authorization: Bearer <accessToken>
```

### POST /auth/register
Registra un nuevo negocio y su usuario administrador.

**Body:**
```json
{
  "email": "dueño@tienda.com",
  "password": "minimo8chars",
  "name": "Juan Pérez",
  "tenantName": "Mi Tienda",
  "whatsapp": "+595981123456"
}
```

**Respuesta 201:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJ...",
    "refreshToken": "eyJ...",
    "user": { "id": "uuid", "email": "...", "name": "...", "role": "admin" },
    "tenant": { "id": "uuid", "name": "Mi Tienda", "slug": "mi-tienda" }
  }
}
```

### POST /auth/login
**Body:** `{ "email": "...", "password": "..." }`
**Respuesta 200:** `{ accessToken, refreshToken, user }`

### POST /auth/refresh
**Body:** `{ "refreshToken": "eyJ..." }`
**Respuesta 200:** `{ accessToken }`

### GET /auth/me
**Auth requerida.** Retorna datos del usuario y su tenant.

---

## Tenant (Configuración del negocio)

### GET /tenant
**Auth requerida.** Retorna datos del negocio actual.

### PUT /tenant
**Auth requerida (admin).** Actualiza datos del negocio.

**Body (todos opcionales):**
```json
{
  "name": "Nuevo nombre",
  "description": "Descripción del negocio",
  "whatsapp": "+595981999999",
  "logoUrl": "https://ejemplo.com/logo.png"
}
```

---

## Categorías

### GET /categories
**Auth requerida.** Lista todas las categorías del negocio.

### GET /categories/:id
**Auth requerida.** Detalle de una categoría.

### POST /categories
**Auth requerida (admin).**

**Body:**
```json
{
  "name": "Bebidas",
  "description": "Bebidas frías y calientes",
  "order": 0
}
```

### PUT /categories/:id
**Auth requerida (admin).** Body con campos opcionales: name, description, order, active.

### DELETE /categories/:id
**Auth requerida (admin).** No permite eliminar si tiene productos asociados.

---

## Productos

### GET /products
**Auth requerida.** Lista productos paginados.

**Query params:** `?page=1&limit=20&categoryId=uuid&available=true`

**Respuesta:**
```json
{
  "success": true,
  "data": [...],
  "meta": { "page": 1, "limit": 20, "total": 50 }
}
```

### GET /products/:id
**Auth requerida.** Detalle de un producto.

### POST /products
**Auth requerida (admin).**

**Body:**
```json
{
  "name": "Coca Cola 500ml",
  "description": "Bebida gaseosa",
  "price": 5000,
  "imageUrl": "https://ejemplo.com/coca.jpg",
  "categoryId": "uuid",
  "available": true,
  "featured": false
}
```

### PUT /products/:id
**Auth requerida (admin).** Body con campos opcionales.

### DELETE /products/:id
**Auth requerida (admin).**

---

## Catálogo Público (sin autenticación)

Estas rutas son accesibles sin token. Son las que usan los clientes finales.

### GET /catalog/:slug
Retorna datos públicos del negocio (nombre, descripción, whatsapp, logo).

### GET /catalog/:slug/products
Retorna productos disponibles agrupados por categoría activa.

### GET /catalog/:slug/products/:id
Retorna detalle de un producto disponible.

---

## Formato de errores

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Datos inválidos",
    "details": [
      { "field": "email", "message": "Email inválido" }
    ]
  }
}
```

**Códigos de error comunes:**
- 400 `VALIDATION_ERROR` — Datos inválidos
- 401 `NO_TOKEN` / `INVALID_TOKEN` / `INVALID_CREDENTIALS`
- 403 `FORBIDDEN` / `ACCOUNT_SUSPENDED`
- 404 `PRODUCT_NOT_FOUND` / `CATEGORY_NOT_FOUND` / `CATALOG_NOT_FOUND`
- 409 `EMAIL_EXISTS`
- 429 `TOO_MANY_REQUESTS`
- 500 `INTERNAL_ERROR`

---

## Health Check

### GET /health
```json
{ "status": "ok", "timestamp": "2026-03-02T..." }
```
