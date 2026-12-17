# Changelog

Los cambios se agregan al inicio de esta lista. Fechas en formato YYYY-MM-DD.

## 2026-12-17

- Se cambió el build a Webpack y Tailwind CSS v4 a PostCSS para evitar el error de permisos de Turbopack en GoDaddy; el build local terminó correctamente.
- Se eliminaron las fuentes remotas del scaffold para que el build no dependa de Google Fonts y se estableció español como idioma inicial del documento.
- Los cambios de compatibilidad están en el workspace local; aún deben llegar a la rama `main` sincronizada con GoDaddy.
- Se registró la sincronización del repositorio con GoDaddy desde `main`; la vista previa muestra fallo de compilación y HTTP 500, pendiente de diagnóstico con los logs.
- Se verificó en la documentación oficial de GoDaddy que los secretos pueden agregarse o editarse después del wizard desde la configuración de la app; se gestionan por variante de vista previa y publicación.
- Se inicializó el scaffold de Next.js 16 con TypeScript, Tailwind CSS v4, ESLint, App Router, `src/` y alias `@/*`.
- Se instalaron las dependencias npm para el proyecto.
- Se agregó a `AGENTS.md` el requisito de actualizar el estado y los documentos pertinentes al terminar cada tarea.

## 2026-12-17

- Se creó la carpeta de proyecto `3asoluciones`.
- Se documentaron las reglas persistentes del proyecto en `AGENTS.md`.
- Se agregó este estado del proyecto con las decisiones de Next.js, GoDaddy Node.js Hosting, MySQL y región North America, además del bloqueo encontrado al descargar `create-next-app`.

