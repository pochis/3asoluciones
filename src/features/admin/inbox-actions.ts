"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { markContactMessageRead } from "@/features/contact/repository";
import { requireAdminSession } from "@/lib/admin-session";

export async function markMessageReadAction(formData: FormData) {
  await requireAdminSession();
  const result = z.coerce.number().int().positive().safeParse(formData.get("id"));
  const page = z.coerce.number().int().positive().catch(1).parse(formData.get("page"));
  if (!result.success) redirect(`/admin/solicitudes?error=message&toastId=${randomUUID()}`);
  const query = z.string().trim().max(120).catch("").parse(formData.get("q"));
  const status = z.enum(["all", "new", "read"]).catch("all").parse(formData.get("status"));
  const sort = z.enum(["createdAt", "name", "service", "status"]).catch("createdAt").parse(formData.get("sort"));
  const direction = z.enum(["asc", "desc"]).catch("desc").parse(formData.get("direction"));
  await markContactMessageRead(result.data);
  revalidatePath("/admin");
  revalidatePath("/admin/solicitudes");
  const params = new URLSearchParams({ page: String(page), status, sort, direction });
  if (query) params.set("q", query);
  params.set("notice", "message-read");
  params.set("toastId", randomUUID());
  redirect(`/admin/solicitudes?${params.toString()}#solicitud-${result.data}`);
}
