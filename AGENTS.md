# Reglas del proyecto

## Antes de trabajar

- Lee `docs/PROJECT_STATE.md` para recuperar las decisiones, el estado y los pendientes más recientes.
- Revisa `docs/CHANGELOG.md` y agrega una entrada cuando completes un cambio significativo.
- Al terminar cada tarea, actualiza `docs/PROJECT_STATE.md` y cualquier otro documento pertinente para mantener el contexto del proyecto al día.
- Conserva el trabajo que ya exista. No reemplaces archivos de contexto ni datos del usuario al inicializar herramientas.

## Producto y stack acordados

- El proyecto es el sitio web corporativo de 3A Software Solutions, con un panel administrativo pequeño para editar el contenido aprobado, servicios, imágenes y datos de contacto.
- Stack acordado: Next.js App Router, React, TypeScript, Tailwind CSS v4 y shadcn/ui.
- Despliegue objetivo: GoDaddy Node.js Hosting, importando desde GitHub cuando el repositorio esté listo.
- Base de datos objetivo: MySQL administrado por GoDaddy para la aplicación publicada. No conectar Supabase ni usar el borrador PostgreSQL anterior sin que el usuario cambie esa decisión.
- La región elegida para la aplicación es North America, por la ubicación del usuario en Colombia.

## Estructura y modularidad

- Mantén las rutas de Next.js en `src/app` y organiza las rutas públicas y administrativas en grupos separados cuando se implementen.
- Coloca componentes reutilizables en `src/components`, agrupados por función (`layout`, `sections`, `ui`). Los componentes shadcn/ui van en `src/components/ui`.
- Coloca lógica y tipos de cada dominio en módulos propios, por ejemplo `src/features/projects`, `src/lib` y `src/types`. Crea carpetas cuando haya archivos reales que pertenezcan a ellas; evita carpetas vacías.
- Mantén separadas la presentación, el acceso a datos, las validaciones y la autenticación. La lógica privada de base de datos debe ejecutarse del lado servidor.
- Prefiere Server Components. Usa Client Components solo para interacciones que necesiten estado o APIs del navegador.
- Mantén TypeScript estricto, nombres claros y componentes pequeños con una responsabilidad definida.

## Diseño y contenido

- La web debe ser responsive, accesible, semántica y en español por defecto.
- No inventes nombre, biografía, servicios, clientes, testimonios, proyectos ni datos de contacto del usuario. Usa marcadores explícitos hasta que el usuario comparta el contenido real.
- Usa `docs/BRAND_GUIDELINES.md` como fuente de verdad para la identidad, posicionamiento, contenido aprobado y dirección visual de 3A Software Solutions.
- No implementes un portafolio tradicional ni tarjetas de proyectos hasta que existan proyectos reales aprobados para publicar. Mientras tanto, la sección correspondiente debe seguir la pauta «Próximamente — Nuestra visión en acción» de la guía de marca.
- Mantén el contenido editable fuera de los componentes visuales cuando sea práctico.

## Seguridad y operaciones

- Nunca guardes credenciales, tokens, contraseñas ni archivos `.env` en Git.
- Valida en el servidor los datos enviados por formularios y protege las operaciones del panel administrativo con autenticación y autorización.
- No publiques, conectes cuentas, hagas push ni compres o cambies planes sin una instrucción explícita del usuario.
- No ejecutes pruebas ni agregues suites de prueba salvo que el usuario lo solicite.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
