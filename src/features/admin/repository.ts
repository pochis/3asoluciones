import type { RowDataPacket } from "mysql2";
import { getDatabase } from "@/lib/database";

interface AdminUserRow extends RowDataPacket {
  email: string;
  password_hash: string;
}

export async function findAdminByEmail(email: string) {
  const [rows] = await getDatabase().execute<AdminUserRow[]>(
    "SELECT email, password_hash FROM admin_users WHERE id = 1 AND email = ? LIMIT 1",
    [email.trim().toLowerCase()],
  );
  return rows[0] ?? null;
}
