/* Google Tag Manager: the loader, the no-JavaScript iframe and the dataLayer events the site sends.
   The container itself (GA4, Google Ads conversions, triggers) is set up in the GTM account, not here.

   Events this site pushes (GTM triggers can listen for them as Custom Events):
   - virtual_page_view   page changes inside the site (Next.js links, Back/Forward), never the first page of a visit
                         (the container's own page-load trigger covers that). page_path, page_location, page_title
   - contact_form_submit a message the server confirmed it saved. form_id, enquiry_type (the chosen class/enquiry
                         or "not_specified"). Never the name, phone, email or message
   - booking_click       a click on a Momence class booking link (opens Momence; NOT a confirmed booking), with
                         link_type class_session (one class) or studio_schedule (the studio's Momence page)
   - offer_click         a click on the 30-days-for-$99 new-student offer (opens Momence; NOT a confirmed purchase)
   - phone_click         a tap on a tel: link
   - email_click         a click on a mailto: link
   - outbound_click      any other link to another site, with link_type (gift_card, shop, sign_in, sign_up,
                         on_demand, membership incl. momence.com/m/ checkout links, whatsapp, social, other)
   Click events carry link_url, link_text and link_location (header, mobile_menu, footer, offer_popup, main). */

import { GTM_ID } from "./site";

/** Pages GTM must never run on: the admin and everything under it. */
export const GTM_EXCLUDED = /^\/admin(\/|$)/;

/** Google's standard GTM snippet (dataLayer start + gtm.js event), run only outside the admin. Rendered as an inline
    script in <head> by app/layout.tsx, so it is in the HTML the server sends and runs once per page load. */
export const GTM_LOADER = `if(!${GTM_EXCLUDED}.test(location.pathname)){(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');}`;

/** The no-JavaScript fallback iframe (components/GoogleTagManager.tsx). */
export const GTM_NOSCRIPT_SRC = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Fallback for the rare page Next.js draws in the browser instead of sending as HTML (a missing blog post at
    /pages/post?slug=…: the server sends an error shell, and browsers never run inline scripts that React draws).
    Does the same as GTM_LOADER, and only if GTM has not started yet, so it can never load the container twice. */
export function ensureGtmLoaded() {
  try {
    if (GTM_EXCLUDED.test(window.location.pathname)) return;
    const dl = (window.dataLayer = window.dataLayer || []);
    const started = dl.some((e) => (e as { event?: unknown } | null)?.event === "gtm.js");
    if (started || document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${GTM_ID}"]`)) return;
    dl.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    const j = document.createElement("script");
    j.async = true;
    j.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    const f = document.getElementsByTagName("script")[0];
    if (f?.parentNode) f.parentNode.insertBefore(j, f);
    else document.head.appendChild(j);
  } catch {
    /* ignore */
  }
}

/** Adds one event to the dataLayer. Never throws (tracking must not break the page) and does nothing in the admin. */
export function pushToDataLayer(data: Record<string, unknown>) {
  try {
    if (GTM_EXCLUDED.test(window.location.pathname)) return;
    (window.dataLayer = window.dataLayer || []).push(data);
  } catch {
    /* ignore */
  }
}
