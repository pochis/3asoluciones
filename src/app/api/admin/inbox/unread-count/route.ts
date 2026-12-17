import { getContactMessageStats } from "@/features/contact/repository";
import { hasAdminSession } from "@/lib/admin-session";

const noStoreHeaders = { "Cache-Control": "no-store, max-age=0" };

export async function GET() {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "No autorizado" }, { status: 401, headers: noStoreHeaders });
  }

  try {
    const { unread } = await getContactMessageStats();
    return Response.json({ unread }, { headers: noStoreHeaders });
  } catch {
    return Response.json({ error: "No se pudo consultar la bandeja" }, { status: 503, headers: noStoreHeaders });
  }
}
