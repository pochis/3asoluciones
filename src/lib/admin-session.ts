import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { findAdminByEmail } from "@/features/admin/repository";
import { isDatabaseConfigured } from "@/lib/database";
import { verifyPassword } from "@/lib/passwords.mjs";

const cookieName = "3a_admin_session";
const sessionDurationSeconds = 60 * 60 * 8;

export function isAdminLoginConfigured() {
  return Boolean(
    isDatabaseConfigured() &&
      process.env.SESSION_SECRET &&
      process.env.SESSION_SECRET.length >= 32,
  );
}

function sign(payload: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("Falta configurar SESSION_SECRET.");
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function secureCompare(left: string, right: string) {
  const leftDigest = createHmac("sha256", "3A-admin-compare").update(left).digest();
  const rightDigest = createHmac("sha256", "3A-admin-compare").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export async function verifyAdminCredentials(email: string, password: string) {
  if (!isAdminLoginConfigured()) return false;
  let admin;
  try {
    admin = await findAdminByEmail(email);
  } catch {
    return false;
  }
  if (!admin || !secureCompare(email.trim().toLowerCase(), admin.email.toLowerCase())) return false;

  return verifyPassword(password, admin.password_hash);
}

export async function createAdminSession(email: string) {
  const expiresAt = Math.floor(Date.now() / 1000) + sessionDurationSeconds;
  const payload = Buffer.from(JSON.stringify({
    email: email.trim().toLowerCase(),
    expiresAt,
  })).toString("base64url");
  const value = `${payload}.${sign(payload)}`;
  const cookieStore = await cookies();

  cookieStore.set(cookieName, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: sessionDurationSeconds,
  });
}

export async function hasAdminSession() {
  if (!isAdminLoginConfigured()) return false;
  const value = (await cookies()).get(cookieName)?.value;
  if (!value) return false;

  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;

  const expected = sign(payload);
  if (!secureCompare(signature, expected)) return false;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email: string;
      expiresAt: number;
    };
    return (
      Boolean(await findAdminByEmail(session.email)) &&
      Number.isFinite(session.expiresAt) &&
      session.expiresAt > Math.floor(Date.now() / 1000)
    );
  } catch {
    return false;
  }
}

export async function requireAdminSession() {
  if (!(await hasAdminSession())) redirect("/admin/login");
}

export async function destroyAdminSession() {
  (await cookies()).delete(cookieName);
}
