# .NET 9 Web API + React JWT Authentication

Complete JWT authentication demo with **.NET 9 Web API** backend and **React** frontend.

## Features

- JWT access + refresh token authentication
- Public and protected endpoints
- React frontend with login, dashboard, profile pages
- Automatic token refresh via axios interceptors
- Docker and Docker Compose support
- In-memory database with demo users

## Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js 20+](https://nodejs.org/)
- [Docker](https://www.docker.com/) (optional)

## Quick Start

### Backend

```bash
cd DotnetAuth
dotnet run
```

The API will be available at `http://localhost:5000`.

### Tests

```bash
cd tests/DotnetAuth.Tests
dotnet test
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### Docker

```bash
docker compose up --build
```

The app will be available at `http://localhost:8080`.

## Endpoints

| Method | Path | Auth Required | Description |
|--------|------|---------------|-------------|
| POST | `/api/auth/login` | No | Login with email/password |
| POST | `/api/auth/refresh` | No | Refresh access token |
| POST | `/api/auth/logout` | No | Invalidate refresh token |
| GET | `/api/public/info` | No | Public info endpoint |
| GET | `/api/users/me` | Yes | Get current user profile |
| GET | `/api/users` | Yes (admin) | List all users |

## Demo Users

| Email | Password | Role |
|-------|----------|------|
| `admin@test.com` | `admin123` | admin |
| `user@test.com` | `user123` | user |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `JWT_SECRET` | (see .env.example) | Secret key for signing JWTs |
| `JWT_ACCESS_EXPIRATION` | `15` | Access token expiry in minutes |
| `JWT_REFRESH_EXPIRATION` | `7` | Refresh token expiry in days |

## Project Structure

```
├── Dockerfile
├── docker-compose.yml
├── DotnetAuth/           # .NET 9 Web API
│   ├── Controllers/      # API endpoints
│   ├── Models/           # Request/response DTOs
│   ├── Services/         # JWT and auth logic
│   └── Data/             # DbContext
├── frontend/             # React + Vite
│   └── src/
│       ├── components/   # Reusable components
│       ├── context/      # Auth context
│       ├── lib/          # Axios configuration
│       └── pages/        # Page components
└── README.md
```
