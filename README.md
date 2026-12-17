# Roblox Smartlink

Página de enlaces (tipo beacons.ai / Linktree) con estilo cartoon de Roblox.

- **Página pública** (`/`): header con título, tu avatar de Roblox, botón a tu perfil, imágenes con enlace, botones, videos de YouTube.
- **Legales:** `/privacidad`, `/terminos`, `/contacto`, `/sobre-mi` y aviso de cookies.
- **Admin** (`/admin`): edita todo y mira los clics de cada botón e imagen.

## Publicar (GitHub → Vercel)

1. GitHub → **New repository** → nombre `roblox-smartlink`, **Private** → **Create repository**.
2. **uploading an existing file** → arrastra **todo** lo de esta carpeta, incluidas las carpetas `app`, `lib`, `public` y `docs` → **Commit changes**.
3. Vercel → **Add New → Project** → **Import** `roblox-smartlink` (si no aparece: *Adjust GitHub App Permissions* y dale acceso).
4. **Environment Variables:** `ADMIN_PASSWORD` = una contraseña larga y nueva.
5. **Create Project** → en *Optional Integrations* pulsa **Add** en **Neon** → Free, *Managed Better Auth* apagado, nombre `smartlink-db`, *Connection Name* vacío, *database branch* sin marcar → **Connect** → **Deploy**.
6. Entra a `https://TU-SMARTLINK.vercel.app/admin`.

## Primeros pasos en el admin

1. **Perfil y textos** → escribe tu usuario de Roblox → **Conectar**.
2. **Enlaces y bloques** → edita el banner y los botones de ejemplo con tus enlaces reales. Ordena con ⬆️⬇️.
3. **Datos legales** → tu nombre, correo y país (salen en Privacidad y Contacto). Lee esas páginas antes de compartir.

## Notas

- Las imágenes se ponen por enlace `https://` (súbelas a Imgur, Discord, etc. y copia el enlace de la imagen).
- No hay redirecciones automáticas: la persona hace clic. Así tu web con AdSense recibe visitas normales.
- Los textos legales son una plantilla, no asesoría legal.

## En tu computadora

```
npm install
npm run dev     # http://localhost:3001
npm test
```
Crea `.env.local` con `ADMIN_PASSWORD=...` para entrar al admin en local.
