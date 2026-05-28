# Spring Boot + JWT Authentication

Spring Boot REST API with JWT authentication (access + refresh tokens) serving a React frontend.

## Tech Stack

- **Backend:** Spring Boot 3.4.x, Spring Security, Spring Data JPA, H2 Database
- **Auth:** JWT (access + refresh tokens) via jjwt library
- **Frontend:** Vite + React, axios, react-router-dom
- **Build:** Maven

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `JWT_SECRET` | `clave-super-secreta-para-jwt-2026-cambiar-en-produccion` | Secret key for signing JWTs |
| `JWT_ACCESS_EXPIRATION` | `900000` | Access token TTL (15 min) |
| `JWT_REFRESH_EXPIRATION` | `604800000` | Refresh token TTL (7 days) |
| `SPRING_DATASOURCE_URL` | `jdbc:h2:mem:testdb` | Database connection URL |

Copy `.env.example` to `.env` to configure (loaded automatically by Spring Boot).

## How to Run

### Backend

```bash
mvn spring-boot:run
```

Or build and run:

```bash
mvn clean package -DskipTests
java -jar target/springboot-jwt-1.0.0.jar
```

The API starts at `http://localhost:8080`.

### Frontend (development)

```bash
cd frontend
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` with API proxy to `http://localhost:8080`.

### Production build

```bash
cd frontend
npm run build
```

The built files go to `frontend/dist/`. Spring Boot serves them from `src/main/resources/static/`.

## API Endpoints

### Public endpoints (no auth required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login with email + password |
| POST | `/api/auth/refresh` | Refresh access token |
| GET | `/api/public/info` | Public info endpoint |

### Protected endpoints (JWT required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/logout` | Logout |
| GET | `/api/users/me` | Get current user info |
| GET | `/api/users` | List all users |

## JWT Token Flow

1. User logs in with email + password → receives `accessToken` (15min) + `refreshToken` (7d)
2. Client includes `Authorization: Bearer <accessToken>` in API requests
3. When access token expires, client calls `/api/auth/refresh` with the refresh token
4. Server returns a new access token
5. If refresh token also expires, user must log in again

## Default Users (demo)

| Email | Password | Role |
|-------|----------|------|
| `admin@test.com` | `admin123` | ADMIN |
| `user@test.com` | `user123` | USER |

## Project Structure

```
39-springboot-jwt/
├── pom.xml
├── src/main/java/com/example/auth/
│   ├── AuthApplication.java
│   ├── config/          # Security, CORS, JWT configuration
│   ├── controller/      # REST controllers
│   ├── model/           # Entities and DTOs
│   ├── repository/      # JPA repositories
│   ├── security/        # JWT provider, filter, UserDetailsService
│   └── service/         # Business logic
├── src/main/resources/
│   └── application.properties
└── frontend/            # React SPA
    ├── package.json
    ├── vite.config.js
    └── src/
```
