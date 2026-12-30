import { META_PIXEL_NOSCRIPT_SRC } from "@/lib/metaPixel";

/** The Meta Pixel's no-JavaScript fallback, as Meta gives it. The loader itself is an inline script in <head>
    (app/layout.tsx, lib/metaPixel.ts). Rendered next to the GTM noscript on the public pages (app/(site)/layout.tsx
    and the 404 page), in <body> because an <img> is not allowed inside a <noscript> in <head>; the admin never
    renders it. */
export function MetaPixelNoScript() {
  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img height="1" width="1" style={{ display: "none" }} alt="" src={META_PIXEL_NOSCRIPT_SRC} />
    </noscript>
  );
}
