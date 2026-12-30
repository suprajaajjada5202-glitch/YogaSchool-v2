import type { Metadata, Viewport } from "next";
import { GTM_LOADER } from "@/lib/gtm";
import { META_PIXEL_LOADER } from "@/lib/metaPixel";
import { LOGO, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: LOGO, apple: LOGO },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfbfb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The website is light only. The admin is dark: app/admin/layout.tsx sets <html data-theme="dark"> while it is open
  return (
    // suppressHydrationWarning: the admin's script sets data-theme on <html> before React hydrates
    <html lang="en-AU" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager, as high in <head> as possible (Google's standard install). Plain inline script, so it is
            in the HTML the server sends and runs once per page load; it skips /admin itself (lib/gtm.ts) */}
        <script id="gtm-loader" dangerouslySetInnerHTML={{ __html: GTM_LOADER }} />
        {/* Meta (Facebook) Pixel, the same way: inline, once per page load, skips /admin itself (lib/metaPixel.ts) */}
        <script id="meta-pixel-loader" dangerouslySetInnerHTML={{ __html: META_PIXEL_LOADER }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400;1,9..40,500&display=swap"
        />
      </head>
      {/* "no-js" keeps scroll-reveal content visible when JavaScript is off; each layout removes it at once
          (components/NoJs.tsx), straight after the GTM noscript iframe so that iframe opens <body> on public pages */}
      <body className="no-js" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
