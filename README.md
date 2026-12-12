# Learning Hub

A reading app supporting **SDG 4: Quality Education**. Learners browse books on learning and education, keep a reading list, track their progress and set a reading goal.

## Live links

- App: https://learning-hub-khaki-six.vercel.app
- API: https://learning-hub-hck1.onrender.com/books

The API runs on a free plan and sleeps when idle, so the first request can be slow.

## Features

- Register and log in (JWT authentication, hashed passwords)
- Book catalog with search and genre filter
- Personal reading list: add and remove books
- Reading progress by page, with status updated automatically
- Reading goal with completed-books tracker

## Tech stack

- API: NestJS, Prisma 6, PostgreSQL (Supabase)
- Client: React, Vite
- Hosting: Render (API), Vercel (client)

## Screenshots

### Catalog
![Catalog](docs/screenshots/catalog.png)

### Reading list, progress and goal
![Reading list](docs/screenshots/reading-list.png)

### Log in
![Log in](docs/screenshots/login.png)

## API

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | /auth/register | No | Create an account |
| POST | /auth/login | No | Log in |
| GET | /auth/me | Yes | Current user |
| GET | /books | No | List books |
| GET | /reading-list | Yes | Items, goal and completed count |
| POST | /reading-list | Yes | Add a book (`bookId`) |
| PATCH | /reading-list/:id | Yes | Save progress (`currentPage`) |
| DELETE | /reading-list/:id | Yes | Remove an item |
| PATCH | /goal | Yes | Set the reading goal (`goal`) |

## Local setup

Requires Node.js 20 or later and a PostgreSQL database.

### API

Create `api/.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
JWT_SECRET="a-long-random-string"
CLIENT_URL="http://localhost:5173"
```

Then run:

```
cd api
npm install
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

### Client

Create `client/.env` containing `VITE_API_URL=http://localhost:3000`, then:

```
cd client
npm install
npm run dev
```

## Tests

```
cd api
npm test
npm run test:e2e
```

Tests replace Prisma with mocks, so they do not need a database.

**Known issue:** the test files are included, but Jest currently fails to load its TypeScript transformer on the development machine, so the tests have not been run.
