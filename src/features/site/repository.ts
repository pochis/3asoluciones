import { defaultSiteContent, siteContentSchema, type SiteContent } from "@/content/site-content";
import { getDatabase, isDatabaseConfigured } from "@/lib/database";
import type { RowDataPacket } from "mysql2";

interface SiteContentRow extends RowDataPacket {
  payload: unknown;
  contact_email: string | null;
}

export async function getSiteContent(): Promise<SiteContent> {
  if (!isDatabaseConfigured()) return defaultSiteContent;

  const [rows] = await getDatabase().query<SiteContentRow[]>(
    `SELECT
       (SELECT payload FROM site_content WHERE id = 1 LIMIT 1) AS payload,
       (SELECT setting_value FROM site_settings WHERE setting_key = 'contact_email' LIMIT 1) AS contact_email`,
  );
  const row = rows[0];
  if (!row) return defaultSiteContent;

  const decoded = row.payload
    ? typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload
    : defaultSiteContent;
  const result = siteContentSchema.safeParse(decoded);
  const content = result.success ? result.data : defaultSiteContent;
  return row.contact_email
    ? { ...content, contact: { ...content.contact, email: String(row.contact_email) } }
    : content;
}

export async function saveSiteContent(content: SiteContent) {
  const connection = await getDatabase().getConnection();
  try {
    await connection.beginTransaction();
    await connection.execute(
      `INSERT INTO site_content (id, payload) VALUES (1, ?)
       ON DUPLICATE KEY UPDATE payload = VALUES(payload)`,
      [JSON.stringify(content)],
    );
    await connection.execute(
      `INSERT INTO site_settings (setting_key, setting_value) VALUES ('contact_email', ?)
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      [content.contact.email],
    );
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

