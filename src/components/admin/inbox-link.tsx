"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function InboxLink({ initialUnread }: { initialUnread: number }) {
  const [unread, setUnread] = useState(initialUnread);
  const [announcement, setAnnouncement] = useState("");
  const previousUnread = useRef(initialUnread);
  const announcementTimer = useRef<number | null>(null);

  useEffect(() => {
    async function refreshUnreadCount() {
      try {
        const response = await fetch("/api/admin/inbox/unread-count", { cache: "no-store" });
        if (!response.ok) return;

        const data = await response.json() as { unread?: unknown };
        if (typeof data.unread !== "number" || !Number.isInteger(data.unread)) return;

        if (data.unread > previousUnread.current) {
          const newItems = data.unread - previousUnread.current;
          const itemLabel = newItems === 1 ? "nueva solicitud" : "nuevas solicitudes";
          setAnnouncement(`Llegó ${newItems} ${itemLabel}. Hay ${data.unread} sin leer.`);
          if (announcementTimer.current) window.clearTimeout(announcementTimer.current);
          announcementTimer.current = window.setTimeout(() => setAnnouncement(""), 8000);
        }

        previousUnread.current = data.unread;
        setUnread(data.unread);
      } catch {
        // Conserva el último conteo si hay un problema temporal de conexión.
      }
    }

    const interval = window.setInterval(() => void refreshUnreadCount(), 30_000);
    return () => {
      window.clearInterval(interval);
      if (announcementTimer.current) window.clearTimeout(announcementTimer.current);
    };
  }, []);

  const accessibleLabel = unread === 0
    ? "Bandeja de solicitudes, ninguna sin leer"
    : `Bandeja de solicitudes, ${unread} sin leer`;

  return (
    <>
      <Link
        href="/admin/solicitudes"
        aria-label={accessibleLabel}
        className="relative inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-[#333333] transition-colors hover:bg-[#f4f4f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </svg>
        <span>Bandeja</span>
        {unread > 0 && (
          <span aria-hidden="true" className="grid min-h-5 min-w-5 place-items-center rounded-full bg-[#c62a2a] px-1 text-[10px] font-bold leading-none text-white tabular-nums">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </Link>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>
    </>
  );
}
