import { defaultSiteContent } from "@/content/site-content";
import Link from "next/link";
import { getContactMessageStats } from "@/features/contact/repository";
import { getSiteContent } from "@/features/site/repository";
import { isDatabaseConfigured } from "@/lib/database";
import { ContentEditor } from "@/components/admin/content-editor";

type AdminPageProps = {
  searchParams: Promise<{ saved?: string; error?: string; image?: string }>;
};

const imageMessages: Record<string, string> = {
  saved: "La imagen principal se guardó.",
  removed: "Se quitó la imagen principal.",
  missing: "Selecciona una imagen antes de guardar.",
  large: "La imagen supera el límite de 5 MB.",
  type: "Usa una imagen JPG, PNG o WebP válida.",
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const params = await searchParams;
  let content = defaultSiteContent;
  let unreadCount = 0;
  let databaseError = "";

  try {
    const [storedContent, messageStats] = await Promise.all([getSiteContent(), getContactMessageStats()]);
    content = storedContent;
    unreadCount = messageStats.unread;
  } catch {
    databaseError = isDatabaseConfigured()
      ? "No fue posible conectar con MySQL. Revisa DB_HOST, DB_PORT, DB_NAME, DB_USER y DB_PASSWORD en .env.local."
      : "MySQL todavía no está configurado. Agrega los datos de conexión en .env.local.";
  }

  const storageReady = isDatabaseConfigured() && !databaseError;

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#777777]">Área privada</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.065em] sm:text-5xl">Administra tu sitio.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#666666]">Edita el contenido aprobado, actualiza la imagen principal y consulta las solicitudes recibidas.</p>
        </div>
        <a href="/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-[#d7ff5f] px-5 py-2.5 text-sm font-semibold sm:self-auto">Abrir sitio ↗</a>
      </div>

      {!isDatabaseConfigured() && (
        <div role="status" className="mt-8 rounded-2xl border border-[#e7d7a7] bg-[#fff9e9] p-5 text-sm leading-6 text-[#5d4e28]">
          <p className="font-semibold">Configura la conexión a MySQL para activar el panel.</p>
          <p className="mt-2">Completa los valores de conexión a tu MySQL/MariaDB local en `.env.local`. La aplicación creará las tablas al conectar.</p>
        </div>
      )}
      {databaseError && (
        <div role="alert" className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm leading-6 text-red-800">
          <p className="font-semibold">No se pudo abrir la base de datos.</p>
          <p className="mt-2">{databaseError}</p>
        </div>
      )}
      {params.saved === "1" && <p role="status" className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">El contenido del sitio quedó guardado.</p>}
      {params.error === "validation" && <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">Revisa los campos marcados y vuelve a guardar.</p>}
      {params.image && <p role="status" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#333333]">{imageMessages[params.image] ?? "No se pudo actualizar la imagen."}</p>}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link href="#contenido" className="rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-black/40">
          <p className="text-xs uppercase tracking-[0.15em] text-[#777777]">Contenido</p>
          <p className="mt-2 text-2xl font-semibold tracking-[-0.04em]">Editar secciones</p>
        </Link>
        <Link href="#servicios" className="rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-black/40">
          <p className="text-xs uppercase tracking-[0.15em] text-[#777777]">Servicios</p>
          <p className="mt-2 text-2xl font-semibold tracking-[-0.04em]">{content.services.filter((service) => service.active).length} visibles</p>
        </Link>
        <Link href="/admin/solicitudes" className="rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-black/40">
          <p className="text-xs uppercase tracking-[0.15em] text-[#777777]">Solicitudes</p>
          <p className="mt-2 text-2xl font-semibold tracking-[-0.04em]">{storageReady ? `${unreadCount} sin leer` : "MySQL pendiente"}</p>
          <span className="mt-2 inline-flex text-sm font-medium underline underline-offset-4">Abrir bandeja</span>
        </Link>
      </div>

      {storageReady ? (
        <div className="mt-8 grid min-w-0 gap-6">
          <ContentEditor content={content} />
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-black/20 bg-white p-8">
          <h2 className="text-xl font-semibold">Panel listo para configurar</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#666666]">Configura la conexión MySQL local para editar el contenido y consultar las solicitudes. Las tablas se crearán al conectar.</p>
        </div>
      )}
    </main>
  );
}
