"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  rowExpandingFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import type { ContactMessageFilters } from "@/features/contact/repository";
import { markMessageReadAction } from "@/features/admin/inbox-actions";

type InboxMessage = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  details: string;
  status: "new" | "read";
  createdAt: string;
  createdAtLabel: string;
};

const features = tableFeatures({ rowExpandingFeature, rowSortingFeature });
const columns: Array<ColumnDef<typeof features, InboxMessage>> = [
  {
    accessorKey: "name",
    header: "Remitente",
    cell: (context) => <span className="font-semibold text-[#222222]">{context.row.original.name}</span>,
  },
  { accessorKey: "service", header: "Servicio" },
  {
    accessorKey: "createdAt",
    header: "Recibida",
    cell: (context) => context.row.original.createdAtLabel,
  },
  {
    accessorKey: "status",
    header: "Estado",
    cell: (context) => context.getValue() === "new"
      ? <span className="inline-flex items-center gap-2 rounded-full bg-[#fff2d8] px-2.5 py-1 text-xs font-semibold text-[#8b5200]"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#db8500]" />Sin leer</span>
      : <span className="rounded-full bg-[#f1f1f1] px-2.5 py-1 text-xs font-medium text-[#666666]">Leída</span>,
  },
];

function queryString(values: Record<string, string | number | undefined>, current: URLSearchParams) {
  const next = new URLSearchParams(current);
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === "" || value === 1 && key === "page") next.delete(key);
    else next.set(key, String(value));
  }
  return next.toString();
}

export function InboxTable({
  messages,
  filters,
  page,
  pageSize,
  total,
  totalPages,
  start,
  end,
}: {
  messages: InboxMessage[];
  filters: ContactMessageFilters;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  start: number;
  end: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sorting, setSorting] = useState<SortingState>([{ id: filters.sort, desc: filters.direction === "desc" }]);
  const table = useTable({
    features,
    columns,
    data: messages,
    getRowId: (row) => String(row.id),
    getRowCanExpand: () => true,
    manualSorting: true,
    enableSortingRemoval: false,
    state: { sorting },
    onSortingChange: (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      setSorting(next);
      const active = next[0];
      const search = queryString({ sort: active?.id ?? "createdAt", direction: active?.desc ? "desc" : "asc", page: 1 }, new URLSearchParams(window.location.search));
      router.push(`${pathname}${search ? `?${search}` : ""}`);
    },
  });
  const formatPageHref = (target: number) => {
    const search = queryString({ page: target }, new URLSearchParams(window.location.search));
    return `${pathname}${search ? `?${search}` : ""}`;
  };

  return (
    <section aria-label="Bandeja de solicitudes" className="mt-8 overflow-hidden rounded-3xl border border-black/10 bg-white">
      <form method="get" className="grid gap-3 border-b border-black/10 p-4 sm:grid-cols-[minmax(16rem,1fr)_13rem_auto] sm:p-5">
        <label className="grid gap-1.5 text-xs font-semibold text-[#555555]">
          Buscar en los mensajes
          <input name="q" type="search" maxLength={120} defaultValue={filters.query} placeholder="Nombre, correo, empresa o mensaje" className="min-h-11 rounded-xl border border-black/15 px-3 text-sm font-normal text-[#222222] outline-none placeholder:text-[#888888] focus-visible:ring-2 focus-visible:ring-[#111111]" />
        </label>
        <label className="grid gap-1.5 text-xs font-semibold text-[#555555]">
          Estado
          <select name="status" defaultValue={filters.status} className="min-h-11 rounded-xl border border-black/15 bg-white px-3 text-sm font-normal text-[#222222] outline-none focus-visible:ring-2 focus-visible:ring-[#111111]">
            <option value="all">Todas las solicitudes</option>
            <option value="new">Sin leer</option>
            <option value="read">Leídas</option>
          </select>
        </label>
        <button className="min-h-11 self-end rounded-xl bg-[#111111] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7ff5f]">Aplicar filtros</button>
        <input type="hidden" name="sort" value={filters.sort} />
        <input type="hidden" name="direction" value={filters.direction} />
      </form>

      {messages.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <h2 className="text-lg font-semibold">{total === 0 && (filters.query || filters.status !== "all") ? "No encontramos solicitudes con esos filtros" : "Aún no hay solicitudes"}</h2>
          <p className="mt-2 text-sm text-[#666666]">{total === 0 && (filters.query || filters.status !== "all") ? "Prueba con otro término o cambia el estado." : "Los mensajes que lleguen desde el formulario aparecerán aquí."}</p>
          {(filters.query || filters.status !== "all") && <Link href="/admin/solicitudes" className="mt-4 inline-flex text-sm font-semibold underline underline-offset-4">Limpiar filtros</Link>}
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <caption className="sr-only">Solicitudes recibidas. Ordena con los encabezados y expande una fila para leer su mensaje completo.</caption>
              <thead className="bg-[#f7f7f5] text-xs uppercase tracking-wide text-[#666666]">
                {table.getHeaderGroups().map((group) => <tr key={group.id}>
                  {group.headers.map((header) => {
                    const sorted = header.column.getIsSorted();
                    const label = typeof header.column.columnDef.header === "string" ? header.column.columnDef.header : header.id;
                    return <th key={header.id} aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none"} scope="col" className="px-5 py-4 font-semibold">
                      <button type="button" onClick={header.column.getToggleSortingHandler()} className="inline-flex min-h-8 items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]">
                        {label}<span aria-hidden="true">{sorted === "asc" ? "↑" : sorted === "desc" ? "↓" : "↕"}</span>
                      </button>
                    </th>;
                  })}
                  <th scope="col" className="px-5 py-4 font-semibold">Mensaje</th>
                </tr>)}
              </thead>
              <tbody className="divide-y divide-black/5">
                {table.getRowModel().rows.map((row) => <Fragment key={row.id}>
                  <tr id={`solicitud-${row.original.id}`} className={row.original.status === "new" ? "bg-[#fffdf7]" : ""}>
                    {row.getAllCells().map((cell) => <td key={cell.id} className="px-5 py-4 align-middle">
                      <table.FlexRender cell={cell} />
                      {cell.column.id === "name" && <div className="mt-1 text-xs text-[#666666]"><a className="underline decoration-black/20 underline-offset-2 hover:decoration-black" href={`mailto:${row.original.email}`}>{row.original.email}</a>{row.original.company && <span> · {row.original.company}</span>}</div>}
                    </td>)}
                    <td className="px-5 py-4">
                      <button type="button" aria-expanded={row.getIsExpanded()} aria-controls={`mensaje-${row.id}`} onClick={row.getToggleExpandedHandler()} className="min-h-10 rounded-lg px-3 font-semibold underline decoration-black/25 underline-offset-4 hover:decoration-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]">
                        {row.getIsExpanded() ? "Cerrar mensaje" : "Leer mensaje"}
                      </button>
                    </td>
                  </tr>
                  {row.getIsExpanded() && <tr key={`${row.id}-details`} id={`mensaje-${row.id}`}>
                    <td colSpan={5} className="bg-[#f8f8f6] px-5 py-5 sm:px-8">
                      <div className="mx-auto max-w-4xl">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#666666]">Mensaje de {row.original.name}</p>
                        <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-[#333333]">{row.original.details}</p>
                        {row.original.status === "new" && <form action={markMessageReadAction} className="mt-5">
                          <input type="hidden" name="id" value={row.original.id} />
                          <input type="hidden" name="page" value={page} />
                          <input type="hidden" name="q" value={filters.query} />
                          <input type="hidden" name="status" value={filters.status} />
                          <input type="hidden" name="sort" value={filters.sort} />
                          <input type="hidden" name="direction" value={filters.direction} />
                          <button className="min-h-10 rounded-xl border border-black/15 bg-white px-4 text-sm font-semibold hover:border-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]">Marcar como leída</button>
                        </form>}
                      </div>
                    </td>
                  </tr>}
                </Fragment>) }
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-black/10 px-4 py-4 text-sm sm:flex-row sm:items-center sm:px-5">
            <p aria-live="polite" className="text-[#666666]">Mostrando {start}–{end} de {total} solicitudes · {pageSize} por página</p>
            {totalPages > 1 && <nav aria-label="Paginación de solicitudes" className="flex items-center gap-2">
              <Link aria-disabled={page <= 1} tabIndex={page <= 1 ? -1 : undefined} href={formatPageHref(Math.max(1, page - 1))} className={`rounded-lg border px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${page <= 1 ? "pointer-events-none border-black/5 text-[#999999]" : "border-black/15 hover:border-black"}`}>Anterior</Link>
              <span aria-current="page" className="px-2 text-[#555555]">Página {page} de {totalPages}</span>
              <Link aria-disabled={page >= totalPages} tabIndex={page >= totalPages ? -1 : undefined} href={formatPageHref(Math.min(totalPages, page + 1))} className={`rounded-lg border px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${page >= totalPages ? "pointer-events-none border-black/5 text-[#999999]" : "border-black/15 hover:border-black"}`}>Siguiente</Link>
            </nav>}
          </div>
        </>
      )}
    </section>
  );
}
