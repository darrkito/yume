import { EVENT_LEAD, WHATSAPP_DEPOSIT_PCT } from "@/content/shipping";
import { getProduct } from "@/content/products";
import { waLink } from "@/content/site";

export interface FaqItem {
  q: string;
  a: string;
  /** Next step shown under the answer. Product-category items fall back to their category link. */
  cta?: { label: string; href: string; external?: boolean };
}

export interface FaqCategory {
  label: string;
  items: FaqItem[];
  /** Product page this category's questions are about, if any: renders the
   * category heading as a link so FAQ answers pass link equity to the
   * specific product page they discuss, not just the catalog index. */
  href?: string;
}

// General FAQs that don't belong to a specific product: shown as their own
// accordion category alongside each product's own FAQ list.
export const generalFaq: FaqItem[] = [
  {
    q: "¿Dónde están ubicados y a dónde envían?",
    a: "Diseñamos y producimos desde Guadalajara, Jalisco, con envíos a todo México.",
  },
  {
    q: "¿Puedo pedir un producto personalizado que no está en el catálogo?",
    a: "Sí. Los tatuajes temporales de 5 x 5 cm se compran en línea desde $7.50 c/u, mínimo 40; otras medidas, invitaciones y menús se cotizan por WhatsApp.",
    cta: { label: "Cuéntanos qué necesitas por WhatsApp", href: waLink("Hola, me interesa cotizar un producto a la medida."), external: true },
  },
  {
    q: "¿Puedo aprobar el diseño antes de que se produzca?",
    a: "Sí. Antes de imprimir te mandamos una prueba digital y no producimos nada hasta que la apruebas; incluye hasta 2 rondas de ajustes.",
  },
  {
    q: "¿Cuánto tiempo tarda mi pedido?",
    a: `Todo se hace sobre pedido: normalmente 3-5 días de producción después de que apruebas tu prueba digital, más 2-5 días de envío a domicilio. ¿Tienes fecha límite? Escríbenos y te confirmamos. Excepción: las placas y stands NFC para reseñas de Google se hacen sobre pedido y están sujetos a disponibilidad; por la alta demanda pueden tardar de 2 a 3 semanas de producción, así que conviene preguntar disponibilidad. ${EVENT_LEAD.es}`,
  },
  {
    q: "¿Cómo puedo cotizar o hacer un pedido?",
    a: `Agrega tu producto al carrito y paga en línea con tarjeta, OXXO o SPEI. Si prefieres cotizar primero o necesitas algo a la medida, escríbenos por WhatsApp al 33 1895 8175 o a yume.studiomx@gmail.com. Los pedidos por WhatsApp comienzan a producirse con un anticipo del ${WHATSAPP_DEPOSIT_PCT}%.`,
    cta: { label: "Ver la tienda", href: "/productos" },
  },
  {
    q: "¿Tienen entrega local en Guadalajara?",
    a: "Sí: si estás en Guadalajara o la zona metropolitana, puedes elegir recolección en una sucursal de Casa Blanca por $20 MXN (gratis en compras de $750 MXN o más) en vez de envío a domicilio ($199 MXN, también gratis desde $750 MXN). Al pagar eliges la sucursal que te quede mejor (hay 11 en la ZMG); te avisamos por WhatsApp y correo en cuanto tu pedido esté listo, junto con el comprobante que necesitas presentar para recogerlo.",
    cta: { label: "Ver la tienda", href: "/productos" },
  },
  {
    q: "¿El envío a domicilio tiene costo?",
    a: "Sí, $199 MXN a cualquier parte de México, pero es gratis en compras de $750 MXN o más. La recolección en Casa Blanca (Guadalajara) cuesta $20 MXN y también es gratis en compras de $750 MXN o más.",
    cta: { label: "Ver la tienda", href: "/productos" },
  },
  {
    q: "¿Aceptan devoluciones o cambios?",
    a: "Solo cambiamos artículos con defectos de fábrica, porque todo se hace sobre pedido. Solicita el cambio dentro de las 48 horas posteriores a la entrega por WhatsApp o correo con tu número de pedido y fotos o video del defecto. Debes enviar el artículo de regreso a Yume y pagar el envío; al recibirlo y confirmar el defecto, te lo enviamos de nuevo.",
    cta: { label: "Ver la política de devoluciones", href: "/politica-de-devoluciones" },
  },
  {
    q: "¿Emiten factura?",
    a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación de tu pedido. Si tu empresa necesita factura, escríbenos por WhatsApp antes de pagar para que lo revisemos contigo.",
  },
];

// Single source of truth for the 3 FAQ categories shown on the FAQ page and
// (as a teaser) on the home page.
export function getFaqCategories(): FaqCategory[] {
  return [
    { label: "Generales", items: generalFaq },
    { label: "Recetarios Médicos", items: getProduct("recetario-medico-personalizado")!.faq, href: "/productos/recetario-medico-personalizado" },
    { label: "Stickers y Etiquetas con tu Logo", items: getProduct("stickers-logo-personalizado")!.faq, href: "/productos/stickers-logo-personalizado" },
    { label: "Stickers de Vinil Personalizados", items: getProduct("stickers-vinil-impermeable")!.faq, href: "/productos/stickers-vinil-impermeable" },
  ];
}

// A small, cross-category preview for the home page teaser: one question
// per category so the visitor sees the spread of topics before clicking
// through to the full page.
export function getFeaturedFaq(): FaqItem[] {
  const categories = getFaqCategories();
  // The sticker pick is found by question, not position, so adding an FAQ to the product never swaps it.
  const stickerPrice = categories[2].items.find((i) => /precio/i.test(i.q)) ?? categories[2].items[0];
  return [categories[0].items[4], categories[1].items[0], stickerPrice];
}
