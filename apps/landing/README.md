# AI Warss landing (`@ai-warss/landing`)

Marketing site for AI Warss. The product app lives in `apps/web`.

## Local dev

From the repo root:

```bash
npm run dev:landing
```

Open [http://localhost:3002](http://localhost:3002). CTAs point at the web app (default `http://localhost:3000`).

Copy `apps/landing/.env.example` to `.env.local` to override `NEXT_PUBLIC_WEB_APP_URL` in production.

## Scripts

| Script        | Command              |
|---------------|----------------------|
| `dev:landing` | `npm run dev:landing` |
| `build:landing` | `npm run build:landing` |