# Example Project Memory

## Overview

This is an example MEMORY.md file demonstrating the format and features.

## Tech Stack

- Node.js 18+
- TypeScript 5+
- React 18

## Development Setup

### Prerequisites

- Node.js 18 or higher
- pnpm (recommended) or npm

### Installation

```bash
git clone https://github.com/example/project.git
cd project
pnpm install
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL` - PostgreSQL connection string
- `API_KEY` - Third-party API key

## Code Style Guidelines

- Use TypeScript for all new code
- Follow the Airbnb style guide
- Use functional components with hooks in React
- Prefer composition over inheritance
- Write unit tests for utilities
- Write integration tests for API endpoints

### Formatting

We use Prettier with the following config:
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "printWidth": 100
}
```

## Testing

### Run Tests

```bash
# Unit tests
pnpm test

# Integration tests
pnpm test:integration

# E2E tests
pnpm test:e2e

# Coverage
pnpm test:coverage
```

### Test Structure

- Unit tests: `src/**/*.test.ts`
- Integration tests: `tests/integration/**/*.test.ts`
- E2E tests: `tests/e2e/**/*.spec.ts`

## Build & Deployment

### Build

```bash
pnpm build
```

Output: `dist/`

### Production

```bash
pnpm start
```

## Architecture

### Folder Structure

```
src/
├── components/     # React components
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
├── services/       # API services
├── types/          # TypeScript types
└── pages/          # Page components
```

### Key Patterns

- **State Management**: React Context + useReducer
- **Data Fetching**: React Query
- **Routing**: React Router v6
- **Styling**: Tailwind CSS

## API Endpoints

### Authentication

```
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
```

### Users

```
GET    /api/users
GET    /api/users/:id
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id
```

## Common Tasks

### Adding a New Feature

1. Create feature branch: `git checkout -b feature/your-feature`
2. Implement feature with tests
3. Run linter: `pnpm lint`
4. Run tests: `pnpm test`
5. Create PR with description

### Debugging

- Use Chrome DevTools for frontend
- Use VS Code debugger for backend
- Check logs in `logs/` directory

### Database Migrations

```bash
# Create migration
pnpm migration:create

# Run migrations
pnpm migration:run

# Rollback
pnpm migration:rollback
```

## Troubleshooting

### Build Errors

If build fails, try:
```bash
rm -rf node_modules dist
pnpm install
pnpm build
```

### Port Already in Use

Change port in `.env`:
```
PORT=3001
```

## Resources

- [Project Wiki](https://wiki.example.com)
- [API Documentation](https://api.example.com/docs)
- [Design System](https://design.example.com)
