# 3Asoluciones

Sitio corporativo de 3Asoluciones construido con Next.js App Router, React, TypeScript y Tailwind CSS v4.

## Desarrollo local

```bash
npm install
```

La app usa MySQL/MariaDB también en local. Completa `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD` en `.env.local`; ese archivo está ignorado por Git. Genera `SESSION_SECRET` ejecutando `openssl rand -base64 48` y guarda el resultado en ese archivo.

Aplica las migraciones y crea el administrador inicial:

```bash
npm run db:migrate
npm run db:seed
```

El seed solicita la contraseña inicial sin mostrarla y guarda su hash en MySQL. El correo del único administrador y de contacto es `andresa58@gmail.com`.

Luego inicia el sitio y abre `http://localhost:3000`:

```bash
npm run dev
```

## Panel administrativo

- Acceso: `/admin/login`.
- Edita portada, presentación, propuesta de valor, metodología, servicios, sección «Próximamente», preguntas frecuentes y datos de contacto.
- Sube una imagen principal; GoDaddy conserva las imágenes escritas en `public/assets` entre despliegues.
- Las solicitudes del formulario de contacto quedan en la bandeja del panel.
- El nombre y el eslogan de marca son fijos según `docs/BRAND_GUIDELINES.md`.

Consulta [docs/ADMIN_PANEL.md](docs/ADMIN_PANEL.md) para configurar las conexiones local y de GoDaddy.

En GoDaddy, la app recibe las variables de conexión a su MySQL administrado. Configura `DB_SSL=true` y `SESSION_SECRET`; aplica el esquema desde **Database → SQL editor** con los cuatro archivos de `database/migrations/`. Preview y Publish comparten la misma base. El seed del administrador para GoDaddy aún está pendiente.

## Compilación

```bash
npm run build
npm start
```

El build usa Webpack y Tailwind CSS v4 mediante PostCSS para funcionar con el entorno de GoDaddy Node.js Hosting.
