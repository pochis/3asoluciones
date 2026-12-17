"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createContactMessage } from "@/features/contact/repository";
import { getSiteContent } from "@/features/site/repository";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre.").max(120),
  email: z.email("Escribe un correo válido.").max(254),
  company: z.string().trim().max(160),
  service: z.string().trim().min(1, "Selecciona un servicio.").max(120),
  details: z.string().trim().min(12, "Cuéntanos un poco más sobre tu proyecto.").max(4000),
  website: z.string().max(240),
});

export type ContactFormState = {
  status: "idle" | "error" | "success";
  message: string;
};

const contactSuccessMessage = "¡Gracias por contactar a 3A Software Solutions!\n\nHemos recibido tu solicitud y nos pondremos en contacto contigo lo antes posible para conocer más sobre tu proyecto y ayudarte a encontrar la mejor solución.";

export async function submitContactAction(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    service: String(formData.get("service") ?? ""),
    details: String(formData.get("details") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  if (raw.website) return { status: "success", message: contactSuccessMessage };

  const result = contactSchema.safeParse(raw);
  if (!result.success) {
    return { status: "error", message: result.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }

  let currentContent;
  try {
    currentContent = await getSiteContent();
  } catch {
    return { status: "error", message: "No pudimos recibir tu solicitud en este momento. Inténtalo más tarde." };
  }
  const serviceAllowed = currentContent.services.some((service) => service.active && service.title === result.data.service);
  if (!serviceAllowed) return { status: "error", message: "Selecciona uno de los servicios disponibles." };

  try {
    await createContactMessage(result.data);
  } catch {
    return {
      status: "error",
      message: "No pudimos recibir tu solicitud en este momento. Inténtalo más tarde.",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/solicitudes");
  return { status: "success", message: contactSuccessMessage };
}
