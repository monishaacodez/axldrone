#!/usr/bin/env sh
set -eu

# Usage:
#   ./scripts/run-docker.sh /opt/axal_drone/strapi.env ghcr.io/OWNER/REPO:latest

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <env-file> <image[:tag]> [container-name] [host-port]"
  exit 1
fi

ENV_FILE="$1"
IMAGE="$2"
CONTAINER_NAME="${3:-axal-drone-strapi}"
HOST_PORT="${4:-1337}"
CONTAINER_PORT="${PORT:-1337}"

if [ ! -f "$ENV_FILE" ]; then
  echo "Error: env file not found at $ENV_FILE"
  exit 1
fi

REQUIRED_KEYS="APP_KEYS API_TOKEN_SALT ADMIN_JWT_SECRET TRANSFER_TOKEN_SALT JWT_SECRET ENCRYPTION_KEY DATABASE_CLIENT DATABASE_HOST DATABASE_PORT DATABASE_NAME DATABASE_USERNAME DATABASE_PASSWORD"

for key in $REQUIRED_KEYS; do
  if ! grep -q "^${key}=" "$ENV_FILE"; then
    echo "Error: missing required key in env file: $key"
    exit 1
  fi
done

echo "Pulling image: $IMAGE"
docker pull "$IMAGE"

if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  echo "Stopping old container: $CONTAINER_NAME"
  docker stop "$CONTAINER_NAME" >/dev/null 2>&1 || true
  docker rm "$CONTAINER_NAME" >/dev/null 2>&1 || true
fi

echo "Starting container: $CONTAINER_NAME"
docker run -d \
  --name "$CONTAINER_NAME" \
  --restart unless-stopped \
  --env-file "$ENV_FILE" \
  -p "${HOST_PORT}:${CONTAINER_PORT}" \
  "$IMAGE"

echo "Container is running."
echo "Check logs with: docker logs -f $CONTAINER_NAME"
