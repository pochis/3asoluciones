# Changelog

## 2026-12-18 — Navegación independiente para Portafolio y Visión

- Se cambió el destino de la sección temporal a `#portafolio`, conservando su contenido y diseño.
- Se agregó una sección `#vision` con el texto aprobado, fondo oscuro y composición responsive.
- Se ordenó el menú principal como Inicio, Nosotros, Servicios, Portafolio y Visión, y se añadieron esos destinos al footer.

## 2026-12-18 — Toasts de un solo uso en el panel

- Se agregó un identificador único a cada respuesta de acción del panel para evitar que Sonner repita el mismo aviso por renderizados duplicados o al recargar la página.
- Los parámetros temporales se limpian de la URL antes de mostrar el aviso y cada toast desaparece automáticamente a los 3 segundos.

## 2026-12-18 — Toasts para acciones del panel

- Se integró Sonner de shadcn/ui con posición fija abajo a la derecha.
- Se añadieron notificaciones para guardar contenido, errores de validación/guardado, marcar solicitudes como leídas e iniciar/cerrar sesión.
- Las notificaciones se activan desde los resultados de acciones y limpian sus parámetros temporales de la URL.

## 2026-12-18 — Emblemas circulares para logo web e iconos

- Se actualizaron los iconos para usar un disco oscuro circular con esquinas transparentes, manteniendo la proporción horizontal del símbolo.
- Se reemplazó el monograma «3A» del encabezado y el pie por el logo lima con resplandor dentro de un emblema circular.

## 2026-12-18 — Iconos web derivados del logo aprobado

- Se generaron favicon ICO multirresolución y PNG cuadrados desde la versión lima plana aprobada, centrados sobre fondo `#0B0B0B` sin deformar el símbolo.
- Se reemplazó el favicon previo en `src/app/favicon.ico` y se añadieron metadatos para tamaños PNG y Apple Touch Icon.
- No se añadió manifest PWA porque el proyecto no tenía una configuración PWA.
- Se añadieron metadata Open Graph y Twitter usando el logo lima con resplandor; queda pendiente fijar `metadataBase` cuando se confirme el dominio.
- Se resolvió la base de las URLs sociales desde `NEXT_PUBLIC_SITE_URL` o desde el host/protocolo de la solicitud, evitando que Next publique `localhost`.

## 2026-12-18 — Tipografía Manrope

- Se sustituyó Arial por Manrope Variable en toda la interfaz.
- La fuente se sirve desde los archivos locales del paquete Fontsource; no se carga desde Google Fonts en tiempo de ejecución.

## 2026-12-18 — Nombre del sitio actualizado a 3Asoluciones

- Se actualizó el título del navegador, nombre de marca, login, confirmación de contacto, contenido predeterminado, README y guía de marca.
- El nombre de marca no se administra desde el panel; el contenido ya guardado en MySQL puede requerir edición desde el panel.

## 2026-12-18 — Seed del administrador para SQL editor de GoDaddy

- Se añadió `npm run db:seed-sql`, que solicita la contraseña sin eco y genera SQL con hash scrypt para copiar al SQL editor de GoDaddy.
- El SQL usa `INSERT IGNORE` para no reemplazar la contraseña de una cuenta ya inicializada y configura el correo de contacto.
- Se documentó ejecutar primero las migraciones y luego inicializar la cuenta en GoDaddy.

## 2026-12-18 — Hero centrado con fondo Web Threads de React Bits

- Se agrupó Web Threads en `src/components/animations/` para facilitar su reutilización y reemplazo futuro.
- Se quitó la imagen del hero y se amplió el titular a todo el ancho disponible, con el contenido centrado.
- Se integró el componente Web Threads de React Bits como fondo interactivo de ancho completo, con parámetros de movimiento, brillo y densidad moderados.
- Se igualó la paleta de color a la demo oficial: violeta `#5227FF`, rosa `#FF9FFC` y núcleo blanco.
- Tras revisar la captura de la demo, se corrigieron los valores de glow, spread, cantidad de hilos, velocidad, grosor, brillo y efectos para igualar su preset Aurora y evitar la sobreexposición.
- Se aisló la selección del fondo en `src/components/site/hero-background.tsx` para permitir cambiar la variante desde un único módulo.
- Se retiró del panel la carga de imagen principal. Web Threads reduce movimiento cuando el sistema solicita movimiento reducido.
- Se alinearon las descripciones de las cinco etapas de metodología reservando una altura uniforme para sus títulos.

Los cambios se agregan al inicio de esta lista. Fechas en formato YYYY-MM-DD.

## 2026-12-18 — Servicios de interés administrables

- Se confirmó que las opciones del formulario vienen de los servicios activos que se administran en el panel.
- Se retiró la opción fija «Otro»; se puede agregar como un servicio desde el panel cuando se necesite.

## 2026-12-17 — Estado de GoDaddy y base de datos al cierre de la sesión

- Se consolidó la secuencia de hoy: el proyecto GoDaddy anterior se recreó para destrabar el pull y luego se sincronizó la configuración TLS de MySQL.
- La vista previa pasó de `PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED` a `ER_NO_SUCH_TABLE` en `site_content`, confirmando que la conexión funciona y que faltan las migraciones.
- Se actualizó la guía para ejecutar los cuatro SQL de `database/migrations/` desde **Database → SQL editor**, en orden y sin importar un volcado local.
- Queda pendiente aplicar el esquema y encontrar una forma segura de inicializar el administrador en la base privada de GoDaddy.
- Se corrigieron las instrucciones para dejar claro que GoDaddy inyecta las cinco variables `DB_*`; `DB_SSL=true` y `SESSION_SECRET` requieren configuración de la app.

## 2026-12-17 — Diagnóstico de esquema pendiente en MySQL de GoDaddy

- El error `ER_NO_SUCH_TABLE` para `site_content` confirma que la app ya llega al servidor MySQL; la base aún no tiene aplicado el esquema.
- Se documentó aplicar las cuatro migraciones versionadas desde **Database → SQL editor** en GoDaddy y después inicializar el administrador. No hace falta importar una copia completa de la base local.
- Preview y Publish comparten la misma base administrada; las migraciones aplicadas desde la vista previa también están presentes al publicar.

## 2026-12-17 — TLS en la conexión MySQL de GoDaddy

- Se añadió configuración opcional `DB_SSL` y soporte para CA PEM mediante `DB_SSL_CA` en la conexión compartida de la aplicación y los comandos de base de datos.
- Se documentó usar TLS en GoDaddy y mantener activa la validación del certificado; no se habilita la recuperación de clave pública sin cifrar.
- Se aclaró que una base nueva se inicializa con `npm run db:migrate` y `npm run db:seed`, sin importar un volcado local completo.
- Pendiente probar la conexión contra la base provisionada por GoDaddy; no se aplicaron migraciones ni seed.
- La documentación oficial del hosting confirma que el MySQL administrado expone variables `DB_*` y que Preview y Publish comparten la base; se actualizó la guía para reflejarlo.

## 2026-12-17 — Proyecto de GoDaddy recreado para destrabar la sincronización

- El usuario eliminó el proyecto anterior de GoDaddy, cuya copia local de `AGENTS.md` impedía Pull from remote, y creó un proyecto nuevo.
- Queda pendiente verificar que el proyecto nuevo esté enlazado a GitHub `main`, que la vista previa use el último código y que las variables de entorno estén configuradas nuevamente.
- Se actualizó el estado operativo y los próximos pasos.

## 2026-12-17 — Diagnóstico del bloqueo de sincronización de GoDaddy

- GoDaddy rechazó Pull from remote porque su copia de trabajo tiene cambios locales sin guardar en `AGENTS.md`.
- Se comprobó que el workspace local está limpio, en `main` y sincronizado con `origin`; el cambio que bloquea el pull está en GoDaddy y todavía no se ha inspeccionado.
- El administrador de archivos de GoDaddy solo muestra el archivo en modo lectura, así que no permite restaurar esa copia desde la interfaz. El bloque de reglas de Next.js dentro de `AGENTS.md` se regenera automáticamente y puede ser el origen del cambio.
- Próximo paso pendiente: usar `Push to remote` solo si GoDaddy permite verificar que enviará únicamente el cambio esperado; después ejecutar Pull from remote. Si no hay vista previa de los cambios, solicitar a soporte que limpie el archivo modificado en la copia de la app. No hacer push a ciegas.

## 2026-12-17 — Corrección de hidratación en la tabla de solicitudes

- Se movió el formato localizado de fecha al Server Component y se envía como etiqueta renderizada a TanStack Table, evitando diferencias entre el formateador de Node y el navegador durante la hidratación.

## 2026-12-17 — Mensaje de confirmación del formulario de contacto

- Se actualizó la notificación de éxito para agradecer el contacto y explicar que el equipo se comunicará pronto para conocer el proyecto y buscar la mejor solución.
- El mensaje se presenta en dos párrafos dentro de una región accesible de estado y también se usa en el envío silencioso del campo antispam.

## 2026-12-17 — Bandeja de solicitudes con tabla y filtros

- Se creó `/admin/solicitudes` con TanStack Table v9, búsqueda por texto, filtro por estado, ordenamiento desde las columnas y paginación de diez solicitudes.
- La búsqueda y el orden se ejecutan en MySQL sobre todos los registros; se pueden expandir las filas para leer el mensaje completo y marcarlo como leído.
- Los filtros, el orden y la página quedan reflejados en la URL; el contador de mensajes sin leer se refresca cada 30 segundos y anuncia los incrementos.
- Se actualizaron las instrucciones del panel y el estado del proyecto.
- Verificación: `npm run lint` y `npm run build` completados correctamente. La conexión real con MySQL local sigue pendiente de configurar `DB_PASSWORD`.

## 2026-12-17 — Migraciones Node y seed inicial de administrador

- Se añadieron migraciones numeradas y el comando `npm run db:migrate` para crear y registrar el esquema desde cero.
- Se añadió `npm run db:seed`: crea un único administrador `andresa58@gmail.com`, pide la contraseña inicial sin eco y guarda el hash scrypt en MySQL. El mismo correo se establece como contacto público.
- El login consulta el administrador en MySQL; se eliminaron las variables `ADMIN_EMAIL` y `ADMIN_PASSWORD`. `SESSION_SECRET` permanece para firmar cookies.
- Se agregó una opción explícita `--reset-password`; volver a ejecutar el seed sin esa opción conserva la contraseña existente.
- Se centralizó la configuración MySQL compartida por la aplicación y los scripts en `database/connection-config.mjs`; el hash y la verificación de contraseñas comparten `src/lib/passwords.mjs`.
- Se separaron las acciones y repositorios por responsabilidad, y se dejó `database/migrations/` como única fuente del esquema.
- Se actualizaron `.env.example`, `.env.local`, README y documentos de configuración/estado.
- Verificación: `npm run lint`, `npm run build` y `node --check` de los módulos/script Node pasaron. La conexión real sigue pendiente porque falta `DB_PASSWORD` en `.env.local`.
- La ejecución de migraciones y seed queda pendiente de completar `DB_PASSWORD` en `.env.local`; no se ha guardado ni mostrado esa contraseña.

## 2026-12-17 — MySQL local para desarrollo

- Se cambió el flujo para usar MySQL/MariaDB también en local, igual que en GoDaddy; se retiró el guardado en archivos JSON.
- Se detectó MariaDB escuchando en `127.0.0.1:3306`. El usuario indicó que creó la base `3asoluciones`; esos datos quedaron en `.env.local`, ignorado por Git.
- Esta configuración inicial de conexión automática quedó reemplazada por migraciones versionadas y un seed de administrador.
- Se actualizaron las instrucciones y el estado del proyecto. No se añadieron credenciales al código ni al repositorio.

## 2026-12-17 — Desarrollo local sin base de datos

- Se habilitó persistencia local de contenido y solicitudes en `.local-data/` cuando no hay variables MySQL; la carpeta queda excluida de Git.
- El panel local ahora permite editar contenido, servicios e imagen, y revisar solicitudes sin configurar una DB. En producción, MySQL sigue siendo obligatorio.
- Se preparó `.env.local` con credenciales de desarrollo y secreto de sesión aleatorio; el archivo está ignorado por Git. No usar esos datos en GoDaddy.
- Se actualizaron `.env.example`, `.gitignore`, `README.md`, `docs/ADMIN_PANEL.md` y `docs/PROJECT_STATE.md` para explicar el flujo local antes de subir a GoDaddy.
- Verificación: `npm run build` completó correctamente. No se ejecutaron pruebas automatizadas.
- Esta iteración local sin DB quedó sustituida por la instrucción posterior de usar MariaDB también durante el desarrollo.

## 2026-12-17 — Sitio corporativo y panel administrativo

- Se reemplazó el prototipo anterior por la web corporativa de 3A Software Solutions, siguiendo `docs/BRAND_GUIDELINES.md`; no se muestran tarjetas ni proyectos ficticios.
- Se implementaron las secciones de presentación, nosotros, propuesta de valor, servicios, metodología, «Próximamente — Nuestra visión en acción», preguntas frecuentes y contacto.
- Se agregó el panel `/admin` con acceso protegido, edición de contenido y servicios, carga de imagen principal y bandeja para revisar solicitudes.
- Se agregó persistencia MySQL para contenido y formularios, creación automática de tablas, validación de datos en servidor y configuración por variables de entorno. No se guardaron secretos reales en el repositorio.
- Se documentó la configuración del panel en `docs/ADMIN_PANEL.md`, se agregó `.env.example` sin valores secretos y se actualizó `README.md`.
- Se alineó `docs/PROJECT_STATE.md` con el estado actual, la compilación y los pasos pendientes de configurar GoDaddy y sincronizar GitHub.
- Verificación: `npm run build` completó correctamente con Next.js 16.5.3 y Webpack. No se ejecutaron pruebas automatizadas.
- Esta implementación sustituye el prototipo y el pendiente de tarjetas mencionados en las entradas anteriores de esta fecha; esas entradas se conservan como historial.

## 2026-12-17

- Se confirmó y normalizó el título «Próximamente — Nuestra visión en acción» en `BRAND_GUIDELINES.md`; la sección prohíbe proyectos ficticios y tarjetas vacías. Se conservaron las demás secciones y directrices.
- Se alinearon `AGENTS.md` y `PROJECT_STATE.md` con la identidad corporativa de 3A Software Solutions y se anotó que la interfaz actual con tarjetas de proyecto aún debe alinearse en una tarea posterior; no se modificó la interfaz.
- Se revisaron referencias de portafolios de desarrolladores para la propuesta visual inicial, ahora subordinada a la identidad corporativa establecida en `BRAND_GUIDELINES.md`.
- Se reemplazó la página de bienvenida de Next.js por una portada responsive en español con secciones de presentación, proyectos, servicios, perfil y contacto; el contenido personal queda en marcadores editables en `src/content/portfolio.ts`.
- Se actualizaron los metadatos de la página y se verificó la compilación de producción con `npm run build`.
- Se confirmó con una captura que la vista previa de GoDaddy carga la página inicial de Next.js; queda verificar si el build desplegado incluye el cambio Webpack/PostCSS.
- Se documentó el flujo oficial de actualización de vista previa desde GitHub: actualizar la rama conectada y luego usar `Update Preview` en el panel de GoDaddy; el fix actual sigue solo en el workspace local.
- Se cambió el build a Webpack y Tailwind CSS v4 a PostCSS para evitar el error de permisos de Turbopack en GoDaddy; el build local terminó correctamente.
- Se eliminaron las fuentes remotas del scaffold para que el build no dependa de Google Fonts y se estableció español como idioma inicial del documento.
- Los cambios de compatibilidad están en el workspace local; aún deben llegar a la rama `main` sincronizada con GoDaddy.
- Se registró la sincronización inicial con GoDaddy desde `main`; primero falló la vista previa con HTTP 500 y luego cargó el scaffold, antes de actualizar la página local.
- Se verificó en la documentación oficial de GoDaddy que los secretos pueden agregarse o editarse después del wizard desde la configuración de la app; se gestionan por variante de vista previa y publicación.
- Se inicializó el scaffold de Next.js 16 con TypeScript, Tailwind CSS v4, ESLint, App Router, `src/` y alias `@/*`.
- Se instalaron las dependencias npm para el proyecto.
- Se agregó a `AGENTS.md` el requisito de actualizar el estado y los documentos pertinentes al terminar cada tarea.

## 2026-12-17

- Se creó la carpeta de proyecto `3asoluciones`.
- Se documentaron las reglas persistentes del proyecto en `AGENTS.md`.
- Se agregó este estado del proyecto con las decisiones de Next.js, GoDaddy Node.js Hosting, MySQL y región North America, además del bloqueo encontrado al descargar `create-next-app`.

