import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3A Software Solutions | Desarrollo de Software y Soluciones Digitales",
  description:
    "Desarrollamos páginas web, software a medida, aplicaciones móviles, e-commerce y soluciones de inteligencia artificial para empresas y emprendedores.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
