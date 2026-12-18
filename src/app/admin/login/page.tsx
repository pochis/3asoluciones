import Link from "next/link";
import { loginAction } from "@/features/admin/auth-actions";
import { isAdminLoginConfigured } from "@/lib/admin-session";
import { isDatabaseConfigured } from "@/lib/database";
import { AdminActionToast, AdminToaster } from "@/components/admin/admin-toasts";

type LoginPageProps = {
  searchParams: Promise<{ error?: string; notice?: string; toastId?: string }>;
};

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const { error, notice, toastId } = await searchParams;
  const loginConfigured = isAdminLoginConfigured();

  return (
    <main className="grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-7 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.35)] sm:p-9">
        <AdminActionToast message={notice === "logged-out" ? "Sesión cerrada correctamente." : ""} eventId={toastId} clearParams={["notice"]} />
        <AdminToaster />
        <Link href="/" className="inline-flex items-center gap-3 text-sm font-semibold">
          <span className="grid size-10 place-items-center rounded-full bg-[#111111] text-xs text-[#d7ff5f]">3A</span>
          3Asoluciones
        </Link>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-[#777777]">Administración</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.06em]">Ingresar al sitio</h1>
        <p className="mt-3 text-sm leading-6 text-[#666666]">Accede al panel privado para editar el contenido y revisar solicitudes.</p>

        {!loginConfigured ? (
          <div className="mt-7 rounded-2xl border border-[#e7d7a7] bg-[#fff9e9] p-4 text-sm leading-6 text-[#5d4e28]">
            <p className="font-semibold">Falta configurar la conexión o la sesión.</p>
            <p className="mt-2">{isDatabaseConfigured() ? "Configura SESSION_SECRET (mínimo 32 caracteres) y ejecuta las migraciones y el seed inicial." : "Completa DB_HOST, DB_PORT, DB_NAME, DB_USER y DB_PASSWORD en .env.local."}</p>
          </div>
        ) : (
          <form action={loginAction} className="mt-7 grid gap-5">
            <label className="grid gap-2 text-sm font-medium">
              Correo de administrador
              <input name="email" type="email" autoComplete="username" required className="min-h-12 rounded-xl border border-black/15 px-4 outline-none focus:border-black focus:ring-2 focus:ring-[#d7ff5f]" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Contraseña
              <input name="password" type="password" autoComplete="current-password" required className="min-h-12 rounded-xl border border-black/15 px-4 outline-none focus:border-black focus:ring-2 focus:ring-[#d7ff5f]" />
            </label>
            {error === "invalid" && <p role="alert" className="text-sm text-red-700">El correo o la contraseña no son correctos.</p>}
            {error === "setup" && <p role="alert" className="text-sm text-red-700">Configura las credenciales de administrador en GoDaddy.</p>}
            <button className="min-h-12 rounded-full bg-[#111111] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#333333]">Entrar al panel</button>
          </form>
        )}

        <Link href="/" className="mt-7 inline-flex text-sm text-[#666666] underline underline-offset-4">Volver al sitio</Link>
      </div>
    </main>
  );
}
