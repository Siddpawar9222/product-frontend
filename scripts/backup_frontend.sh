#!/usr/bin/env bash
# Purpose: Back up the existing frontend build at /var/www/production-app before CodeDeploy installs new files.

set -euo pipefail

TARGET_DIR="/var/www/production-app"
BACKUP_DIR="/var/www/production-app-backup"
STAGING_DIR="/var/www/production-app-staging"

log() {
  echo "[$(date -u '+%Y-%m-%dT%H:%M:%SZ')] [INFO] $*"
}

err() {
  echo "[$(date -u '+%Y-%m-%dT%H:%M:%SZ')] [ERROR] $*" >&2
}

# Clean any leftover staging directory from a previous failed attempt
if [[ -d "${STAGING_DIR}" ]]; then
  log "Cleaning leftover staging directory ${STAGING_DIR}..."
  rm -rf "${STAGING_DIR}"
fi

if [[ -d "${TARGET_DIR}" ]]; then
  log "Backing up ${TARGET_DIR} to ${BACKUP_DIR}..."
  rm -rf "${BACKUP_DIR}"
  cp -a "${TARGET_DIR}" "${BACKUP_DIR}"
  log "Backup completed successfully."
else
  log "No existing frontend directory at ${TARGET_DIR}; skipping backup."
fi
