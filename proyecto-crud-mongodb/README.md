# API CRUD con Node.js, Express y MongoDB

Proyecto que implementa una API RESTful con CRUD de Productos, Categorías y Usuarios.  
Incluye JWT, bcrypt para contraseñas y uso de populate en productos.

## Tecnologías
- Node.js
- Express
- MongoDB + Mongoose
- bcrypt
- JWT
- dotenv
- CORS

## Instalación
1. Clonar el repositorio
2. Ejecutar: `npm install`
3. Crear archivo `.env` siguiendo `.env.example`
4. Ejecutar la API: `npm run dev`

## Endpoints principales
### Users
- POST `/api/users/register`
- POST `/api/users/login`
- GET `/api/users` (requiere token)

### Products
- GET `/api/products`
- POST `/api/products` (token)
- PUT `/api/products/:id` (token)
- DELETE `/api/products/:id` (token)

### Categories
- GET `/api/categories`
- POST `/api/categories` (token)

## Ejemplo JSON para crear un producto
```json
{
  "name": "Cartera negra",
  "price": 3500,
  "stock": 12,
  "category": "ID_de_categoria"
}
## Ejemplo de Usuario (POST)

```json
{
  "name": "Lucas",
  "email": "lucas@example.com",
  "password": "12345678"
}
