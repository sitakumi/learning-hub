# Deployment

## Database (Supabase)

1. Create a PostgreSQL project.
2. Copy the **Session pooler** connection string (port 5432).

## API (Render web service)

| Setting | Value |
|---|---|
| Root Directory | `api` |
| Build Command | `npm install --include=dev && npx prisma generate && npm run build && npx prisma migrate deploy && npx prisma db seed` |
| Start Command | `npm run start:prod` |
| Variables | `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL` |

## Client (Vercel)

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Framework | Vite |
| Variable | `VITE_API_URL` (the Render URL, no trailing slash) |

After the first client deploy, set `CLIENT_URL` in Render to the Vercel URL and redeploy.

## Issues resolved

### API

| Problem | Cause | Fix |
|---|---|---|
| Build: `Property 'user' does not exist on type 'PrismaService'` | `PrismaService` did not extend `PrismaClient` | Extended `PrismaClient` |
| Build: circular definition of `AppController` | Wrong code in `app.controller.ts` | Restored the controller |
| Database URL rejected | Value did not start with `postgresql://` | Corrected the variable in Render |
| `P1000` authentication failed | Password in Render did not match the database | Reset the password and updated Render |
| `P1001` database unreachable from the local machine | Connection failed on the local network | Applied migrations from Render instead |
| Migration failed: table missing | Initial migration was not in the repo | Generated it with `prisma migrate diff` and cleared the failed migration record |
| Service exited right after starting | `main.ts` did not call `bootstrap()` | Added the call |
| Start command failed to run the app | Typed as `npm run start: prod` | Changed to `npm run start:prod` |

### Client

| Problem | Cause | Fix |
|---|---|---|
| Vercel could not import the repo | Vercel GitHub app not installed | Installed it for this repository |
| API calls need to be allowed by CORS | API only accepts the origin in `CLIENT_URL` | Set it to the Vercel production URL |
