#!/usr/bin/env bash
# Purpose: Deploy the staged Vite dist/ build to /var/www/production-app with Nginx-readable ownership and permissions.

set -euo pipefail

STAGING_DIR="/var/www/production-app-staging"
TARGET_DIR="/var/www/production-app"

log() {
  echo "[$(date -u '+%Y-%m-%dT%H:%M:%SZ')] [INFO] $*"
}

err() {
  echo "[$(date -u '+%Y-%m-%dT%H:%M:%SZ')] [ERROR] $*" >&2
}

if [[ ! -d "${STAGING_DIR}" ]]; then
  err "Staged frontend build not found at ${STAGING_DIR}"
  exit 1
fi

if [[ ! -f "${STAGING_DIR}/index.html" ]]; then
  err "index.html not found in ${STAGING_DIR}; aborting deployment."
  exit 1
fi

# Determine the Nginx runtime user (Ubuntu/Debian uses www-data; Amazon Linux/RHEL uses nginx)
WEB_USER="root"
WEB_GROUP="root"
if id -u www-data >/dev/null 2>&1; then
  WEB_USER="www-data"
  WEB_GROUP="www-data"
elif id -u nginx >/dev/null 2>&1; then
  WEB_USER="nginx"
  WEB_GROUP="nginx"
fi

log "Deploying new frontend build to ${TARGET_DIR}..."
mkdir -p "${TARGET_DIR}"
# Remove old contents inside TARGET_DIR without touching unrelated directories in /var/www
find "${TARGET_DIR}" -mindepth 1 -delete
cp -a "${STAGING_DIR}/." "${TARGET_DIR}/"

log "Setting ownership (${WEB_USER}:${WEB_GROUP}) and permissions (755 dirs, 644 files)..."
chown -R "${WEB_USER}:${WEB_GROUP}" "${TARGET_DIR}"
find "${TARGET_DIR}" -type d -exec chmod 755 {} +
find "${TARGET_DIR}" -type f -exec chmod 644 {} +

log "Removing staging directory ${STAGING_DIR}..."
rm -rf "${STAGING_DIR}"

log "Frontend files deployed successfully."
