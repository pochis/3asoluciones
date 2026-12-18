import type { Metadata } from "next";
import { headers } from "next/headers";
import "@fontsource-variable/manrope";
import "./globals.css";

const siteTitle = "3ASOLUCIONES | Ideas que evolucionan. Tecnología que transforma.";
const siteDescription =
  "Desarrollamos páginas web, software a medida, aplicaciones móviles, e-commerce y soluciones de inteligencia artificial para empresas y emprendedores.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const forwardedHost = requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || requestHeaders.get("host");
  const forwardedProtocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProtocol || (host?.startsWith("localhost") || host?.startsWith("127.0.0.1") ? "http" : "https");
  const metadataBase = configuredUrl
    ? new URL(configuredUrl)
    : host
      ? new URL(`${protocol}://${host}`)
      : undefined;

  return {
    metadataBase,
    title: siteTitle,
    description: siteDescription,
    openGraph: {
      type: "website",
      locale: "es_CO",
      siteName: "3ASOLUCIONES",
      title: siteTitle,
      description: siteDescription,
      images: [
        {
          url: "/brand/3a-logo-lime-glow.png",
          width: 706,
          height: 414,
          alt: "Símbolo de 3ASOLUCIONES en verde lima sobre fondo oscuro",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteDescription,
      images: ["/brand/3a-logo-lime-glow.png"],
    },
    icons: {
      icon: [
        { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icons/favicon-64x64.png", sizes: "64x64", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
  };
}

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
