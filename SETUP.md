# 🚀 Guía Completa de Setup - CRUD Project

## 📋 Prerrequisitos

- Node.js (v14 o superior)
- Docker y Docker Compose
- Git
- Cuenta de GitHub

## 🔧 Instalación y Uso

### 1. Desarrollo Local (sin Docker)

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo (con hot-reload)
npm run dev

# Ejecutar en producción
npm start

# Ejecutar tests
npm test
```

### 2. Con Docker

#### Desarrollo con Docker
```bash
# Construir y ejecutar en modo desarrollo
docker-compose --profile dev up --build

# Ejecutar en background
docker-compose --profile dev up -d --build
```

#### Producción con Docker
```bash
# Ejecutar en modo producción
docker-compose --profile prod up --build

# Ejecutar en background
docker-compose --profile prod up -d --build
```

#### Tests con Docker
```bash
# Ejecutar tests en contenedor
docker-compose --profile test up --build
```

#### Comandos útiles de Docker
```bash
# Ver logs
docker-compose logs -f

# Parar servicios
docker-compose down

# Ver contenedores corriendo
docker-compose ps

# Construir imagen manualmente
docker build -t crud-api .

# Ejecutar imagen directamente
docker run -p 3000:3000 crud-api
```

## 🌐 Endpoints de la API

Base URL: `http://localhost:3000`

### Endpoints Disponibles:
- `GET /` - Información de la API
- `GET /api/health` - Health check
- `GET /api/users` - Obtener todos los usuarios
- `GET /api/users/:id` - Obtener usuario por ID
- `POST /api/users` - Crear usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario

### Ejemplos de uso:

```bash
# Crear usuario
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Juan Pérez", "email": "juan@example.com", "age": 30}'

# Obtener todos los usuarios
curl http://localhost:3000/api/users

# Obtener usuario por ID
curl http://localhost:3000/api/users/1

# Actualizar usuario
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Juan Carlos", "age": 31}'

# Eliminar usuario
curl -X DELETE http://localhost:3000/api/users/1
```

## 📁 Estructura del Proyecto

```
crud-project/
├── src/
│   └── app.js              # Aplicación principal
├── models/
│   └── User.js             # Modelo de usuario
├── controllers/
│   └── userController.js   # Controladores CRUD
├── routes/
│   ├── index.js            # Rutas principales
│   └── userRoutes.js       # Rutas de usuarios
├── middleware/
│   ├── logger.js           # Middleware de logging
│   └── errorHandler.js     # Manejo de errores
├── tests/
│   └── user.test.js        # Tests unitarios
├── config/                 # Configuraciones
├── docs/                   # Documentación
├── Dockerfile              # Configuración Docker
├── docker-compose.yml      # Orquestación Docker
├── .dockerignore           # Exclusiones Docker
├── package.json            # Dependencias
├── WARP.md                 # Guía para WARP
└── README.md              # Documentación principal
```

## 🐙 GitHub Setup

### 1. Crear repositorio en GitHub
1. Ve a [github.com](https://github.com)
2. Click en "+" → "New repository"
3. Nombre: `crud-project`
4. Descripción: "CRUD API built with Node.js and Express"
5. Selecciona "Public" o "Private"
6. NO inicializar con README (ya lo tienes)
7. Click "Create repository"

### 2. Conectar repositorio local con GitHub
```bash
# Añadir remote origin (reemplaza YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/crud-project.git

# Verificar remote
git remote -v

# Push inicial
git branch -M main
git push -u origin main
```

### 3. Comandos Git útiles
```bash
# Ver status
git status

# Ver historial de commits
git log --oneline

# Crear nueva rama
git checkout -b feature/nueva-funcionalidad

# Cambiar de rama
git checkout main

# Merge rama
git merge feature/nueva-funcionalidad

# Push cambios
git push origin main
```

## 🔍 Troubleshooting

### Puerto ocupado
```bash
# Ver procesos en puerto 3000
netstat -ano | findstr :3000

# Matar proceso (Windows)
taskkill /PID <PID_NUMBER> /F
```

### Docker issues
```bash
# Limpiar contenedores e imágenes
docker system prune -a

# Ver logs detallados
docker-compose logs crud-api-dev

# Reconstruir sin cache
docker-compose build --no-cache
```

### NPM issues
```bash
# Limpiar node_modules
Remove-Item -Recurse -Force node_modules
npm install

# Limpiar cache npm
npm cache clean --force
```

## 🎯 Próximos Pasos

1. **Base de datos**: Integrar MongoDB o PostgreSQL
2. **Autenticación**: Añadir JWT authentication
3. **Validación**: Implementar Joi o Yup para validación
4. **Logging**: Integrar Winston para logs avanzados
5. **API Docs**: Añadir Swagger/OpenAPI documentation
6. **CI/CD**: Setup GitHub Actions para deployment
7. **Testing**: Añadir tests de integración y E2E