# Estado del proyecto

Última actualización: 2026-12-18

## Objetivo

Sitio corporativo de 3A Software Solutions para presentar sus soluciones digitales, recibir solicitudes y permitir que el equipo mantenga el contenido desde un panel sencillo. La guía vigente es `docs/BRAND_GUIDELINES.md`.

## Decisiones

- Nombre del sitio actualizado a `3Asoluciones`; no se administra desde el panel. Los títulos y descripciones ya persistidos en MySQL pueden conservar el nombre anterior y se deben editar desde el panel.
- Next.js App Router, React, TypeScript, Tailwind CSS v4 y shadcn/ui como stack objetivo.
- Tipografía global Manrope Variable, servida desde los recursos instalados localmente con Fontsource; no requiere solicitudes del navegador a Google Fonts.
- GoDaddy Node.js Hosting conectado a GitHub como destino de despliegue; la aplicación se configura en North America.
- MySQL administrado por GoDaddy para contenido y solicitudes. No conectar Supabase ni usar el borrador PostgreSQL previo.
- Sitio en español. No publicar clientes, testimonios ni proyectos ficticios. La sección de proyectos conserva «Próximamente — Nuestra visión en acción» hasta tener proyectos aprobados.
- No publicar, conectar cuentas, hacer push ni cambiar planes sin una instrucción explícita del usuario.

## Implementado en el workspace

- Portada corporativa responsive con hero de texto centrado a todo el ancho y fondo Web Threads de React Bits, ajustado a la paleta y parámetros del preset Aurora de la demo. El fondo está aislado en `src/components/site/hero-background.tsx` para facilitar futuros cambios de variante; además incluye nosotros, propuesta de valor, cinco servicios, metodología, portafolio temporal, visión, preguntas frecuentes y contacto. No contiene tarjetas de proyectos ni imagen principal.
- En la metodología, los títulos de las etapas mantienen una altura mínima común para alinear visualmente las descripciones en columnas.
- Iconografía web preparada desde el logo lima aprobado: `src/app/favicon.ico` con entradas 16/32/64; PNG de 16, 32, 64, 180, 192 y 512 px en `public/icons/`. `metadata.icons` declara favicon PNG, Apple Touch Icon e iconos 192/512. El proyecto no usa manifest PWA.
- Los iconos ahora llevan disco oscuro circular y esquinas transparentes; el encabezado y el pie muestran el logo lima con resplandor dentro de un emblema circular en lugar del monograma «3A».
- Metadata Next.js configurada con título/description aprobados, Open Graph y Twitter `summary_large_image` usando `public/brand/3a-logo-lime-glow.png`. `metadataBase` usa `NEXT_PUBLIC_SITE_URL` cuando se configura o el host/protocolo de la solicitud; no se fija un dominio.
- Contenido aprobado aislado en `src/content/site-content.ts`; en la primera ejecución usa valores predeterminados y luego conserva cambios según el almacenamiento configurado.
- Panel protegido en `/admin/login` y `/admin` con edición de las secciones aprobadas, activación de servicios, datos de contacto y bandeja `/admin/solicitudes` construida con TanStack Table: filtros, búsqueda, ordenamiento en servidor, diez solicitudes por página, lectura del mensaje completo y estado leído/nuevo. La imagen principal se quitó del hero y del editor.
- El panel muestra un contador de mensajes sin leer que se actualiza cada 30 segundos y anuncia solicitudes nuevas; las vistas de la bandeja conservan filtros, orden y página en la URL.
- El panel usa Sonner para los toasts de guardado, errores de acción, solicitudes marcadas como leídas y cambios de sesión, ubicados abajo a la derecha. Cada respuesta lleva un identificador de un solo uso, limpia sus parámetros de la URL y se cierra automáticamente a los 3 segundos para no repetirse al recargar.
- Las fechas de solicitudes se formatean en el servidor y se pasan listas a la tabla para mantener el mismo texto durante la hidratación del navegador.
- Las acciones del panel están separadas por dominio en módulos de autenticación, contenido, imágenes y bandeja.
- Persistencia separada por dominio: contenido de sitio, mensajes de contacto y cuenta admin tienen sus propios repositorios.
- El único administrador `andresa58@gmail.com` se crea mediante seed; la contraseña inicial se solicita en terminal y se guarda como hash scrypt.
- Autenticación mediante hash de contraseña en MySQL y cookie firmada HttpOnly; `SESSION_SECRET` firma sesiones y cada sesión valida la existencia del administrador en MySQL.
- MySQL/MariaDB se usa para contenido, solicitudes y autenticación tanto en local como en producción. Las migraciones de `database/migrations/` crean `site_content`, `contact_messages`, `admin_users`, `site_settings` y `schema_migrations`; son la fuente única del esquema.
- La configuración MySQL se comparte entre la app y los comandos desde `database/connection-config.mjs`; las funciones de hash y verificación también se comparten desde `src/lib/passwords.mjs`.
- Formulario público validado en servidor. Las solicitudes se guardan en MySQL y, al enviarse, muestra una confirmación agradeciendo el contacto e indicando que el equipo se comunicará pronto.
- El selector «Servicio de interés» se alimenta únicamente de los servicios activos administrados en el panel; para ofrecer «Otro», se agrega como servicio desde el panel.
- El hero no usa imágenes. Usa `src/components/site/hero-background.tsx` como selector desacoplado de fondo; ahora renderiza `src/components/animations/web-threads.tsx` de React Bits con WebGL2 y paleta/preset Aurora. Los componentes de animación reutilizables se agrupan en `src/components/animations/`.
- La navegación pública ordena Inicio, Nosotros, Servicios, Portafolio y Visión. Portafolio conserva el mensaje temporal «Estamos construyendo lo que viene» y Visión presenta su propio contenido institucional.
- Guía de configuración del panel en `docs/ADMIN_PANEL.md`; `.env.example` incluye solamente nombres de variables sin credenciales.
- Build configurado con Webpack y PostCSS para evitar el error de permisos de Turbopack visto en GoDaddy; se retiraron fuentes remotas del scaffold.

## Configuración de conexión

MariaDB local está escuchando en `127.0.0.1:3306` y el usuario creó la base `3asoluciones`. `.env.local` está ignorado por Git y contiene host, puerto, nombre de base y usuario; `DB_PASSWORD` sigue vacío. Una conexión de solo lectura respondió `ER_ACCESS_DENIED_NO_PASSWORD_ERROR`; aún no se aplican migraciones ni seed. El usuario completará la contraseña directamente en `.env.local`.

GoDaddy inyecta `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD` para su MySQL administrado. Configurar `DB_SSL=true` para TLS y `SESSION_SECRET` para las sesiones; si se requiere una CA privada, usar `DB_SSL_CA` con el PEM de GoDaddy. Preview y Publish comparten la base. Una base nueva no requiere importar un volcado: aplicar las cuatro migraciones desde **Database → SQL editor**. Para el administrador remoto, `npm run db:seed-sql` genera localmente SQL con hash scrypt y el editor SQL lo ejecuta; conserva contraseñas existentes.

## Estado de sincronización y despliegue

- El workspace está conectado al remoto `origin` (`https://github.com/pochis/3asoluciones.git`), en `main`; el último commit de la app es `bdb1cbb` (configuración TLS de la base de datos).
- GoDaddy bloqueó la sincronización porque la copia anterior tenía cambios locales en `AGENTS.md`. El usuario eliminó ese proyecto de GoDaddy y creó uno nuevo para destrabar la sincronización.
- El proyecto nuevo de GoDaddy ya recibió el cambio TLS desde GitHub; la vista previa devuelve `ER_NO_SUCH_TABLE` para `site_content`. Esto confirma que conecta al MySQL administrado y que falta crear el esquema.
- La configuración admite TLS con `DB_SSL=true`; GoDaddy inyecta las cinco variables `DB_*`. La conexión ya llega a MySQL; confirmar que `DB_SSL=true` y `SESSION_SECRET` estén configurados en el proyecto nuevo.
- No se han aplicado migraciones ni seed en GoDaddy. Próximo paso: ejecutar los contenidos de las cuatro migraciones, en orden, desde **Database → SQL editor**. Preview y Publish comparten esta base.
- Tras las migraciones, ejecutar `npm run db:seed-sql` localmente y pegar las sentencias resultantes en **Database → SQL editor** para crear el administrador sin revelar la contraseña.
- La página de Next estándar que se observó anteriormente corresponde a un build previo, no a la versión corporativa descrita aquí.
- No se ha publicado la aplicación en un dominio ni se ha confirmado un plan de publicación.

## Verificación

- `npm run build` con Next.js 16.5.3 y Webpack: completado correctamente después de agregar migraciones y autenticación de administrador en MySQL.
- `npm run lint`: sin errores ni advertencias después de modularizar acciones y configuración.
- `npm run build` y `node --check` de los módulos/scripts Node: completados correctamente.
- Bandeja con TanStack Table v9: `npm run lint` y `npm run build` completados correctamente.
- La conexión y aplicación de migraciones siguen pendientes de `DB_PASSWORD` local; se observó `ER_ACCESS_DENIED_NO_PASSWORD_ERROR` en el intento anterior.
- La conexión TLS a MySQL de GoDaddy ya funciona; el error actual es únicamente que no existe `site_content`. Aún no se han ejecutado las migraciones remotas.
- No se ejecutaron pruebas automatizadas.

## Próximos pasos

1. Completar `DB_PASSWORD` en `.env.local`; ejecutar `npm run db:migrate` y `npm run db:seed` desde una terminal interactiva. El intento de conexión anterior confirmó que la contraseña aún falta.
2. Probar acceso administrativo, edición de contenido y recepción de solicitudes con MySQL local.
3. Aplicar las cuatro migraciones en GoDaddy **Database → SQL editor** y comprobar que el sitio lee MySQL.
4. Preparar un método seguro para ejecutar el seed del administrador en esa base; comprobar login.
5. Verificar que `SESSION_SECRET` está configurado en GoDaddy.
6. Compartir recursos de marca faltantes y completar textos legales antes de publicar si aplican.
7. Confirmar el plan de GoDaddy y el dominio antes de preparar publicación.
8. Añadir proyectos a la sección solo cuando existan casos reales aprobados para publicación.
