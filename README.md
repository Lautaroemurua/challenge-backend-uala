# Twitter Clone Backend - Challenge Ualá

Plataforma de microblogging simplificada construida con Node.js, TypeScript y Clean Architecture.

## 🚀 Características

- **Publicar tweets**: Los usuarios pueden publicar mensajes cortos (máx. 280 caracteres)
- **Seguir usuarios**: Sistema de seguimiento entre usuarios
- **Timeline**: Ver tweets de los usuarios que sigues, ordenados por fecha

## 📋 Requisitos

- Node.js >= 18
- npm >= 9

## 🛠️ Instalación y Ejecución

### Instalación

```bash
npm install
```

### Compilar TypeScript

```bash
npm run build
```

### Modo Desarrollo

```bash
npm run dev
```

### Modo Producción

```bash
npm start
```

### Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ver cobertura
npm run test:coverage
```

## 📡 API Endpoints

La API está disponible en `http://localhost:3000/api`

### Health Check

```
GET /health
```

### Usuarios

#### Crear Usuario
```
POST /api/users
Content-Type: application/json

{
  "username": "alice"
}
```

### Tweets

#### Publicar Tweet
```
POST /api/tweets
Content-Type: application/json
x-user-id: <user-id>

{
  "content": "Hello World!"
}
```

### Follow

#### Seguir Usuario
```
POST /api/follow
Content-Type: application/json
x-user-id: <follower-user-id>

{
  "followingId": "<user-id-to-follow>"
}
```

### Timeline

#### Obtener Timeline
```
GET /api/timeline?limit=50
x-user-id: <user-id>
```

## 🏗️ Arquitectura

El proyecto sigue **Clean Architecture** con las siguientes capas:

```
src/
├── domain/              # Entidades y contratos (independiente de frameworks)
│   ├── entities/        # User, Tweet, Follow
│   └── repositories/    # Interfaces de repositorios
├── application/         # Casos de uso (lógica de negocio)
│   └── use-cases/       # CreateTweet, FollowUser, GetTimeline
├── infrastructure/      # Implementaciones técnicas
│   └── repositories/    # Repositorios in-memory (pueden ser DB)
└── interfaces/          # Adaptadores externos
    └── http/            # Controllers y routes de Express
```

### Principios Aplicados

- **Dependency Inversion**: Las capas internas no dependen de las externas
- **Single Responsibility**: Cada clase tiene una única responsabilidad
- **Interface Segregation**: Interfaces pequeñas y específicas
- **Optimizado para lecturas**: Índices en memoria para queries rápidas

## 🧪 Testing

El proyecto incluye tests unitarios para los casos de uso principales:

- `CreateTweetUseCase.test.ts`: Validación de creación de tweets
- `FollowUserUseCase.test.ts`: Validación de relaciones de seguimiento
- `GetTimelineUseCase.test.ts`: Validación de timeline

Cobertura actual: **~80%** de los casos de uso principales.

## 🐳 Docker

### Construir imagen

```bash
docker build -t twitter-clone-backend .
```

### Ejecutar contenedor

```bash
docker run -p 3000:3000 twitter-clone-backend
```

### Docker Compose

```bash
docker-compose up
```

## 📖 Decisiones de Diseño

Ver `ARCHITECTURE.md` para documentación detallada de la arquitectura y decisiones de diseño para escalabilidad.

Ver `business.txt` para assumptions adicionales del negocio.

## 🔧 Variables de Entorno

```bash
PORT=3000  # Puerto del servidor (default: 3000)
```

## 📝 Notas

- El proyecto usa **repositorios in-memory** por simplicidad
- En producción, se recomienda usar PostgreSQL/MongoDB para datos y Redis para caché
- La autenticación no está implementada (según assumptions del challenge)
- El ID de usuario se envía por header `x-user-id`

## 👨‍💻 Estructura de Código

- **TypeScript**: Type safety y mejor developer experience
- **Express**: Framework web minimalista
- **Jest**: Testing framework
- **Clean Architecture**: Separación de responsabilidades

## 📄 Licencia

MIT
