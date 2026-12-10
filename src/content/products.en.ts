import { EVENT_LEAD } from "@/content/shipping";
import { getProduct, parseVariant, pieceCount, type Product } from "@/content/products";

export interface ProductTranslation {
  name: string;
  metaTitle?: string;
  category: string;
  description: string;
  availabilityNote?: string;
  /** Short summary for <meta description>/OG: falls back to `description` when unset. */
  metaDescription?: string;
  details: string[];
  specs: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  /** English label per variant id: variant ids/prices themselves are never
   * translated, they're the canonical pricing data shared with checkout. */
  variantLabels?: Record<string, string>;
}

const stickerVariantLabelsEn: Record<string, string> = Object.fromEntries(
  (getProduct("stickers-logo-personalizado")?.variants ?? []).map((v) => [v.id, `${v.id} pieces`]),
);

const vinylStickerVariantLabelsEn: Record<string, string> = Object.fromEntries(
  (getProduct("stickers-vinil-impermeable")?.variants ?? []).map((v) => [v.id, `${v.id} pieces`]),
);

const dulceroVariantLabelsEn: Record<string, string> = Object.fromEntries(
  (getProduct("dulceros-personalizados")?.variants ?? []).map((v) => [v.id, `${v.id} pieces`]),
);

export const productsEn: Record<string, ProductTranslation> = {
  "recetario-medico-personalizado": {
    name: "Custom Medical Prescription Pads",
    category: "Custom Creative Stationery",
    specs: [
      { label: "Sheets", value: "100" },
      { label: "Size", value: "Half Letter (14 × 21.5 cm)" },
      { label: "Paper", value: "90 gsm bond paper" },
      { label: "Color", value: "White" },
      { label: "Production", value: "Made to order" },
    ],
    description:
      "Custom medical prescription pad, 100 sheets, Half Letter size (14 x 21.5 cm), white bond paper. We design the letterhead with your professional details (name, license number, specialty, office address) before printing, so you approve the final design before production.",
    metaDescription:
      "Custom medical prescription pad, 100 sheets, Half Letter size, 90gsm bond paper, with your professional letterhead. Design approved before printing.",
    details: [
      "100 sheets per pad",
      "Half Letter size (14 cm × 21.5 cm)",
      "90 gsm white bond paper",
      "Letterhead customized with your professional details",
      "Send your design in an editable format, or we design it with you",
      "Every piece is approved with you before it goes into production",
    ],
    variantLabels: {
      "sin-diseno": "No design: you already have your design ready",
      "con-diseno": "With design: we design it with you",
    },
    faq: [
      {
        q: "What's the price of the prescription pad?",
        a: "It's the same prescription pad either way. The $320 option is for when you already have your design ready in an editable format and we just print it; the $400 option includes us designing the letterhead with you from scratch.",
      },
      {
        q: "What information do I need to send to customize my pad?",
        a: "Full name, professional license number, specialty, and whatever contact details you want on the letterhead (office address, phone, hours). If you have a logo, send it over: if not, we'll help you create a simple one for the letterhead.",
      },
      {
        q: "Can I see the design before it's printed?",
        a: "Yes. Before sending anything to print, we send you a digital proof of the letterhead so you can approve it or ask for adjustments, at no extra cost.",
      },
      {
        q: "How long does my order take?",
        a: "Message us on WhatsApp with your letterhead details and we'll confirm the exact turnaround based on current production load.",
      },
      {
        q: "Is the paper suitable for official medical prescriptions?",
        a: "It's white bond paper, Half Letter size (14 × 21.5 cm), the most commonly used size for medical prescription pads in Mexico. If your office needs any additional specification (folio number, barcode, etc.), let us know when you request a quote.",
      },
      {
        q: "Do you issue invoices?",
        a: "We do not issue invoices (CFDI). Your receipt is the order confirmation email. If you need one for your office or clinic, message us on WhatsApp before paying.",
      },
    ],
  },
  "tatuajes-temporales-personalizados": {
    name: "Custom temporary tattoos",
    category: "Custom Temporary Tattoos",
    description: "Custom temporary tattoos measuring 5 x 5 cm, from 40 pieces. Other sizes are quoted on WhatsApp.",
    specs: [{ label: "Size", value: "5 x 5 cm" }, { label: "Minimum", value: "40 pieces" }, { label: "Production", value: "2-3 business days after digital proof approval" }],
    details: ["Your design as temporary tattoos", "Digital proof before production", "Other sizes on WhatsApp"],
    faq: [{ q: "What is the minimum order?", a: "40 pieces measuring 5 x 5 cm. For other sizes, message us on WhatsApp." }],
  },
  "dulceros-personalizados": {
    name: "Personalized Party Favor Boxes (Lunch Box Style)",
    category: "Party favor boxes",
    specs: [
      { label: "Price", value: "$75 MXN per piece" },
      { label: "Minimum order", value: "10 pieces" },
      { label: "Size", value: "15.7 × 11.7 × 9.9 cm (6.2 × 4.6 × 3.9 in)" },
      { label: "Material", value: "Opaline cardstock" },
      { label: "Customization", value: "Name and theme" },
      { label: "Delivery", value: "Assembled and empty (no candy), ready to fill" },
    ],
    description:
      "Personalized lunch-box-style party favor boxes: an opaline cardstock treat box with a handle, 15.7 × 11.7 × 9.9 cm (6.2 × 4.6 × 3.9 in), decorated with the name and theme you choose. For birthdays, kids' parties, baptisms, graduations, Christmas, social events and corporate events (with your logo). $75 MXN per piece, minimum order of 10, delivered assembled and empty (candy not included), ready to fill. We send you a digital proof of the design before production.",
    metaDescription:
      "Personalized lunch-box-style party favor boxes with a name and theme, opaline cardstock, delivered assembled. $75 MXN each, minimum 10. For parties, baptisms, graduations and corporate events.",
    details: [
      "$75 MXN per piece, minimum 10: order the exact number of guests",
      "Lunch-box-style treat box with a handle, 15.7 × 11.7 × 9.9 cm",
      "Opaline cardstock",
      "Includes the name and theme you choose (or your company logo)",
      "Delivered assembled and empty (no candy), ready to fill",
      "Digital proof of the design before production",
      "For birthdays, kids' parties, baptisms, graduations, Christmas and corporate events",
    ],
    variantLabels: dulceroVariantLabelsEn,
    faq: [
      {
        q: "How much do the personalized favor boxes cost?",
        a: "$75 MXN per piece, with a minimum order of 10. For example, 10 boxes are $750 MXN (which already gets you free shipping across Mexico), 20 are $1,500 and 30 are $2,250.",
      },
      {
        q: "What size is the box?",
        a: "15.7 × 11.7 × 9.9 cm (6.2 × 4.6 × 3.9 inches), with a handle to carry it. It fits a good handful of candy, a small toy and a little extra.",
      },
      {
        q: "What material is it?",
        a: "Opaline cardstock: a smooth, sturdy cardstock that gives the print a clean finish.",
      },
      {
        q: "What does the personalization include?",
        a: "The name (the birthday child, the couple or your company) and the theme you choose: a character, colors, a sport, a Christmas style or your brand logo. We send you a digital proof to approve before production.",
      },
      {
        q: "Do they arrive assembled?",
        a: "Yes, they arrive assembled and ready to fill with candy or small gifts.",
      },
      {
        q: "Is candy included?",
        a: "No, the box arrives empty: you choose the candy or small gifts that go inside. If you need ideas, we have a guide on what to put in a party favor box by guest age.",
      },
      {
        q: "Do they work for corporate events?",
        a: "Yes: with your company logo and colors they work for holiday parties, anniversaries, welcome kits, launches and client events.",
      },
      {
        q: "How far ahead should I order?",
        a: `Production takes 3 to 5 business days after you approve your digital proof, plus shipping (2 to 5 days), or 1 more business day if you pick up at a Casa Blanca branch in Guadalajara. ${EVENT_LEAD.en}`,
      },
      {
        q: "Do you issue invoices?",
        a: "We do not issue invoices (CFDI). Your receipt is the order confirmation email. If this is for your company and you need an invoice, message us on WhatsApp before paying.",
      },
    ],
  },
  "stickers-logo-personalizado": {
    name: "Custom Logo Stickers",
    category: "Custom Stickers",
    specs: [
      { label: "Minimum order", value: "50 pieces" },
      { label: "Price per piece", value: "Small (up to 4 cm) from $5 · Medium (up to 5.5 cm) from $7.50 · Large (up to 7 cm) from $10.50" },
      { label: "Other sizes", value: "Bigger or something specific: quoted on WhatsApp" },
      { label: "Lamination", value: "High-quality BOPP on every sticker" },
      { label: "Cut type", value: "Die cut or kiss cut, you choose when ordering" },
      { label: "Finish", value: "Matte, glossy or holographic, your choice (holographic +$0.50 per piece)" },
      { label: "Customization", value: "Your logo or design" },
      { label: "Durability", value: "Water-resistant" },
      { label: "Production", value: "Made to order" },
    ],
    description:
      "Custom stickers with your logo or design, with high-quality BOPP lamination and water-resistant. Sold by piece, priced by size: small (up to 4 cm) from $5 each, medium (up to 5.5 cm) from $7.50 each and large (up to 7 cm) from $10.50 each. Need something bigger or more specific? We quote it on WhatsApp. Send us your image (or the design you'd like turned into a sticker) and we'll send a digital proof before printing.",
    metaDescription:
      "Custom stickers with your logo, water-resistant. From $5 per piece depending on size. Digital proof before printing.",
    details: [
      "All with high-quality BOPP lamination; you choose the finish (matte, glossy or holographic)",
      "Sold by piece count, 50-piece minimum",
      "Three sizes: small up to 4 cm (from $5 each), medium up to 5.5 cm (from $7.50 each), large up to 7 cm (from $10.50 each)",
      "Bigger or something specific? Quoted on WhatsApp",
      "Order the exact amount you need: pick it or type it",
      "Water-resistant",
      "We print your logo or the design you send us",
      "Digital proof before printing",
      "Great for packaging, laptops, planners, gifts",
    ],
    variantLabels: stickerVariantLabelsEn,
    faq: [
      {
        q: "What is BOPP lamination and do all stickers have it?",
        a: "Yes, all of our stickers come with BOPP lamination, a high-quality film widely recognized in the label industry. What you choose is the finish: matte, glossy or holographic. The BOPP lamination is always included at no extra cost.",
      },
      {
        q: "Is the sticker sold by sheet or by piece?",
        a: "It's sold by piece count, not by sheet.",
      },
      {
        q: "What's the minimum order quantity?",
        a: "Starting at 50 pieces.",
      },
      {
        q: "Can I choose different quantities?",
        a: "Yes: pick a quick amount from the list (50, 75, 100, 125...) or type the exact number you need, from 50 pieces. Adding the same product again adds to the pieces already in your cart.",
      },
      {
        q: "What's the price of the stickers?",
        a: "It depends on the size: small (up to 4 cm) from $5 each, medium (up to 5.5 cm) from $7.50 each, large (up to 7 cm) from $10.50 each, 50-piece minimum. From piece 80 and from piece 500 the price per piece drops. Holographic adds $0.50 per piece. For example, 100 small labels are $458 and 100 medium are $687. Need more than 7 cm or a specific size? We quote it on WhatsApp.",
      },
      {
        q: "Are the stickers water-resistant?",
        a: "Yes, all of our stickers are water-resistant.",
      },
      {
        q: "Can I use my own logo or design?",
        a: "Yes, you can send your logo/design in an editable format, or we design it with you.",
      },
      {
        q: "How much is shipping and can I pick up in Guadalajara?",
        a: "Home delivery anywhere in Mexico is $199 MXN and free on orders of $750 MXN or more. If you are in Guadalajara or its metro area, you can pick up at one of 11 Casa Blanca branches for $20 MXN, also free from $750 MXN.",
      },
      {
        q: "How long does the digital proof take?",
        a: "The digital proof normally arrives within 24 hours of your payment and includes up to 2 rounds of changes. We print nothing without your approval.",
      },
      {
        q: "Do you issue invoices?",
        a: "We do not issue invoices (CFDI). Your receipt is the order confirmation email. If your company needs an invoice, message us on WhatsApp before paying.",
      },
    ],
  },
  "stickers-vinil-impermeable": {
    name: "Waterproof Vinyl Stickers",
    category: "Custom Vinyl Stickers",
    specs: [
      { label: "Minimum order", value: "40 pieces" },
      { label: "Price per piece", value: "Small (up to 4 cm) from $5.50 · Medium (up to 5.5 cm) from $8 · Large (up to 7 cm) from $11" },
      { label: "Other sizes", value: "Bigger or something specific: quoted on WhatsApp" },
      { label: "Material", value: "Premium vinyl" },
      { label: "Lamination", value: "High-quality BOPP on every sticker" },
      { label: "Cut type", value: "Die cut or kiss cut, you choose when ordering" },
      { label: "Finish", value: "Matte, glossy or holographic, your choice (holographic +$0.50 per piece)" },
      { label: "Durability", value: "Water, sun, and scratch resistant" },
      { label: "Customization", value: "Your design, character, or photo" },
    ],
    description:
      "Die-cut stickers on premium vinyl with high-quality BOPP lamination, resistant to water, sun, and scratches: for any design, character, or photo you want turned into a sticker, not just logos. Sold by piece, priced by size: small (up to 4 cm) from $5.50 each, medium (up to 5.5 cm) from $8 each and large (up to 7 cm) from $11 each. Need something bigger or more specific? We quote it on WhatsApp. Send us your image or design and we'll send a digital proof before printing.",
    metaDescription:
      "Custom vinyl stickers, resistant to water, sun, and scratches. Any design, character, or photo. From $5.50 per piece depending on size.",
    details: [
      "All with high-quality BOPP lamination; you choose the finish (matte, glossy or holographic)",
      "Premium vinyl cut to the shape of your design: die cut or kiss cut, you choose when ordering",
      "Sold by piece count, 40-piece minimum",
      "Three sizes: small up to 4 cm (from $5.50 each), medium up to 5.5 cm (from $8 each), large up to 7 cm (from $11 each)",
      "Bigger or something specific? Quoted on WhatsApp",
      "Order the exact amount you need: pick it or type it",
      "Water, sun, and scratch resistant",
      "Great for your favorite characters, pets, photos, or any design",
      "Digital proof before printing",
      "See real examples of our work in the gallery",
    ],
    variantLabels: vinylStickerVariantLabelsEn,
    faq: [
      {
        q: "What is BOPP lamination and do all stickers have it?",
        a: "Yes, all of our stickers come with BOPP lamination, a high-quality film widely recognized in the label industry. What you choose is the finish: matte, glossy or holographic. The BOPP lamination is always included at no extra cost.",
      },
      {
        q: "How is this different from Custom Logo Stickers?",
        a: "Same vinyl, but a different minimum and price step: Custom Logo Stickers is meant for your business logo (starting at 50 pieces), while Waterproof Vinyl Stickers is for any design, character, pet, or photo you want turned into a sticker (starting at 40 pieces).",
      },
      {
        q: "Can I order stickers of my favorite characters?",
        a: "Yes, send us a reference of the character or design you want and we'll prepare a digital proof before printing. You can see real examples of past work in our gallery.",
      },
      {
        q: "Can I make stickers with my pet's photo?",
        a: "Yes, send us a photo of your dog or cat and we'll turn it into a die-cut sticker of its silhouette.",
      },
      {
        q: "Is it sold by sheet or by piece?",
        a: "It's sold by piece count, not by sheet.",
      },
      {
        q: "What's the price of the vinyl stickers?",
        a: "It depends on the size: small (up to 4 cm) from $5.50 each, medium (up to 5.5 cm) from $8 each, large (up to 7 cm) from $11 each, 40-piece minimum. From piece 80 and from piece 500 the price per piece drops. Holographic adds $0.50 per piece. For example, 100 small stickers are $508 and 100 medium are $737. Need more than 7 cm or a specific size? We quote it on WhatsApp.",
      },
      {
        q: "Is the vinyl water and sun resistant?",
        a: "Yes, it's premium vinyl resistant to water, sun, and scratches: it holds up well on bottles, laptops, skateboards, or surfaces that get wet or sun exposure.",
      },
      {
        q: "How much is shipping and can I pick up in Guadalajara?",
        a: "Home delivery anywhere in Mexico is $199 MXN and free on orders of $750 MXN or more. If you are in Guadalajara or its metro area, you can pick up at one of 11 Casa Blanca branches for $20 MXN, also free from $750 MXN.",
      },
      {
        q: "How long does the digital proof take?",
        a: "The digital proof normally arrives within 24 hours of your payment and includes up to 2 rounds of changes. We print nothing without your approval.",
      },
    ],
  },
  "placa-resena-google-nfc": {
    availabilityNote: "This product is made to order and subject to availability. Because of high demand, production can take 2 to 3 weeks. It is best to ask about availability before paying.",
    metaTitle: "NFC Google review plate | from $140 MXN",
    name: "Google Review Plate (NFC and QR)",
    category: "NFC & QR Google Review Plates and Stands",
    specs: [
      { label: "Size", value: "12 × 12 cm" },
      { label: "Thickness", value: "0.2 cm" },
      { label: "Available colors", value: "White and Black" },
      { label: "Technology", value: "NFC + QR code" },
      { label: "Setup", value: "None needed, arrives ready to use" },
      { label: "Production", value: "Made to order" },
    ],
    description:
      "A plate for getting more Google reviews with NFC and QR technology, perfect for a counter, register, or table. We configure it with your business's link before shipping: the NFC is already programmed and the QR is already ready to use: nothing to install, set up, or subscribe to on your end. Includes adhesive backing so you can stick it anywhere. Available in white or black.",
    metaDescription: "NFC and QR plate for Google reviews, from 1 piece for $140. Delivered programmed with your link, with no app or subscription; adhesive included.",
    details: [
      "Customers tap with their phone (NFC) or scan the QR: both go straight to leaving a Google review",
      "Arrives configured with your business's link: NFC and QR ready to use",
      "No app or subscription required: one-time payment, works with the customer's phone camera and NFC",
      "Adhesive backing included, stick it on a counter, register, or table",
      "Available in white or black",
      "12 × 12 cm, 0.2 cm thick",
      "Also available with a stand: see Google Review Stand",
      "Optional: with your custom logo for $155 (send it to us over WhatsApp)",
    ],
    variantLabels: { blanco: "White", negro: "Black", "blanco-logo": "White with your logo", "negro-logo": "Black with your logo" },
    faq: [
      {
        q: "Do I need to set up the NFC or QR myself?",
        a: "No. We program the NFC and generate the QR code with your Google review link before shipping your plate: it arrives ready to use.",
      },
      {
        q: "How do I give Yume my business's Google link?",
        a: "After your purchase we ask for it over WhatsApp (your review link or your business's exact name on Google) to configure your plate before production.",
      },
      {
        q: "Does it need an app to work?",
        a: "No. The customer just taps their phone to read the NFC or scans the QR with their camera, nothing to install.",
      },
      {
        q: "How does it stick to a surface?",
        a: "It includes adhesive backing on the back, ready to stick on a counter, register, or table.",
      },
      {
        q: "What colors is it available in?",
        a: "White and black, same price either way.",
      },
      {
        q: "What's the difference with the Stand version?",
        a: "Same plate, same ready-to-use setup: the Stand adds a base so it stands upright on a desk or counter without needing to be stuck down.",
      },
      { q: "Does it have a monthly fee or subscription?", a: "No. It is a one-time payment, with no subscription or monthly fee." },
      { q: "Is it for one business or several locations?", a: "It is configured with your business's Google review link. The piece does not include a platform for managing multiple locations." },
      { q: "Do I need a dashboard?", a: "No. The Yume piece has no dashboard; you manage reviews in your own Google Business Profile." },
      { q: "How long does it take to arrive?", a: "It is made to order and subject to availability. Usually it is 3-5 business days of production and 2-5 of shipping, but because of high demand production can take 2 to 3 weeks. We recommend asking about availability on WhatsApp before paying." },
    ],
  },
  "stand-resena-google-nfc": {
    availabilityNote: "This product is made to order and subject to availability. Because of high demand, production can take 2 to 3 weeks. It is best to ask about availability before paying.",
    metaTitle: "NFC Google review stand | from $200 MXN",
    name: "Google Review Stand (NFC and QR)",
    category: "NFC & QR Google Review Plates and Stands",
    specs: [
      { label: "Height", value: "12.75 cm" },
      { label: "Width", value: "7.6 cm" },
      { label: "Base depth", value: "5 cm" },
      { label: "Available colors", value: "White and Black" },
      { label: "Technology", value: "NFC + QR code" },
      { label: "Setup", value: "None needed, arrives ready to use" },
      { label: "Production", value: "Made to order" },
    ],
    description:
      "A freestanding stand for getting more Google reviews with NFC and QR technology, for a counter, register, or table without needing to stick it down. We configure it with your business's link before shipping: the NFC is already programmed and the QR is already ready to use: nothing to install, set up, or subscribe to on your end. Available in white or black.",
    metaDescription: "NFC and QR stand (freestanding holder) for Google reviews, from 1 piece for $200. White or black, with no app or subscription.",
    details: [
      "Customers tap with their phone (NFC) or scan the QR: both go straight to leaving a Google review",
      "Arrives configured with your business's link: NFC and QR ready to use",
      "No app or subscription required: one-time payment, works with the customer's phone camera and NFC",
      "Freestanding base: stands upright, no glue or tape needed",
      "Available in white or black",
      "12.75 cm tall, 7.6 cm wide, 5 cm base depth",
      "Also available without a stand, with adhesive: see Google Review Plate",
      "Optional: with your custom logo for $215 (send it to us over WhatsApp)",
    ],
    variantLabels: { blanco: "White", negro: "Black", "blanco-logo": "White with your logo", "negro-logo": "Black with your logo" },
    faq: [
      { q: "What is an NFC review stand?", a: "It is a stand with a base that sits upright on a counter or table without sticking it down. Its NFC and QR lead to your review link, and it arrives already configured." },
      {
        q: "Do I need to set up the NFC or QR myself?",
        a: "No. We program the NFC and generate the QR code with your Google review link before shipping your stand: it arrives ready to use.",
      },
      {
        q: "How do I give Yume my business's Google link?",
        a: "After your purchase we ask for it over WhatsApp (your review link or your business's exact name on Google) to configure your stand before production.",
      },
      {
        q: "Does it need an app to work?",
        a: "No. The customer just taps their phone to read the NFC or scans the QR with their camera, nothing to install.",
      },
      {
        q: "Do I need to stick it to anything?",
        a: "No, it has its own base and stands upright on any flat surface.",
      },
      {
        q: "What colors is it available in?",
        a: "White and black, same price either way.",
      },
      {
        q: "What's the difference with the Plate version?",
        a: "Same ready-to-use setup: the Plate has no base, sticks on with the included adhesive, and costs less.",
      },
      { q: "Does it have a monthly fee or subscription?", a: "No. It is a one-time payment, with no subscription or monthly fee." },
      { q: "Is it for one business or several locations?", a: "It is configured with your business's Google review link. The piece does not include a platform for managing multiple locations." },
      { q: "Do I need a dashboard?", a: "No. The Yume piece has no dashboard; you manage reviews in your own Google Business Profile." },
      { q: "How long does it take to arrive?", a: "It is made to order and subject to availability. Usually it is 3-5 business days of production and 2-5 of shipping, but because of high demand production can take 2 to 3 weeks. We recommend asking about availability on WhatsApp before paying." },
    ],
  },
};

export const getProductTranslation = (slug: string) => productsEn[slug];

/** English equivalent of products.ts's cartItemLabel(): variant id/price
 * resolution stays shared (resolvePrice()); only the display strings differ. */
export function cartItemLabelEn(product: Product, variantId?: string): string {
  const t = productsEn[product.slug];
  if (!t) return product.name;
  const pieces = pieceCount(product, variantId);
  if (pieces !== null) {
    const v = parseVariant(variantId);
    return [`${t.name}: ${pieces} pieces`, v.cut?.label.en, v.finish?.label.en, product.lineOptions ? v.size.label.en : undefined].filter(Boolean).join(" · ");
  }
  const variant = product.variants?.find((v) => v.id === variantId);
  if (!variant) return t.name;
  return `${t.name}: ${t.variantLabels?.[variant.id] ?? variant.label}`;
}
