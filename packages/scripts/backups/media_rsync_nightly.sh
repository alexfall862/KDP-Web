#!/usr/bin/env bash
set -euo pipefail
: "${REMOTE_MEDIA_DIR:?Set REMOTE_MEDIA_DIR}"
rsync -av --delete "$REMOTE_MEDIA_DIR" "media_backup_$(date +%F)/"
