import { formatMXN } from "@/lib/format";
import { UI } from "@/lib/i18n";
import { EVENT_LEAD } from "@/content/shipping";
export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  /** Preselected option on the product page when the product has variants. */
  default?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  /** Base/starting price: the lowest variant price when `variants` is set.
   * Always what schema.org Offer, MCP/A2A, and listing cards show. */
  price: number;
  currency: "MXN";
  category: string;
  specs: { label: string; value: string }[];
  description: string;
  /** Aviso sobre pedido / disponibilidad que se muestra bajo la fecha de entrega. */
  availabilityNote?: string;
  /** Short summary for <meta description>/OG: falls back to `description`
   * when unset. `description` doubles as the visible on-page paragraph, so
   * long ones need a separate, search-length-appropriate summary here. */
  metaDescription?: string;
  /** SERP <title> when it should differ from the on-page name (H1). */
  metaTitle?: string;
  details: string[];
  faq: { q: string; a: string }[];
  image?: string;
  /** Real pixel dimensions of `image`: lets the product photo frame size
   * itself to the image's actual aspect ratio instead of an arbitrary box,
   * and gives next/image a correct intrinsic size (avoids layout shift). */
  imageWidth?: number;
  imageHeight?: number;
  /** True when the customer must send their own logo/artwork for us to print: the
   * product page shows a file picker (preview only, no upload backend yet) and
   * clear instructions to attach it in the WhatsApp chat. */
  requiresImage?: boolean;
  /** Purchase options with different prices for the same physical product —
   * either different fulfillment options (e.g. with/without design work
   * included) or, for quantity-tiered products like stickers, one variant
   * per selectable quantity. When set, the customer picks one on the
   * product page and its price replaces `price`. */
  variants?: ProductVariant[];
  /** Set for products sold by piece count: any whole count from
   * `baseQty` up is buyable, the variants are just dropdown presets. */
  tiers?: TierPricing;
  sizeTiers?: Record<string, TierPricing>;
  /** Real last-edit date (ISO) of this product's page content (price, copy,
   * photos), set by hand when it changes. Feeds the sitemap's lastmod; left
   * unset rather than guessed. */
  updatedAt?: string;
  /** Shows the "trabajos realizados" infinite gallery strip on this product's page. */
  showGallery?: boolean;
  /** Shows a "Nuevo" badge on listing cards, the product page, and makes it
   * eligible for the homepage's featured-product slot. Toggle off by hand
   * once the launch window has passed: no expiry date logic, YAGNI. */
  isNew?: boolean;
  /** Needs nothing from the customer beyond picking an option, so listing
   * cards may add it to the cart directly. Everything else is personalized
   * (a design, a letterhead) and its card routes to the product page. */
  quickBuy?: boolean;
  /** Stickers: cut type and finish are chosen on the product page and ride in
   * the cart line's variantId as "<pieces>|<cut>|<finish>|<size>" (see lineVariantId). */
  lineOptions?: boolean;
}

export interface LineOption {
  id: string;
  label: { es: string; en: string };
  /** Added to the price of every piece. */
  extraPerPiece?: number;
}
const L = (es: string, en: string) => ({ es, en });
export const CUT_OPTIONS: LineOption[] = [
  { id: "troquelado", label: L("Troquelado", "Die cut") },
  { id: "semitroquelado", label: L("Semitroquelado", "Kiss cut") },
];
export const FINISH_OPTIONS: LineOption[] = [
  { id: "mate", label: L("Mate", "Matte") },
  { id: "brillante", label: L("Brillante", "Glossy") },
  { id: "holografico", label: L("Holográfico", "Holographic"), extraPerPiece: 0.5 },
];
/** Each sticker size has its own graduated per-piece rates. */
export const SIZE_OPTIONS: LineOption[] = [
  { id: "chico", label: L("Chico (hasta 4 cm)", "Small (up to 4 cm)") },
  { id: "mediano", label: L("Mediano (hasta 5.5 cm)", "Medium (up to 5.5 cm)") },
  { id: "grande", label: L("Grande (hasta 7 cm)", "Large (up to 7 cm)") },
];
const DEFAULT_SUFFIX = `|${CUT_OPTIONS[0].id}|${FINISH_OPTIONS[0].id}|${SIZE_OPTIONS[0].id}`;

/** "80|troquelado|mate" -> { base: "80", cut, finish }; ids not in the catalog come back undefined. */
export function parseVariant(variantId?: string) {
  const [base = "", cut, finish, size, ...rest] = (variantId ?? "").split("|");
  return {
    base,
    cut: CUT_OPTIONS.find((o) => o.id === cut),
    finish: FINISH_OPTIONS.find((o) => o.id === finish),
    // Carts saved before sizes existed carry only cut|finish: they price as "chico".
    size: SIZE_OPTIONS.find((o) => o.id === size) ?? SIZE_OPTIONS[0],
    shapeOk: rest.length === 0 && (cut === undefined) === (finish === undefined) && (size === undefined || SIZE_OPTIONS.some((o) => o.id === size)),
    hasSuffix: cut !== undefined || finish !== undefined,
  };
}

/** Same cut and finish as `variantId`, with a new piece count. */
export const withPieces = (variantId: string | undefined, pieces: number) => {
  const i = (variantId ?? "").indexOf("|");
  return `${pieces}${i < 0 ? "" : variantId!.slice(i)}`;
};

/** Cart-line key part that distinguishes lines of the same product (cut + finish). */
export const optionSuffix = (variantId?: string) => {
  const i = (variantId ?? "").indexOf("|");
  return i < 0 ? "" : variantId!.slice(i);
};

export const lineVariantId = (pieces: number, cutId: string, finishId: string, sizeId: string = SIZE_OPTIONS[0].id) => `${pieces}|${cutId}|${finishId}|${sizeId}`;

/** Graduated per-piece pricing for products sold by piece count. */
export interface TierPricing {
  baseQty: number;
  stepQty: number;
  /** Graduated per-piece rates, ascending `from`, first `from` is 1. */
  brackets: { from: number; rate: number }[];
}

export const MAX_PIECES = 10000;
export const firstRate = (t: TierPricing) => t.brackets[0].rate;
export const hasWholesale = (t: TierPricing) => t.brackets.length > 1;
export const tiersFor = (product: Product, variantId?: string) => product.sizeTiers?.[parseVariant(variantId).size.id] ?? product.tiers;

export function tieredPrice(t: TierPricing, qty: number): number {
  const price = t.brackets.reduce((sum, bracket, i) => sum + Math.max(0, Math.min(qty, (t.brackets[i + 1]?.from ?? qty + 1) - 1) - bracket.from + 1) * bracket.rate, 0);
  return Math.round(price * 100) / 100;
}

export function piecesForAmount(t: TierPricing, amount: number): number {
  for (let n = t.baseQty; n < MAX_PIECES; n++) if (tieredPrice(t, n) >= amount) return n;
  return MAX_PIECES;
}

export function bracketLines(t: TierPricing, lang: "es" | "en"): string[] {
  return t.brackets.map((bracket, i) => {
    const from = i === 0 ? t.baseQty : bracket.from;
    const next = t.brackets[i + 1];
    const unit = formatMXN(bracket.rate);
    return next ? UI[lang].tierRange.replace("{from}", String(from)).replace("{to}", String(next.from - 1)).replace("{unit}", unit) : UI[lang].tierRangeLast.replace("{from}", String(from)).replace("{unit}", unit);
  });
}

// Dropdown presets only: any whole piece count in [baseQty, MAX_PIECES] is
// also valid (see pieceCount), typed on the product page or in the cart.
function buildTieredVariants(t: TierPricing, presets: number, presetStep = t.stepQty): ProductVariant[] {
  return Array.from({ length: presets + 1 }, (_, step) => {
    const qty = t.baseQty + step * presetStep;
    return { id: String(qty), label: `${qty} piezas`, price: tieredPrice(t, qty), default: step === 0 };
  });
}

// Logo: mínimo 50; chico $5/$3/$2, mediano $7.50/$4.50/$3.30, grande $10.50/$8/$6.30.
const makeTiers = (baseQty: number, stepQty: number, rates: number[]): TierPricing => ({ baseQty, stepQty, brackets: [1, 80, 500].map((from, i) => ({ from, rate: rates[i] })) });
const LOGO_SIZES = { chico: makeTiers(50, 25, [5, 3, 2]), mediano: makeTiers(50, 25, [7.5, 4.5, 3.3]), grande: makeTiers(50, 25, [10.5, 8, 6.3]) };
const STICKER_TIERS = LOGO_SIZES.chico;
const stickerVariants = buildTieredVariants(STICKER_TIERS, 10);
const STICKER_BASE_PRICE = tieredPrice(STICKER_TIERS, STICKER_TIERS.baseQty);

// Vinil: mínimo 40; chico $5.50/$3.50/$2.50, mediano $8/$5/$3.80, grande $11/$8.50/$6.80.
const VINYL_SIZES = { chico: makeTiers(40, 10, [5.5, 3.5, 2.5]), mediano: makeTiers(40, 10, [8, 5, 3.8]), grande: makeTiers(40, 10, [11, 8.5, 6.8]) };
const VINYL_TIERS = VINYL_SIZES.chico;
const vinylStickerVariants = buildTieredVariants(VINYL_TIERS, 10);
const VINYL_BASE_PRICE = tieredPrice(VINYL_TIERS, VINYL_TIERS.baseQty);

export const TATTOO_TIERS: TierPricing = { baseQty: 40, stepQty: 10, brackets: [{ from: 1, rate: 7.5 }, { from: 200, rate: 7 }, { from: 501, rate: 6.5 }, { from: 801, rate: 6 }, { from: 1000, rate: 5.5 }, { from: 1500, rate: 5 }, { from: 3000, rate: 4.5 }] };

// Dulceros: $75 por pieza, mínimo 10 piezas, mismo precio a cualquier cantidad.
const DULCERO_TIERS: TierPricing = { baseQty: 10, stepQty: 1, brackets: [{ from: 1, rate: 75 }] };
const dulceroVariants = buildTieredVariants(DULCERO_TIERS, 19, 10); // presets 10→200 by 10; any count ≥ 10 can be typed
const DULCERO_BASE_PRICE = tieredPrice(DULCERO_TIERS, DULCERO_TIERS.baseQty);

export const products: Product[] = [
  {
    slug: "stickers-vinil-impermeable",
    name: "Stickers de Vinil Personalizados",
    metaTitle: "Stickers Personalizados de Vinil | Desde $5.50 c/u",
    price: VINYL_BASE_PRICE,
    currency: "MXN",
    updatedAt: "2026-12-10",
    category: "Stickers de Vinil Personalizados",
    variants: vinylStickerVariants,
    tiers: VINYL_TIERS,
    sizeTiers: VINYL_SIZES,
    lineOptions: true,
    showGallery: true,
    specs: [
      { label: "Mínimo de compra", value: "40 piezas" },
      { label: "Precio por pieza", value: "Chico (hasta 4 cm) desde $5.50 · Mediano (hasta 5.5 cm) desde $8 · Grande (hasta 7 cm) desde $11" },
      { label: "Otras medidas", value: "Más grande o algo específico: se cotiza por WhatsApp" },
      { label: "Material", value: "Vinil premium" },
      { label: "Laminado", value: "BOPP de alta calidad en todos los stickers" },
      { label: "Tipo de corte", value: "Troquelado o semitroquelado, tú eliges al pedir" },
      { label: "Acabado", value: "Mate, brillante u holográfico, como lo prefieras (holográfico +$0.50 por pieza)" },
      { label: "Resistencia", value: "Al agua, al sol y a rayones" },
      { label: "Personalización", value: "Tu diseño, personaje o foto" },
    ],
    description:
      "Stickers troquelados en vinil premium con laminado BOPP de alta calidad, resistentes al agua, al sol y a rayones: para cualquier diseño, personaje o foto que quieras convertir en sticker, no solo logos. Se venden por pieza y el precio depende del tamaño: chico (hasta 4 cm) desde $5.50 c/u, mediano (hasta 5.5 cm) desde $8 c/u y grande (hasta 7 cm) desde $11 c/u. Si necesitas una medida más grande o algo más específico, lo cotizamos por WhatsApp. Envíanos tu imagen o diseño y te mandamos una prueba digital antes de imprimir.",
    metaDescription: "Stickers personalizados de vinil impermeable con tu diseño, personaje o foto. Desde $5.50 por pieza según tamaño, mínimo 40. Envíos a todo México.",
    details: [
      "Todos con laminado BOPP de alta calidad; el acabado (mate, brillante u holográfico) lo eliges tú",
      "Vinil premium con corte a la forma del diseño: troquelado o semitroquelado, tú eliges al pedir",
      "Se venden por cantidad de piezas, mínimo 40",
      "Tres tamaños: chico hasta 4 cm (desde $5.50 c/u), mediano hasta 5.5 cm (desde $8 c/u) y grande hasta 7 cm (desde $11 c/u)",
      "¿Más grande o algo específico? Se cotiza por WhatsApp",
      "Pide la cantidad exacta que necesitas: elígela o escríbela",
      "Resistentes al agua, al sol y a rayones",
      "Ideal para tus personajes favoritos, mascotas, fotos o cualquier diseño",
      "Prueba digital antes de imprimir",
      "Mira ejemplos reales de nuestro trabajo en la galería",
    ],
    image: "/gallery/gallery-mascotas-perros-gatos.webp",
    imageWidth: 960,
    imageHeight: 1280,
    requiresImage: true,
    faq: [
      {
        q: "¿Qué es el laminado BOPP y todos los stickers lo llevan?",
        a: "Sí, todos nuestros stickers llevan laminado BOPP, una película de alta calidad muy reconocida en la industria de las etiquetas. Lo que eliges tú es el acabado: mate, brillante u holográfico. El laminado BOPP va siempre incluido, sin costo extra.",
      },
      {
        q: "¿En qué se diferencian de los Stickers y Etiquetas con tu Logo?",
        a: "Es el mismo tipo de vinil, pero con distinto mínimo y escalón de precio: Stickers y Etiquetas con tu Logo está pensado para el logo de tu negocio (desde 50 piezas), mientras que Stickers de Vinil Personalizados es para cualquier diseño, personaje, mascota o foto que quieras convertir en sticker (desde 40 piezas).",
      },
      {
        q: "¿Puedo pedir stickers de mis personajes favoritos?",
        a: "Sí, mándanos referencia del personaje o diseño que quieras y te preparamos una prueba digital antes de imprimir. Puedes ver ejemplos reales de trabajos anteriores en nuestra galería.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí, envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Cómo se vende, por planilla o por pieza?",
        a: "Se vende por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿Cuál es el precio de los stickers de vinil?",
        a: "Depende del tamaño: chico (hasta 4 cm) desde $5.50 c/u, mediano (hasta 5.5 cm) desde $8 c/u y grande (hasta 7 cm) desde $11 c/u, con mínimo de 40 piezas; desde la pieza 80 y desde la 500 el precio por pieza baja. El acabado holográfico suma $0.50 por pieza. Por ejemplo, 100 stickers chicos son $508 y 100 medianos son $737.",
      },
      {
        q: "¿Y si necesito un sticker más grande de 7 cm o una medida específica?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿El vinil resiste el agua y el sol?",
        a: "Sí, es vinil premium resistente al agua, al sol y a rayones: aguanta bien en botellas, laptops, patinetas o superficies que se mojan o se exponen al sol.",
      },
      {
        q: "¿Cuánto cuesta el envío y hay recolección en Guadalajara?",
        a: "El envío a domicilio a todo México cuesta $199 MXN y es gratis en compras de $750 MXN o más. Si estás en Guadalajara o su zona metropolitana, puedes recoger en una de las 11 sucursales Casa Blanca por $20 MXN, también gratis desde $750 MXN.",
      },
      {
        q: "¿Cuánto tarda la prueba digital?",
        a: "La prueba digital llega normalmente en un máximo de 24 horas después de tu pago, e incluye hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
    ],
  },
  {
    slug: "stickers-logo-personalizado",
    name: "Stickers y Etiquetas con tu Logo",
    metaTitle: "Etiquetas Personalizadas GDL con Logo | Desde $5 c/u",
    price: STICKER_BASE_PRICE,
    currency: "MXN",
    updatedAt: "2026-12-10",
    category: "Stickers y etiquetas personalizadas",
    variants: stickerVariants,
    tiers: STICKER_TIERS,
    sizeTiers: LOGO_SIZES,
    lineOptions: true,
    showGallery: true,
    specs: [
      { label: "Mínimo de compra", value: "50 piezas" },
      { label: "Precio por pieza", value: "Chico (hasta 4 cm) desde $5 · Mediano (hasta 5.5 cm) desde $7.50 · Grande (hasta 7 cm) desde $10.50" },
      { label: "Otras medidas", value: "Más grande o algo específico: se cotiza por WhatsApp" },
      { label: "Laminado", value: "BOPP de alta calidad en todos los stickers" },
      { label: "Tipo de corte", value: "Troquelado o semitroquelado, tú eliges al pedir" },
      { label: "Acabado", value: "Mate, brillante u holográfico, como lo prefieras (holográfico +$0.50 por pieza)" },
      { label: "Personalización", value: "Tu logo o diseño" },
      { label: "Resistencia", value: "Resistentes al agua" },
      { label: "Producción", value: "Sobre pedido" },
    ],
    description:
      "Stickers y etiquetas personalizadas con tu logo o diseño, con laminado BOPP de alta calidad y resistentes al agua: etiquetas para productos, etiquetas para empaques, bolsas y cajas de tu negocio. Se venden por pieza y el precio depende del tamaño: chico (hasta 4 cm) desde $5 c/u, mediano (hasta 5.5 cm) desde $7.50 c/u y grande (hasta 7 cm) desde $10.50 c/u. Si necesitas una medida más grande o algo más específico, lo cotizamos por WhatsApp. Envíanos tu imagen (o el diseño que quieras convertir en etiqueta) y te mandamos una prueba digital antes de imprimir.",
    metaDescription: "Etiquetas y stickers con tu logo para productos y empaques, resistentes al agua. Desde $5 por pieza según tamaño, mínimo 50. Envíos a todo México.",
    details: [
      "Todos con laminado BOPP de alta calidad; el acabado (mate, brillante u holográfico) lo eliges tú",
      "Se venden por cantidad de piezas, mínimo 50",
      "Tres tamaños: chico hasta 4 cm (desde $5 c/u), mediano hasta 5.5 cm (desde $7.50 c/u) y grande hasta 7 cm (desde $10.50 c/u)",
      "¿Más grande o algo específico? Se cotiza por WhatsApp",
      "Pide la cantidad exacta que necesitas: elígela o escríbela",
      "Resistentes al agua",
      "Imprimimos tu logo o el diseño que nos envíes",
      "Prueba digital antes de imprimir",
      "Ideal como etiquetas para productos y empaques, y para laptops, agendas y regalos",
    ],
    image: "/stickers-logo-muestra.webp",
    imageWidth: 900,
    imageHeight: 1164,
    requiresImage: true,
    faq: [
      {
        q: "¿Qué es el laminado BOPP y todos los stickers lo llevan?",
        a: "Sí, todos nuestros stickers llevan laminado BOPP, una película de alta calidad muy reconocida en la industria de las etiquetas. Lo que eliges tú es el acabado: mate, brillante u holográfico. El laminado BOPP va siempre incluido, sin costo extra.",
      },
      {
        q: "¿Cómo se vende la etiqueta, por hoja o por pieza?",
        a: "Se vende por cantidad de piezas, no por hoja.",
      },
      {
        q: "¿Cuál es la cantidad mínima de compra?",
        a: "A partir de 50 piezas.",
      },
      {
        q: "¿Puedo elegir distintas cantidades?",
        a: "Sí: elige una cantidad rápida de la lista (50, 75, 100, 125...) o escribe la cantidad exacta que necesitas, desde 50 piezas. Si vuelves a agregar el mismo producto, se suma a las piezas que ya tienes en tu carrito.",
      },
      {
        q: "¿Cuál es el precio de las etiquetas?",
        a: "Depende del tamaño: chico (hasta 4 cm) desde $5 c/u, mediano (hasta 5.5 cm) desde $7.50 c/u y grande (hasta 7 cm) desde $10.50 c/u, con mínimo de 50 piezas; desde la pieza 80 y desde la 500 el precio por pieza baja. El acabado holográfico suma $0.50 por pieza. Por ejemplo, 100 etiquetas chicas son $458 y 100 medianas son $687. Si necesitas más de 7 cm o una medida específica, cotizamos por WhatsApp.",
      },
      {
        q: "¿Las etiquetas son resistentes al agua?",
        a: "Sí, todas nuestras etiquetas son resistentes al agua.",
      },
      {
        q: "¿Puedo usar mi propio logo o diseño?",
        a: "Sí, puedes enviar tu logo/diseño en formato editable o lo diseñamos contigo.",
      },
      {
        q: "¿Cuánto cuesta el envío y hay recolección en Guadalajara?",
        a: "El envío a domicilio a todo México cuesta $199 MXN y es gratis en compras de $750 MXN o más. Si estás en Guadalajara o su zona metropolitana, puedes recoger en una de las 11 sucursales Casa Blanca por $20 MXN, también gratis desde $750 MXN.",
      },
      {
        q: "¿Cuánto tarda la prueba digital?",
        a: "La prueba digital llega normalmente en un máximo de 24 horas después de tu pago, e incluye hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si tu empresa necesita factura, escríbenos por WhatsApp antes de pagar.",
      },
    ],
  },
  {
    slug: "tatuajes-temporales-personalizados",
    name: "Tatuajes temporales personalizados",
    price: tieredPrice(TATTOO_TIERS, TATTOO_TIERS.baseQty),
    currency: "MXN",
    updatedAt: "2026-12-10",
    category: "Tatuajes temporales personalizados",
    tiers: TATTOO_TIERS,
    variants: buildTieredVariants(TATTOO_TIERS, 10),
    requiresImage: true,
    isNew: true,
    image: "/gallery/gallery-tatuajes-estampillas-sin-cara-cuello.webp",
    imageWidth: 1067,
    imageHeight: 1600,
    description: "Tatuajes temporales de 5 x 5 cm con tu diseño, desde 40 piezas. Otras medidas se cotizan por WhatsApp.",
    specs: [{ label: "Tamaño", value: "5 x 5 cm" }, { label: "Mínimo", value: "40 piezas" }, { label: "Producción", value: "2-3 días hábiles después de aprobar la prueba digital" }],
    details: ["Tu diseño en tatuajes temporales", "Prueba digital antes de producir", "Otras medidas por WhatsApp"],
    faq: [{ q: "¿Cuál es el pedido mínimo?", a: "40 piezas de 5 x 5 cm. Para otras medidas, escríbenos por WhatsApp." }],
  },
  {
    slug: "dulceros-personalizados",
    name: "Dulceros Personalizados tipo Lunch Box",
    metaTitle: "Dulceros para Niños y Fiestas Personalizados | $75",
    price: DULCERO_BASE_PRICE,
    currency: "MXN",
    updatedAt: "2026-10-17",
    category: "Dulceros y cajitas para fiestas",
    variants: dulceroVariants,
    tiers: DULCERO_TIERS,
    isNew: true,
    specs: [
      { label: "Precio", value: "$75 por pieza" },
      { label: "Mínimo de compra", value: "10 piezas" },
      { label: "Medidas", value: "15.7 × 11.7 × 9.9 cm (6.2 × 4.6 × 3.9 in)" },
      { label: "Material", value: "Cartulina opalina" },
      { label: "Personalización", value: "Nombre y temática" },
      { label: "Entrega", value: "Armada y vacía (sin dulces), lista para llenar" },
    ],
    description:
      "Dulceros personalizados tipo lunch box: cajita con asa de cartulina opalina, de 15.7 × 11.7 × 9.9 cm, decorada con el nombre y la temática que elijas. Para cumpleaños, fiestas infantiles, bautizos, graduaciones, Navidad, eventos sociales y eventos de empresa (con tu logo). Cuestan $75 por pieza, con pedido mínimo de 10, y te llegan armados y vacíos (no incluyen dulces), listos para llenar. Te mandamos una prueba digital del diseño antes de producir.",
    metaDescription: "Dulceros para niños y fiestas tipo lunch box con nombre y temática, de cartulina opalina y armados. $75 por pieza, mínimo 10. Envíos a todo México.",
    details: [
      "$75 por pieza, mínimo 10 piezas: pide la cantidad exacta de invitados",
      "Caja tipo lunch box con asa, 15.7 × 11.7 × 9.9 cm",
      "Cartulina opalina",
      "Incluye el nombre y la temática que elijas (o el logo de tu empresa)",
      "Te llegan armados y vacíos (sin dulces), listos para llenar",
      "Prueba digital del diseño antes de producir",
      "Para cumpleaños, fiestas infantiles, bautizos, graduaciones, Navidad y eventos de empresa",
    ],
    image: "/dulcero-personalizado-lunch-box.webp",
    imageWidth: 960,
    imageHeight: 1280,
    requiresImage: true,
    faq: [
      {
        q: "¿Cuánto cuestan los dulceros personalizados?",
        a: "$75 por pieza, con pedido mínimo de 10 piezas. Por ejemplo, 10 dulceros son $750 (y con eso ya tienes envío gratis a todo México), 20 son $1,500 y 30 son $2,250.",
      },
      {
        q: "¿Qué medidas tiene el dulcero?",
        a: "La caja mide 15.7 × 11.7 × 9.9 cm (6.2 × 4.6 × 3.9 pulgadas), con asa para cargarla. Cabe una buena porción de dulces, un juguetito y algún detalle.",
      },
      {
        q: "¿De qué material es?",
        a: "De cartulina opalina: una cartulina lisa y firme que da buen acabado a la impresión.",
      },
      {
        q: "¿Qué incluye la personalización?",
        a: "El nombre (del festejado, los novios o tu empresa) y la temática que elijas: un personaje, colores, un deporte, un estilo navideño o el logo de tu marca. Te mandamos una prueba digital para que la apruebes antes de producir.",
      },
      {
        q: "¿Llegan armados?",
        a: "Sí, te llegan armados, listos para llenar con dulces o detalles.",
      },
      {
        q: "¿Incluyen dulces?",
        a: "No, el dulcero llega vacío: tú eliges los dulces o detalles que van dentro. Si necesitas ideas, tenemos una guía de qué poner en un dulcero según la edad de los invitados.",
      },
      {
        q: "¿Sirven para eventos de empresa?",
        a: "Sí: con el logo y los colores de tu empresa funcionan para posadas, aniversarios, kits de bienvenida, lanzamientos y eventos con clientes.",
      },
      {
        q: "¿Con cuánto tiempo debo pedirlos?",
        a: `La producción toma de 3 a 5 días hábiles después de aprobar tu prueba digital, más el envío (2 a 5 días) o 1 día hábil más si lo recoges en una sucursal Casa Blanca de Guadalajara. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si es para tu empresa y necesitas factura, escríbenos por WhatsApp antes de pagar.",
      },
    ],
  },
  {
    slug: "placa-resena-google-nfc",
    availabilityNote: "Este producto se hace sobre pedido y está sujeto a disponibilidad. Por la alta demanda, la producción puede tardar de 2 a 3 semanas. Es mejor preguntar disponibilidad antes de pagar.",
    name: "Placa para Reseñas de Google (NFC y QR)",
    price: 140,
    currency: "MXN",
    category: "Placas y Stands NFC para Reseñas de Google",
    isNew: true,
    quickBuy: true,
    specs: [
      { label: "Tamaño", value: "12 × 12 cm" },
      { label: "Grosor", value: "0.2 cm" },
      { label: "Colores disponibles", value: "Blanco y Negro" },
      { label: "Tecnología", value: "NFC + Código QR" },
      { label: "Instalación", value: "Ninguna, se entrega lista para usar" },
      { label: "Producción", value: "Sobre pedido" },
    ],
    metaTitle: "Placa NFC para reseñas de Google | desde $140",
    description:
      "Placa para conseguir más reseñas de Google, con tecnología NFC y código QR, ideal para mostrador, caja o mesa. La configuramos con el enlace de tu negocio antes de enviártela: el NFC ya está programado y el QR ya está listo para usar, no necesitas instalar ni configurar nada, ni pagar ninguna suscripción. Incluye adhesivo para pegarla donde prefieras. Disponible en blanco o negro.",
    metaDescription: "Placa NFC y QR para reseñas de Google, desde 1 pieza por $140. Se entrega programada con tu enlace, sin app ni suscripción; adhesivo incluido.",
    updatedAt: "2026-11-13",
    details: [
      "Tus clientes tocan con el celular (NFC) o escanean el QR: ambos llevan directo a dejar una reseña en Google",
      "Se entrega configurada con el enlace de tu negocio: NFC y QR listos para usar",
      "No necesita ninguna aplicación ni suscripción: pago único, funciona con la cámara y el NFC del teléfono del cliente",
      "Incluye adhesivo para pegarla en mostrador, caja o mesa",
      "Disponible en blanco o negro",
      "12 × 12 cm, 0.2 cm de grosor",
      "También disponible con base para escritorio: ver Stand para Reseñas de Google",
      "Opcional: con tu logo personalizado por $155 (nos lo envías por WhatsApp)",
    ],
    image: "/placa-resena-google-nfc-colores.webp",
    imageWidth: 781,
    imageHeight: 781,
    variants: [
      { id: "blanco", label: "Blanco", price: 140, default: true },
      { id: "negro", label: "Negro", price: 140 },
      { id: "blanco-logo", label: "Blanco con tu logo", price: 155 },
      { id: "negro-logo", label: "Negro con tu logo", price: 155 },
    ],
    faq: [
      {
        q: "¿Necesito configurar el NFC o el QR yo mismo?",
        a: "No. Nosotros programamos el NFC y generamos el código QR con el enlace de tu reseña de Google antes de enviarte tu placa: la recibes lista para usar.",
      },
      {
        q: "¿Cómo le doy a Yume el enlace de mi negocio en Google?",
        a: "Después de tu compra te lo pedimos por WhatsApp (el enlace de tu reseña o el nombre exacto de tu negocio en Google) para configurar tu placa antes de producirla.",
      },
      {
        q: "¿Necesita alguna aplicación para funcionar?",
        a: "No. El cliente solo acerca su teléfono para leer el NFC o escanea el QR con la cámara, sin instalar nada.",
      },
      {
        q: "¿Cómo se pega la placa?",
        a: "Incluye adhesivo en la parte trasera, lista para pegarse en mostrador, caja o mesa.",
      },
      {
        q: "¿En qué colores está disponible?",
        a: "Blanco y negro, mismo precio en ambos.",
      },
      {
        q: "¿Cuál es la diferencia con el Stand con base?",
        a: "Es la misma placa y la misma configuración lista para usar; el Stand agrega una base para colocarla de pie sobre un escritorio o mostrador sin necesidad de pegarla.",
      },
      { q: "¿Tiene mensualidad o suscripción?", a: "No. Es un pago único, sin suscripción ni mensualidad." },
      { q: "¿Es para un solo negocio o para varias sucursales?", a: "Se configura con el enlace de reseñas de tu negocio. La pieza no incluye una plataforma para administrar varias sucursales." },
      { q: "¿Hace falta un dashboard?", a: "No. La pieza de Yume no tiene dashboard; administras las reseñas en tu propio perfil de empresa de Google." },
      { q: "¿Cuánto tarda en llegar?", a: "Se hace sobre pedido y está sujeto a disponibilidad. Normalmente son 3-5 días hábiles de producción y 2-5 de envío, pero por la alta demanda la producción puede tardar de 2 a 3 semanas. Te recomendamos preguntar disponibilidad por WhatsApp antes de pagar." },
    ],
  },
  {
    slug: "stand-resena-google-nfc",
    availabilityNote: "Este producto se hace sobre pedido y está sujeto a disponibilidad. Por la alta demanda, la producción puede tardar de 2 a 3 semanas. Es mejor preguntar disponibilidad antes de pagar.",
    name: "Stand para Reseñas de Google (NFC y QR)",
    price: 200,
    currency: "MXN",
    category: "Placas y Stands NFC para Reseñas de Google",
    isNew: true,
    quickBuy: true,
    specs: [
      { label: "Alto", value: "12.75 cm" },
      { label: "Ancho", value: "7.6 cm" },
      { label: "Profundidad de la base", value: "5 cm" },
      { label: "Colores disponibles", value: "Blanco y Negro" },
      { label: "Tecnología", value: "NFC + Código QR" },
      { label: "Instalación", value: "Ninguna, se entrega lista para usar" },
      { label: "Producción", value: "Sobre pedido" },
    ],
    metaTitle: "Stand NFC para reseñas de Google | desde $200",
    description:
      "Stand con base para conseguir más reseñas de Google, con tecnología NFC y código QR, para colocar de pie sobre mostrador, caja o mesa sin necesidad de pegarlo. La configuramos con el enlace de tu negocio antes de enviártelo: el NFC ya está programado y el QR ya está listo para usar, no necesitas instalar ni configurar nada, ni pagar ninguna suscripción. Disponible en blanco o negro.",
    metaDescription: "Stand NFC y QR (soporte de pie) para reseñas de Google, desde 1 pieza por $200. Blanco o negro, sin app ni suscripción.",
    updatedAt: "2026-11-13",
    details: [
      "Tus clientes tocan con el celular (NFC) o escanean el QR: ambos llevan directo a dejar una reseña en Google",
      "Se entrega configurado con el enlace de tu negocio: NFC y QR listos para usar",
      "No necesita ninguna aplicación ni suscripción: pago único, funciona con la cámara y el NFC del teléfono del cliente",
      "Base independiente: se coloca de pie, no necesita pegamento ni cinta",
      "Disponible en blanco o negro",
      "12.75 cm de alto, 7.6 cm de ancho, base de 5 cm de profundidad",
      "También disponible sin base, con adhesivo: ver Placa para Reseñas de Google",
      "Opcional: con tu logo personalizado por $215 (nos lo envías por WhatsApp)",
    ],
    // The two-color shot leads; white and black follow as the second and third photos.
    image: "/stand-resena-google-nfc-colores.webp",
    imageWidth: 781,
    imageHeight: 781,
    variants: [
      { id: "blanco", label: "Blanco", price: 200, default: true },
      { id: "negro", label: "Negro", price: 200 },
      { id: "blanco-logo", label: "Blanco con tu logo", price: 215 },
      { id: "negro-logo", label: "Negro con tu logo", price: 215 },
    ],
    faq: [
      { q: "¿Qué es un stand o soporte NFC para reseñas?", a: "Es un soporte con base que se coloca de pie sobre un mostrador o mesa, sin necesidad de pegarlo. Su NFC y QR llevan al enlace de reseñas y se entrega ya configurado." },
      {
        q: "¿Necesito configurar el NFC o el QR yo mismo?",
        a: "No. Nosotros programamos el NFC y generamos el código QR con el enlace de tu reseña de Google antes de enviarte tu stand: lo recibes listo para usar.",
      },
      {
        q: "¿Cómo le doy a Yume el enlace de mi negocio en Google?",
        a: "Después de tu compra te lo pedimos por WhatsApp (el enlace de tu reseña o el nombre exacto de tu negocio en Google) para configurar tu stand antes de producirlo.",
      },
      {
        q: "¿Necesita alguna aplicación para funcionar?",
        a: "No. El cliente solo acerca su teléfono para leer el NFC o escanea el QR con la cámara, sin instalar nada.",
      },
      {
        q: "¿Necesito pegarlo a algo?",
        a: "No, tiene base propia y se coloca de pie sobre cualquier superficie plana.",
      },
      {
        q: "¿En qué colores está disponible?",
        a: "Blanco y negro, mismo precio en ambos.",
      },
      {
        q: "¿Cuál es la diferencia con la Placa sin base?",
        a: "Es la misma configuración lista para usar; la Placa no tiene base, se pega con el adhesivo incluido, y cuesta menos.",
      },
      { q: "¿Tiene mensualidad o suscripción?", a: "No. Es un pago único, sin suscripción ni mensualidad." },
      { q: "¿Es para un solo negocio o para varias sucursales?", a: "Se configura con el enlace de reseñas de tu negocio. La pieza no incluye una plataforma para administrar varias sucursales." },
      { q: "¿Hace falta un dashboard?", a: "No. La pieza de Yume no tiene dashboard; administras las reseñas en tu propio perfil de empresa de Google." },
      { q: "¿Cuánto tarda en llegar?", a: "Se hace sobre pedido y está sujeto a disponibilidad. Normalmente son 3-5 días hábiles de producción y 2-5 de envío, pero por la alta demanda la producción puede tardar de 2 a 3 semanas. Te recomendamos preguntar disponibilidad por WhatsApp antes de pagar." },
    ],
  },
  {
    slug: "recetario-medico-personalizado",
    name: "Recetario Médico Personalizado",
    metaTitle: "Recetario Médico Personalizado | 100 hojas $320",
    price: 320,
    currency: "MXN",
    updatedAt: "2026-10-17",
    category: "Papelería Creativa Personalizada",
    specs: [
      { label: "Hojas", value: "100" },
      { label: "Tamaño", value: "Media Carta (14 × 21.5 cm)" },
      { label: "Papel", value: "Papel Bond 90 gr" },
      { label: "Color", value: "Blanco" },
      { label: "Producción", value: "Sobre pedido" },
    ],
    description:
      "Recetario médico personalizado de 100 hojas, tamaño Media Carta (14 x 21.5 cm), papel Bond de 90 gr. Diseñamos el membrete con tus datos profesionales (nombre, cédula, especialidad, dirección del consultorio) antes de imprimir, para que apruebes el diseño final antes de producción.",
    metaDescription: "Recetario médico personalizado de 100 hojas, media carta, papel bond 90 g. Desde $320; con diseño de membrete, $400. Prueba digital antes de imprimir.",
    details: [
      "100 hojas por recetario",
      "Tamaño Media Carta (14 cm × 21.5 cm)",
      "Papel Bond 90 gr, blanco",
      "Membrete personalizado con tus datos profesionales",
      "Envías tu diseño en formato editable o lo diseñamos contigo",
      "Cada pieza se aprueba contigo antes de producirse",
    ],
    requiresImage: true,
    image: "/recetario-medico.webp",
    variants: [
      { id: "sin-diseno", label: "Sin diseño: ya tienes tu diseño listo", price: 320, default: true },
      { id: "con-diseno", label: "Con diseño: lo diseñamos contigo", price: 400 },
    ],
    faq: [
      {
        q: "¿Cuál es el precio del recetario médico?",
        a: "Dos opciones: si ya tienes tu diseño, el costo es de $320; si no tienes diseño y necesitas que lo hagamos, el costo es de $400.",
      },
      {
        q: "¿Qué tamaño tiene el recetario?",
        a: "Media Carta (14 cm × 21.5 cm).",
      },
      {
        q: "¿Qué tipo de papel se usa?",
        a: "Papel Bond 90 gr.",
      },
      {
        q: "¿Cómo envío mi diseño?",
        a: "Puedes enviar tu diseño en formato editable, o lo diseñamos contigo desde cero.",
      },
      {
        q: "¿El recetario se produce sin mi aprobación?",
        a: "No, cada pieza se aprueba contigo antes de producirse.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si la necesitas para tu consultorio o clínica, escríbenos por WhatsApp antes de pagar.",
      },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const hasVariants = (product: Product) => Boolean(product.variants && product.variants.length > 0);

export const productDisplayPrice = (product: Product) =>
  hasVariants(product) ? Math.min(...product.variants!.map((v) => v.price)) : product.price;

export const defaultVariantId = (product: Product): string | undefined => {
  if (!hasVariants(product)) return undefined;
  return (product.variants!.find((v) => v.default) ?? product.variants![0]).id + (product.lineOptions ? DEFAULT_SUFFIX : "");
};

/** Piece count encoded in `variantId` for a per-piece product, when valid. */
export const pieceCount = (product: Product, variantId?: string): number | null => {
  if (!product.tiers || !variantId) return null;
  const v = parseVariant(variantId);
  if (!/^\d+$/.test(v.base) || !v.shapeOk) return null;
  // Option products need both choices; the rest must not carry any.
  if (product.lineOptions ? !(v.cut && v.finish) : v.hasSuffix) return null;
  const qty = Number(v.base);
  return qty >= product.tiers.baseQty && qty <= MAX_PIECES ? qty : null;
};

/** True when this cart line needs a logo/design file: the product always does
 * (stickers) or the buyer picked a "-logo" variant (NFC plate/stand). */
export const lineNeedsDesign = (product: Product, variantId?: string): boolean =>
  Boolean(product.requiresImage) || Boolean(variantId?.endsWith("-logo"));

export const isValidVariant = (product: Product, variantId?: string): boolean =>
  !hasVariants(product) ||
  pieceCount(product, variantId) !== null ||
  (!product.lineOptions && product.variants!.some((v) => v.id === variantId));

export const resolvePrice = (product: Product, variantId?: string): number => {
  const pieces = pieceCount(product, variantId);
  if (pieces !== null) {
    const v = parseVariant(variantId);
    const extra = (v.finish?.extraPerPiece ?? 0);
    return Math.round((tieredPrice(tiersFor(product, variantId)!, pieces) + extra * pieces) * 100) / 100;
  }
  const variant = product.variants?.find((v) => v.id === variantId);
  return variant ? variant.price : product.price;
};

export const cartItemLabel = (product: Product, variantId?: string): string => {
  const pieces = pieceCount(product, variantId);
  if (pieces !== null) {
    const v = parseVariant(variantId);
    return [`${product.name}: ${pieces} piezas`, v.cut?.label.es, v.finish?.label.es, product.lineOptions ? v.size.label.es : undefined].filter(Boolean).join(" · ");
  }
  const variant = product.variants?.find((v) => v.id === variantId);
  return variant ? `${product.name}: ${variant.label}` : product.name;
};

const TABLE_LABELS: Record<string, { es: string; en: string }> = {
  "stickers-vinil-impermeable": { es: "Stickers de vinil", en: "Vinyl stickers" },
  "stickers-logo-personalizado": { es: "Etiquetas con tu logo", en: "Logo labels" },
  "dulceros-personalizados": { es: "Dulceros", en: "Favor boxes" },
};

/** Blog/product price table, one column per sticker size (chico/mediano/grande),
 * computed from the catalog so it can never drift from what the cart charges.
 * One product: rows are quantities. Several: a leading product column. Products
 * without sizes (dulceros) show their single price under the first size. */
export function sizeTable(slugs: string[], quantities: number[], lang: "es" | "en"): { headers: string[]; rows: string[][] } {
  const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const each = lang === "en" ? "each" : "c/u";
  const multi = slugs.length > 1;
  const rows = slugs.flatMap((slug) => {
    const product = getProduct(slug)!;
    return quantities.map((q) => {
      const cells = SIZE_OPTIONS.map((size, i) => {
        if (!product.lineOptions && i > 0) return "—";
        const total = product.lineOptions ? resolvePrice(product, lineVariantId(q, CUT_OPTIONS[0].id, FINISH_OPTIONS[0].id, size.id)) : tieredPrice(product.tiers!, q);
        return `${fmt(total)} (${fmt(total / q)} ${each})`;
      });
      return [...(multi ? [TABLE_LABELS[slug]?.[lang] ?? product.name] : []), `${q} ${lang === "en" ? "pieces" : "piezas"}`, ...cells];
    });
  });
  return {
    headers: [...(multi ? [lang === "en" ? "Product" : "Producto"] : []), lang === "en" ? "Pieces" : "Piezas", ...SIZE_OPTIONS.map((o) => o.label[lang])],
    rows,
  };
}
