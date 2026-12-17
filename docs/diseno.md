# Smartlink cartoon — diseño (aprobado 2026-12-17)

Página puente tipo beacons.ai / Linktree para una comunidad de Roblox. Proyecto separado de la ruleta: solo comparte el estilo visual (cartoon: marco verde brillante, cintas amarillas, letras gruesas con borde, botones grandes). Sin ruleta, premios ni códigos.

## Página pública (`/`)
- Header verde con logo + título, centrado, **sin menú**.
- Avatar, nombre, subtítulo, cinta amarilla.
- Bloques en el orden que elija el admin. Orden por defecto: **imágenes con enlace → botones → video de YouTube → texto**.
- Footer: Privacidad · Términos · Contacto · Sobre mí · ©.
- Responsive; imágenes `loading="lazy"`; YouTube con "clic para cargar" (youtube-nocookie).
- Sin redirección automática ni cuentas atrás: la persona hace clic (seguro para AdSense del sitio destino).

## Legales
`/privacidad`, `/terminos`, `/contacto`, `/sobre-mi`, aviso de cookies (Aceptar/Rechazar). Plantillas en español; el dueño las revisa.

## Admin (`/admin`, `ADMIN_PASSWORD`)
- Perfil/textos: título, logo, avatar, nombre, subtítulo, cinta, sobre mí, datos legales (nombre, correo, país).
- Bloques: imagen-enlace, botón, YouTube, título, texto. Agregar, editar, subir/bajar, ocultar, borrar. Clics por bloque.

## Fuera de alcance
ads.txt, sitemap, anuncios propios, subida de archivos (imágenes por URL), formulario de contacto (se muestra el correo).

## Técnica
Next.js en Vercel + Neon (local: PGlite). Mismo patrón que la ruleta. Enlaces solo `http(s)`/`mailto` (evita `javascript:`).
