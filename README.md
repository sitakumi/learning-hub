# <App Name>

> One-sentence pitch: what it does and who it's for.

**Live app:** <https://your-client-url>
**Live API:** <https://your-api-url> (Swagger/docs: `<https://your-api-url/api>` if enabled)

## SDG Alignment

This project supports **SDG <number>: <goal name>** (and SDG <number>, if applicable).
Explain in 2–3 sentences how the app contributes (the problem, who benefits, how the features address it).

## Features

- **Authentication**: register, login, JWT-protected routes
- **<Core feature, e.g. Reading list>**: add, update status, remove, per-user ownership
- **<Browse/search/filter>**: ...
- **Advanced feature: <name>**: one or two lines on what it does end-to-end (API + UI)
- **Responsive UI**: works on mobile and desktop

## Screenshots

| Home / Browse | Detail | Reading list |
|---|---|---|
| ![Home](docs/screenshots/home.png) | ![Detail](docs/screenshots/detail.png) | ![List](docs/screenshots/list.png) |

| Advanced feature | Mobile view |
|---|---|
| ![Advanced](docs/screenshots/advanced.png) | ![Mobile](docs/screenshots/mobile.png) |

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, <CSS approach> |
| Backend | NestJS, TypeScript |
| Database | <PostgreSQL>, Prisma ORM |
| Auth | JWT (passport-jwt), bcrypt |
| Testing | Jest, Supertest |
| Hosting | Frontend: <host>, API: <host>, DB: <host> |

## Project Structure

```
.
├── api/        # NestJS backend (Prisma schema, modules, tests)
├── client/     # React + Vite frontend
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

## Setup Instructions

### Prerequisites

- Node.js <version>+
- npm <version>+
- A <PostgreSQL> database (local or hosted)

### 1. Clone

```bash
git clone <repo-url>
cd <repo-name>
```

### 2. Backend (`api/`)

```bash
cd api
npm install
cp .env.example .env     # fill in values below
npx prisma migrate dev
npx prisma db seed       # if you have a seed script
npm run start:dev        # http://localhost:3000
```

`api/.env`:

```
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=
CORS_ORIGIN=http://localhost:5173
```

### 3. Frontend (`client/`)

```bash
cd client
npm install
cp .env.example .env
npm run dev              # http://localhost:5173
```

`client/.env`:

```
VITE_API_URL=http://localhost:3000
```

## Running Tests

```bash
cd api
npm run test             # unit tests (mocked Prisma)
npm run test:e2e         # e2e tests
npm run test:cov         # coverage
```

**What's covered:** auth service (hashing, login failure paths), reading list ownership rules, validation, and the advanced feature's core logic.

## API Overview

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/auth/register` | Create account | No |
| POST | `/auth/login` | Get JWT | No |
| GET | `/<resource>` | List | Yes/No |
| POST | `/<resource>` | Create | Yes |
| ... | ... | ... | ... |

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md).

## Author

<Your name>: solo project. See [CONTRIBUTIONS.md](CONTRIBUTIONS.md).

**Known issue:** the test files are included, but Jest currently fails to load its TypeScript transformer on the development machine, so the tests have not been run.
