import { EVENT_LEAD, WHATSAPP_DEPOSIT_PCT } from "@/content/shipping";
import type { FaqCategory, FaqItem } from "@/content/faq";
import { waLink } from "@/content/site";
import { getProductTranslation } from "@/content/products.en";

export const generalFaqEn: FaqItem[] = [
  {
    q: "Where are you located and where do you ship?",
    a: "We design and produce everything from Guadalajara, Jalisco, with shipping across all of Mexico.",
  },
  {
    q: "Can I order a custom product that isn't in the catalog?",
    a: "Yes. Buy 5 x 5 cm temporary tattoos online from $7.50 each, minimum 40; other sizes, invitations and menus are quoted on WhatsApp.",
    cta: { label: "Tell us what you need on WhatsApp", href: waLink("Hi, I'm interested in a custom Yume product."), external: true },
  },
  {
    q: "Can I approve the design before it's produced?",
    a: "Yes. Before printing we send you a digital proof and nothing is produced until you approve it; up to 2 rounds of changes are included.",
  },
  {
    q: "How long does my order take?",
    a: `Everything is made to order: usually 3-5 days of production after you approve your digital proof, plus 2-5 days of home delivery. Have a deadline? Message us and we'll confirm. Exception: the NFC Google review plates and stands are made to order and subject to availability; because of high demand they can take 2 to 3 weeks of production, so it is best to ask about availability. ${EVENT_LEAD.en}`,
  },
  {
    q: "How can I get a quote or place an order?",
    a: `Add your product to the cart and pay online by card, OXXO, or SPEI. If you'd rather get a quote first or need something custom, message us on WhatsApp at +52 33 1895 8175 or email yume.studiomx@gmail.com. WhatsApp orders start production with a ${WHATSAPP_DEPOSIT_PCT}% deposit.`,
    cta: { label: "See the shop", href: "/en/products" },
  },
  {
    q: "Do you offer local delivery in Guadalajara?",
    a: "Yes, if you're in Guadalajara or the metro area, you can choose pickup at a Casa Blanca branch for $20 MXN (free on orders of $750 MXN or more) instead of home delivery ($199 MXN, also free from $750 MXN). At checkout you pick whichever of the 11 ZMG branches works best for you; we'll let you know via WhatsApp and email as soon as your order is ready, along with the proof you need to show at the branch to pick it up.",
    cta: { label: "See the shop", href: "/en/products" },
  },
  {
    q: "Does home delivery cost anything?",
    a: "Yes, $199 MXN anywhere in Mexico, but it's free on orders of $750 MXN or more. Pickup at Casa Blanca (Guadalajara) costs $20 MXN and is also free on orders of $750 MXN or more.",
    cta: { label: "See the shop", href: "/en/products" },
  },
  {
    q: "Do you accept returns or exchanges?",
    a: "We only exchange items with factory defects, since everything is made to order. Request an exchange within 48 hours of delivery by WhatsApp or email with your order number and photos or video of the defect. Send the item back to Yume and pay return shipping; once we receive it and confirm the defect, we send it again.",
    cta: { label: "See the returns policy", href: "/en/returns-policy" },
  },
  {
    q: "Do you issue invoices?",
    a: "We do not issue invoices (CFDI). Your receipt is the order confirmation email. If your company needs an invoice, message us on WhatsApp before paying so we can look at it with you.",
  },
];

export function getFaqCategoriesEn(): FaqCategory[] {
  return [
    { label: "General", items: generalFaqEn },
    { label: "Medical Prescription Pads", items: getProductTranslation("recetario-medico-personalizado").faq, href: "/en/products/medical-prescription-pads" },
    { label: "Custom Logo Stickers", items: getProductTranslation("stickers-logo-personalizado").faq, href: "/en/products/custom-logo-stickers" },
    { label: "Waterproof Vinyl Stickers", items: getProductTranslation("stickers-vinil-impermeable").faq, href: "/en/products/waterproof-vinyl-stickers" },
  ];
}

export function getFeaturedFaqEn(): FaqItem[] {
  const categories = getFaqCategoriesEn();
  const stickerPrice = categories[2].items.find((i) => /price/i.test(i.q)) ?? categories[2].items[0];
  return [categories[0].items[4], categories[1].items[0], stickerPrice];
}
