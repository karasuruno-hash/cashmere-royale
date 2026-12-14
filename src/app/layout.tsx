import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/cinzel";
import "./globals.css";
import { site } from "@/config/site";
import { getDictionary } from "@/content";

const t = getDictionary(site.defaultLocale);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: "/", languages: { de: "/", en: "/en" } },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.brand.fullName,
    title: t.meta.title,
    description: t.meta.description,
    images: [{ url: "/images/og-cashmere-royale.jpg", width: 1200, height: 630, alt: site.brand.fullName }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og-cashmere-royale.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F4EFE7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.defaultLocale} suppressHydrationWarning>
      <head>
        {/* Enables the gentle scroll reveal only when JavaScript runs; shows everything if scripts fail. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__reveal){document.querySelectorAll('[data-reveal],[data-stage]').forEach(function(e){e.classList.add('is-in')})}},2500)",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
