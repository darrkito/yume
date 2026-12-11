import { EVENT_LEAD } from "@/content/shipping";
import Link from "next/link";
import { tattooItems } from "@/content/gallery";
import { getGalleryItemsEn } from "@/content/gallery.en";
import { waLink } from "@/content/site";
import { breadcrumbSchema, productPageSchema } from "@/lib/seo";
import { getProduct } from "@/content/products";
import { getProductTranslation } from "@/content/products.en";
import { ProductMedia } from "@/components/ProductMedia";
import { ProductDetails } from "@/components/ProductDetails";
import { ShareButton } from "@/components/ShareButton";
import { LocalPickup } from "@/components/LocalPickup";
import { RelatedProducts } from "@/components/RelatedProducts";
import { FaqQuestion } from "@/components/FaqAccordion";
import { ProductPurchase } from "@/components/ProductPurchase";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ZoomPhotos } from "@/components/ZoomPhotos";
import { ShopCta } from "@/components/ShopCta";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    path: "/productos/tatuajes-temporales-personalizados",
    home: "Inicio",
    products: "Tienda",
    productsHref: "/productos",
    h1: "Tatuajes temporales personalizados en Guadalajara",
    intro:
      "Tatuajes temporales de 5 x 5 cm con tu logo o diseño, hechos a la medida para eventos, activaciones de marca, bodas y fiestas. Los producimos en Guadalajara y los enviamos a todo México. ¿Necesitas otra medida? La cotizamos por WhatsApp.",
    specsTitle: "Lo esencial",
    specs: [
      ["Tamaño", "5 x 5 cm en la tienda en línea. ¿Otra medida? La cotizamos por WhatsApp"],
      ["Duración", "De unas horas a un par de días, según la zona y cuánto se frote. El fabricante del papel indica 48 horas o más sin frotar"],
      ["Tintas", "Aptas para la piel, de uso externo"],
      ["Dónde se aplican", "Brazo, muñeca, mano, cuello y pierna (fotos reales abajo). No en ojos ni sobre piel lastimada"],
      ["Edad", "El fabricante no marca edad mínima. En menores, con supervisión de un adulto y una prueba previa en un área pequeña"],
      ["Producción", `2-3 días hábiles después de aprobar tu prueba digital. ${EVENT_LEAD.es}`],
      ["Precio y mínimo", "Desde $7.50 c/u, mínimo 40 piezas. El precio por pieza baja desde la pieza 200, 501, 801, 1,000, 1,500 y 3,000"],
      ["Prueba digital", "Antes de producir, con hasta 2 rondas de ajustes"],
    ],
    stepsTitle: "Cómo pedirlos",
    steps: [
      "Elige la cantidad, sube tu diseño y paga en línea (o escríbenos por WhatsApp si quieres otra medida).",
      "Te mandamos la prueba digital y la apruebas (hasta 2 rondas de ajustes).",
      "Producimos en 2-3 días hábiles y te lo enviamos a todo México o lo recoges en Casa Blanca, Guadalajara.",
      "Los pedidos por WhatsApp inician producción con un anticipo del 50%.",
    ],
    usesTitle: "Para qué eventos",
    uses: [
      ["Bodas", "Iniciales, la fecha o la foto de la pareja para tus invitados."],
      ["XV años y cumpleaños", "El nombre, un personaje o la foto de quien festeja."],
      ["Eventos de empresa y activaciones", "Tu logo para lanzamientos, stands y posadas."],
      ["Fiestas infantiles", "Personajes favoritos, siempre aplicados con supervisión de un adulto."],
    ],
    galleryTitle: "Tatuajes que hemos hecho",
    galleryBody: "Fotos reales de pedidos recientes, aplicados en piel: estampillas, personajes y fotos personalizadas.",
    photosTitle: "Tu foto, hecha tatuaje",
    photosBody: "Recortamos la silueta de tus fotos de pareja o de infancia. Así se ven las hojas y ya aplicados.",
    galleryAll: "Ver toda la galería",
    careTitle: "Cómo se aplican y se retiran",
    care: [
      "Elige tu tatuaje y retira la película de plástico protectora.",
      "Colócalo hacia abajo, con el diseño directamente sobre la piel limpia y seca.",
      "Humedece muy bien el papel con agua y presiona con tu mano durante 20-30 segundos.",
      "Retira suavemente el papel y espera unos segundos a que seque bien antes de tocar el tatuaje.",
    ],
    careRemove: "Para retirarlo: usa aceite corporal, crema o alcohol y frota suavemente. Se entregan con una tarjeta de instrucciones como esta.",
    faqTitle: "Preguntas frecuentes",
    faq: [
      ["¿Cuánto duran los tatuajes temporales?", "Depende de la zona y de cuánto se frote: de unas horas a un par de días. El fabricante del papel indica 48 horas o más si no se frotan, así que son ideales para un evento, una fiesta o una activación."],
      ["¿Son seguros para la piel?", "Usamos tintas aptas para la piel y son de uso externo. No los apliques en los ojos ni sobre piel lastimada. Si tienes piel sensible o alergias, prueba primero con uno pequeño."],
      ["¿Se pueden usar en niños? ¿Desde qué edad?", "El fabricante del papel no indica una edad mínima. Como precaución, que un adulto los aplique y supervise, haz primero una prueba en un área pequeña y evita ojos, boca y piel lastimada."],
      ["¿En qué partes del cuerpo se pueden poner?", "Las fotos de esta página son en brazo, muñeca, mano, cuello y pierna. Si lo quieres en la cara, evita la zona de los ojos y la piel lastimada, y haz una prueba pequeña antes."],
      ["¿Tienen certificaciones dermatológicas?", "El fabricante del papel no publica certificaciones dermatológicas ni de normas específicas. Si tu evento o marca las necesita, escríbenos antes de cotizar para revisarlo."],
      ["¿Cómo se quitan?", "Con aceite corporal, crema o alcohol, frotando suavemente. También se van solos con el paso de los días."],
      ["¿De qué tamaño pueden ser?", "En línea vendemos 5 x 5 cm. Para otra medida, escríbenos por WhatsApp."],
      ["¿Cuánto cuestan y cuál es el pedido mínimo?", "Mínimo 40 piezas de 5 x 5 cm. Las piezas 1-199 cuestan $7.50 c/u, 200-500 $7.00, 501-800 $6.50, 801-999 $6.00, 1,000-1,499 $5.50, 1,500-2,999 $5.00 y desde la 3,000 $4.50. Cada pieza paga la tarifa de su rango. Otras medidas se cotizan por WhatsApp."],
      ["¿Cuánto tardan?", `La producción toma 2-3 días hábiles después de aprobar la prueba digital, más el envío a tu ciudad o la recolección en Casa Blanca. ${EVENT_LEAD.es}`],
    ],
    cta: "¿Otro tamaño? Cotízalo por WhatsApp",
    wa: "Hola, quiero cotizar tatuajes temporales personalizados.\n\nTamaño:\nCantidad:\n¿Ya tengo diseño? (sí / no):",
    moreTitle: "Guías relacionadas",
    more: [
      ["¿Cuánto duran los tatuajes temporales y cómo se quitan?", "/blog/cuanto-duran-los-tatuajes-temporales-y-como-quitarlos"],
      ["Tatuajes temporales para eventos y marcas", "/blog/tatuajes-temporales-personalizados-para-eventos"],
      ["Tatuajes temporales para bodas, eventos y fiestas", "/blog/tatuajes-temporales-para-boda-eventos-y-fiestas"],
    ],
    serviceName: "Tatuajes temporales personalizados",
  },
  en: {
    path: "/en/products/custom-temporary-tattoos",
    home: "Home",
    products: "Shop",
    productsHref: "/en/products",
    h1: "Custom temporary tattoos in Guadalajara",
    intro:
      "Temporary tattoos in 5 x 5 cm with your logo or design, made to order for events, brand activations, weddings, and parties. We produce them in Guadalajara and ship across Mexico. Need another size? We quote it on WhatsApp.",
    specsTitle: "The essentials",
    specs: [
      ["Size", "5 x 5 cm in the online store. Another size? We quote it on WhatsApp"],
      ["Wear time", "A few hours to a couple of days, depending on the area and how much it is rubbed. The paper maker states 48 hours or more if left untouched"],
      ["Inks", "Skin-safe, for external use"],
      ["Where to apply", "Arm, wrist, hand, neck, and leg (real photos below). Not on eyes or broken skin"],
      ["Age", "The maker gives no minimum age. For children, an adult should supervise and do a small patch test first"],
      ["Production", `2-3 business days after you approve your digital proof. ${EVENT_LEAD.en}`],
      ["Price and minimum", "From $7.50 each, minimum 40 pieces. The per-piece rate drops from piece 200, 501, 801, 1,000, 1,500 and 3,000"],
      ["Digital proof", "Before production, with up to 2 rounds of adjustments"],
    ],
    stepsTitle: "How to order",
    steps: [
      "Choose the quantity, upload your design and pay online (or message us on WhatsApp for another size).",
      "We send the digital proof and you approve it (up to 2 rounds of adjustments).",
      "We produce in 2-3 business days and ship across Mexico, or you pick up at Casa Blanca, Guadalajara.",
      "WhatsApp orders start production with a 50% deposit.",
    ],
    usesTitle: "What events they suit",
    uses: [
      ["Weddings", "Initials, the date, or a photo of the couple for your guests."],
      ["XV años and birthdays", "A name, a character, or a photo of the guest of honor."],
      ["Company events and activations", "Your logo for launches, booths, and year-end parties."],
      ["Kids' parties", "Favorite characters, always applied with adult supervision."],
    ],
    galleryTitle: "Tattoos we have made",
    galleryBody: "Real photos of recent orders, applied on skin: stamps, characters, and custom photos.",
    photosTitle: "Your photo, as a tattoo",
    photosBody: "We cut out the outline of your couple or childhood photos. Here are the sheets and the applied result.",
    galleryAll: "See the full gallery",
    careTitle: "How to apply and remove them",
    care: [
      "Pick your tattoo and peel off the protective plastic film.",
      "Place it face down, with the design directly on clean, dry skin.",
      "Soak the paper well with water and press with your hand for 20-30 seconds.",
      "Gently peel the paper off and wait a few seconds for it to dry before touching the tattoo.",
    ],
    careRemove: "To remove: use body oil, lotion, or rubbing alcohol and rub gently. They come with an instruction card like this one.",
    faqTitle: "Frequently asked questions",
    faq: [
      ["How long do temporary tattoos last?", "It depends on the area and how much they are rubbed: a few hours to a couple of days. The paper maker states 48 hours or more if left untouched, so they suit an event, a party, or an activation."],
      ["Are they safe for skin?", "We use skin-safe inks and they are for external use. Do not apply them on the eyes or on broken skin. If you have sensitive skin or allergies, try a small one first."],
      ["Can children use them? From what age?", "The paper maker gives no minimum age. As a precaution, have an adult apply and supervise them, do a small patch test first, and avoid eyes, mouth, and broken skin."],
      ["Where on the body can they go?", "The photos on this page show arm, wrist, hand, neck, and leg. If you want one on the face, avoid the eye area and broken skin, and do a small test first."],
      ["Do they have dermatological certifications?", "The paper maker does not publish dermatological or specific standards certifications. If your event or brand needs them, message us before quoting so we can check."],
      ["How do you remove them?", "With body oil, lotion, or rubbing alcohol, rubbing gently. They also fade on their own over a few days."],
      ["What sizes are available?", "We sell 5 x 5 cm online. For another size, message us on WhatsApp."],
      ["How much do they cost and what is the minimum order?", "Minimum 40 pieces of 5 x 5 cm. Pieces 1-199 are $7.50 each, 200-500 $7.00, 501-800 $6.50, 801-999 $6.00, 1,000-1,499 $5.50, 1,500-2,999 $5.00 and 3,000 onward $4.50. Each piece pays its bracket rate. Other sizes are quoted on WhatsApp."],
      ["How long do they take?", `Production takes 2-3 business days after digital proof approval, plus shipping to your city or pickup at Casa Blanca. ${EVENT_LEAD.en}`],
    ],
    cta: "Another size? Get a quote on WhatsApp",
    wa: "Hi, I'd like a quote for custom temporary tattoos.\n\nSize:\nQuantity:\nDo I already have a design? (yes / no):",
    moreTitle: "Related guides",
    more: [
      ["Custom temporary tattoos for events and brands", "/en/blog/custom-temporary-tattoos-for-events-and-brands"],
      ["Temporary tattoos for weddings, events, and parties", "/en/blog/temporary-tattoos-for-weddings-events-and-parties"],
    ],
    serviceName: "Custom temporary tattoos",
  },
};

const SKIN = ["tatuaje-chococat", "tatuaje-cumpleanos-detalle", "tatuaje-haku-estampilla", "tatuaje-sprigatito", "tatuaje-hello-kitty-oso", "tatuaje-howl-estampilla", "tatuaje-ponyo-estampilla", "tatuajes-tarjeta-instrucciones"];
const PHOTOS = ["tatuaje-pareja-antebrazo", "tatuaje-parejas-recortes", "tatuaje-cumpleanos-tarjeta"];

export function TattooPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const all = lang === "en" ? getGalleryItemsEn().filter((i) => i.type === "tattoo") : tattooItems;
  const pick = (slugs: string[]) => slugs.flatMap((s) => all.find((i) => i.slug === s) ?? []);
  const skin = pick(SKIN);
  const photos = pick(PHOTOS);
  const product = getProduct("tatuajes-temporales-personalizados")!;
  const translated = lang === "en" ? getProductTranslation(product.slug) : product;
  const breadcrumb = breadcrumbSchema(c.path, [
    { name: c.home, url: lang === "en" ? "/en" : "/" },
    { name: c.products, url: c.productsHref },
    { name: c.serviceName },
  ]);
  const productSchema = productPageSchema(product, {
    lang, path: c.path, name: translated.name, description: translated.description,
    category: translated.category, images: [product.image ?? "/og-image.jpg"],
  });
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-8 sm:pb-24 sm:pt-16">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-ink-soft sm:mb-10">
        <Link href={lang === "en" ? "/en" : "/"} className="inline-flex min-h-11 items-center hover:text-brand transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          {c.home}
        </Link>
        {" / "}
        <Link href={c.productsHref} className="inline-flex min-h-11 items-center hover:text-brand transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          {c.products}
        </Link>
        {" / "}
        <span className="text-ink">{translated.name}</span>
      </nav>

      <div className="grid gap-8 sm:gap-14 sm:grid-cols-2 sm:items-start">
        <div className="sm:sticky sm:top-24 sm:self-start">
          <ProductMedia product={product} photos={skin.slice(0, 3).map((i) => ({ src: i.image, width: i.width, height: i.height, alt: i.alt }))} badge={product.isNew ? (lang === "en" ? "New" : "Nuevo") : undefined} thumbLabel={lang === "en" ? "Product photos" : "Fotos del producto"} />
        </div>
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="animate-fade-up text-xs font-semibold text-brand">{translated.category}</p>
            <ShareButton name={translated.name} />
          </div>
          <h1 className="animate-fade-up animate-fade-up-1 mt-3 font-display text-3xl text-ink sm:text-4xl">{c.h1}</h1>
          <ProductPurchase product={product} lang={lang} />
          <a href={waLink(c.wa)} target="_blank" rel="noopener noreferrer" className="btn-soft mt-4 gap-2">
            <WhatsAppIcon size={20} />
            {c.cta}
          </a>
          <ProductDetails title={lang === "en" ? "Product details" : "Detalles del producto"}>
            <p className="mt-4 sm:mt-6 max-w-[65ch] text-sm leading-relaxed text-ink-soft">{c.intro}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-6 text-sm">
              {c.specs.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-ink-soft">{k}</dt>
                  <dd className="mt-1 font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </ProductDetails>
        </div>
      </div>

      <div className="mt-20 border-t border-line pt-14">
        <h2 className="font-display text-2xl text-ink">{c.usesTitle}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {c.uses.map(([name, text]) => (
            <li key={name} className="rounded-xl border border-line bg-paper-raised p-4">
              <h3 className="text-sm font-semibold text-ink">{name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 border-t border-line pt-14">
        <h2 className="font-display text-2xl text-ink">{c.galleryTitle}</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">{c.galleryBody}</p>
        <div className="mt-6">
          <ZoomPhotos photos={skin.slice(3)} lang={lang} listClassName="grid grid-cols-2 gap-3 sm:grid-cols-5" tileClassName="aspect-[3/4] rounded-xl border border-line bg-paper-raised" sizes="(min-width: 768px) 170px, 47vw" />
        </div>
        <h2 className="mt-14 font-display text-2xl text-ink">{c.photosTitle}</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">{c.photosBody}</p>
        <div className="mt-6">
          <ZoomPhotos photos={photos} lang={lang} listClassName="grid gap-3 sm:grid-cols-3" tileClassName="aspect-[3/2] rounded-xl border border-line bg-paper-raised" sizes="(min-width: 768px) 230px, 94vw" />
        </div>
        <Link href={lang === "en" ? "/en/gallery" : "/galeria"} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand transition-colors hover:text-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          {c.galleryAll} →
        </Link>
      </div>

      <div className="mt-20 border-t border-line pt-14">
        <h2 className="font-display text-2xl text-ink">{c.stepsTitle}</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
          {c.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </div>
      <div className="mt-20 border-t border-line pt-14">
        <h2 className="font-display text-2xl text-ink">{c.careTitle}</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
          {c.care.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.careRemove}</p>
      </div>

      <LocalPickup lang={lang} />
      <RelatedProducts excludeSlugs={[product.slug]} lang={lang} />
      <div className="mt-20 border-t border-line pt-14">
        <h2 className="font-display text-2xl text-ink">{c.faqTitle}</h2>
        <div className="mt-4 max-w-2xl divide-y divide-line border-y border-line">
          {c.faq.map(([q, a]) => <FaqQuestion key={q} item={{ q, a }} />)}
        </div>
      </div>
      <h2 className="mt-14 font-display text-2xl text-ink">{c.moreTitle}</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {c.more.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="text-brand underline-offset-4 hover:underline">{label}</Link>
          </li>
        ))}
      </ul>
      <ShopCta lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </section>
  );
}
