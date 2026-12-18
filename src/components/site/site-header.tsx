import Image from "next/image";
import { brand } from "@/content/site-content";

const navigation = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#vision", label: "Visión" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-[#111111] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 px-5 py-5 sm:px-8 lg:px-12">
        <a href="#inicio" className="flex min-w-0 items-center gap-3" aria-label={`${brand.name}, inicio`}>
          <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-[#d7ff5f]/50 bg-[#0b0b0b]">
            <Image src="/brand/3a-logo-lime-glow.png" alt="" aria-hidden="true" width={36} height={21} className="h-auto w-9" />
          </span>
          <span className="truncate text-sm font-semibold tracking-tight">{brand.name}</span>
        </a>

        <nav aria-label="Navegación principal" className="order-3 flex w-full gap-5 overflow-x-auto pt-3 text-sm text-white/65 sm:gap-7 md:order-none md:w-auto md:pt-0">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="whitespace-nowrap transition-colors hover:text-white motion-reduce:transition-none">
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d7ff5f] px-4 py-2.5 text-sm font-semibold text-[#111111] transition-transform hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none">
          Hablemos <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
