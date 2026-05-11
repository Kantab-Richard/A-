# A+ Backend

Production-ready backend scaffold for the A+ educational platform.

## Stack

- Node.js + Express
- TypeScript
- PostgreSQL + Prisma ORM
- JWT-ready auth helpers
- Zod validation

## Setup

```bash
npm install
copy .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## Scripts

- `npm run dev` - start the API in watch mode
- `npm run build` - compile to `dist`
- `npm run start` - run the compiled server
- `npm run lint` - typecheck the project
- `npm run prisma:generate` - generate the Prisma client
- `npm run prisma:migrate` - run a local development migration
- `npm run prisma:studio` - inspect the PostgreSQL database

## API Structure

- `/api/v1/auth`
- `/api/v1/tutorials`
- `/api/v1/references`
- `/api/v1/resources`
- `/api/v1/quizzes`
- `/api/v1/exams`
- `/api/v1/news`
- `/api/v1/users`
- `/api/v1/bookmarks`
- `/api/v1/admin/*`

## Environment

```env
PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/aplus_backend?schema=public
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@aplus.dev
ADMIN_PASSWORD=admin123
ADMIN_NAME=A+ Admin
```

## Notes

- The backend now uses Prisma as the only persistence layer.
- The schema lives in `prisma/schema.prisma`.
- `ensureBootstrapAdmin()` still creates a development admin automatically when no admin exists.
