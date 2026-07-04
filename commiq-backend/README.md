# CommIQ Backend

A Node.js Express backend API for the CommIQ frontend application.

## Features

- ✅ Express.js server
- ✅ TypeScript support
- ✅ CORS configuration for frontend integration
- ✅ Security headers with Helmet
- ✅ Request logging with Morgan
- ✅ Environment configuration
- ✅ Error handling middleware
- ✅ ESLint and Prettier setup

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

3. Update `.env` with your configuration:

```
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## Development

Start the development server with hot reload:

```bash
npm run dev
```

The server will start on `http://localhost:5000`

## Building

Build TypeScript to JavaScript:

```bash
npm run build
```

## Production

Start the production server:

```bash
npm start
```

## Available Endpoints

### Health Check
- `GET /health` - Basic health check
- `GET /api/v1/health` - API health check

### Example API Routes
- `GET /api/v1/users` - Get all users (example)
- `POST /api/v1/users` - Create a user (example)

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── env.ts           # Environment variables
│   ├── middleware/
│   │   ├── cors.ts          # CORS configuration
│   │   └── errorHandler.ts  # Error handling
│   ├── routes/
│   │   ├── health.ts        # Health check routes
│   │   └── api.ts           # API routes
│   ├── utils/
│   │   └── logger.ts        # Logging utility
│   └── index.ts             # Server entry point
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment mode | development |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |
| `DATABASE_URL` | Database connection URL | - |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## API Response Format

Success response:
```json
{
  "success": true,
  "data": { ... }
}
```

Error response:
```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "statusCode": 400
  }
}
```

## Next Steps

1. Replace example routes in `src/routes/api.ts` with your actual API endpoints
2. Set up a database connection (PostgreSQL, MongoDB, etc.)
3. Implement authentication/authorization middleware
4. Add request validation
5. Implement business logic
6. Add tests

## License

ISC
