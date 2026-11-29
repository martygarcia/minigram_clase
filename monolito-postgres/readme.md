# 📸 Minigram — Monolito PostgreSQL

> Aplicación web tipo red social minimalista construida con **Express.js** y **PostgreSQL**. Permite a los usuarios registrarse, iniciar sesión, crear posts con imágenes, dar likes y comentar.

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-8.x-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

---

## ✨ Características

- 🔐 Autenticación con cookies y hashing de contraseñas con **bcrypt**.
- 🖼️ Creación de posts con carga de imágenes usando **multer**.
- 📰 Feed de publicaciones.
- ❤️ Sistema de likes.
- 💬 Comentarios en posts.
- 🎨 Renderizado de vistas con **EJS**.

## 🛠️ Stack tecnológico

| Tecnología | Uso |
|---|---|
| Node.js / Express 5 | Servidor HTTP y rutas |
| PostgreSQL + pg | Base de datos |
| EJS | Motor de plantillas |
| bcrypt | Hash de contraseñas |
| multer | Subida de archivos |
| cookie-parser | Manejo de cookies |
| nodemon | Recarga en desarrollo |
| Docker | Contenedorización |

## 📋 Requisitos

- Node.js 20+ (la imagen Docker usa `node:24.21-alpine3.24`)
- PostgreSQL
- npm

## 🚀 Instalación

```bash
git clone <url-del-repo>
cd monolito-postgres
npm install
```

## 🗄️ Base de datos

La conexión se define en `src/database/database.js`. Por defecto se espera:

- Usuario: `usuario`
- Contraseña: `a`
- Base de datos: `monolito`

Inicializar el esquema:

```bash
npm run db:init
```

## ▶️ Ejecución

Modo desarrollo (con recarga automática):

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

La aplicación estará disponible en 👉 `http://localhost:3000`.

## 🐳 Docker

Construir y levantar con Docker Compose:

```bash
docker compose up --build
```

El contenedor expone el puerto `3000` e inicializa PostgreSQL automáticamente.

## 📁 Estructura del proyecto

```
monolito-postgres/
├── src/
│   ├── database/        # Conexión, esquema e inicialización
│   ├── middlewares/     # Auth y carga de archivos
│   ├── routers/         # Rutas de la aplicación
│   ├── services/        # Lógica de negocio
│   ├── views/           # Plantillas EJS
│   └── server.js        # Punto de entrada
├── uploads/             # Imágenes subidas
├── docker-compose.yaml
├── Dockerfile
├── package.json
└── readme.md
```

## 📜 Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor con nodemon |
| `npm start` | Inicia el servidor con Node |
| `npm run db:init` | Inicializa el esquema de la base de datos |

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Abre un issue o un pull request para mejoras.

## 📄 Licencia
