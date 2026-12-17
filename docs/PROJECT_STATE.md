# Estado del proyecto

Última actualización: 2026-12-17

## Objetivo

Crear un sitio web personal para conseguir trabajo freelance. El sitio tendrá una presentación visual y un panel administrativo pequeño para cambiar imágenes, agregar/editar proyectos y actualizar datos de contacto.

## Decisiones tomadas

- Framework: Next.js con App Router y React.
- UI: Tailwind CSS v4 y componentes shadcn/ui, con diseño propio.
- Alojamiento objetivo: GoDaddy Node.js Hosting; el usuario planea conectar el proyecto a GitHub.
- Región elegida en GoDaddy: North America.
- Base de datos prevista: MySQL administrado por GoDaddy cuando la app se publique. La interfaz de GoDaddy permite revisar tablas, pero el panel de la web será una interfaz administrativa propia.
- No se comprará ni configurará Supabase para esta opción.

## Lo que se investigó

- GoDaddy Node.js Hosting admite proyectos Next.js y conexión por GitHub o carga ZIP.
- GoDaddy ofrece una vista previa privada para revisar la app. Publicar en el dominio requiere un plan de GoDaddy que permita publicar aplicaciones; el usuario indicó que actualmente no tiene un plan de hosting.
- La información de GoDaddy indica que cada aplicación publicada incluye una base MySQL administrada. El esquema debe escribirse para MySQL, no usar PostgreSQL.
- Los secretos no son una decisión irreversible del wizard: GoDaddy permite administrarlos después desde Settings de la app y mediante su API de Hosting. Se configuran por variante (`PREVIEW` o `PUBLISH`); no hay que inventar secretos para el scaffold inicial.
- El aviso de VPS que aparece en la cuenta no confirma que haya un VPS contratado.
- Elegimos North America porque el usuario está en Colombia y se espera atender principalmente Latinoamérica/Estados Unidos. Europa sería preferible si la mayoría de visitantes estuviera allí.

## Estado técnico actual

- La carpeta raíz del proyecto es `3asoluciones/`.
- El usuario está creando un repositorio de GitHub; todavía no está conectado a este workspace.
- Se inicializó el scaffold con `create-next-app@16.5.3` usando TypeScript, Tailwind CSS, ESLint, App Router, `src/`, alias `@/*` y npm.
- El proyecto ahora tiene `package.json`, `package-lock.json`, configuración de Next.js/TypeScript/ESLint y la página inicial generada en `src/app`.
- Las dependencias quedaron instaladas en `node_modules`; el CLI informó auditoría sin vulnerabilidades.
- El scaffold se generó en `/private/tmp/3asoluciones-scaffold` y se integró en la raíz. `AGENTS.md` y `docs/` se conservaron y `AGENTS.md` incluye las instrucciones del proyecto y las recomendaciones generadas por Next.js.
- No se ha conectado GitHub, desplegado la web ni configurado una base de datos.
- El repositorio ya se sincronizó con GoDaddy desde la rama `main`. La primera compilación falló porque Turbopack intentó enlazarse a un puerto y el entorno devolvió `Permission denied (os error 13)` mientras procesaba `globals.css`.
- Se preparó localmente una ruta de build con Webpack y Tailwind v4 vía PostCSS, evitando el loader Turbopack que aparece en el error. También se quitaron las fuentes remotas de Google del scaffold para evitar que el build dependa de `fonts.googleapis.com`, y se configuró el idioma inicial del documento en español.
- La compilación local de producción (`npm run build`) terminó correctamente con Next.js 16.5.3 y Webpack. Estos cambios todavía no están en GitHub ni en GoDaddy: esta carpeta no contiene un repositorio Git ni un remoto configurado.
- GoDaddy aún debe volver a compilar después de recibir estos cambios. El aviso de la ruta raíz debe revisarse si persiste tras un build correcto.
- Existe un borrador PostgreSQL antiguo fuera del proyecto en `../supabase/migrations/0001_portfolio.sql`. Fue preparado antes de confirmar GoDaddy/MySQL; no aplicarlo. Si el usuario mantiene esta decisión, reemplazarlo por un esquema MySQL pensado para GoDaddy, después de definir la autenticación y el flujo de imágenes.

## Pendientes

1. Completar la configuración de shadcn/ui.
2. Confirmar el plan de GoDaddy que permitirá publicar la aplicación y asociar el dominio.
3. Elegir y documentar autenticación para proteger el panel administrativo.
4. Confirmar cómo persistir las imágenes cargadas desde el panel entre despliegues.
5. Definir nombre, servicios, proyectos, textos, imágenes y canales de contacto reales antes de cerrar el diseño visual.
6. Preparar el esquema MySQL y acceso a datos del lado servidor.
7. Llevar los cambios locales de compatibilidad a la rama `main` conectada a GoDaddy y confirmar que la nueva vista previa compila; revisar la ruta raíz si el aviso persiste.


