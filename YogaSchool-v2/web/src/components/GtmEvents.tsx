"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ensureGtmLoaded, pushToDataLayer } from "@/lib/gtm";
import { ensureMetaPixelLoaded, trackMetaPageView } from "@/lib/metaPixel";

/* dataLayer events for GTM (the event list is in lib/gtm.ts). Mounted once on every public page
   (app/(site)/layout.tsx and the 404 page). */

/* ---------- virtual_page_view: page changes inside the site ----------
   Module-level, so it survives this component remounting (e.g. a page change into the 404 page and back) and
   React's development-only double run. The first page of a visit is only remembered, never sent: the container's
   page-load trigger already counts it, so nothing is counted twice. */
let lastPath: string | null = null;
let lastTitle = "";

/** Waits (at most 1 s) for the new page's <title> before sending, as Next.js can set it just after the page changes. */
function sendPageView(path: string, location: string) {
  const previous = lastTitle;
  let done = false;
  const send = () => {
    if (done) return;
    done = true;
    observer.disconnect();
    window.clearTimeout(timer);
    lastTitle = document.title;
    pushToDataLayer({ event: "virtual_page_view", page_path: path, page_location: location, page_title: document.title });
  };
  // Next.js swaps the <title> element (old one out, new one in), so the title is briefly empty: wait for the new one
  const ready = () => document.title !== "" && document.title !== previous;
  const observer = new MutationObserver(() => {
    if (ready()) send();
  });
  const timer = window.setTimeout(send, 1000);
  if (ready()) send();
  else observer.observe(document.head, { childList: true, subtree: true, characterData: true });
  return send;
}

/* ---------- Click events: Momence, offer, phone, email and other outbound links ----------
   A click only means the visitor left for Momence (or dialled, or emailed). It is not a confirmed booking or sale:
   those happen on momence.com and can only be confirmed there. */
type ClickEvent = { event: string; link_type?: string };

function classify(a: HTMLAnchorElement): ClickEvent | null {
  const href = a.getAttribute("href") || "";
  if (/^tel:/i.test(href)) return { event: "phone_click" };
  if (/^mailto:/i.test(href)) return { event: "email_click" };
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol) || url.origin === window.location.origin) return null;
  const host = url.hostname.replace(/^www\./, "");
  const path = url.pathname;
  if (host === "momence.com" || host.endsWith(".momence.com")) {
    if (/\/membership\/[^/]*intro-offer/i.test(path)) return { event: "offer_click" };
    // Known kinds first, so the shop's /The-Yoga-School/products/23652 is never mistaken for a class session below
    const type = /^\/gcc\//.test(path)
      ? "gift_card"
      : /\/products?\//i.test(path)
        ? "shop"
        : /^\/sign-in/.test(path)
          ? "sign_in"
          : /^\/sign-up/.test(path)
            ? "sign_up"
            : /^\/video\//.test(path)
              ? "on_demand"
              : /\/membership\//i.test(path) || /^\/m\/\d+/.test(path) // m/691590: a membership checkout short link
                ? "membership"
                : null;
    if (type) return { event: "outbound_click", link_type: type };
    // A class session (momence.com/s/123 or /The-Yoga-School/Class-Name/123) or the studio's page of upcoming classes
    if (/^\/s\/\d+/.test(path) || /^\/The-Yoga-School\/[^/]+\/\d+\/?$/i.test(path)) return { event: "booking_click", link_type: "class_session" };
    if (/^\/u\/The-Yoga-School\/?$/i.test(path)) return { event: "booking_click", link_type: "studio_schedule" };
    return { event: "outbound_click", link_type: "other" };
  }
  if (host === "wa.me" || host.endsWith("whatsapp.com")) return { event: "outbound_click", link_type: "whatsapp" };
  if (/(^|\.)(facebook|instagram|youtube|tiktok|linkedin)\.com$/.test(host) || host === "youtu.be")
    return { event: "outbound_click", link_type: "social" };
  return { event: "outbound_click", link_type: "other" };
}

function where(a: Element) {
  if (a.closest("dialog.offer")) return "offer_popup";
  if (a.closest("#mobile-menu")) return "mobile_menu";
  if (a.closest("header")) return "header";
  if (a.closest("footer")) return "footer";
  return "main";
}

function onLinkClick(e: MouseEvent) {
  if (e.type === "auxclick" && e.button !== 1) return; // middle-click opens in a new tab; ignore right-clicks
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a) return;
  const found = classify(a);
  if (!found) return;
  const text = (a.textContent || a.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 100);
  pushToDataLayer({ ...found, link_url: a.href, link_text: text, link_location: where(a) });
}

export function GtmEvents() {
  const pathname = usePathname();

  useEffect(() => {
    const path = window.location.pathname + window.location.search;
    if (lastPath === null) {
      lastPath = path;
      lastTitle = document.title;
      return;
    }
    if (path === lastPath) return;
    lastPath = path;
    trackMetaPageView(); // the Meta Pixel's PageView for this page change (lib/metaPixel.ts)
    const flush = sendPageView(path, window.location.href);
    return flush; // a quick second page change sends this one at once instead of dropping it
  }, [pathname]);

  useEffect(() => {
    ensureGtmLoaded(); // no-op on normal pages, where the <head> loader has already started GTM
    ensureMetaPixelLoaded(); // the same for the Meta Pixel
    // Capture phase: runs before any other click handler, and before the browser leaves for an outside site
    document.addEventListener("click", onLinkClick, true);
    document.addEventListener("auxclick", onLinkClick, true);
    return () => {
      document.removeEventListener("click", onLinkClick, true);
      document.removeEventListener("auxclick", onLinkClick, true);
    };
  }, []);

  return null;
}
