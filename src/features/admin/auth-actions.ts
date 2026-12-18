"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import {
  createAdminSession,
  destroyAdminSession,
  isAdminLoginConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-session";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!isAdminLoginConfigured()) redirect("/admin/login?error=setup");
  if (!(await verifyAdminCredentials(email, password))) redirect("/admin/login?error=invalid");

  await createAdminSession(email);
  redirect(`/admin?notice=logged-in&toastId=${randomUUID()}`);
}

export async function logoutAction() {
  await destroyAdminSession();
  redirect(`/admin/login?notice=logged-out&toastId=${randomUUID()}`);
}
