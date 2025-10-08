# PracticaRestaurantReview

API REST para manejar restaurantes y reseñas (reviews). Este proyecto está escrito en TypeScript y usa Express + MongoDB. Incluye autenticación por token (JWT), validaciones básicas y documentación Swagger.

## Características

- Registrar / autenticar usuarios.
- Crear, listar y buscar restaurantes.
- Crear reseñas (1 por usuario por restaurante).
- Listar reseñas propias y reseñas por restaurante.
- Middleware para parsing, autenticación y transformación de query string.
- Documentación interactiva con Swagger.

## Requisitos

- Node.js (recomendado v18+)
- npm 
- MongoDB (URI de conexión)

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto con al menos estas variables:

```
PORT=3000
MONGO_URI= tu MONGO_URI
JWT_SECRET=una_clave_secreta
```

## Instalación

```bash
npm install
```

## Cómo ejecutar localmente

1. Asegúrate de tener MongoDB corriendo y las variables de entorno configuradas.
2. Instala dependencias.
3. Ejecuta en modo desarrollo:

```bash
npm run dev
```

4. Abre el navegador en `http://localhost:3000` (o el puerto configurado) y la documentación Swagger en `http://localhost:3000/api-docs`.

## Endpoints principales (resumen)


- Usuarios
  - POST `/users/create` — Crear usuario
  - POST `/users/login` — Login (devuelve token JWT)
  - GET `/users` — Listar usuarios 
  - DELETE `/users/delete/:userId` — Eliminar usuario 

- Restaurants
  - POST `/restaurants/create` — Crear restaurante 
  - GET `/restaurants/getRestaurants` — Obtener todos los restaurantes
  - GET `/restaurants/getRestaruantByName` — Buscar por nombre 
  - GET `/restaurants/getReviews` — Obtener reviews de un restaurante

- Reviews
  - POST `/reviews/create` — Crear reseña
  - GET `/reviews/myReviews` — Obtener mis reseñas 
  - GET `/reviews/getAll` — Obtener todas las reseñas 


