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

El adaptador usa `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`. Localmente se leen de `.env.local`; en GoDaddy se configuran como variables de entorno de la aplicación.

En GoDaddy configura `DB_SSL=true` para que la conexión a MySQL use TLS. Si el certificado de la base de datos no está en las autoridades de confianza del sistema, configura `DB_SSL_CA` con el certificado CA PEM proporcionado por GoDaddy. La verificación del certificado permanece activa. En local, omite `DB_SSL` o déjalo en `false` si MariaDB no tiene TLS configurado. No habilites `allowPublicKeyRetrieval` para resolver autenticación sin TLS.

En una base de GoDaddy vacía no hace falta importar manualmente las tablas: `npm run db:migrate` las crea desde `database/migrations/`, y `npm run db:seed` registra el administrador inicial y el correo de contacto. El seed pide la contraseña inicial de forma interactiva. Ejecuta ambos comandos contra la base destino configurada, primero migraciones y luego seed.

Ejecuta `npm run db:migrate` para crear y versionar el esquema; `npm run db:seed` inicializa el administrador. Ejecuta migraciones antes del seed.

## Qué se puede administrar

- Textos de portada, nosotros, propuesta de valor y metodología.
- Cinco servicios aprobados, sus descripciones y si se muestran en el sitio.
- Textos de la sección «Próximamente — Nuestra visión en acción». El panel no permite crear proyectos ni tarjetas.
- Preguntas frecuentes y canales de contacto.
- Imagen principal en PNG, JPG o WebP, hasta 5 MB. Las imágenes se escriben en `public/assets`, ubicación que GoDaddy documenta como persistente entre despliegues.
- Solicitudes recibidas en `/admin/solicitudes`: tabla con diez filas por página, búsqueda por nombre/correo/empresa/servicio/mensaje, filtro por estado, ordenamiento desde los encabezados y expansión para leer el mensaje completo. Los filtros, el orden y la página se reflejan en la URL; las consultas se ejecutan en MySQL.
- Indicador de solicitudes sin leer en la navegación del panel, actualizado cada 30 segundos mientras la sesión está abierta. Cada solicitud nueva genera un anuncio accesible; la fila también se puede marcar como leída.

Las solicitudes se guardan en MySQL tanto en local como en GoDaddy. Si la conexión no está disponible, el formulario muestra un error y no afirma que el mensaje fue recibido.
