import { EVENT_LEAD } from "@/content/shipping";
import type { Metadata } from "next";
import { Mail, MapPin, AtSign, Phone } from "lucide-react";
import { SITE, waLink } from "@/content/site";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ShopCta } from "@/components/ShopCta";

export const metadata: Metadata = pageMetadata({
  title: "Contact: Get a Custom Stationery Quote",
  description: "Contact Yume via WhatsApp, email, or Instagram to get a quote for custom stationery or personalized goods. Shipping across Mexico from Guadalajara.",
  path: "/en/contact",
  lang: "en",
});

export default function ContactPageEn() {
  const breadcrumb = breadcrumbSchema("/en/contact", [{ name: "Home", url: "/en" }, { name: "Contact" }]);
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="animate-fade-up font-display text-4xl text-ink sm:text-5xl">Get a quote for your custom order</h1>
      <p className="animate-fade-up animate-fade-up-2 mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">
        The fastest way to get a quote is WhatsApp: tell us what you need (prescription pad, logo stickers, vinyl stickers, quantity, design) and we&apos;ll reply with pricing and next steps.
      </p>

      <div className="mt-12 space-y-6">
        <a
          href={waLink("Hi, I'd like to get a quote for a Yume product.\n\nProduct:\nQuantity:\nDo I already have a design? (yes / no):")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-soft btn-soft-solid gap-2"
        >
          <WhatsAppIcon size={20} />
          Get a quote on WhatsApp
        </a>
        <a
          href={`tel:+${SITE.whatsappNumber}`}
          className="flex min-h-11 items-center gap-2 text-sm text-ink-soft transition-colors hover:text-brand"
        >
          <Phone size={18} aria-hidden="true" />
          +52 {SITE.phoneDisplay}
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="flex min-h-11 items-center gap-2 text-sm text-ink-soft transition-colors hover:text-brand"
        >
          <Mail size={18} aria-hidden="true" />
          {SITE.email}
        </a>
        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-2 text-sm text-ink-soft transition-colors hover:text-brand"
        >
          <AtSign size={18} aria-hidden="true" />
          Instagram: @studioyume.mx
        </a>
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <MapPin size={18} aria-hidden="true" />
          {SITE.city}, {SITE.state}, Mexico. Shipping nationwide, pickup available at the Casa Blanca point (Guadalajara).
        </p>
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <h2 className="font-display text-xl text-ink">On turnaround times</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Every piece is made to order: usually 3-5 days of production after you approve your digital proof, plus 2-5 days of shipping (or pick up at Casa Blanca, Guadalajara). {EVENT_LEAD.en} Have a deadline? Message us on WhatsApp and we&apos;ll confirm whether we can make it. Exception: the NFC Google review plates and stands are made to order and subject to availability; because of high demand they can take 2 to 3 weeks of production, so it is best to ask about availability.
        </p>
      </div>
      <ShopCta lang="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </section>
  );
}
