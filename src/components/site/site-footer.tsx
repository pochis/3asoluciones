import Image from "next/image";
import { brand, type SiteContent } from "@/content/site-content";

export function SiteFooter({ content }: { content: SiteContent }) {
  const legalLinks = [
    { label: "Política de privacidad", href: content.legal.privacyUrl },
    { label: "Términos y condiciones", href: content.legal.termsUrl },
  ].filter((item) => item.href);

  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] lg:px-12">
        <div>
          <a href="#inicio" className="inline-flex items-center gap-3 text-base font-semibold">
            <span className="grid size-10 place-items-center overflow-hidden rounded-full border border-[#d7ff5f]/50 bg-[#0b0b0b]">
              <Image src="/brand/3a-logo-lime-glow.png" alt="" aria-hidden="true" width={36} height={21} className="h-auto w-9" />
            </span>
            {brand.name}
          </a>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/60">
            {brand.slogan} Desarrollo de soluciones digitales para empresas que buscan innovar y crecer.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-sm text-white/65 md:items-end">
          <nav aria-label="Navegación del pie de página" className="flex flex-wrap gap-x-5 gap-y-3">
            <a href="#inicio" className="hover:text-white">Inicio</a>
            <a href="#nosotros" className="hover:text-white">Nosotros</a>
            <a href="#servicios" className="hover:text-white">Servicios</a>
            <a href="#portafolio" className="hover:text-white">Portafolio</a>
            <a href="#vision" className="hover:text-white">Visión</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
          </nav>
          {legalLinks.length > 0 && (
            <nav aria-label="Información legal" className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end">
              {legalLinks.map((item) => (
                <a key={item.label} href={item.href} className="hover:text-white">{item.label}</a>
              ))}
            </nav>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-white/45 sm:flex-row sm:justify-between sm:px-8 lg:px-12">
          <span>© {new Date().getFullYear()} {brand.name}</span>
          <span>{brand.slogan}</span>
        </div>
      </div>
    </footer>
  );
}
