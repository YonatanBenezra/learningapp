#!/usr/bin/env bash
# Run on ai-warss-prod after: cd ~/learningapp && git pull --ff-only origin main
set -euo pipefail

APP_DIR="${APP_DIR:-$HOME/learningapp}"
cd "$APP_DIR"

if [[ -f apps/api/.env ]] && grep -q 'young-morning' apps/api/.env 2>/dev/null; then
  echo "ERROR: apps/api/.env still points at DEV Neon (young-morning). Use prod ep-billowing-hill — see docs/operations/neon-dev-prod-databases.md" >&2
  exit 1
fi

npm ci
npm run prisma:generate -w @ai-warss/api
npm run prisma:migrate:deploy -w @ai-warss/api
npm run content:sync-catalogue -w @ai-warss/api
npm run content:seed-core-15 -w @ai-warss/api
npm run models:fetch -w @ai-warss/api
npm run build:api

cd apps/web
if [[ -f .env.local ]]; then
  set -a
  # shellcheck source=/dev/null
  source .env.local
  set +a
fi
NEXT_PUBLIC_API_URL="/api" npm run build
cd "$APP_DIR"

pm2 restart api web worker
pm2 save

curl -sS http://127.0.0.1:3001/api/health
echo ""
curl -sS http://127.0.0.1:3001/api/health/ready
echo ""
