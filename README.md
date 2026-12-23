# Xboard Samsung Obsidian

An **upgrade-safe**, dark flagship UI suite and functional extension bundle for **[Xboard](https://github.com/cedar2025/Xboard)** (`ghcr.io/cedar2025/xboard:latest`), inspired by Samsung / Apple flagship dark hardware styling.

All customizations live strictly in persistent theme, plugin, and read-only Docker bind-mount paths — **zero edits to upstream Xboard core files**, so you can `docker compose pull && docker compose up -d` anytime without losing your UI or features.

---

## What's Included

### 1. User Frontend Theme (`theme/SamsungObsidian/`)
- **Flagship Dark Aesthetic**: Pure obsidian `#000000` canvas, `#141418` hairline cards, capsule inputs/buttons, and self-hosted `SamsungSharpSans` + `SamsungOne` typography (zero external CDNs, zero Node build step).
- **Bilingual EN / 中文 Switcher (English Default)**: Full UI + localized backend API error translation (including hardcoded upstream middleware errors such as session expiration, gift cards, commission transfers, tickets, and withdrawal methods).
- **Dashboard & Views**:
  - Aligned 2×2 Overview bento grid with interactive 7-day usage chart, QR subscription modal (generated locally in-browser via `qr.js`), and one-click Clash / Shadowrocket / Sing-box / Hiddify import links.
  - Compact Node Network list view with zero-flicker live search.
  - Plans + Gift Card redemption, Orders, Invite Management (with unused invite code deletion), Knowledge Base, Support Tickets, and Account & Security modal.
- **Mobile Left Slide-Out Drawer**: Responsive `≤ 820px` hamburger drawer mirroring classic Xboard navigation while keeping a clean desktop top bar.

### 2. Admin Panel Skin & EN i18n Patch (`admin/`)
- **Non-Invasive Dark Flagship Reskin** (`samsung-admin.css`): Mounted read-only alongside official Xboard Admin Vite bundles via `admin.blade.php` — automatically resolves dynamic hashed asset filenames from `manifest.json` across upstream updates.
- **Complete English Localization Patch** (`samsung-admin-i18n.js`):
  - Natively fills missing keys in `window.XBOARD_TRANSLATIONS['en-US']` before React mounts.
  - Microtask-flushed DOM translator covering hardcoded upstream JSX labels, Plugin Management labels, chart legends, and backend validation/toast messages without mutating user-entered content or Markdown editors.
  - Automatically attaches `Content-Language` to same-origin Admin API requests based on the active UI language.

### 3. Persistent Extension Plugin (`plugins/InviteDelete/`)
Upgrade-safe Xboard plugin (`code: invite_delete`) registering three authenticated Sanctum endpoints under `middleware(['api', 'user'])`:
- `POST /api/v1/user/invite/delete` — Lets users delete their own unused invite codes.
- `GET /api/v1/user/session/active` — Server-verified active Sanctum token list with exact `current_session_id` and `is_current` flags (solves Xboard's stripped `id|` bearer token format).
- `POST /api/v1/user/session/revoke-others` — Atomically revokes all other sessions (`WHERE id != $currentId`) without ever logging out the current device.

### 4. Ready-to-Use Deployment & Node Templates
- `docker-compose.example.yaml` — Clean official Xboard Docker Compose with read-only UI mounts.
- `install.sh` — Idempotent installer script (preserves Docker single-file bind-mount inodes when updating `admin.blade.php`).
- `v2bx/` — Sanitized **V2bX v0.4.0** (`Xray Core`) templates with `UniProxy/alive` online device reporting (`DeviceOnlineMinTraffic: 20`), clean private-IP-only `route.json`, and `AccessPath: "none"`.

---

## Repository Structure

```text
xboard-samsung-obsidian/
├── theme/SamsungObsidian/          # User Frontend theme
├── admin/
│   ├── admin.blade.php             # Read-only mount for /www/resources/views/admin.blade.php
│   └── samsung-admin/              # Read-only mount for /www/public/assets/samsung-admin
├── plugins/InviteDelete/           # Persistent invite-delete & session-control plugin
├── v2bx/                           # Sanitized V2bX node templates (Xboard alive reporting)
├── docker-compose.example.yaml     # Upgrade-safe Docker Compose template
└── install.sh                      # One-command installer for existing Xboard setups
```

---

## Quick Start (Docker Xboard)

### 1. Clone and install into your Xboard directory

```bash
git clone https://github.com/YMH0417/xboard-samsung-obsidian.git
cd xboard-samsung-obsidian
sudo bash install.sh /path/to/Xboard
```

### 2. Add the two read-only Admin skin mounts to your `docker-compose.yaml`

See [`docker-compose.example.yaml`](./docker-compose.example.yaml). Add these lines under `services.xboard.volumes`:

```yaml
    volumes:
      - ./storage/theme:/www/storage/theme
      - ./plugins:/www/plugins
      - ./custom/admin.blade.php:/www/resources/views/admin.blade.php:ro
      - ./custom/samsung-admin:/www/public/assets/samsung-admin:ro
```

Then recreate the container (or run `install.sh /path/to/Xboard --apply` after the mounts exist):

```bash
cd /path/to/Xboard
docker compose up -d
docker exec xboard-xboard-1 php artisan view:clear
docker exec xboard-xboard-1 php artisan route:clear
docker exec xboard-xboard-1 php artisan octane:reload
```

### 3. Activate in Xboard Admin Panel

1. **Theme Configuration**: Select **SamsungObsidian** as the active frontend theme.
2. **Plugin Management**: Install and enable **Invite Delete & Session Control** (`invite_delete`).
3. *(Optional for upgraded legacy SQLite DBs)* If editing legacy notices throws `Expected array, received null` on `tags`, normalize null values:
   ```sql
   UPDATE v2_notice SET tags = '[]' WHERE tags IS NULL;
   ```

---

## V2bX Node Setup (Online Device Reporting)

Legacy `XrayR` does not implement Xboard's `POST /api/v1/server/UniProxy/alive` endpoint, causing the Admin Panel **Online Devices** column to remain `0 / ∞`.

Use **V2bX** with the sanitized templates in [`v2bx/`](./v2bx/):

1. Copy `v2bx/config.example.json` to `/etc/V2bX/config.json` and fill in your `ApiHost`, `ApiKey`, and `NodeID`.
2. Copy `v2bx/route.json`, `v2bx/custom_outbound.json`, and `v2bx/dns.json` to `/etc/V2bX/`.
3. Start `V2bX.service` — V2bX automatically pulls VLESS/Reality settings from Xboard and reports live device counts to `/api/v1/server/UniProxy/alive`.

---

## Upgrading Upstream Xboard

```bash
cd /path/to/Xboard
docker compose pull
docker compose up -d
# Re-sync theme public assets after an image rebuild
docker cp ./storage/theme/SamsungObsidian xboard-xboard-1:/www/public/theme/
docker exec xboard-xboard-1 php artisan view:clear
docker exec xboard-xboard-1 php artisan octane:reload
```

> **Note on `admin.blade.php` updates**: Because Docker single-file bind mounts track the host inode, always overwrite `./custom/admin.blade.php` in-place (`cat new.blade.php > ./custom/admin.blade.php`) rather than `mv` — `install.sh` handles this automatically.

---

## License

Code in this repository is released under the [MIT License](./LICENSE). Bundled webfont assets remain the property of their respective copyright holders; replace the `.woff` files with your own preferred fonts if distributing commercially.
