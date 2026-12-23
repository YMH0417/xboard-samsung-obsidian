#!/usr/bin/env bash
set -euo pipefail

# Upgrade-safe installer for Xboard Samsung Obsidian Suite
# Usage: sudo bash install.sh /path/to/Xboard [--apply] [container_name]

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
XBOARD_DIR="${1:-/root/Xboard}"
APPLY="${2:-}"
CONTAINER="${3:-xboard-xboard-1}"

echo "==> Installing Xboard Samsung Obsidian into: ${XBOARD_DIR}"

# 1. User Frontend Theme (SamsungObsidian)
mkdir -p "${XBOARD_DIR}/storage/theme/SamsungObsidian"
cp -a "${SCRIPT_DIR}/theme/SamsungObsidian/." "${XBOARD_DIR}/storage/theme/SamsungObsidian/"

# 2. Admin Panel Skin & EN i18n Patch
mkdir -p "${XBOARD_DIR}/custom/samsung-admin"
cp -a "${SCRIPT_DIR}/admin/samsung-admin/." "${XBOARD_DIR}/custom/samsung-admin/"
# Overwrite admin.blade.php IN-PLACE to preserve Docker single-file bind-mount inode
if [ -f "${XBOARD_DIR}/custom/admin.blade.php" ]; then
  cat "${SCRIPT_DIR}/admin/admin.blade.php" > "${XBOARD_DIR}/custom/admin.blade.php"
else
  cp "${SCRIPT_DIR}/admin/admin.blade.php" "${XBOARD_DIR}/custom/admin.blade.php"
fi

# 3. Persistent Plugin (InviteDelete + Session Management)
mkdir -p "${XBOARD_DIR}/plugins/InviteDelete"
cp -a "${SCRIPT_DIR}/plugins/InviteDelete/." "${XBOARD_DIR}/plugins/InviteDelete/"

echo "==> Files installed successfully."

if [ "${APPLY}" = "--apply" ] && docker ps --format '{{.Names}}' | grep -qx "${CONTAINER}"; then
  echo "==> Syncing public theme assets & reloading Octane in ${CONTAINER}..."
  docker exec "${CONTAINER}" mkdir -p /www/public/theme/SamsungObsidian
  docker cp "${XBOARD_DIR}/storage/theme/SamsungObsidian/." "${CONTAINER}:/www/public/theme/SamsungObsidian/"
  docker exec "${CONTAINER}" php artisan view:clear
  docker exec "${CONTAINER}" php artisan route:clear
  docker exec "${CONTAINER}" php artisan octane:reload
  echo "==> Done! Hard-refresh your browser to load the updated assets."
else
  echo ""
  echo "Next steps:"
  echo "  1. Ensure your docker-compose.yaml includes the read-only mounts from docker-compose.example.yaml."
  echo "  2. Run: cd \"${XBOARD_DIR}\" && docker compose up -d"
  echo "  3. Sync theme public files & reload:"
  echo "     docker exec ${CONTAINER} mkdir -p /www/public/theme/SamsungObsidian"
  echo "     docker cp \"${XBOARD_DIR}/storage/theme/SamsungObsidian/.\" ${CONTAINER}:/www/public/theme/SamsungObsidian/"
  echo "     docker exec ${CONTAINER} php artisan view:clear && docker exec ${CONTAINER} php artisan route:clear && docker exec ${CONTAINER} php artisan octane:reload"
fi
