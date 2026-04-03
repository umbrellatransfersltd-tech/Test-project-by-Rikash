# Post-Migration Fix: Broken Styles & Images on booking_status Page

## Problem

After migrating to the new server (`187.77.181.83`), the confirmation page
`https://booking.umbrellatransfers.com/front/booking_status` shows broken
CSS/images because:

1. **`$config['base_url']`** in `application/config/config.php` was hardcoded
   to the old server URL (e.g. `http://olddomain.com/` or `http://booking...`)
2. The page is now served over **HTTPS**, but the old base_url used `http://`
   — browsers block mixed content, so all `http://` assets silently fail
3. The old server URL is no longer reachable from the new environment

---

## Fix Applied

### 1. `application/config/config.php` — Dynamic base_url

Replace the hardcoded line:
```php
// OLD — hardcoded, breaks after migration
$config['base_url'] = 'http://booking.umbrellatransfers.com/';
```

With the dynamic detection already in place in this repo:
```php
// NEW — detects scheme and host at runtime
$config['base_url'] = (
    (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http'
) . '://' . (isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : 'booking.umbrellatransfers.com') . '/';
```

This works correctly on both HTTP and HTTPS, old and new server.

### 2. `.htaccess` — Force HTTPS redirect

Added a rule to redirect all HTTP traffic to HTTPS, preventing mixed-content
issues in the future.

---

## Deployment Steps

1. **Upload `application/config/config.php`** to the new server, replacing the
   existing file. If the project has its own `config.php` with database or other
   settings already filled in, only replace the `$config['base_url']` line — do
   NOT overwrite the whole file blindly.

2. **Upload `.htaccess`** to the web root of the booking subdomain
   (`/public_html/booking/` or wherever your `index.php` lives).

3. **Clear CodeIgniter cache** (if enabled):
   ```
   rm -rf application/cache/*
   ```

4. **Check file permissions** — common migration issue:
   ```bash
   chmod -R 755 application/
   chmod -R 777 application/cache/
   chmod -R 777 application/logs/
   ```

5. **Test** by visiting `https://booking.umbrellatransfers.com/` and completing
   a test booking through to the confirmation page.

---

## Other Things to Check if Still Broken

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| 404 on assets | `index.php` still in URL / mod_rewrite not enabled | Enable `mod_rewrite`, check `.htaccess` |
| Blank page | PHP error suppressed | Set `$config['log_threshold'] = 4` and check `application/logs/` |
| DB connection error | Old DB credentials in `application/config/database.php` | Update host/user/pass for new server |
| Session errors | Session save path doesn't exist / wrong permissions | Set `$config['sess_save_path']` or use DB sessions |
| Assets 403 Forbidden | Wrong file permissions after migration | `chmod -R 755` on asset directories |

---

## Why the Live Site on Old Server is Not Affected

Your local `/etc/hosts` entries (`187.77.181.83 umbrellatransfers.com`) only
affect **your machine**. The live DNS still points to the old server for all
other visitors. Changes pushed to the new server do not touch the old server.
