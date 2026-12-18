import type { ReactNode } from "react";
import Link from "next/link";
import { InboxLink } from "@/components/admin/inbox-link";
import { AdminToaster } from "@/components/admin/admin-toasts";
import { logoutAction } from "@/features/admin/auth-actions";
import { getContactMessageStats } from "@/features/contact/repository";
import { requireAdminSession } from "@/lib/admin-session";

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  await requireAdminSession();
  const stats = await getContactMessageStats().catch(() => ({ total: 0, unread: 0 }));

  return (
    <div className="min-h-screen">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <a href="/admin" className="flex items-center gap-3 text-sm font-semibold">
            <span className="grid size-10 place-items-center rounded-full bg-[#111111] text-xs text-[#d7ff5f]">3A</span>
            <span>Panel de administración</span>
          </a>
          <nav aria-label="Navegación administrativa" className="flex flex-wrap items-center gap-1 text-sm">
            <Link href="/admin" className="rounded-full px-3 py-2 text-[#555555] hover:bg-[#f4f4f4]">Panel</Link>
            <InboxLink initialUnread={stats.unread} />
            <a href="/" target="_blank" rel="noreferrer" className="rounded-full px-4 py-2 text-[#555555] hover:bg-[#f4f4f4]">Ver sitio ↗</a>
            <form action={logoutAction}>
              <button className="rounded-full border border-black/15 px-4 py-2 font-medium hover:border-black">Cerrar sesión</button>
            </form>
          </nav>
        </div>
      </header>
      {children}
      <AdminToaster />
    </div>
  );
}
