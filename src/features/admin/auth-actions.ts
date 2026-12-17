"use server";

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
  redirect("/admin");
}

export async function logoutAction() {
  await destroyAdminSession();
  redirect("/admin/login");
}
