import { Footer } from "@/components/Footer";
import { GtmNoScript } from "@/components/GoogleTagManager";
import { GtmEvents } from "@/components/GtmEvents";
import { MetaPixelNoScript } from "@/components/MetaPixel";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { NoJsOff } from "@/components/NoJs";
import { OfferPopup } from "@/components/OfferPopup";
import { Sprite } from "@/components/Sprite";

/** Shared chrome for every public page: GTM no-JavaScript iframe + dataLayer events, Meta Pixel no-JavaScript image
    (both loaders are in app/layout.tsx <head>), icons, header + menu, footer, new-student offer popup. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GtmNoScript />
      <NoJsOff />
      <MetaPixelNoScript />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Sprite />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <OfferPopup />
      <Motion />
      <GtmEvents />
    </>
  );
}
