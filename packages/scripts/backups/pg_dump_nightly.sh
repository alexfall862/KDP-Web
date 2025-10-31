#!/usr/bin/env bash
set -euo pipefail
: "${DATABASE_URL:?Set DATABASE_URL}"
STAMP=$(date +%F)
pg_dump --format=custom "$DATABASE_URL" > "pg_${STAMP}.dump"
echo "Saved pg_${STAMP}.dump"
