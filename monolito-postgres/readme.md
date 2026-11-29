# Minigram — Monolito PostgreSQL

Aplicación web tipo red social minimalista construida con Express.js y PostgreSQL. Permite a los usuarios registrarse, iniciar sesión, crear posts con imágenes, dar likes y comentar.

## Características

- Autenticación con cookies (bcrypt para hashing de contraseñas).
- Creación de posts con carga de imágenes (multer).
- Feed de publicaciones.
- Sistema de likes y comentarios.
- Renderizado con EJS.

## Requisitos

- Node.js 20+ (la imagen Docker usa `node:24.21-alpine3.24`)
- PostgreSQL
- npm

## Instalación

```bash
npm install
Configuración de la base de datos
La conexión se define en src/database/database.js. Por defecto se espera un usuario usuario con contraseña a y la base de datos monolito (ver Dockerfile).
Inicializar el esquema:
npm run db:init
Ejecución
Modo desarrollo (con recarga automática):
npm run dev
Modo producción:
npm start
La aplicación estará disponible en http://localhost:3000.
Docker
Construir y levantar con Docker Compose:
docker compose up --build
El contenedor expone el puerto 3000 e inicializa PostgreSQL automáticamente.
Estructura del proyecto
src/
├── database/        # Conexión, esquema e inicialización
├── middlewares/     # Auth y carga de archivos
├── routers/         # Rutas de la aplicación
├── services/        # Lógica de negocio
├── views/           # Plantillas EJS
└── server.js        # Punto de entrada
uploads/             # Imágenes subidas
Scripts disponibles
Script	Descripción
npm run dev	Inicia el servidor con nodemon
npm start	Inicia el servidor con Node
npm run db:init	Inicializa el esquema de la base de datos
