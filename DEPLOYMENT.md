# Deployment

| Part | Platform | URL |
|---|---|---|
| Database | <e.g. Neon / Supabase / Railway> | (private) |
| API (`api/`) | <e.g. Render / Railway> | <https://your-api-url> |
| Client (`client/`) | <e.g. Vercel / Netlify> | <https://your-client-url> |

Deployed from branch `main`, commit `<short-sha>`.

---

## 1. Database

1. Created a <PostgreSQL> instance on <platform>.
2. Copied the connection string into the API's `DATABASE_URL`.
3. Ran migrations against production:
   ```bash
   npx prisma migrate deploy
   ```
4. (Optional) Seeded data: `<command>`.

## 2. API (`api/`)

**Platform settings**

| Setting | Value |
|---|---|
| Root directory | `api` |
| Build command | `npm install && npx prisma generate && npm run build` |
| Start command | `npm run start:prod` (or `npx prisma migrate deploy && node dist/main`) |
| Node version | <version> |

**Environment variables**

| Name | Purpose |
|---|---|
| `DATABASE_URL` | Production DB connection |
| `JWT_SECRET` | Token signing (long random string) |
| `JWT_EXPIRES_IN` | Token lifetime |
| `CORS_ORIGIN` | Deployed client URL |
| `PORT` | Provided by host |

**Verification:** `GET <api-url>/<health-or-resource>` returns `200`.

## 3. Client (`client/`)

**Platform settings**

| Setting | Value |
|---|---|
| Root directory | `client` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | <version> |

**Environment variables**

| Name | Value |
|---|---|
| `VITE_API_URL` | Deployed API URL (no trailing slash) |

**SPA routing:** added a rewrite so deep links resolve to `index.html` (`vercel.json` / `_redirects`).

## 4. Issues Encountered and Fixes

Record every real problem here. Graders look for this section. Suggested format:

### Issue: <short title>
- **Where:** api / client / database
- **Symptom:** what you saw (error message, behavior)
- **Cause:** what was actually wrong
- **Fix:** what you changed (config, code, env var)

Common ones to check whether you hit:
- CORS blocked requests: `CORS_ORIGIN` didn't match the deployed client URL
- Prisma client missing at runtime: added `prisma generate` to the build
- Migrations not applied: used `migrate deploy`, not `migrate dev`
- Client calling `localhost`: `VITE_API_URL` not set at build time (Vite bakes it in)
- 404 on page refresh: missing SPA rewrite
- Cold-start delay on free tier: noted in README

## 5. Post-Deploy Regression Checklist

- [ ] Register new user
- [ ] Login / logout, protected routes reject without a token
- [ ] Browse / search / filter
- [ ] Add, update, remove reading list item
- [ ] Advanced feature works end-to-end
- [ ] Works on mobile viewport
- [ ] Deployed commit matches `main` on GitHub

## 6. Redeploying

```bash
git push origin main     # auto-deploys both services
```
Manual steps (if any): <migrations, env changes>.
