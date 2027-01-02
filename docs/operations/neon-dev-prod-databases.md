# Neon: dev vs production

| Environment | Neon host | Used by |
|---------------|-----------|---------|
| **Dev** | `ep-young-morning-b3tamrly` (c-4) | Local `apps/api/.env`, team dogfood |
| **Prod** | `ep-billowing-hill-br8fimtw` (c-6) | GCP VM `~/learningapp/apps/api/.env` only |

Prod was populated from dev via `pg_dump` / `pg_restore` (Dec 2026). After that, **do not** point production at `young-morning`.

## Local (dev)

`apps/api/.env`:

- `DATABASE_URL` / `DATABASE_URL_WORKER` → **pooler** URL (`…-pooler…young-morning…`)
- `DIRECT_URL` → **direct** host (`ep-young-morning-b3tamrly.c-4…`, no `-pooler`)

## GCP VM (prod)

Edit **on the server** (deploy never overwrites `.env`):

```bash
cd ~/learningapp/apps/api
nano .env   # or your editor
```

Set (replace password from Neon console):

```env
DATABASE_URL=postgresql://neondb_owner:***@ep-billowing-hill-br8fimtw-pooler.c-6.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
DATABASE_URL_WORKER=postgresql://neondb_owner:***@ep-billowing-hill-br8fimtw-pooler.c-6.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
DIRECT_URL=postgresql://neondb_owner:***@ep-billowing-hill-br8fimtw.c-6.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
```

Then:

```bash
cd ~/learningapp
npm run prisma:migrate:deploy -w @ai-warss/api
pm2 restart api worker
```

`scripts/deploy-prod.sh` exits if `.env` still contains `young-morning`.