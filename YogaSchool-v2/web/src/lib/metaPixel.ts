/* Meta (Facebook) Pixel: the loader, the no-JavaScript image and the page views of page changes inside the site.
   Added straight in the site's code, as the client sent it (30 Dec 2026), not through GTM. Like GTM it never runs
   in the admin. Events sent: PageView only (first page of a visit from the loader, later pages from
   components/GtmEvents.tsx). */

import { GTM_EXCLUDED } from "./gtm";
import { META_PIXEL_ID } from "./site";

/** Meta's standard Pixel snippet, unchanged, run only outside the admin. Rendered as an inline script in <head> by
    app/layout.tsx, so it is in the HTML the server sends and runs once per page load. */
export const META_PIXEL_LOADER = `if(!${GTM_EXCLUDED}.test(location.pathname)){!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');}`;

/** The no-JavaScript fallback image (components/MetaPixel.tsx). */
export const META_PIXEL_NOSCRIPT_SRC = `https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Fallback for the rare page Next.js draws in the browser instead of sending as HTML (where inline <head> scripts
    never run): runs the same loader, only if the Pixel has not started yet, so it can never load or count twice. */
export function ensureMetaPixelLoaded() {
  try {
    if (GTM_EXCLUDED.test(window.location.pathname) || window.fbq) return;
    const s = document.createElement("script");
    s.text = META_PIXEL_LOADER;
    document.head.appendChild(s);
  } catch {
    /* ignore */
  }
}

/** A PageView for a page change inside the site (Next.js links, Back/Forward). Never the first page of a visit: the
    loader already counts that. Never throws and does nothing in the admin. */
export function trackMetaPageView() {
  try {
    if (GTM_EXCLUDED.test(window.location.pathname)) return;
    window.fbq?.("track", "PageView");
  } catch {
    /* ignore */
  }
}
