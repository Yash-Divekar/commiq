# CommIQ Backend

TypeScript Express 5 API for CommIQ built with Prisma 7, PostgreSQL, and Clerk-based authentication. The project stores RBAC metadata, billing primitives, and organisation management logic in Postgres while exposing module-based routes (auth, users, organisations, RBAC, billing).

## Prerequisites

- **Node.js 20+** (developed with ESM, `tsx`, and strict TS flags).
- **npm 10+** (ships with Node 20). Upgrade with `npm install -g npm@latest` if needed.
- **PostgreSQL 14+** or a compatible managed instance. The Prisma connection string currently targets Prisma Data Platform; replace with your own database URL.
- **MongoDB** (optional): defined in `.env` but not yet used by the runtime.
- **Clerk** tenant for authentication. You need publishable + secret keys plus the Clerk Organisation/User IDs referenced in seeds.

## Getting Started

```powershell
# from PowerShell
cd D:\CommIQ\backend-new
npm install
```

### 1. Environment Variables

Create a `.env` file (or update the existing one) with the required keys:

```env
POSTGRES_DATABASE_URL="postgres://<user>:<password>@<host>:<port>/<db>?sslmode=require"
MONGO_DATABASE_URL="mongodb+srv://..."             # optional
CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
COMMIQ_ADMIN_CLERK_ID="user_xyz" # Clerk user seeded as CommIQ admin
```

- `COMMIQ_ADMIN_CLERK_ID` must match the Clerk user you want to seed as the CommIQ owner.
- When running locally with Clerk, ensure the application domain matches the `azp` (audience) claim (e.g., `http://localhost:3000`).

### 2. Database Setup

All Prisma commands use the Postgres schema located at `prisma/postgres/schema.prisma`.

```powershell
# Generate Prisma client (only needed after schema edits)
npm run prisma:pg:generate

# Apply migrations to the target database
npm run prisma:pg:deploy
```

If you are actively evolving the schema, `npm run prisma:pg:migrate` will create a new migration after prompting for a name.

#### Connect with pgAdmin

If you prefer managing the database through pgAdmin:

1. Open pgAdmin → right-click **Servers** → **Register → Server**.
2. **General** tab: set any label you like (e.g., `CommIQ Prisma DB`).
3. **Connection** tab: copy values from your `POSTGRES_DATABASE_URL` (host, port, database, username, password). Keep these secrets in `.env`; dont paste them into source control.
4. **SSL** tab: set **SSL mode** to `Require` (or match the `sslmode` query param from the URL).
5. Click **Save**. pgAdmin will now connect using the same credentials Prisma uses.

### 3. Seed Data

Seed scripts populate permissions, roles, subscription plans, and CommIQ defaults.

```powershell
# Primary seed (permissions/roles/plans + CommIQ org/admin)
npm run db:seed
```

The seed expects `COMMIQ_ADMIN_CLERK_ID` to be set; otherwise the CommIQ admin user is skipped. To create a privileged CommIQ system user linked to Clerk, run:

```powershell
npm run db:seed:admin -- --clerkId=<YOUR_CLERK_USER_ID> --email=<you@commiq.com>
```

This attaches the user to the "System Admin" role seeded earlier.

### 4. Run the API

```powershell
# Runs migrations, then starts the Express server with tsx in watch mode
npm run dev
```

- The dev script executes `prisma migrate deploy` on startup to keep the database in sync.
- The server listens on `PORT` (defaults to `5000`).

For production builds:

```powershell
npm run build   # transpiles to dist/ and regenerates Prisma client
npm start       # runs migrations then launches dist/server.js
```

## Project Structure

```
prisma/
  postgres/schema.prisma   # main relational schema
  seed.ts                  # permissions/roles/plans + CommIQ org
  seed-admin.ts            # helper to add a SystemUser
src/
  app.ts                   # Express app + route mounting
  server.ts                # entrypoint (reads PORT)
  lib/api-response.ts      # standard response helpers
  modules/
    auth/                  # Clerk context, JWT claims validation
    users/
    organisations/
    rbac/
    billing/
  repositories/            # BaseRepository wired to prisma client
```

## Common Issues

| Issue | Fix |
| --- | --- |
| `TS6059` referencing files outside `rootDir` | Ensure you run `npx tsc --noEmit` after editing; `tsconfig.json` already restricts to `src/**/*`. |
| Seed script warns about missing `COMMIQ_ADMIN_CLERK_ID` | Set the env var before running `npm run db:seed`. |
| Clerk token lacks organisation info | The backend now validates JWT claims; confirm the frontend includes a session bound to the correct organisation. |

## Useful Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Deploy migrations then run Express via tsx in watch mode. |
| `npm run build` | Deploy migrations, generate Prisma client, compile TypeScript. |
| `npm start` | Deploy migrations then execute compiled server from `dist/`. |
| `npm run prisma:pg:migrate` | Create & apply a new migration (development use). |
| `npm run prisma:pg:deploy` | Apply pending migrations to the configured database. |
| `npm run prisma:pg:generate` | Regenerate the Prisma client after schema changes. |
| `npm run db:seed` | Seed permissions, roles, plans, CommIQ org/admin. |
| `npm run db:seed:admin` | Seed a SystemUser tied to Clerk with a chosen email. |

You now have everything needed to get CommIQ’s backend and database running locally. Reach out if you need tailored instructions for Docker or CI environments.
