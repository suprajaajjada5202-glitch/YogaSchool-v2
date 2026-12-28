import { GTM_NOSCRIPT_SRC } from "@/lib/gtm";

/** GTM's no-JavaScript fallback, as Google gives it. The loader itself is an inline script in <head>
    (app/layout.tsx, lib/gtm.ts). This sits first in the public pages' markup (app/(site)/layout.tsx and the 404 page),
    as close to the opening <body> tag as Next.js allows; the admin never renders it. */
export function GtmNoScript() {
  return (
    <noscript>
      <iframe
        src={GTM_NOSCRIPT_SRC}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
