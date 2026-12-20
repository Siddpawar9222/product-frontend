#!/usr/bin/env bash
# Purpose: Validate Nginx configuration with 'nginx -t', reload Nginx on success,
#          or roll back /var/www/production-app from backup if validation/reload fails.

set -euo pipefail

TARGET_DIR="/var/www/production-app"
BACKUP_DIR="/var/www/production-app-backup"

log() {
  echo "[$(date -u '+%Y-%m-%dT%H:%M:%SZ')] [INFO] $*"
}

err() {
  echo "[$(date -u '+%Y-%m-%dT%H:%M:%SZ')] [ERROR] $*" >&2
}

rollback() {
  err "Validation failed. Initiating frontend rollback..."
  if [[ -d "${BACKUP_DIR}" ]]; then
    log "Restoring ${TARGET_DIR} from ${BACKUP_DIR}..."
    mkdir -p "${TARGET_DIR}"
    find "${TARGET_DIR}" -mindepth 1 -delete
    cp -a "${BACKUP_DIR}/." "${TARGET_DIR}/"
    log "Previous frontend build restored."
  else
    err "No backup found at ${BACKUP_DIR}; cannot roll back automatically."
  fi
}

if [[ ! -f "${TARGET_DIR}/index.html" ]]; then
  err "Deployed index.html missing at ${TARGET_DIR}/index.html"
  rollback
  exit 1
fi

log "Validating Nginx configuration with 'nginx -t'..."
if ! nginx -t; then
  err "nginx -t failed."
  rollback
  exit 1
fi

log "Nginx configuration is valid. Reloading Nginx..."
if ! systemctl reload nginx; then
  err "Failed to reload nginx service."
  rollback
  exit 1
fi

log "Nginx reloaded and frontend deployment validated successfully."
