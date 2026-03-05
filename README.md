# ClubsNow

A modern full-stack school clubs management platform built with React, NestJS, GraphQL, and MySQL.

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **Apollo Client** for GraphQL
- **TailwindCSS** + **Sass** for styling
- **Vite** for build tooling
- **React Router** for navigation

### Backend
- **NestJS** with TypeScript
- **GraphQL** with Apollo Server (Code-First)
- **TypeORM** for database ORM
- **MySQL** database
- **Passport.js** for authentication (JWT + Google OAuth)
- **Redis** for caching (optional)

### Infrastructure
- **Docker** + **Docker Compose**
- **Nginx** reverse proxy
- Ready for AWS deployment (EC2, RDS, ElastiCache)

## Project Structure

```
clubsnow/
├── apps/
│   ├── api/                 # NestJS backend
│   └── web/                 # React frontend
├── packages/
│   ├── shared/              # Shared types & utilities
│   └── ui/                  # Shared React components
├── docker/                  # Docker configuration
└── infra/                   # Terraform configs (future)
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- Docker & Docker Compose (for containerized setup)
- MySQL 8.0 (if running locally)

### Installation

1. Clone the repository and navigate to the project:
```bash
cd clubsnow
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# API
cp apps/api/.env.example apps/api/.env

# Docker (if using)
cp docker/.env.example docker/.env
```

4. Edit the `.env` files with your configuration.

### Development

#### Option 1: Local Development

1. Start MySQL locally or use Docker:
```bash
docker-compose -f docker/docker-compose.yml up mysql redis -d
```

2. Run database seed:
```bash
npm run seed --workspace=apps/api
```

3. Start the development servers:
```bash
# Start both API and Web
npm run dev

# Or start individually
npm run dev:api
npm run dev:web
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- GraphQL Playground: http://localhost:4000/graphql

#### Option 2: Docker Development

```bash
npm run docker:dev
```

This starts all services (MySQL, Redis, API, Web, Nginx).

### Demo Credentials

After running the seed script:

- **Demo User**: demo@clubsnow.net / Demo1234!
- **Admin User**: admin@clubsnow.net / Admin123!

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start all apps in development mode |
| `npm run dev:api` | Start API server |
| `npm run dev:web` | Start web app |
| `npm run build` | Build all apps for production |
| `npm run lint` | Run ESLint on all files |
| `npm run format` | Format code with Prettier |
| `npm run docker:dev` | Start Docker development environment |
| `npm run docker:down` | Stop Docker containers |

## API Endpoints

### GraphQL

- **Endpoint**: `/graphql`
- **Playground**: `/graphql` (development only)

### REST (Auth)

- `GET /auth/google` - Initiate Google OAuth
- `GET /auth/google/callback` - Google OAuth callback
- `GET /health` - Health check

## Features

- **Club Discovery**: Browse and search 30+ clubs by category
- **User Authentication**: Email/password and Google OAuth login
- **Club Membership**: Join clubs, view members, manage roles
- **Announcements**: Club-wide announcements with pinning
- **Real-time Chat**: WebSocket-based messaging
- **Event Calendar**: Monthly calendar with event management
- **Responsive Design**: Mobile-friendly UI

## Future Additions

- **React Native** mobile app
- **Kubernetes** + **Terraform** deployment
- **Auth0** integration
- **Stripe** payments for club dues
- **Twilio** SMS notifications
- **AWS Rekognition** for image moderation

## License

MIT
