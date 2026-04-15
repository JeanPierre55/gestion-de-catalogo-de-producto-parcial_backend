# API REST CRUD de Productos con JWT

## Requisitos

- Node.js 18+
- npm

## Instalacion

npm install

## Ejecucion

npm start

Servidor: http://localhost:3000

## Endpoints

- POST /auth
- GET /productos
- GET /productos/:id
- POST /productos
- PUT /productos/:id
- DELETE /productos/:id

Todos los endpoints de /productos requieren Authorization: Bearer <token>.

## Usuarios precargados

- admin / admin123 (activo)
- estudiante / est2025 (activo)
- inactivo / noactivo1 (inactivo)

## Filtros y paginacion en GET /productos

Query params soportados:

- subcategoria
- estado
- nombre (coincidencia parcial, case-insensitive)
- page
- limit

Ejemplo:

GET /productos?subcategoria=bebidas&estado=activo&nombre=coca&page=1&limit=5

## Formato de respuestas

Exito:

{
  "data": ...
}

Error:

{
  "error": {
    "code": "ERROR_CODE",
    "message": "Mensaje"
  }
}
