"use client";

import { useActionState } from "react";
import { submitContactAction, type ContactFormState } from "@/features/contact/actions";

const initialState: ContactFormState = { status: "idle", message: "" };

export function ContactForm({ services }: { services: string[] }) {
  const [state, action, pending] = useActionState(submitContactAction, initialState);

  return (
    <form action={action} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Nombre
          <input name="name" autoComplete="name" required maxLength={120} className="min-h-12 rounded-xl border border-[#111111]/15 bg-white px-4 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#d7ff5f]" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Correo electrónico
          <input name="email" type="email" autoComplete="email" required maxLength={254} className="min-h-12 rounded-xl border border-[#111111]/15 bg-white px-4 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#d7ff5f]" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Empresa <span className="font-normal text-[#777777]">(opcional)</span>
          <input name="company" autoComplete="organization" maxLength={160} className="min-h-12 rounded-xl border border-[#111111]/15 bg-white px-4 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#d7ff5f]" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Servicio de interés
          <select name="service" required defaultValue="" className="min-h-12 rounded-xl border border-[#111111]/15 bg-white px-4 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#d7ff5f]">
            <option value="" disabled>Selecciona un servicio</option>
            {services.map((service) => <option key={service} value={service}>{service}</option>)}
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Descripción del proyecto
        <textarea name="details" required minLength={12} maxLength={4000} rows={5} className="resize-y rounded-xl border border-[#111111]/15 bg-white px-4 py-3 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#d7ff5f]" />
      </label>
      <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        Sitio web
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#333333] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none">
          {pending ? "Enviando…" : "Enviar solicitud"}
          {!pending && <span aria-hidden="true">↗</span>}
        </button>
        {state.message && <div role="status" aria-live="polite" aria-atomic="true" className={`max-w-2xl space-y-2 text-sm leading-6 ${state.status === "error" ? "text-red-700" : state.status === "success" ? "text-green-800" : "text-[#777777]"}`}>
          {state.message.split("\n\n").map((paragraph, index) => <p key={`${state.status}-${index}`} className={state.status === "success" && index === 0 ? "font-semibold" : ""}>{paragraph}</p>)}
        </div>}
      </div>
    </form>
  );
}
