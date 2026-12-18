import Link from "next/link";
import { getContactMessagesPage } from "@/features/contact/repository";
import { isDatabaseConfigured } from "@/lib/database";
import { InboxTable } from "@/components/admin/inbox-table";
import { AdminActionToast } from "@/components/admin/admin-toasts";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function one(value: string | string[] | undefined) {
  return typeof value === "string" ? value : "";
}

export default async function InboxPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const notice = one(params.notice);
  const actionError = one(params.error);
  const eventId = one(params.toastId);
  const toastMessage = notice === "message-read"
    ? "Solicitud marcada como leída."
    : actionError === "message"
      ? "No se pudo actualizar la solicitud."
      : "";
  const statusValue = one(params.status);
  const sortValue = one(params.sort);
  const directionValue = one(params.direction);
  const filters = {
    status: (statusValue === "new" || statusValue === "read" ? statusValue : "all") as "all" | "new" | "read",
    query: one(params.q).trim().slice(0, 120),
    sort: (sortValue === "name" || sortValue === "service" || sortValue === "status" ? sortValue : "createdAt") as "createdAt" | "name" | "service" | "status",
    direction: (directionValue === "asc" ? "asc" : "desc") as "asc" | "desc",
  };
  const requestedPage = Number(one(params.page) || "1");
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const result = isDatabaseConfigured()
    ? await getContactMessagesPage(page, 10, filters)
    : { messages: [], total: 0, unread: 0, page: 1, pageSize: 10, totalPages: 0 };
  const start = result.total === 0 ? 0 : (result.page - 1) * result.pageSize + 1;
  const end = Math.min(result.page * result.pageSize, result.total);
  const dateFormatter = new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Bogota",
  });

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
      <AdminActionToast message={toastMessage} variant={actionError ? "error" : "success"} eventId={eventId} clearParams={["notice", "error"]} />
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <Link href="/admin" className="text-sm text-[#666666] underline underline-offset-4">← Volver al panel</Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#777777]">Administración</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.065em] sm:text-5xl">Solicitudes</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#666666]">Busca, filtra y ordena los mensajes recibidos. Abre una fila para leer el mensaje completo.</p>
        </div>
        <div className="rounded-2xl border border-black/10 bg-white px-5 py-4 text-sm">
          <p className="text-[#666666]">Sin leer en este filtro</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{result.unread}</p>
        </div>
      </div>

      {!isDatabaseConfigured() ? (
        <div role="status" className="mt-8 rounded-2xl border border-[#e7d7a7] bg-[#fff9e9] p-5 text-sm leading-6 text-[#5d4e28]">
          Configura DB_HOST, DB_PORT, DB_NAME, DB_USER y DB_PASSWORD en .env.local para cargar las solicitudes.
        </div>
      ) : (
        <InboxTable
          key={`${filters.status}:${filters.query}:${filters.sort}:${filters.direction}:${result.page}`}
          messages={result.messages.map((message) => ({
            ...message,
            createdAt: message.createdAt.toISOString(),
            createdAtLabel: dateFormatter.format(message.createdAt),
          }))}
          filters={filters}
          page={result.page}
          pageSize={result.pageSize}
          total={result.total}
          totalPages={result.totalPages}
          start={start}
          end={end}
        />
      )}
    </main>
  );
}
