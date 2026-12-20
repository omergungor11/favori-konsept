import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const title = "ORSA · Instinct, in Its Rarest Form";
const description =
  "Maison Orsa. Sculptural high jewellery in gold, rubies and diamonds. Discover the collection and explore a private viewing.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "ORSA",
  manifest: "/manifest.webmanifest",
  icons: { icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }, { url: "/icons/icon-192.png", sizes: "192x192" }], apple: "/icons/icon-192.png" },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ORSA",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#20060e",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/index-D_zTTBaG.css" />
        <link
          rel="preload"
          href="/fonts/bodoni-moda-latin-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/space-grotesk-latin-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <style>{`html, body { margin: 0; background: #20060e; color: #f5e9d6; } html:not(.styles-ready) body { visibility: hidden; }`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
