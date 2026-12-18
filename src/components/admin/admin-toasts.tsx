"use client";

import { useEffect, useRef } from "react";
import { Toaster, toast } from "sonner";

export function AdminToaster() {
  return <Toaster position="bottom-left" richColors closeButton duration={3000} />;
}

export function AdminActionToast({
  message,
  variant = "success",
  clearParams,
  eventId,
}: {
  message?: string;
  variant?: "success" | "error";
  clearParams: string[];
  eventId?: string;
}) {
  const clearParamsKey = clearParams.join(",");
  const handledEvent = useRef("");

  useEffect(() => {
    if (!message) return;

    const url = new URL(window.location.href);
    [...clearParamsKey.split(","), "toastId"].filter(Boolean).forEach((param) => url.searchParams.delete(param));
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);

    if (!eventId || handledEvent.current === eventId) return;

    handledEvent.current = eventId;
    try {
      const storageKey = `admin-toast:${eventId}`;
      if (window.sessionStorage.getItem(storageKey)) return;
      window.sessionStorage.setItem(storageKey, "shown");
    } catch {
      // The ref still prevents duplicate effects if session storage is unavailable.
    }

    if (variant === "error") toast.error(message, { duration: 3000 });
    else toast.success(message, { duration: 3000 });
  }, [clearParamsKey, eventId, message, variant]);

  return null;
}
