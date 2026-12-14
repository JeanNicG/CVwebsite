#!/usr/bin/env bash
# Rebuild the cvApp web export into cvApp/dist and restart the container serving it.
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR/cvApp"
docker run --rm -v "$PWD":/app -w /app -u "$(id -u):$(id -g)" -e HOME=/tmp \
  node:22-alpine sh -c "[ -d node_modules ] || npm ci; npm run build"
docker compose -f "$DIR/docker-compose.yml" restart cvwebsite
echo "Site updated."
