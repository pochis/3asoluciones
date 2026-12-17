import type { RowDataPacket } from "mysql2";
import { getDatabase } from "@/lib/database";

interface ContactMessageRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  details: string;
  status: "new" | "read";
  created_at: Date;
}

interface ContactMessageCountRow extends RowDataPacket {
  total: number;
  unread: number;
}

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  details: string;
  status: "new" | "read";
  createdAt: Date;
};

export type ContactMessageFilters = {
  status: "all" | "new" | "read";
  query: string;
  sort: "createdAt" | "name" | "service" | "status";
  direction: "asc" | "desc";
};

export async function createContactMessage(message: {
  name: string;
  email: string;
  company: string;
  service: string;
  details: string;
}) {
  await getDatabase().execute(
    `INSERT INTO contact_messages (name, email, company, service, details)
     VALUES (?, ?, ?, ?, ?)`,
    [message.name, message.email, message.company || null, message.service, message.details],
  );
}

export async function getContactMessageStats() {
  const [rows] = await getDatabase().query<ContactMessageCountRow[]>(
    `SELECT COUNT(*) AS total, COUNT(CASE WHEN status = 'new' THEN 1 END) AS unread
     FROM contact_messages`,
  );
  return {
    total: Number(rows[0]?.total ?? 0),
    unread: Number(rows[0]?.unread ?? 0),
  };
}

export async function getContactMessagesPage(page: number, pageSize = 10, filters: ContactMessageFilters = {
  status: "all",
  query: "",
  sort: "createdAt",
  direction: "desc",
}) {
  const conditions: string[] = [];
  const values: Array<string | number> = [];
  if (filters.status !== "all") {
    conditions.push("status = ?");
    values.push(filters.status);
  }
  if (filters.query) {
    conditions.push("(name LIKE ? OR email LIKE ? OR company LIKE ? OR service LIKE ? OR details LIKE ?)");
    const search = `%${filters.query}%`;
    values.push(search, search, search, search, search);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [countRows] = await getDatabase().execute<ContactMessageCountRow[]>(
    `SELECT COUNT(*) AS total, COUNT(CASE WHEN status = 'new' THEN 1 END) AS unread
     FROM contact_messages ${where}`,
    values,
  );
  const total = Number(countRows[0]?.total ?? 0);
  const unread = Number(countRows[0]?.unread ?? 0);
  const totalPages = Math.ceil(total / pageSize);
  const currentPage = totalPages === 0 ? 1 : Math.min(Math.max(1, page), totalPages);
  const offset = (currentPage - 1) * pageSize;
  const sortColumns = {
    createdAt: "created_at",
    name: "name",
    service: "service",
    status: "status",
  } as const;
  const sortColumn = sortColumns[filters.sort];
  const direction = filters.direction === "asc" ? "ASC" : "DESC";

  const [rows] = await getDatabase().execute<ContactMessageRow[]>(
    `SELECT id, name, email, company, service, details, status, created_at
     FROM contact_messages ${where} ORDER BY ${sortColumn} ${direction}, id DESC LIMIT ? OFFSET ?`,
    [...values, pageSize, offset],
  );

  return {
    messages: rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      company: row.company,
      service: row.service,
      details: row.details,
      status: row.status,
      createdAt: row.created_at,
    })),
    total,
    unread,
    page: currentPage,
    pageSize,
    totalPages,
  };
}

export async function markContactMessageRead(id: number) {
  await getDatabase().execute(
    "UPDATE contact_messages SET status = 'read' WHERE id = ?",
    [id],
  );
}
