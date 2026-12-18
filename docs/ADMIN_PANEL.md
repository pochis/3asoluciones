# Panel administrativo

El panel vive en `/admin/login`. El correo y el hash de contraseña se guardan en MySQL; `.env.local` se ignora en Git.

## Migraciones y administrador inicial

MariaDB local está escuchando en el puerto `3306` y la base se llama `3asoluciones`. `.env.local` contiene host, puerto, nombre de base y usuario; completa `DB_PASSWORD` con la contraseña del servidor local. No compartas la contraseña ni la guardes en Git.

Desde la raíz del proyecto, estos comandos aplican las migraciones versionadas y crean las tablas:

```bash
npm run db:migrate
```

Después, crea el administrador inicial y el correo de contacto. El comando pide la contraseña dos veces sin mostrarla en pantalla y almacena únicamente un hash scrypt:

```bash
npm run db:seed
```

El único administrador inicial es `andresa58@gmail.com`. El seed no modifica la contraseña si el administrador ya existe. Para restablecerla de forma explícita, ejecuta `npm run db:seed -- --reset-password`.

La tabla `site_settings` fija ese correo como contacto público. La tabla `admin_users` limita el acceso a un solo administrador. Las migraciones quedan registradas en `schema_migrations`; volver a ejecutar `db:migrate` no repite las ya aplicadas. Los archivos en `database/migrations/` son la única fuente del esquema.

Cuando los comandos terminen, arranca Next y abre el panel:

```bash
npm run dev
```

## Secretos requeridos

GoDaddy proporciona al runtime de la aplicación administrada las variables `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`; revisa la acción **Database** de la aplicación. La vista previa y publicación usan la misma base, así que los cambios de esquema y datos se comparten. Configura `DB_SSL=true` en los secretos de la app para usar TLS y `SESSION_SECRET` para firmar sesiones. El administrador y su contraseña viven en MySQL; no configures `ADMIN_EMAIL` ni `ADMIN_PASSWORD` como secretos de ejecución.

- `SESSION_SECRET`: secreto aleatorio de al menos 32 caracteres para firmar sesiones. Puedes generar uno con `openssl rand -base64 48`.

No guardes los valores reales en Git ni los incluyas en un archivo `.env` versionado.

## MySQL

El adaptador usa `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`. Localmente se leen de `.env.local`; GoDaddy inyecta las cinco variables para su MySQL administrado.

En GoDaddy configura `DB_SSL=true` para que la conexión a MySQL use TLS. Si el certificado de la base de datos no está en las autoridades de confianza del sistema, configura `DB_SSL_CA` con el certificado CA PEM proporcionado por GoDaddy. La verificación del certificado permanece activa. En local, omite `DB_SSL` o déjalo en `false` si MariaDB no tiene TLS configurado. No habilites `allowPublicKeyRetrieval` para resolver autenticación sin TLS.

En una base de GoDaddy vacía no hace falta importar un volcado local. Abre **Database → SQL editor** de la app y ejecuta, uno por uno y en orden, los contenidos de `database/migrations/0001_create_site_content.sql`, `0002_create_contact_messages.sql`, `0003_create_admin_users.sql` y `0004_create_site_settings.sql`. Son sentencias `CREATE TABLE IF NOT EXISTS`.

El editor SQL no registra esas migraciones en `schema_migrations`. Si luego se ejecuta `npm run db:migrate` desde un entorno con acceso a la base, las sentencias se repetirán sin alterar las tablas existentes y el comando registrará las versiones.

**Inicializar el administrador en GoDaddy:** después de aplicar las migraciones, ejecuta localmente `npm run db:seed-sql`. El comando pide la contraseña dos veces sin mostrarla y genera dos sentencias SQL: una inserta el hash scrypt del administrador sin sobrescribirlo si ya existe, y otra configura el correo de contacto. Copia el SQL generado en **GoDaddy → Database → SQL editor** y ejecútalo. No guardes el SQL generado en el repositorio ni compartas el hash.

En local, ejecuta `npm run db:migrate` para crear y versionar el esquema y luego `npm run db:seed` para inicializar el administrador. En GoDaddy, aplica primero las cuatro migraciones desde el editor SQL y después usa el generador `npm run db:seed-sql`.

## Qué se puede administrar

Las confirmaciones y errores de acciones del panel aparecen como toast accesibles en la esquina inferior derecha. Cada aviso es de un solo uso y se cierra automáticamente a los 3 segundos.

- Textos de portada, nosotros, propuesta de valor y metodología. El hero no admite una imagen; el fondo animado se configura en código desde `src/components/site/hero-background.tsx`.
- Cinco servicios aprobados, sus descripciones y si se muestran en el sitio.
- Textos de la sección «Próximamente — Nuestra visión en acción». El panel no permite crear proyectos ni tarjetas.
- Preguntas frecuentes y canales de contacto.
- Solicitudes recibidas en `/admin/solicitudes`: tabla con diez filas por página, búsqueda por nombre/correo/empresa/servicio/mensaje, filtro por estado, ordenamiento desde los encabezados y expansión para leer el mensaje completo. Los filtros, el orden y la página se reflejan en la URL; las consultas se ejecutan en MySQL.
- Indicador de solicitudes sin leer en la navegación del panel, actualizado cada 30 segundos mientras la sesión está abierta. Cada solicitud nueva genera un anuncio accesible; la fila también se puede marcar como leída.

Las solicitudes se guardan en MySQL tanto en local como en GoDaddy. Si la conexión no está disponible, el formulario muestra un error y no afirma que el mensaje fue recibido.
