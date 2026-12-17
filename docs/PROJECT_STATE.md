# Estado del proyecto

Última actualización: 2026-12-17

## Objetivo

Sitio corporativo de 3A Software Solutions para presentar sus soluciones digitales, recibir solicitudes y permitir que el equipo mantenga el contenido desde un panel sencillo. La guía vigente es `docs/BRAND_GUIDELINES.md`.

## Decisiones

- Next.js App Router, React, TypeScript, Tailwind CSS v4 y shadcn/ui como stack objetivo.
- GoDaddy Node.js Hosting conectado a GitHub como destino de despliegue; la aplicación se configura en North America.
- MySQL administrado por GoDaddy para contenido y solicitudes. No conectar Supabase ni usar el borrador PostgreSQL previo.
- Sitio en español. No publicar clientes, testimonios ni proyectos ficticios. La sección de proyectos conserva «Próximamente — Nuestra visión en acción» hasta tener proyectos aprobados.
- No publicar, conectar cuentas, hacer push ni cambiar planes sin una instrucción explícita del usuario.

## Implementado en el workspace

- Portada corporativa responsive con presentación, nosotros, propuesta de valor, cinco servicios, metodología, sección Próximamente, preguntas frecuentes y contacto; no contiene tarjetas de proyectos.
- Contenido aprobado aislado en `src/content/site-content.ts`; en la primera ejecución usa valores predeterminados y luego conserva cambios según el almacenamiento configurado.
- Panel protegido en `/admin/login` y `/admin` con edición de las secciones aprobadas, activación de servicios, datos de contacto, imagen principal y bandeja `/admin/solicitudes` construida con TanStack Table: filtros, búsqueda, ordenamiento en servidor, diez solicitudes por página, lectura del mensaje completo y estado leído/nuevo.
- El panel muestra un contador de mensajes sin leer que se actualiza cada 30 segundos y anuncia solicitudes nuevas; las vistas de la bandeja conservan filtros, orden y página en la URL.
- Las fechas de solicitudes se formatean en el servidor y se pasan listas a la tabla para mantener el mismo texto durante la hidratación del navegador.
- Las acciones del panel están separadas por dominio en módulos de autenticación, contenido, imágenes y bandeja.
- Persistencia separada por dominio: contenido de sitio, mensajes de contacto y cuenta admin tienen sus propios repositorios.
- El único administrador `andresa58@gmail.com` se crea mediante seed; la contraseña inicial se solicita en terminal y se guarda como hash scrypt.
- Autenticación mediante hash de contraseña en MySQL y cookie firmada HttpOnly; `SESSION_SECRET` firma sesiones y cada sesión valida la existencia del administrador en MySQL.
- MySQL/MariaDB se usa para contenido, solicitudes y autenticación tanto en local como en producción. Las migraciones de `database/migrations/` crean `site_content`, `contact_messages`, `admin_users`, `site_settings` y `schema_migrations`; son la fuente única del esquema.
- La configuración MySQL se comparte entre la app y los comandos desde `database/connection-config.mjs`; las funciones de hash y verificación también se comparten desde `src/lib/passwords.mjs`.
- Formulario público validado en servidor. Las solicitudes se guardan en MySQL y, al enviarse, muestra una confirmación agradeciendo el contacto e indicando que el equipo se comunicará pronto.
- Imágenes JPG, PNG y WebP de hasta 5 MB se guardan en `public/assets`; la persistencia de archivos debe comprobarse en GoDaddy al desplegar.
- Guía de configuración del panel en `docs/ADMIN_PANEL.md`; `.env.example` incluye solamente nombres de variables sin credenciales.
- Build configurado con Webpack y PostCSS para evitar el error de permisos de Turbopack visto en GoDaddy; se retiraron fuentes remotas del scaffold.

## Configuración de conexión

MariaDB local está escuchando en `127.0.0.1:3306` y el usuario creó la base `3asoluciones`. `.env.local` está ignorado por Git y contiene host, puerto, nombre de base y usuario; `DB_PASSWORD` sigue vacío. Una conexión de solo lectura respondió `ER_ACCESS_DENIED_NO_PASSWORD_ERROR`; aún no se aplican migraciones ni seed. El usuario completará la contraseña directamente en `.env.local`.

GoDaddy inyecta `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD` para su MySQL administrado. Configurar `DB_SSL=true` para TLS y `SESSION_SECRET` para las sesiones; si se requiere una CA privada, usar `DB_SSL_CA` con el PEM de GoDaddy. Preview y Publish comparten la base, por lo que esquema y datos persisten entre variantes. Una base nueva se prepara con `npm run db:migrate` y `npm run db:seed`; no se importa una copia local completa salvo que haya datos reales que conservar.

## Estado de sincronización y despliegue

- El workspace está conectado al remoto `origin` (`https://github.com/pochis/3asoluciones.git`), en `main`; el último commit de la app es `d732848` (bandeja administrativa).
- GoDaddy bloqueó la sincronización porque la copia anterior tenía cambios locales en `AGENTS.md`. El usuario eliminó ese proyecto de GoDaddy y creó uno nuevo para destrabar la sincronización.
- Pendiente confirmar que el proyecto nuevo quedó enlazado con GitHub `main`, que recibió el último código y que su vista previa funciona. Revisar la acción **Database** de GoDaddy; la plataforma inyecta las cinco variables `DB_*` para su MySQL administrado. Al recrear la app, volver a configurar `DB_SSL=true` y `SESSION_SECRET`.
- La página de Next estándar que se observó anteriormente corresponde a un build previo, no a la versión corporativa descrita aquí.
- No se ha publicado la aplicación en un dominio ni se ha confirmado un plan de publicación.

## Verificación

- `npm run build` con Next.js 16.5.3 y Webpack: completado correctamente después de agregar migraciones y autenticación de administrador en MySQL.
- `npm run lint`: sin errores ni advertencias después de modularizar acciones y configuración.
- `npm run build` y `node --check` de los módulos/scripts Node: completados correctamente.
- Bandeja con TanStack Table v9: `npm run lint` y `npm run build` completados correctamente.
- La conexión y aplicación de migraciones siguen pendientes de `DB_PASSWORD` local; se observó `ER_ACCESS_DENIED_NO_PASSWORD_ERROR` en el intento anterior.
- GoDaddy informó `PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED` durante la autenticación MySQL. La conexión compartida ahora permite TLS mediante `DB_SSL=true` y CA opcional `DB_SSL_CA`; hay que configurar esas variables en la variante GoDaddy y volver a verificar la conexión.
- No se ejecutaron pruebas automatizadas.

## Próximos pasos

1. Completar `DB_PASSWORD` en `.env.local`; ejecutar `npm run db:migrate` y `npm run db:seed` desde una terminal interactiva. El intento de conexión anterior confirmó que la contraseña aún falta.
2. Probar acceso administrativo, edición de contenido y recepción de solicitudes con MySQL local.
3. Confirmar el enlace del proyecto nuevo de GoDaddy con `main`, actualizar la vista previa y verificar que carga el último código.
4. Revisar o volver a configurar MySQL y `SESSION_SECRET` en la variante `PREVIEW`; ejecutar migraciones y seed en la base de hosting.
5. Compartir recursos de marca faltantes y completar textos legales antes de publicar si aplican.
6. Confirmar el plan de GoDaddy y el dominio antes de preparar publicación.
7. Añadir proyectos a la sección solo cuando existan casos reales aprobados para publicación.
