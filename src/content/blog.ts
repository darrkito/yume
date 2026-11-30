import { dulceroPosts } from "@/content/blog-dulceros";
import { getProduct, tieredPrice, sizeTable } from "@/content/products";
import { EVENT_LEAD, CASABLANCA_BRANCHES, CASABLANCA_PRICE, FREE_SHIPPING_THRESHOLD, NATIONAL_SHIPPING_PRICE, NATIONAL_TRANSIT_DAYS, PICKUP_EXTRA_DAYS, PRODUCTION_DAYS } from "@/content/shipping";

// Catalog-derived figures for posts, so copy never drifts from real prices.
export const priceOf = (slug: string, qty: number) => {
  const n = tieredPrice(getProduct(slug)!.tiers!, qty);
  return n % 1 ? n.toFixed(2) : String(n);
};
export const perPiece = (slug: string, qty: number) => (Number(priceOf(slug, qty)) / qty).toFixed(2);
export const recetarioPrice =(variantId: "sin-diseno" | "con-diseno") =>
  getProduct("recetario-medico-personalizado")!.variants!.find((v) => v.id === variantId)!.price;
export const casablancaBranchNames =CASABLANCA_BRANCHES.map((b) => b.name.replace(/ \(matriz\)$/, "")).join(", ");

export interface BlogSection {
  heading: string;
  body: string[];
  /** Optional comparison/price table rendered after the paragraphs. */
  table?: { headers: string[]; rows: string[][] };
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Shorter variant for the <title> tag / OG title when `title` (used as the
   * on-page H1) would push the rendered "<title> | Yume" past ~70 characters
   * and risk truncation in search results. Falls back to `title` when unset. */
  metaTitle?: string;
  description: string;
  category: string;
  publishedAt: string; // ISO date
  /** Real last-edit date (ISO), set by hand when a post's content actually
   * changes. Defaults to publishedAt — never backdated, never build time. */
  modifiedAt?: string;
  intro: string;
  sections: BlogSection[];
  relatedProductSlugs: string[];
  /** Slugs of other posts in this same array worth cross-linking (same-language
   * slugs only — the EN file wires its own EN slugs). Rendered as a "Sigue
   * leyendo" block; keeps topically related guides actually connected instead
   * of relying only on relatedProductSlugs (blog->product, never blog->blog). */
  relatedBlogSlugs?: string[];
  /** Link to the service/product page when the topic is a quote-only service
   * (no entry in products.ts), so the post still passes link equity to it. */
  serviceLink?: { href: string; label: string };
  /** WhatsApp quote message shown as the post's CTA when it has no
   * `relatedProductSlugs` yet: e.g. a topic covering a service that isn't
   * a cataloged product yet (still quote-only, handled case by case). */
  quoteMessage?: string;
  /** Outbound citations to real primary/authoritative sources referenced in
   * the post's content: rendered as a "Fuentes" list at the end. */
  sources?: { label: string; url: string }[];
  /** Free file under public/ offered right after the intro (e.g. a printable PDF). */
  download?: { href: string; label: string };
  /** Visible FAQ after the sections, with matching FAQPage JSON-LD (BlogFaq). Real facts only. */
  faq?: { q: string; a: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    "slug": "tarjeta-nfc-resenas-google-que-elegir",
    "title": "Tarjeta NFC para reseñas de Google: ¿placa o stand?",
    "metaTitle": "Tarjeta NFC para reseñas Google: ¿placa o stand?",
    "description": "Tarjeta NFC para reseñas de Google: compara placa y stand de Yume por tamaño, ubicación, NFC y QR, y cuál conviene en un mostrador o evento.",
    "category": "Guías",
    "publishedAt": "2026-11-18",
    "modifiedAt": "2026-11-19",
    "intro": "Si buscas una tarjeta NFC para reseñas de Google, antes de elegir revisa qué formato necesitas en tu mostrador, en tu mesa de registro o en un evento. Algunas personas hablan de tarjeta, otras de placa o soporte. Aquí comparamos las dos piezas de Yume, dónde conviene cada una, cómo se colocan y qué ocurre cuando un cliente acerca su celular o escanea el código.",
    "sections": [
      {
        "heading": "¿Una tarjeta NFC para reseñas es lo mismo que una placa o soporte?",
        "body": [
          "Tarjeta, placa y soporte son nombres que se usan para piezas que llevan al cliente al enlace de reseñas. En Yume puedes elegir una placa de 12 × 12 cm o un stand con base; no ofrecemos aquí una tarjeta del tamaño de una tarjeta bancaria. Ambos incluyen NFC y QR.",
          "La diferencia importa si imaginabas una pieza pequeña para llevar en la cartera. La placa está pensada para fijarse con el adhesivo incluido, mientras que el stand se apoya de pie. Al ser piezas más grandes que una tarjeta bancaria, ofrecen una superficie más fácil de ver y acercar al celular en un mostrador.",
          "Google permite pedir reseñas con un enlace directo o un código QR creado desde el Perfil de Empresa. De ahí sale el enlace que Yume configura en tu pieza.",
          "No necesitas elegir por el nombre que viste en una búsqueda. Piensa primero en el espacio que tienes y en si quieres dejar la pieza fija o cambiarla de lugar. Después compara las medidas y las opciones disponibles en cada producto."
        ]
      },
      {
        "heading": "¿Cuándo conviene elegir la placa?",
        "body": [
          "Elige la placa si tienes un punto donde quieres dejar visible el enlace de reseñas. Mide 12 × 12 cm y tiene 0.2 cm de grosor; incluye adhesivo para fijarla. Está disponible en blanco o negro y combina NFC y código QR en una sola pieza.",
          "Por ejemplo, puedes considerar un espacio en caja, mostrador o mesa donde tus clientes puedan acercar el celular. Antes de pegarla, revisa el lugar y prueba la lectura allí. Así puedes comprobar que el enlace abre como esperas y que el QR queda a la vista.",
          "La [placa NFC para reseñas](/productos/placa-resena-google-nfc) se entrega configurada con el enlace de tu negocio. Primeras 100 piezas: $140 MXN por pieza sin logo y $155 MXN con tu logo. Arriba de 100 piezas es precio mayoreo. Consulta su página para ver las variantes antes de decidir."
        ]
      },
      {
        "heading": "¿Cuándo conviene elegir el stand o soporte NFC?",
        "body": [
          "El stand conviene si prefieres una pieza de pie que puedas mover sin despegarla. Tiene una base independiente, mide 12.75 cm de alto y 7.6 cm de ancho, con una base de 5 cm de profundidad. Se coloca sobre mostrador o mesa sin pegamento.",
          "También está disponible en blanco o negro y lleva NFC y QR configurados con tu enlace. El formato de pie permite colocar el código a la vista sobre una superficie plana. Considera tanto el espacio de la base como la altura al elegir el sitio.",
          "El [stand NFC para reseñas](/productos/stand-resena-google-nfc) se entrega configurado igual que la placa. Primeras 100 piezas: $200 MXN sin logo y $215 MXN con tu logo. Si necesitas moverlo entre una mesa y el mostrador, su base evita que tengas que fijarlo a cada superficie."
        ]
      },
      {
        "heading": "¿Placa o stand para una boda, unos XV años o un evento?",
        "body": [
          "Para un evento, la placa funciona mejor en un punto fijo, como la mesa de registro, porque se pega con adhesivo. El stand conviene cuando quieres moverlo entre mesas o del mostrador a la barra, porque se apoya de pie sin pegamento. En ambos casos el QR sirve de respaldo.",
          "Si trabajas como planner o tienes un salón de eventos, la pieza también sirve para pedir una opinión sobre tu servicio. Tienes más contexto en la guía de [placa de reseñas para planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos) y en la página de [planners](/planners)."
        ]
      },
      {
        "heading": "¿Qué texto poner junto a la pieza para respetar las reglas de Google?",
        "body": [
          "La política de contenido de Google prohíbe ofrecer incentivos, como pagos, descuentos o productos gratis, a cambio de reseñas, y también desalentar las reseñas negativas o pedir reseñas positivas solo a algunos clientes. Un texto neutro, como «cuéntanos tu experiencia», invita a opinar sin condicionar la calificación.",
          "Por eso no conviene escribir «danos 5 estrellas» en la pieza, ni ofrecer regalos o sorteos por reseña. Google sí permite animar a publicar una experiencia auténtica sin incentivos.",
          "Para ver más casos, lee la guía sobre [qué sí y qué no pedir en reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
        ]
      },
      {
        "heading": "¿Cómo abren la reseña con iPhone o Android?",
        "body": [
          "El cliente acerca su celular para leer el NFC o escanea el QR con la cámara; ambos llevan al enlace de reseñas configurado para tu negocio. No se necesita una app de Yume ni una suscripción. La lectura NFC depende del teléfono y sus ajustes, así que el QR ofrece otra vía.",
          "Según proveedores de tarjetas NFC, algunos Android traen el NFC desactivado de fábrica y una funda metálica o gruesa puede impedir la lectura; en iPhone la zona de lectura está en la parte superior trasera. Son datos de vendedores, no de Yume, y no hay cifras de compatibilidad verificadas. Por eso conviene probar con varios teléfonos, con y sin funda.",
          "La guía sobre [cómo funciona la placa NFC con iPhone y Android](/blog/placa-nfc-funciona-iphone-android) explica las condiciones de lectura y qué revisar si un teléfono no responde. No hace falta prometer que todos los equipos funcionarán igual."
        ]
      },
      {
        "heading": "¿Qué debes revisar antes de pedir?",
        "body": [
          "Decide dónde irá la pieza, mide el espacio y elige entre adhesivo y base. Después selecciona blanco o negro y, si quieres, la variante con logo. Yume configura el NFC y el QR con el enlace de reseñas de tu negocio antes de enviar la pieza.",
          "La placa y el stand se hacen sobre pedido y están sujetos a disponibilidad. Por la alta demanda, la producción puede tardar de 2 a 3 semanas; conviene preguntar disponibilidad antes de pagar. Ten presente ese plazo al decidir cuándo pedir.",
          "Al recibirla, prueba el enlace con un iPhone y un Android, con y sin funda, y también escaneando el QR.",
          "El formato facilita compartir el enlace, pero tu cliente decide si quiere escribir y qué opinión dejar. Para ampliar el contexto, lee [cómo conseguir más reseñas con NFC y QR](/blog/como-conseguir-mas-resenas-de-google-nfc-qr) y la [comparación entre placa NFC y QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas)."
        ]
      }
    ],
    "relatedProductSlugs": [
      "placa-resena-google-nfc",
      "stand-resena-google-nfc"
    ],
    "relatedBlogSlugs": [
      "como-conseguir-mas-resenas-de-google-nfc-qr",
      "placa-nfc-vs-codigo-qr-impreso-resenas",
      "placa-nfc-funciona-iphone-android",
      "placa-nfc-personalizada-con-logo"
    ],
    "sources": [
      {
        "label": "Google: pedir reseñas con un enlace o código QR desde el Perfil de Empresa",
        "url": "https://support.google.com/business/answer/3474122?hl=es"
      },
      {
        "label": "Google: política de contenido sobre reseñas e incentivos",
        "url": "https://support.google.com/contributionpolicy/answer/7400114?hl=es"
      }
    ],
    "faq": [
      {
        "q": "¿Yume vende una tarjeta del tamaño de una tarjeta bancaria?",
        "a": "No. Ofrece una placa de 12 × 12 cm y un stand con base; ambos incluyen NFC y QR."
      },
      {
        "q": "¿La placa y el stand requieren suscripción?",
        "a": "No. Ambos se entregan configurados y funcionan sin app ni suscripción."
      },
      {
        "q": "¿Puedo ofrecer un descuento a cambio de una reseña?",
        "a": "No. La política de contenido de Google prohíbe ofrecer incentivos, como pagos, descuentos o productos gratis, a cambio de reseñas."
      },
      {
        "q": "¿De dónde sale el enlace de reseñas?",
        "a": "Google permite crear un enlace directo o un código QR para pedir reseñas desde el Perfil de Empresa. Yume configura ese enlace en tu pieza."
      },
      {
        "q": "¿Cuánto cuestan la placa y el stand?",
        "a": "Primeras 100 piezas: la placa cuesta $140 MXN sin logo y $155 MXN con logo; el stand cuesta $200 MXN sin logo y $215 MXN con logo. Arriba de 100 piezas es precio mayoreo."
      },
      {
        "q": "¿En qué colores están disponibles?",
        "a": "La placa y el stand están disponibles en blanco o negro."
      }
    ]
  },
  {
    "slug": "placa-nfc-personalizada-con-logo",
    "title": "Placa NFC personalizada con logo para reseñas de Google",
    "metaTitle": "Placa NFC personalizada con tu logo para reseñas",
    "description": "Placa NFC personalizada con logo para reseñas de Google: precios de placa y stand, cómo enviar tu logo, compatibilidad con iPhone y dónde colocarla.",
    "category": "Guías",
    "publishedAt": "2026-11-18",
    "modifiedAt": "2026-11-19",
    "intro": "Una placa NFC personalizada puede llevar el logo de tu negocio y el enlace de reseñas de Google. En Yume puedes elegir una placa adhesiva o un stand de pie. Esta guía reúne las opciones del catálogo, sus precios, la compatibilidad con iPhone y Android, dónde colocarla y cómo pedir reseñas dentro de las reglas de Google.",
    "sections": [
      {
        "heading": "¿Qué incluye una placa NFC personalizada con logo?",
        "body": [
          "La placa con logo incluye NFC y código QR configurados con el enlace de reseñas de tu negocio. Mide 12 × 12 cm, incluye adhesivo y está disponible en blanco o negro. La versión con logo cuesta $155 MXN por pieza; la versión sin logo cuesta $140 MXN.",
          "Tu cliente puede acercar el celular o escanear el QR para abrir el enlace. La pieza se entrega ya configurada, sin necesidad de instalar una app ni pagar una suscripción. El logo es una opción de personalización; el destino del NFC y del QR sigue siendo el enlace de reseñas de tu negocio.",
          "Puedes revisar las variantes y el formato en la página de la [placa NFC para reseñas](/productos/placa-resena-google-nfc). Antes de elegir, considera dónde la vas a colocar y si quieres fijarla con el adhesivo incluido."
        ]
      },
      {
        "heading": "¿También hay un stand personalizado con logo?",
        "body": [
          "Sí. El stand con logo cuesta $215 MXN por pieza; sin logo cuesta $200 MXN. Incluye NFC y QR configurados con tu enlace de reseñas y está disponible en blanco o negro. Su base lo mantiene de pie sobre una mesa o mostrador sin pegarlo.",
          "La elección depende del lugar donde lo quieras usar. La placa se fija con adhesivo; el stand tiene una base independiente y se puede mover. Ambas opciones se entregan listas para usar, con el enlace de tu negocio ya configurado.",
          "Consulta el [stand NFC para reseñas](/productos/stand-resena-google-nfc) para elegir el color y la opción con logo. Revisa también el espacio disponible sobre la mesa o el mostrador antes de seleccionar el formato que prefieras."
        ]
      },
      {
        "heading": "¿Cómo envío mi logo para personalizar la pieza?",
        "body": [
          "Al elegir una variante con logo, puedes subir tu archivo opcionalmente durante la compra o enviarlo después por WhatsApp. Si todavía no tienes el archivo a la mano al hacer tu pedido, puedes usar la opción de enviarlo más tarde por ese medio.",
          "Selecciona primero el formato, el color y la opción con logo. Revisa la información del pedido para confirmar que elegiste la variante que quieres. El envío de la imagen y la configuración del enlace son dos cosas distintas: ambas corresponden a tu pieza personalizada.",
          "Si tienes dudas antes de pagar, puedes consultar por WhatsApp. No necesitas suponer que el logo y el enlace son el mismo archivo: el logo identifica visualmente tu negocio y el enlace es el destino que se configura en el NFC y en el QR."
        ]
      },
      {
        "heading": "¿Cómo se configura el enlace de reseñas?",
        "body": [
          "Yume programa el NFC y genera el QR con el enlace de reseñas de tu negocio antes del envío. Después de la compra, te pide por WhatsApp el enlace de tu reseña o el nombre exacto de tu negocio en Google para configurar la pieza.",
          "La configuración se aplica tanto a la placa como al stand. Al recibir la pieza puedes acercar un teléfono o escanear el QR y comprobar que abre el enlace esperado. Si eliges la placa, haz la comprobación en el lugar donde piensas colocarla.",
          "Tus clientes usan el NFC o el QR para llegar al enlace; no necesitan instalar una app de Yume. El producto tampoco requiere suscripción. Si quieres comparar costos, mira [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      },
      {
        "heading": "¿Funciona la placa NFC con iPhone y con Android?",
        "body": [
          "Depende del modelo. Según Wakdev, en iPhone la lectura en segundo plano funciona desde el XS y el XR, y los iPhone desde el 7 pueden leer con una app, iniciando el escaneo a mano. Android lee de forma nativa en prácticamente todos los teléfonos con NFC. Por eso la placa trae QR de respaldo.",
          "Si el celular de tu cliente no lee NFC, puede abrir el enlace con el QR de respaldo de la pieza. Para ver más detalle, revisa cómo funciona la [placa NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android)."
        ]
      },
      {
        "heading": "¿Dónde conviene colocar la placa con logo?",
        "body": [
          "Evita colocarla sobre metal. Según ShopNFC, las etiquetas NFC estándar no funcionan sobre superficies metálicas y para esos casos existen etiquetas on-metal con capa antimetal. Antes de pegar la placa en una caja registradora, un mostrador metálico o un soporte de acero, pruébala en ese lugar con tu celular.",
          "Para ideas de ubicación según el tipo de negocio, consulta [dónde poner la placa de reseñas](/blog/donde-poner-placa-resenas-google)."
        ]
      },
      {
        "heading": "¿El chip NFC necesita más memoria para un enlace de reseñas?",
        "body": [
          "Según Wakdev, la memoria de usuario de los chips NXP es de 144 bytes en el NTAG213, 504 en el NTAG215 y 888 en el NTAG216. Una URL corta cabe en el NTAG213. Esta guía no indica qué chip lleva cada pieza, así que confirma ese dato por WhatsApp antes de comprar."
        ]
      },
      {
        "heading": "¿Cómo pedir reseñas con la placa sin romper las reglas de Google?",
        "body": [
          "Google prohíbe ofrecer incentivos, como pagos, descuentos o productos y servicios gratis, a cambio de publicar, cambiar o retirar una reseña. Tampoco permite desalentar reseñas negativas ni pedirlas solo a ciertos clientes. La placa debe invitar a todos por igual, sin intentar influir en la calificación.",
          "Un guion corto y neutral para todos los clientes cumple con esto: invita a quien quiera a dejar su opinión, sin premio y sin filtrar. Para el detalle, consulta las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas). Si organizas eventos, mira la [placa de reseñas para planners](/blog/placa-resenas-google-para-planners-y-eventos)."
        ]
      },
      {
        "heading": "¿Cuánto tarda una placa o stand con logo?",
        "body": [
          "La placa y el stand se hacen sobre pedido y están sujetos a disponibilidad. Por la alta demanda, la producción puede tardar de 2 a 3 semanas. Es mejor preguntar disponibilidad antes de pagar, especialmente si necesitas la pieza para una fecha concreta.",
          "Al planear tu pedido, considera el tiempo de producción y prepara la información de tu negocio. Puedes subir el logo al comprar o enviarlo después por WhatsApp; también te pedirán el enlace de reseñas o el nombre exacto para la configuración.",
          "Antes de confirmar, revisa el formato y el precio de la variante: placa sin logo $140, placa con logo $155, stand sin logo $200 y stand con logo $215, en pesos mexicanos. Ambas piezas se ofrecen en blanco o negro."
        ]
      }
    ],
    "relatedProductSlugs": [
      "placa-resena-google-nfc",
      "stand-resena-google-nfc"
    ],
    "relatedBlogSlugs": [
      "tarjeta-nfc-resenas-google-que-elegir",
      "como-conseguir-mas-resenas-de-google-nfc-qr",
      "placa-nfc-vs-codigo-qr-impreso-resenas",
      "placa-nfc-funciona-iphone-android",
      "donde-poner-placa-resenas-google"
    ],
    "sources": [
      {
        "label": "Google: política de contenido generado por usuarios (reseñas)",
        "url": "https://support.google.com/contributionpolicy/answer/7400114?hl=es"
      },
      {
        "label": "Wakdev: chip NXP NTAG213",
        "url": "https://www.wakdev.com/en/knowledge-base/nfc-chips/nxp-ntag213.html"
      },
      {
        "label": "Wakdev: chip NXP NTAG216",
        "url": "https://www.wakdev.com/en/knowledge-base/nfc-chips/nxp-ntag216.html"
      },
      {
        "label": "ShopNFC: especificaciones de etiquetas NFC",
        "url": "https://shopnfc.com/en/content/6-nfc-tags-specs"
      }
    ],
    "faq": [
      {
        "q": "¿Puedo enviar el logo después de comprar?",
        "a": "Sí. Puedes subirlo opcionalmente durante la compra o enviarlo después por WhatsApp."
      },
      {
        "q": "¿La versión con logo necesita una suscripción?",
        "a": "No. La placa y el stand funcionan sin app ni suscripción y se entregan configurados con tu enlace."
      },
      {
        "q": "¿En qué colores está disponible?",
        "a": "La placa y el stand se ofrecen en blanco o negro, con o sin logo."
      },
      {
        "q": "¿Puedo regalar algo a quien deje una reseña?",
        "a": "No. Según la política de Google, ofrecer pagos, descuentos o productos y servicios gratis a cambio de una reseña es un incentivo prohibido."
      }
    ]
  },

  {
    "slug": "placa-resenas-google-para-consultorios",
    "title": "Placa de reseñas de Google para consultorios",
    "metaTitle": "Placa de reseñas Google para consultorios",
    "description": "Cómo usar una placa de reseñas de Google en tu consultorio: dónde ponerla, cómo sacar el QR, qué no ofrecer a pacientes y cómo responder.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-11-19",
    "intro": "Una placa de reseñas de Google para consultorios facilita que cada paciente encuentre el enlace de la ficha, sin obligarlo a escribir. Esta guía explica cómo obtener el enlace y el QR, dónde colocar la placa, cómo invitar sin ofrecer incentivos, qué puede pasar si Google detecta interacción falsa y cómo responder sin exponer datos de salud.",
    "sections": [
      {
        "heading": "¿Qué es una placa de reseñas de Google para consultorios?",
        "body": [
          "Es una pieza física, con NFC y código QR, que lleva al paciente directo al cuadro de reseña de la ficha de tu consultorio en Google. No escribe ni califica por nadie: solo quita pasos para quien decide opinar. Se coloca en recepción o en la sala de espera.",
          "Una placa no garantiza más reseñas: cada persona decide si opina y qué escribe. Lo que sí hace es dejar el enlace a la vista dentro del consultorio, para que quien quiera compartir su experiencia no tenga que buscar tu ficha ni recordar el nombre exacto."
        ]
      },
      {
        "heading": "¿Cómo obtener el enlace y el QR de reseñas de Google?",
        "body": [
          "Entra a tu Perfil de Empresa desde una computadora, abre «Leer reseñas» y elige «Consigue más reseñas». Ahí puedes copiar el enlace o descargar el QR con «Guardar imagen como». Según Google, el QR solo se genera desde un navegador de computadora, no desde el móvil.",
          "Algunos sitios de terceros, no oficiales, señalan que el enlace corto suele terminar en /review y que un QR hecho con el enlace del perfil abre la ficha completa en lugar del cuadro de reseña. Ese formato no está documentado por Google y podría cambiar, por eso conviene probar el enlace antes de producir la placa.",
          "Si aún no configuras tu ficha, revisa cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) antes de pedir reseñas."
        ]
      },
      {
        "heading": "¿Dónde colocar la placa en un consultorio?",
        "body": [
          "Recepción y sala de espera son lugares prácticos si la pieza queda visible sin obstaculizar el paso. Elige una superficie accesible y comprueba el enlace con un teléfono. La placa incluye adhesivo; el stand puede colocarse de pie sobre un mostrador.",
          "Google sugiere compartir el enlace o el QR en recibos, correos de agradecimiento, chat o en un QR impreso en el local, y también por correo, WhatsApp o Facebook. En un consultorio, eso puede significar la placa en recepción y, si lo prefieres, el mismo enlace enviado por WhatsApp después de la consulta.",
          "Para más ideas de ubicación, consulta [dónde poner la placa](/blog/donde-poner-placa-resenas-google)."
        ]
      },
      {
        "heading": "¿Cuándo pedir una opinión a los pacientes?",
        "body": [
          "Al terminar la visita o al salir de recepción puedes ofrecer el enlace con discreción, siempre dejando que la persona decida. Evita interrumpir una conversación privada o insistir cuando alguien no quiera participar; también puede responder más tarde desde su teléfono.",
          "Pide la opinión a todos los pacientes, no solo a quienes parezcan satisfechos, para que las reseñas reflejen la atención real del consultorio. Una invitación breve y amable, repetida con la misma naturalidad para cada persona, funciona mejor que un discurso largo en el mostrador."
        ]
      },
      {
        "heading": "¿Cómo invitar sin presionar ni ofrecer incentivos?",
        "body": [
          "Pide a todos los pacientes una opinión honesta, sin sugerir una calificación ni ofrecer descuentos o regalos. Por ejemplo: «Si lo desea, puede compartir su experiencia en Google». Según Google, los incentivos a cambio de reseñas están prohibidos y cuentan como interacción falsa.",
          "La misma política de Google incluye publicar, cambiar o eliminar reseñas negativas. Si detecta interacción falsa, Google puede restringir el perfil: bloquear nuevas reseñas o calificaciones por un tiempo, despublicar reseñas existentes de forma temporal o mostrar un aviso público. Antes avisa por correo y la restricción se puede apelar.",
          "Para un repaso más amplio, lee las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
        ]
      },
      {
        "heading": "¿Cómo responder sin revelar información de salud?",
        "body": [
          "Agradece de manera general y nunca incluyas información de salud del paciente ni detalles de su atención en una respuesta pública. Si hace falta dar seguimiento, ofrece un canal privado apropiado sin confirmar públicamente datos personales o circunstancias de la visita.",
          "La placa solo invita a opinar. No la uses para prometer resultados ni para destacar casos de pacientes: una respuesta corta, cordial y sin detalles clínicos protege la privacidad de quien escribió y la tuya.",
          "Si eres dentista, revisa también [reseñas de Google para dentistas](/blog/resenas-google-dentistas-consultorios)."
        ]
      },
      {
        "heading": "¿Qué formato puede usar un consultorio?",
        "body": [
          "Yume ofrece dos formatos: la placa, con adhesivo, y el stand, que se coloca de pie sobre un mostrador. Ambos tienen NFC y QR, vienen en blanco o negro y se pueden pedir por pieza, sin app ni suscripción. El precio vigente aparece en la página de cada producto.",
          "Si tu recepción tiene poco espacio de pared, el stand sobre el mostrador evita pegar nada. Si prefieres una pieza fija junto a la puerta o la ventanilla, la placa con adhesivo es la opción que se queda en su lugar.",
          "Conoce la [placa NFC para reseñas](/productos/placa-resena-google-nfc) o el [stand NFC para reseñas](/productos/stand-resena-google-nfc)."
        ]
      },
      {
        "heading": "¿Qué revisar antes de pedir la placa?",
        "body": [
          "Antes de producir, confirma que la ficha pertenece a tu consultorio, que el enlace abre el cuadro de reseña y no solo el perfil, y que lo probaste en iPhone y Android. Después envía el enlace a Yume para configurar el NFC y el QR antes del envío.",
          "Haz la prueba con el teléfono de otra persona, sin tu sesión iniciada, para ver lo mismo que verá un paciente. Si algo no abre como esperabas, corrige el enlace antes de pedir la pieza.",
          "Si tienes dudas sobre celulares, revisa la [compatibilidad con iPhone y Android](/blog/placa-nfc-funciona-iphone-android)."
        ]
      },
      {
        "heading": "¿Cómo es el proceso completo, de la ficha a la recepción?",
        "body": [
          "El proceso tiene cinco pasos: obtienes el enlace y el QR desde tu Perfil de Empresa en una computadora, pruebas que abra el cuadro de reseña, envías el enlace a Yume para configurar la pieza y la colocas en recepción. Después invitas a todos los pacientes por igual, sin incentivos."
        ],
        "table": {
          "headers": ["Paso", "Qué hacer"],
          "rows": [
            ["1", "Copia el enlace y descarga el QR desde tu Perfil de Empresa en una computadora"],
            ["2", "Prueba que el enlace abra el cuadro de reseña, en iPhone y Android"],
            ["3", "Envía el enlace a Yume para configurar el NFC y el QR"],
            ["4", "Coloca la placa o el stand en recepción o en la sala de espera"],
            ["5", "Invita a todos los pacientes, sin incentivos ni presión"]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "¿Puedo pedir una sola pieza?",
        "a": "Sí. Puedes pedir una placa o un stand; ambos tienen NFC y QR configurados con tu enlace de reseñas antes del envío."
      },
      {
        "q": "¿La pieza garantiza más reseñas?",
        "a": "No. Facilita el acceso al enlace; cada persona decide si deja una opinión y qué escribe."
      },
      {
        "q": "¿Puedo dar un descuento a cambio de una reseña?",
        "a": "No. Google prohíbe ofrecer productos o servicios gratuitos o con descuento a cambio de reseñas y lo considera interacción falsa."
      },
      {
        "q": "¿Puedo generar el QR desde mi celular?",
        "a": "Según Google, el QR solo se genera desde un navegador de computadora. Desde ahí se descarga con la opción «Guardar imagen como»."
      },
      {
        "q": "¿Qué puede pasar si Google detecta interacción falsa?",
        "a": "Google puede restringir el perfil: bloquear nuevas reseñas o calificaciones por un tiempo, despublicar reseñas existentes de forma temporal o mostrar un aviso al público. Avisa por correo antes y se puede apelar."
      },
      {
        "q": "¿Debo pedir la reseña solo a los pacientes satisfechos?",
        "a": "No. Pide la opinión a todos los pacientes por igual para que las reseñas reflejen la atención real del consultorio."
      },
      {
        "q": "¿La placa requiere app o suscripción?",
        "a": "No. La placa y el stand de Yume se piden por pieza, sin app ni suscripción."
      }
    ],
    "relatedProductSlugs": [
      "placa-resena-google-nfc",
      "stand-resena-google-nfc"
    ],
    "relatedBlogSlugs": [
      "resenas-google-dentistas-consultorios",
      "que-si-y-que-no-pedir-resenas-google-politicas",
      "donde-poner-placa-resenas-google",
      "como-configurar-perfil-de-google-y-pedir-resenas",
      "placa-nfc-funciona-iphone-android"
    ],
    "quoteMessage": "Hola, me interesan la placa y el stand NFC para reseñas de Google.",
    "sources": [
      {
        "label": "Google: reseñas, interacción falsa y cómo conseguir más reseñas",
        "url": "https://support.google.com/business/answer/16816815?hl=es"
      },
      {
        "label": "Google: restricciones del perfil por interacción falsa",
        "url": "https://support.google.com/business/answer/14114287"
      }
    ]
  },
  {
    "slug": "placa-resenas-google-para-restaurantes",
    "title": "Placa de reseñas de Google para restaurantes",
    "metaTitle": "Placa de reseñas de Google para restaurantes",
    "description": "Cómo usar una placa de reseñas de Google para restaurantes: dónde ponerla, qué texto lleva, cómo generar el QR y pedir opiniones sin incentivos.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-11-19",
    "intro": "Una placa de reseñas de Google para restaurantes acerca el enlace de tu ficha a quienes visitan un solo local, justo cuando terminan de comer o de recoger su pedido. Esta guía te dice dónde ponerla, cómo generar y probar el QR antes de imprimir, qué texto sí puede llevar, qué decir en el equipo, qué elegir entre placa y stand, y cómo responder lo que llegue, siguiendo la ayuda oficial de Google.",
    "sections": [
      {
        "heading": "¿Dónde colocar la placa de reseñas de Google en un restaurante?",
        "body": [
          "Coloca la placa donde el cliente tenga un momento tranquilo al terminar: sobre la mesa, junto a la caja o en el área de entrega para llevar. Google sugiere compartir el enlace o el QR impreso en el local. Elige un sitio visible que no estorbe el servicio y prueba que abra tu ficha.",
          "Cada lugar cumple un papel distinto. En la mesa, la placa acompaña la sobremesa y el cliente decide si la escanea. En la caja, aparece mientras se paga la cuenta. En el área de entrega para llevar, llega a quien no se sienta en el local. Puedes combinar dos puntos si tu servicio lo permite, siempre con el mismo enlace.",
          "Google también sugiere compartir el enlace en recibos, en correos de agradecimiento o al final de un chat, y permite enviar la solicitud por correo, WhatsApp o Facebook. Así, la [placa de reseñas NFC](/productos/placa-resena-google-nfc) es un canal más, no el único, y el mismo enlace sirve en todos.",
          "Para ver más puntos del local, lee [dónde poner la placa](/blog/donde-poner-placa-resenas-google). Si tu negocio es una cafetería, revisa también [reseñas para restaurantes y cafeterías](/blog/como-conseguir-resenas-google-restaurante-cafeteria)."
        ]
      },
      {
        "heading": "¿Cómo generar el QR de reseñas antes de imprimir?",
        "body": [
          "Genera el enlace y el QR desde una computadora, no desde el móvil. Entra a tu perfil de empresa, abre Leer reseñas, elige Obtener más reseñas y copia el enlace o guarda la imagen del QR con clic derecho. Después escanéalo con tu celular y confirma que abre tu restaurante.",
          "Los pasos, en orden: 1) abre tu perfil de empresa en Google desde una computadora; 2) entra a Leer reseñas; 3) elige Obtener más reseñas; 4) copia el enlace, o haz clic derecho sobre el QR y elige Guardar imagen como.",
          "El nombre exacto del botón puede cambiar según el perfil. Si no ves «Obtener más reseñas», busca una opción equivalente dentro de Leer reseñas. Haz la prueba de escaneo antes de mandar a imprimir cualquier placa: es la forma más simple de evitar que quede en la mesa un código que no abre tu ficha.",
          "Si aún no tienes tu ficha lista, sigue la guía para [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas)."
        ]
      },
      {
        "heading": "¿Qué texto puede llevar la placa de reseñas?",
        "body": [
          "Usa una invitación neutra y amable, como «Si disfrutaste tu visita, cuéntanos tu experiencia». No ofrezcas descuentos, postres ni productos gratis a cambio de una reseña, porque Google prohíbe los incentivos y los trata como contenido engañoso. Tampoco pidas un número de estrellas: pide una opinión honesta.",
          "Otras frases que funcionan sin condicionar: «Tu opinión nos ayuda a mejorar» o «Cuéntanos cómo te fue». Todas invitan sin prometer nada a cambio y sin dirigir lo que la persona va a escribir.",
          "Ofrece el enlace a todos tus clientes reales, no solo a quienes parecen satisfechos. Para ver qué sí y qué no, consulta [qué sí y qué no pedir en reseñas](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
        ]
      },
      {
        "heading": "¿Qué le dice el equipo al cliente sobre la placa?",
        "body": [
          "Basta una frase corta y neutral al entregar la cuenta o el pedido, por ejemplo: «Si te gustó la atención, nos ayuda una reseña; acerca tu celular a la placa». La placa hace el resto, así que el equipo no necesita explicar pasos ni insistir.",
          "Un guion corto también ayuda a que todo el equipo diga lo mismo. Si el cliente prefiere no hacerlo, no se insiste."
        ]
      },
      {
        "heading": "¿Conviene una placa o un stand de reseñas?",
        "body": [
          "La placa incluye adhesivo para fijarla en un punto del local; el stand se coloca de pie sobre una superficie. Ambos tienen NFC y QR, con pago único y desde una pieza. Los precios vigentes están en la ficha de cada producto.",
          "Usa la [placa de reseñas NFC](/productos/placa-resena-google-nfc) para un lugar fijo, como la caja, y el [stand de reseñas NFC](/productos/stand-resena-google-nfc) para una mesa o un mostrador donde quizá quieras moverlo.",
          "Si dudas entre NFC y un QR impreso, revisa la [comparación entre NFC y QR](/blog/placa-nfc-vs-codigo-qr-impreso-resenas). Y si te preocupa el costo, aquí está la guía de [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      },
      {
        "heading": "¿La placa funciona con todos los celulares?",
        "body": [
          "La mayoría de los celulares Android y iPhone recientes lee NFC sin instalar una app, pero algunos iPhone antiguos y ciertos estuches pueden no leerla. Por eso la pieza lleva también un QR de respaldo ya impreso: quien no pueda acercar el celular puede escanearlo.",
          "Para más detalle, lee sobre [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android)."
        ]
      },
      {
        "heading": "¿Cómo se prepara la pieza para tu restaurante?",
        "body": [
          "Comparte el enlace de reseñas de tu ficha al hacer el pedido. Yume configura el NFC y el QR con ese enlace antes del envío. Puedes elegir blanco o negro, y la pieza funciona sin app ni suscripción, así que no pagas mensualidad por ella.",
          "Cuando te llegue, escanea el QR y acerca tu celular para comprobar que ambos abren la ficha correcta antes de ponerla frente a tus clientes. Para ver el uso paso a paso, consulta la guía de [cómo usar la placa](/blog/como-usar-placa-resenas-google-yume)."
        ]
      },
      {
        "heading": "¿Cómo responder las reseñas que lleguen?",
        "body": [
          "Responde con mensajes breves, claros y corteses, sin ofertas ni promociones. Evita el agradecimiento genérico, usa el nombre del cliente y responde pronto. Si el problema es complejo, llévalo a un canal privado sin exponer datos del cliente. Una reseña que viole las políticas de Google se puede reportar.",
          "Responder es parte del proceso: la placa ayuda a que lleguen opiniones y tu respuesta muestra cómo atiendes. Si alguien señala un problema, escucha, agradece y ofrece un canal para darle seguimiento sin discutir en público.",
          "Si quieres ampliar el tema de cómo conseguir opiniones de forma constante, lee la guía para [conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr). Revisa también que los datos y horarios de tu ficha sigan correctos."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Qué necesita un cliente para dejar una reseña?",
        "a": "Una cuenta de Google, aunque no sea Gmail. Quien no tenga cuenta no podrá reseñar al escanear la placa."
      },
      {
        "q": "¿Puedo ofrecer algo para que un cliente retire una reseña negativa?",
        "a": "No. Google también prohíbe ofrecer incentivos por cambiar una reseña o por retirar una negativa."
      },
      {
        "q": "¿Puedo pedir una sola pieza?",
        "a": "Sí. Puedes pedir una placa o un stand; ambos tienen NFC y QR configurados con tu enlace de reseñas antes del envío."
      },
      {
        "q": "¿Qué recibo al comprar la placa?",
        "a": "Una pieza ya programada con el enlace de reseñas de tu negocio y con el QR de respaldo impreso. Al recibirla, solo la pruebas y la colocas."
      },
      {
        "q": "¿La pieza garantiza más reseñas?",
        "a": "No. Facilita el acceso al enlace; cada persona decide si deja una opinión y qué escribe."
      }
    ],
    "relatedProductSlugs": [
      "placa-resena-google-nfc",
      "stand-resena-google-nfc"
    ],
    "relatedBlogSlugs": [
      "placas-resenas-google-pago-unico-vs-suscripcion",
      "como-conseguir-mas-resenas-de-google-nfc-qr",
      "placa-nfc-vs-codigo-qr-impreso-resenas",
      "como-usar-placa-resenas-google-yume",
      "donde-poner-placa-resenas-google",
      "como-conseguir-resenas-google-restaurante-cafeteria",
      "que-si-y-que-no-pedir-resenas-google-politicas",
      "placa-nfc-funciona-iphone-android"
    ],
    "quoteMessage": "Hola, me interesan la placa y el stand NFC para reseñas de Google.",
    "sources": [
      {
        "label": "Google: obtener el enlace y el QR de reseñas",
        "url": "https://support.google.com/business/answer/16816815?hl=en"
      },
      {
        "label": "Google: responder reseñas y política de incentivos",
        "url": "https://support.google.com/business/answer/7035772"
      },
      {
        "label": "Google: consejos para recibir reseñas",
        "url": "https://support.google.com/business/answer/3474122?hl=es"
      },
      {
        "label": "Google: contenido prohibido y restringido",
        "url": "https://support.google.com/business/answer/7400114?hl=es"
      }
    ]
  },
  {
    "slug": "placa-resenas-google-para-salones-esteticas-y-barberias",
    "title": "Placa de reseñas de Google para salones, estéticas y barberías",
    "metaTitle": "Placa de reseñas de Google para salones y barberías",
    "description": "Cómo obtener el QR oficial de Google, qué puede decir tu placa de reseñas de Google y dónde colocarla en tu salón, estética o barbería.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-11-19",
    "intro": "Una placa de reseñas de Google para salones, estéticas y barberías facilita el acceso a la ficha de un negocio. Puede colocarse cerca de la recepción o caja para ofrecer a cada cliente una forma sencilla de compartir su experiencia. Antes de encargar una pieza conviene saber tres cosas: cómo se obtiene el enlace oficial, qué puede decir la placa según las reglas de Google y dónde ponerla para que se use sin presionar a nadie. Esta guía las resume paso a paso.",
    "sections": [
      {
        "heading": "¿Cómo obtener el enlace o QR oficial de tu placa de reseñas de Google?",
        "body": [
          "Según Google, el enlace y el código QR para pedir reseñas se generan solo desde un navegador de computadora, no desde el móvil. Entras al perfil del negocio, abres Leer reseñas, eliges Obtener más reseñas y tocas el icono de compartir. Ahí copias el enlace o guardas el QR.",
          "Para guardar el QR, haz clic derecho sobre la imagen y elige guardar imagen. Antes de usar el enlace, ábrelo desde tu propio teléfono para confirmar que lleva a la ficha correcta de tu negocio.",
          "Si todavía no tienes tu perfil listo, la guía para [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) te lleva paso a paso.",
          "Con Yume, el NFC y el QR de la [placa NFC para reseñas](/productos/placa-resena-google-nfc) se configuran con el enlace de reseñas de tu negocio antes del envío."
        ]
      },
      {
        "heading": "¿Qué puede decir la placa y qué debe dejar fuera?",
        "body": [
          "La placa debe invitar a todos los clientes por igual a compartir una opinión honesta, sin incentivos. Google permite pedir reseñas genuinas, pero prohíbe ofrecer bienes o servicios gratis o con descuento a cambio de ellas, desalentar reseñas negativas o solicitar selectivamente reseñas positivas. Por eso el texto debe ser neutro y abierto a cualquier calificación.",
          "Evita textos como «Escanea y recibe 10% de descuento», que ofrece un incentivo, «Solo 5 estrellas», que busca influir en la calificación, o «Menciona a tu barbero», que dicta el contenido de la reseña.",
          "La política de contenido también prohíbe que el comercio pida a su personal solicitar un número determinado de reseñas, o reseñas con contenido específico, como el nombre de un empleado. En salones y barberías es común querer que mencionen a su estilista o barbero, así que la placa no debe incluir nombres ni cuotas.",
          "Google trata el ofrecimiento de bienes o servicios a cambio de reseñas como interacción falsa, y la regla también cubre publicar, modificar o quitar reseñas.",
          "Para repasar más casos, revisa qué sí y qué no pedir según las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
        ]
      },
      {
        "heading": "¿Qué texto corto puedes poner en la placa?",
        "body": [
          "Un texto corto y neutro basta: una invitación a compartir la experiencia en Google, sin promesas ni condiciones. Debe ser igual para todos, no mencionar descuentos, calificaciones ni nombres de personal, y dejar claro que opinar es una decisión libre de cada cliente, que puede escribir lo que quiera sobre su visita.",
          "Ejemplos que respetan las reglas: «Cuéntanos tu experiencia en Google», «Tu opinión honesta nos ayuda» o «Si deseas, comparte tu experiencia en Google»."
        ]
      },
      {
        "heading": "¿Dónde colocar la placa en un salón, estética o barbería?",
        "body": [
          "Google sugiere colocar el código QR o el enlace en recibos, correos de agradecimiento, al final de un chat y como QR impreso en la tienda. Para un salón, estética o barbería, eso respalda una placa física en el mostrador y el envío del mismo enlace por WhatsApp después de la cita.",
          "Dentro del local, la recepción, la caja o una mesa de espera permiten tener la pieza a la vista sin interrumpir el servicio. Comprueba que el cliente pueda acercar su teléfono o escanear el QR con comodidad.",
          "Para más ideas de ubicación, revisa [dónde poner la placa](/blog/donde-poner-placa-resenas-google)."
        ]
      },
      {
        "heading": "¿En qué momento pedir una opinión?",
        "body": [
          "Al terminar la cita o al pagar puedes invitar al cliente a compartir su experiencia, con tiempo y sin presionarlo. Ofrece la misma oportunidad a todos los clientes reales; cada persona decide si quiere escribir y qué desea contar sobre su visita. La invitación no debe sugerir una calificación.",
          "No elijas solo a quienes parecen satisfechos: la política de contenido de Google prohíbe solicitar selectivamente reseñas positivas.",
          "Si el cliente prefiere no escribir, no pasa nada. La placa solo le facilita llegar al enlace."
        ]
      },
      {
        "heading": "¿Cuándo usar la placa y cuándo un mensaje de WhatsApp?",
        "body": [
          "La placa sirve para quien todavía está en el local y el mensaje de WhatsApp para quien ya se fue. Ambos usan el mismo enlace de reseñas de tu negocio, así que puedes combinarlos sin duplicar trabajo. Cada canal cumple una función distinta y ninguno requiere ofrecer nada a cambio.",
          "Un mensaje breve puede bastar: agradece la visita y comparte el enlace."
        ]
      },
      {
        "heading": "¿Qué formato de placa de reseñas de Google elegir?",
        "body": [
          "La placa de Yume cuesta $140 MXN, o $155 con tu logo, e incluye adhesivo. El stand cuesta $200 MXN, o $215 con tu logo, y se coloca de pie sin pegar. Ambos llevan NFC y QR, vienen en blanco o negro, son de pago único y puedes pedir una sola pieza.",
          "Si prefieres una pieza de pie, revisa el [stand NFC para reseñas](/productos/stand-resena-google-nfc).",
          "Para comparar con las placas de suscripción mensual, lee [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      },
      {
        "heading": "¿Cómo funcionan el NFC y el QR de la placa?",
        "body": [
          "Yume configura el NFC y el QR con el enlace de reseñas del negocio antes del envío. El cliente puede acercar su teléfono o escanear el código para abrir ese enlace en su propio dispositivo. La pieza no necesita app ni suscripción y no incluye un dashboard para administrar reseñas.",
          "El QR respaldo ya va impreso en la pieza.",
          "Si dudas de la compatibilidad con tu celular, revisa [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android)."
        ]
      },
      {
        "heading": "¿Cómo cuidar la conversación pública?",
        "body": [
          "Agradece las opiniones de manera breve y profesional, sin compartir información privada de quien visitó el negocio. Si surge una queja, escucha con calma y ofrece un canal apropiado para darle seguimiento. Mantén actualizados los horarios y datos de contacto de la ficha para que otros clientes sepan cómo encontrarte."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Puedo enviar el enlace de reseñas por WhatsApp?",
        "a": "Sí. Google indica que el enlace puede enviarse por correo, WhatsApp o una publicación de Facebook."
      },
      {
        "q": "¿Puedo dar un descuento a quien deje una reseña?",
        "a": "No. Google prohíbe ofrecer bienes o servicios gratis o con descuento a cambio de reseñas y lo trata como interacción falsa."
      },
      {
        "q": "¿Puedo pedir reseñas solo a los clientes contentos?",
        "a": "No. La política de contenido de Google prohíbe solicitar selectivamente reseñas positivas o desalentar las negativas. Invita a todos los clientes por igual."
      },
      {
        "q": "¿Puedo pedir que mencionen a su estilista o barbero?",
        "a": "No. La política prohíbe que el comercio pida al personal reseñas con contenido específico, como el nombre de un empleado, o un número determinado de reseñas."
      },
      {
        "q": "¿Puedo pedir una sola pieza?",
        "a": "Sí. Puedes pedir una placa o un stand; ambos tienen NFC y QR configurados con tu enlace de reseñas antes del envío."
      },
      {
        "q": "¿Tengo que pagar una mensualidad?",
        "a": "No. El pago es único, sin suscripción ni app."
      },
      {
        "q": "¿La pieza garantiza más reseñas?",
        "a": "No. Facilita el acceso al enlace; cada persona decide si deja una opinión y qué escribe."
      }
    ],
    "relatedProductSlugs": [
      "placa-resena-google-nfc",
      "stand-resena-google-nfc"
    ],
    "relatedBlogSlugs": [
      "placas-resenas-google-pago-unico-vs-suscripcion",
      "como-conseguir-mas-resenas-de-google-nfc-qr",
      "placa-nfc-vs-codigo-qr-impreso-resenas",
      "como-usar-placa-resenas-google-yume",
      "donde-poner-placa-resenas-google",
      "que-si-y-que-no-pedir-resenas-google-politicas"
    ],
    "quoteMessage": "Hola, me interesan la placa y el stand NFC para reseñas de Google.",
    "sources": [
      {
        "label": "Google: cómo pedir reseñas con un enlace o código QR",
        "url": "https://support.google.com/business/answer/16816815?hl=en"
      },
      {
        "label": "Google: política de contenido para reseñas",
        "url": "https://support.google.com/contributionpolicy/answer/7400114?hl=en"
      }
    ]
  },
  {
    "slug": "placa-resenas-google-para-planners-y-eventos",
    "title": "Placa de reseñas de Google para planners y eventos",
    "metaTitle": "Placa de reseñas de Google para planners y eventos",
    "description": "Cómo usar una placa de reseñas de Google en eventos: obtener el enlace oficial, qué texto poner, cuándo pedir la reseña y qué no ofrecer a cambio.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-11-19",
    "intro": "Una placa de reseñas de Google para planners y eventos acerca el enlace de tu ficha a tus clientes. Las opiniones honestas sirven como prueba social para quienes buscan un planner, recinto o proveedor para su celebración. Aquí verás cómo obtener el enlace oficial, dónde mostrar la placa, cuándo pedir la reseña y qué no ofrecer a cambio, para que la invitación sea cuidada y honesta.",
    "sections": [
      {
        "heading": "¿Para qué sirve una placa de reseñas en tu negocio de eventos?",
        "body": [
          "Las opiniones honestas funcionan como prueba social para quienes buscan un planner, recinto o proveedor para su celebración. Una placa de reseñas de Google para planners y eventos acerca el enlace de tu ficha a tus clientes, pero no garantiza reseñas: cada persona decide si opina y qué escribe.",
          "Si quieres ver el flujo completo antes de decidir, revisa [cómo usar la placa de Yume](/blog/como-usar-placa-resenas-google-yume) y las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
        ]
      },
      {
        "heading": "Placa de reseñas de Google: ¿qué perfil debe recibirlas?",
        "body": [
          "La placa debe llevar al perfil del negocio que prestó el servicio: el planner, el recinto o el proveedor, siempre que cumpla los requisitos de Google para tener ficha. Si una planner coordina y otro proveedor ejecuta, cada quien usa su propio enlace, para que la opinión llegue al negocio correcto.",
          "Antes de producir cualquier pieza, confirma que el enlace sea el de tu propio negocio y que abra la ficha correcta."
        ]
      },
      {
        "heading": "¿Cómo obtener el enlace y el QR oficial de reseñas?",
        "body": [
          "Desde tu Perfil de Negocio de Google entra a «Leer reseñas», elige «Obtener más reseñas» y copia el enlace o descarga el código QR con clic derecho y guardar imagen. Google indica que el QR solo se genera desde un navegador de computadora, no desde el celular.",
          "Copia el enlace tal como lo entrega Google, sin escribirlo a mano, y compártelo con Yume para configurar tu pieza."
        ]
      },
      {
        "heading": "¿Dónde mostrar la placa durante un evento?",
        "body": [
          "Colócala donde las personas la vean sin que interrumpa la celebración: en recepción si eres recinto, o en tu mesa de atención si eres proveedor. Google sugiere mostrar el QR o el enlace en recibos, correos de agradecimiento, al final de un chat o impreso en el local.",
          "Si trabajas con clientes por WhatsApp, también puedes enviar la solicitud por ese medio, por correo o por Facebook, según Google. La placa en el evento y el mensaje posterior se complementan.",
          "Para más ideas sobre ubicación, revisa [dónde poner la placa](/blog/donde-poner-placa-resenas-google)."
        ]
      },
      {
        "heading": "¿Cuándo pedir la reseña sin saturar el evento?",
        "body": [
          "Pídela después del servicio o al cerrar la coordinación, no en medio de los momentos importantes. La participación es voluntaria y cada persona decide qué escribir. Un reporte sobre las políticas de Google señala que no se debe presionar a calificar en el local ni dictar lo que debe decir la reseña.",
          "Ese mismo reporte indica que Google vigila volúmenes o patrones inusuales de reseñas. Si muchos invitados reseñan el mismo día, puede verse atípico, así que conviene espaciar las solicitudes en lugar de concentrarlas en una sola noche."
        ]
      },
      {
        "heading": "¿Cómo pedir reseñas honestas, sin incentivos?",
        "body": [
          "Invita a todos tus clientes reales, no solo a quienes creas satisfechos, y no sugieras una calificación. Google prohíbe ofrecer bienes o servicios gratis o con descuento a cambio de una reseña, y las opiniones deben venir de experiencias reales. Acepta las positivas y las negativas.",
          "Esto aplica también si eres planner y regalas o descuentas parte del evento a cambio de reseñas: no lo hagas. Para el texto cerca de la placa, usa una invitación neutra como «Cuéntanos tu experiencia», sin guion y sin «déjanos 5 estrellas»."
        ]
      },
      {
        "heading": "¿Qué mensaje acompaña a la placa?",
        "body": [
          "Usa un mensaje breve y neutro cerca de la placa, como «Cuéntanos tu experiencia», sin pedir cinco estrellas ni indicar qué escribir. La pieza trae NFC y QR para que el cliente elija: acercar el celular al NFC o escanear el código, ambos con el mismo enlace de reseñas.",
          "Evita textos largos o promesas. La placa facilita el acceso al enlace, pero no garantiza más reseñas: cada persona decide si opina y qué escribe. Si quieres explicar el propósito, basta una frase que invite a compartir la experiencia con honestidad."
        ]
      },
      {
        "heading": "Placa o stand: ¿qué pieza se adapta a tu forma de trabajo?",
        "body": [
          "La placa de 12 × 12 cm incluye adhesivo y cuesta $140 MXN; el stand se coloca de pie y cuesta $200 MXN. Ambos tienen NFC y QR, están disponibles en blanco o negro y se pueden pedir desde una pieza con pago único.",
          "Si buscas un lugar fijo, como una recepción, revisa la [placa de reseñas NFC y QR](/productos/placa-resena-google-nfc). Si prefieres algo que se apoye sobre una mesa, el [stand de reseñas NFC](/productos/stand-resena-google-nfc) se coloca de pie."
        ],
        "table": {
          "headers": ["Pieza", "Formato", "Precio", "Colores"],
          "rows": [
            ["Placa", "12 × 12 cm, con adhesivo", "$140 MXN", "Blanco o negro"],
            ["Stand", "Se coloca de pie", "$200 MXN", "Blanco o negro"]
          ]
        }
      },
      {
        "heading": "¿Cómo prepara Yume tu pieza?",
        "body": [
          "Yume configura el NFC y el QR con el enlace de reseñas de tu negocio antes de enviar la pieza. No requiere app ni suscripción: el pago es único. Si quieres cotizar o resolver dudas, escríbenos por WhatsApp y te ayudamos a definir qué pieza te conviene.",
          "Para comparar modelos de cobro, lee [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion).",
          "Si además preparas detalles para tus invitados, mira nuestros [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara) y la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) para complementar a tu proveedor de detalles."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Puedo pedir una sola pieza?",
        "a": "Sí. Tanto la placa como el stand se pueden pedir desde una pieza, con pago único, y llegan con NFC y QR configurados con tu enlace de reseñas."
      },
      {
        "q": "¿La pieza garantiza más reseñas?",
        "a": "No. Facilita el acceso al enlace; cada persona decide si deja una opinión y qué escribe."
      },
      {
        "q": "¿Puedo generar el QR de reseñas desde mi celular?",
        "a": "Según Google, los QR de reseñas solo se pueden generar desde un navegador de computadora. Desde el celular puedes copiar el enlace, pero no descargar el QR."
      },
      {
        "q": "¿Puedo ofrecer un descuento a cambio de una reseña?",
        "a": "No. Google prohíbe ofrecer bienes o servicios gratis o con descuento a cambio de una reseña, y las reseñas deben venir de experiencias reales."
      },
      {
        "q": "¿Debo pedir reseñas solo a los clientes contentos?",
        "a": "No. Lo correcto es invitar a todos tus clientes reales, sin filtrar y sin sugerir una calificación."
      },
      {
        "q": "¿Necesito app o suscripción para usar la placa?",
        "a": "No. Yume configura el NFC y el QR con tu enlace antes del envío, con pago único y sin suscripción."
      },
      {
        "q": "¿Cuánto cuestan la placa y el stand?",
        "a": "La placa de 12 × 12 cm con adhesivo cuesta $140 MXN y el stand de pie cuesta $200 MXN. Ambos están disponibles en blanco o negro."
      },
      {
        "q": "¿Qué enlace debo dar a Yume para configurar mi pieza?",
        "a": "El enlace de reseñas de tu propio negocio, copiado tal como lo entrega Google. Yume configura el NFC y el QR con ese enlace antes del envío."
      },
      {
        "q": "Si somos varios proveedores en un evento, ¿qué perfil recibe la reseña?",
        "a": "Cada negocio usa su propio enlace, para que la opinión llegue al perfil de quien prestó el servicio."
      }
    ],
    "relatedProductSlugs": [
      "placa-resena-google-nfc",
      "stand-resena-google-nfc"
    ],
    "relatedBlogSlugs": [
      "dulceros-personalizados-guadalajara",
      "donde-poner-placa-resenas-google",
      "que-si-y-que-no-pedir-resenas-google-politicas",
      "como-usar-placa-resenas-google-yume",
      "placas-resenas-google-pago-unico-vs-suscripcion",
      "guia-planners-proveedor-detalles-personalizados"
    ],
    "quoteMessage": "Hola, me interesan la placa y el stand NFC para reseñas de Google.",
    "sources": [
      {
        "label": "Google: obtener el enlace y el QR de reseñas (en inglés)",
        "url": "https://support.google.com/business/answer/16816815?hl=en"
      },
      {
        "label": "Google: consejos para recibir reseñas",
        "url": "https://support.google.com/business/answer/3474122?hl=es"
      },
      {
        "label": "Google: contenido prohibido y restringido",
        "url": "https://support.google.com/business/answer/7400114?hl=es"
      },
      {
        "label": "Search Engine Roundtable: políticas de reseñas de Google (en inglés)",
        "url": "https://www.seroundtable.com/google-business-profile-review-policies-updated-40962.html"
      }
    ]
  },
  {
    "slug": "como-hacer-una-encuesta-de-satisfaccion-del-cliente",
    "title": "Cómo hacer una encuesta de satisfacción del cliente",
    "metaTitle": "Encuesta de satisfacción del cliente: guía y preguntas",
    "description": "Aprende a crear una encuesta de satisfacción del cliente, elegir preguntas y compartirla por QR, ticket o WhatsApp.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-11-23",
    "intro": "Una encuesta de satisfacción del cliente te ayuda a escuchar cómo fue la experiencia y a decidir qué mejorar. En esta guía eliges la métrica (CSAT, NPS o CES), armas pocas preguntas claras, decides cuándo enviarla por WhatsApp, QR o ticket y conviertes las respuestas en acciones. Mantén la encuesta separada de cualquier invitación a escribir una reseña pública.",
    "sections": [
      {
        "heading": "¿Qué es una encuesta de satisfacción del cliente y para qué sirve?",
        "body": [
          "Una encuesta de satisfacción del cliente es un conjunto breve de preguntas que mide cómo vivió alguien una compra, una entrega o un servicio. Sirve para detectar qué funcionó y qué falló, y para decidir una mejora concreta. Antes de escribirla, define qué decisión tomarás con las respuestas.",
          "Si vendes piezas personalizadas por encargo, conviene separar dos momentos: una encuesta de entrega, para saber cómo llegó el pedido, y otra de recomendación, para saber si hablarías bien del negocio. Mezclarlas en un solo formulario confunde a quien responde. Y evita pedir datos que no vas a usar."
        ]
      },
      {
        "heading": "¿Qué métrica elegir: CSAT, NPS o CES?",
        "body": [
          "CSAT pregunta qué tan satisfecho quedó la persona con una interacción concreta, en una escala de 1 a 5. NPS pregunta qué tan probable es que te recomiende, de 0 a 10. CES mide el esfuerzo que le costó resolver algo. Elige según lo que quieras saber.",
          "En el NPS, quien responde 9 o 10 es promotor y quien responde de 0 a 6 es detractor; el resultado es el porcentaje de promotores menos el porcentaje de detractores. El CSAT se calcula como el porcentaje de respuestas 4 y 5. Las referencias de la tabla vienen de la guía de un solo proveedor, así que úsalas como orientación y no como estándar del sector."
        ],
        "table": {
          "headers": ["Métrica", "Escala", "Cómo se calcula", "Referencia orientativa"],
          "rows": [
            ["CSAT", "1 a 5", "% de respuestas 4 y 5", "80 a 89%"],
            ["NPS", "0 a 10", "% de promotores menos % de detractores", "+30 a +59"],
            ["CES", "1 a 5", "Promedio de las respuestas", "4.0 a 4.4"]
          ]
        }
      },
      {
        "heading": "¿Cuántas preguntas y de qué tipo conviene usar?",
        "body": [
          "No hay una longitud ideal que sirva para todos los negocios. Lo que sí ayuda es que cada pregunta tenga un propósito: una escala para medir, otra para comparar y una abierta para entender el porqué. Si una pregunta no cambia ninguna decisión, quítala. Por WhatsApp, envía una pregunta por mensaje.",
          "Usa la misma escala en preguntas parecidas y explica los extremos, por ejemplo «1 es muy insatisfecho y 5 es muy satisfecho». Por WhatsApp funciona dar una instrucción simple, como «responde solo con el número», para que las respuestas sean fáciles de comparar."
        ]
      },
      {
        "heading": "¿Qué preguntas para encuesta de satisfacción puedes usar?",
        "body": [
          "Usa preguntas sencillas sobre la atención, el producto y el tiempo de espera, además de una escala de recomendación y un espacio abierto para que expliquen su respuesta. Ajusta cada pregunta a lo que ofreces y explica los extremos de las escalas antes de compartir el formulario con tus clientes.",
          "Prueba estas siete preguntas: 1. ¿Qué tan satisfecho quedaste con la atención, de 1 a 5? 2. ¿Con el producto o servicio, de 1 a 5? 3. ¿Con el tiempo de espera, de 1 a 5? 4. ¿Fue clara la información? 5. ¿Encontraste lo que necesitabas? 6. ¿Qué tan probable es que nos recomiendes, de 0 a 10? 7. ¿Qué podríamos mejorar?",
          "Si la encuesta es para la entrega de un pedido personalizado, puedes cambiar algunas por estas: ¿La pieza se parece al diseño que aprobaste? ¿Llegó en el tiempo acordado? ¿El empaque llegó en buen estado? ¿Cómo fue el trato por WhatsApp?"
        ]
      },
      {
        "heading": "¿Dónde y cuándo aplicar la encuesta con código QR?",
        "body": [
          "Comparte un QR hacia un formulario en el mostrador o en el ticket, o envía las preguntas por WhatsApp después de la compra o el servicio. Explica que responder es voluntario y elige un momento cercano a la experiencia, sin interrumpir al cliente.",
          "Según una guía de un proveedor, el CSAT se envía dentro de los 2 minutos posteriores al cierre de la conversación, el NPS entre 24 y 48 horas después de una interacción importante, como una compra, y el CES justo después de completar el proceso. Esperar más de una hora reduce de forma importante la respuesta. Para un pedido personalizado, esto apoya enviar una encuesta de entrega y, por separado, otra de recomendación.",
          "Sobre la frecuencia, las fuentes no coinciden: unas piden CSAT en cada ticket cerrado y otras prefieren hacerlo de forma periódica para no saturar. La misma guía sugiere como máximo una encuesta CSAT por cliente cada 7 días y el NPS una vez al mes o al trimestre."
        ]
      },
      {
        "heading": "¿Cómo leer y utilizar los resultados?",
        "body": [
          "Revisa las respuestas pregunta por pregunta y busca temas que se repitan en los comentarios abiertos. Considera cuántas personas respondieron antes de sacar conclusiones, porque pocas respuestas no representan necesariamente a todos. Elige una mejora concreta, asigna a alguien su seguimiento y compara los comentarios posteriores con cuidado.",
          "Los errores más comunes que menciona esa guía son enviar la encuesta tarde, juntar varias preguntas en un mensaje, no actuar sobre los resultados y no leer los comentarios abiertos. Cada uno hace que la encuesta pierda utilidad."
        ]
      },
      {
        "heading": "¿Cómo invitar a una reseña sin filtrar clientes?",
        "body": [
          "Mantén la encuesta y la petición de reseña separadas y ofrece ambas a todos los clientes. Enviar solo a clientes satisfechos a Google o desalentar a los insatisfechos va contra su política de reseñas. La placa ofrece a todos la misma vía por NFC o QR para dejar una opinión honesta.",
          "Yume vende la [placa NFC para reseñas](/productos/placa-resena-google-nfc) y el [stand NFC para reseñas](/productos/stand-resena-google-nfc), no una herramienta de encuestas. Yume configura ambas vías con el enlace de reseñas antes del envío; la placa cuesta $140 MXN y el stand $200 MXN, pago único, desde una pieza.",
          "Para dar el siguiente paso, revisa cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) y cómo conseguir [reseñas con NFC y QR](/blog/como-conseguir-mas-resenas-de-google-nfc-qr). Si comparas costos, mira [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Qué tasa de respuesta puedo esperar?",
        "a": "No hay una cifra universal. Una guía de un proveedor cita entre 40 y 60% por WhatsApp frente a entre 5 y 15% por correo, pero es una cifra del propio proveedor y no un estudio independiente."
      },
      {
        "q": "¿Qué hago si un cliente da una calificación baja?",
        "a": "Si el CSAT es de 1 a 3, esa guía recomienda agregar una pregunta abierta sobre qué mejorar. Así sabes qué corregir en lugar de ver solo el número."
      },
      {
        "q": "¿Dónde puedo leer las reglas de Google sobre reseñas?",
        "a": "En las páginas de ayuda de Google Business Profile que aparecen en Fuentes, al final de esta guía: una sobre consejos para recibir reseñas y otra sobre contenido prohibido y restringido."
      },
      {
        "q": "¿Puedo pedir una sola pieza?",
        "a": "Sí. Puedes pedir una placa o un stand; ambos tienen NFC y QR configurados con tu enlace de reseñas antes del envío."
      },
      {
        "q": "¿La pieza garantiza más reseñas?",
        "a": "No. Facilita el acceso al enlace; cada persona decide si deja una opinión y qué escribe."
      }
    ],
    "relatedProductSlugs": [
      "placa-resena-google-nfc",
      "stand-resena-google-nfc"
    ],
    "relatedBlogSlugs": [
      "como-configurar-perfil-de-google-y-pedir-resenas",
      "placas-resenas-google-pago-unico-vs-suscripcion",
      "como-conseguir-mas-resenas-de-google-nfc-qr",
      "placa-nfc-vs-codigo-qr-impreso-resenas",
      "como-usar-placa-resenas-google-yume",
      "placa-resenas-google-para-consultorios",
      "placa-resenas-google-para-restaurantes",
      "placa-resenas-google-para-salones-esteticas-y-barberias",
      "placa-resenas-google-para-planners-y-eventos"
    ],
    "quoteMessage": "Hola, me interesan la placa y el stand NFC para reseñas de Google.",
    "sources": [
      {
        "label": "Google: consejos para recibir reseñas",
        "url": "https://support.google.com/business/answer/3474122?hl=es"
      },
      {
        "label": "Google: contenido prohibido y restringido",
        "url": "https://support.google.com/business/answer/7400114?hl=es"
      },
      {
        "label": "Aurora Inbox: cómo medir la satisfacción del cliente por WhatsApp",
        "url": "https://www.aurorainbox.com/2026/02/27/medir-satisfaccion-cliente-whatsapp/"
      }
    ]
  },
  {
    slug: "placas-resenas-google-pago-unico-vs-suscripcion",
    title: "Placas de reseñas de Google: pago único vs suscripción mensual",
    metaTitle: "Placas de reseñas Google: pago único vs suscripción",
    description: "Placas de reseñas de Google sin suscripción: compara el costo a 12 y 24 meses, el riesgo del enlace y qué texto usar. Placa Yume desde $140 MXN.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-23",
    intro: "Al elegir placas de reseñas de Google, la pregunta de fondo es si te conviene pagar la pieza una sola vez o contratar una plataforma con mensualidad. Aquí comparas el costo a 12 y 24 meses, ves qué revisar para que el enlace funcione y qué texto poner en la placa para respetar las reglas de Google. Yume ofrece una placa o un stand con pago único y sin mensualidad.",
    sections: [
      { heading: "¿Placa de pago único o suscripción mensual?", body: ["Conviene pagar una sola vez cuando tienes un solo local y solo necesitas que tus clientes lleguen fácil a tu enlace de reseñas. Una suscripción tiene sentido si manejas varias sucursales y quieres monitoreo y respuestas desde un software. Lo que pagas cada mes es el software, no la pieza.", "Según un comparativo de mercado, las suscripciones suelen venderse por cotización y con contratos anuales, y se consideran excesivas para un solo local. También señala que, si más adelante cambias de servicio, pierdes la automatización que habías montado.", "Si tu caso es un local, una cafetería, un salón o un espacio de eventos donde quieres una pieza bien presentada junto a la caja o la recepción, una [placa de reseñas de Google](/productos/placa-resena-google-nfc) de pago único cubre lo esencial: facilitar el acceso al enlace."] },
      { heading: "Cuánto cuestan las placas de reseñas de Google en 12 y 24 meses", body: ["La placa de Yume cuesta $140 MXN y el stand $200 MXN, pago único, así que a 12 o 24 meses sigues en esa cifra. Un comparativo de mercado ubica las plataformas por suscripción entre $50 y $300 USD al mes (cifras aproximadas).", "La tabla usa rangos aproximados de ese comparativo, que están en dólares, por eso no se convierten a pesos. Los totales de suscripción son simple multiplicación del rango mensual por 12 y por 24 meses."], table: { headers: ["Opción", "Costo aproximado", "12 meses", "24 meses"], rows: [
        ["Placa de Yume", "$140 MXN, pago único", "$140 MXN", "$140 MXN"],
        ["Stand de Yume", "$200 MXN, pago único", "$200 MXN", "$200 MXN"],
        ["NFC + QR de pago único en tiendas en línea", "$13 a $48 USD", "Mismo pago único", "Mismo pago único"],
        ["Genéricos de tiendas en línea", "$5 a $25 USD", "Mismo pago único", "Mismo pago único"],
        ["Plataforma por suscripción", "$50 a $300 USD al mes", "$600 a $3,600 USD", "$1,200 a $7,200 USD"],
        ["QR impreso casero", "Gratis, con durabilidad muy baja", "Gratis", "Gratis"],
      ] } },
      { heading: "Qué revisar antes de comprar una placa de reseñas de Google", body: ["Revisa que el NFC y el QR abran el enlace directo para dejar una reseña y no solo el perfil del negocio. En placas genéricas, el comprador a veces programa las etiquetas y puede grabar el enlace equivocado. Prueba la pieza con tu celular antes de colocarla.", "La calidad y el soporte posventa varían mucho entre vendedores, así que pregunta quién programa la pieza y quién te atiende si algo falla. Con Yume, la pieza llega con el NFC programado y el QR generado con tu enlace de reseñas. Si dudas del celular de tus clientes, revisa si la [placa NFC funciona en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).", "Piensa también dónde va a vivir. Una placa permanente es más difícil de reubicar que una tarjeta, así que elige el lugar con calma con ayuda de la guía de [dónde poner la placa](/blog/donde-poner-placa-resenas-google). Y recuerda que el objeto por sí solo no pide la reseña: alguien del equipo debe mencionarla."] },
      { heading: "Qué texto poner en la placa sin romper las reglas de Google", body: ["Usa un texto que invite a opinar sin ofrecer nada a cambio. Google no permite incentivos, como descuentos o regalos, por publicar reseñas, ni por cambiar o retirar las negativas. Sí permite pedir reseñas que reflejen una experiencia auténtica, siempre sin buscar influir en la valoración.", "Un texto sencillo como “¿Cómo te fue hoy? Escanea y cuéntanos tu experiencia” invita sin prometer premios ni pedir una calificación en particular.", "La misma política prohíbe presionar a los clientes mientras están en el local, y tampoco permite pedir al personal un número determinado de reseñas ni contenido específico, como mencionar a un empleado. Por eso conviene que la placa invite y el trato del equipo siga siendo cordial y sin insistencia. Para más detalle, lee [qué sí y qué no hacer al pedir reseñas](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."] },
      { heading: "¿Qué recibes con una placa o stand de Yume?", body: ["Yume produce la pieza sobre pedido, programa el NFC y genera el QR con tu enlace de reseñas antes del envío. La placa incluye adhesivo; el stand se coloca de pie. Ambos están disponibles en blanco o negro y funcionan sin app ni suscripción.", "Puedes ver la [placa de reseñas Google NFC](/productos/placa-resena-google-nfc) o el [stand de reseñas Google](/productos/stand-resena-google-nfc) y elegir según el lugar donde la vas a colocar.", "La pieza no incluye dashboard: administras las reseñas en tu propio perfil de Google. Para profundizar, lee [cómo conseguir más reseñas con NFC y QR](/blog/como-conseguir-mas-resenas-de-google-nfc-qr), compara la [placa NFC con un QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas), revisa [cómo usar la placa de reseñas](/blog/como-usar-placa-resenas-google-yume) y aprende a [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas)."] },
    ],
    faq: [
      { q: "¿Necesito un dashboard?", a: "No para usar la placa de Yume. La pieza no incluye dashboard; administras las reseñas en tu propio perfil de empresa de Google. Una plataforma para varias sucursales puede ser útil si necesitas reportes y alertas centralizados." },
      { q: "¿Cuánto cuesta una placa sin suscripción?", a: "La placa de Yume cuesta $140 MXN y el stand $200 MXN, con pago único y sin suscripción." },
      { q: "¿Puedo pedirla con mi logo?", a: "Sí. La placa con tu logo cuesta $155 MXN y el stand con tu logo $215 MXN, también con pago único." },
      { q: "¿Una placa garantiza más reseñas?", a: "No. Facilita el acceso al enlace, pero cada cliente decide si deja una reseña y qué escribe." },
      { q: "¿Quién configura el NFC y el QR?", a: "Yume programa el NFC y genera el QR con tu enlace de reseñas antes del envío." },
      { q: "¿Qué enlace debe abrir la placa?", a: "Según un comparativo de mercado, en placas genéricas puede grabarse el enlace del perfil en vez del enlace directo de reseña. Por eso conviene probar la pieza con tu celular antes de colocarla." },
      { q: "¿Puedo mover la pieza de lugar después?", a: "El stand se coloca de pie, así que puedes cambiarlo de sitio. La placa lleva adhesivo, por lo que conviene elegir bien su ubicación antes de pegarla." },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["como-conseguir-mas-resenas-de-google-nfc-qr", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-usar-placa-resenas-google-yume", "que-si-y-que-no-pedir-resenas-google-politicas"],
    quoteMessage: "Hola, me interesan la placa o el stand NFC para reseñas de Google.",
    sources: [
      { label: "Google: política de contribuciones", url: "https://support.google.com/contributionpolicy/answer/7400114?hl=es" },
    ],
  },
  {
    slug: "como-configurar-perfil-de-google-y-pedir-resenas",
    title: "Cómo configurar tu perfil de Google y pedir reseñas",
    metaTitle: "Configurar perfil de Google y pedir reseñas",
    description: "Aprende a configurar tu perfil de Google, verificarlo con video y pedir reseñas honestas con enlace, QR o WhatsApp sin romper las reglas.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-23",
    intro: "Un perfil de empresa de Google ayuda a presentar tu negocio a personas que lo buscan. Esta guía reúne los pasos para configurarlo, verificarlo con un video si trabajas desde casa o por cita, y pedir reseñas a tus clientes de forma respetuosa, desde un restaurante o consultorio hasta un servicio para eventos en México.",
    sections: [
      { heading: "¿Qué es el perfil de empresa de Google y por qué importa?", body: ["El perfil de empresa de Google es la ficha con la que un negocio elegible puede presentar información en Google, incluido Maps y la búsqueda. Permite mostrar datos útiles y recibir opiniones de clientes, para que quienes te encuentran puedan conocer tu actividad y decidir cómo contactarte.", "También se conoce por su nombre anterior, Google My Business. Mantener la información correcta ayuda a que las personas sepan qué ofreces y cómo localizarte; no garantiza una posición en los resultados."] },
      { heading: "¿Cómo reclamar o dar de alta tu negocio?", body: ["Busca primero el nombre y la ubicación de tu negocio en Google Maps o en Google Business Profile. Si ya existe una ficha, solicita su administración; si no existe y tu negocio cumple los requisitos de Google, inicia el alta y proporciona los datos que se soliciten.", "Sigue el proceso de verificación indicado por Google para confirmar que puedes administrar el negocio. Las opciones disponibles varían según el perfil y pueden cambiar; revisa las indicaciones que aparezcan en tu caso. Evita crear una ficha duplicada y mantén el acceso a la cuenta que uses para gestionarla."] },
      { heading: "¿Cómo verificar tu perfil de Google con un video?", body: ["Google puede pedir un video de verificación grabado en vivo desde el móvil, sin editar, continuo y de al menos 30 segundos. Si tu negocio atiende desde casa y llevas el servicio al cliente, muestra señales de la calle, tus herramientas o productos y una prueba de gestión, sin enseñar datos sensibles ni rostros de otras personas.", "Según Google, una prueba de gestión puede ser un servicio en curso, un activo con marca o un documento a nombre del negocio, como un recibo de servicio. Si tu negocio no recibe clientes en su domicilio, Google indica no agregar esa dirección al perfil.", "El video se graba y se sube desde el móvil a través del perfil, y no se admiten videos pregrabados. Por eso conviene hacer el recorrido de una sola vez: calle, espacio de trabajo y la prueba de que gestionas el negocio."] },
      { heading: "¿Cómo configurar tu perfil de Google para que te encuentren?", body: ["Elige una categoría que describa tu actividad principal y completa el horario, teléfono, fotos y descripción con información fiel y vigente. Revisa los datos como lo haría un cliente: debe poder entender qué haces, cuándo atiendes y cómo comunicarse contigo sin encontrar información contradictoria.", "Actualiza horarios especiales cuando corresponda y usa fotos representativas del local, los servicios o el trabajo realizado. Un proveedor de eventos puede describir su servicio con claridad; un consultorio puede revisar que su teléfono y horario de atención sean correctos."], table: { headers: ["Dato del perfil", "Qué revisar"], rows: [["Categoría", "Que describa tu actividad principal"], ["Horario", "Que esté vigente, con los horarios especiales al día"], ["Teléfono", "Que sea correcto y esté vigente"], ["Fotos", "Representativas del local, los servicios o el trabajo realizado"], ["Descripción", "Fiel a lo que ofreces, sin información contradictoria"]] } },
      { heading: "¿Cómo pedir reseñas sin romper las reglas de Google?", body: ["Pide una opinión honesta a tus clientes reales y comparte el enlace directo sin presionar ni sugerir una calificación. No ofrezcas descuentos ni productos gratis a cambio de una reseña: según la ayuda de Google Business Profile, ofrecer algo así está estrictamente prohibido y cuenta como interacción falsa.", "Las reseñas deben reflejar una experiencia auténtica. Pide a todos tus clientes reales, no solo a quienes crees que estarán contentos, y acepta lo que escriban. No publiques ni encargues reseñas falsas.", "Si quieres un resumen de lo permitido y lo prohibido, lee nuestra guía sobre las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."] },
      { heading: "¿Cómo generar el enlace o el QR de reseñas?", body: ["El enlace y el código QR de reseñas se generan desde el perfil de empresa en un navegador de escritorio; no se pueden generar desde el móvil. Abre el perfil, elige «Leer reseñas», luego «Consigue más reseñas», y copia el enlace o descarga el QR con clic derecho y «Guardar imagen como…».", "Después de copiar el enlace, ábrelo desde tu teléfono para comprobar que lleva a tu ficha. Si descargas el QR, guarda la imagen para imprimirla en una tarjeta o usarla en un mensaje."] },
      { heading: "¿Cuándo y cómo pedir la reseña después de una entrega?", body: ["Google permite compartir la solicitud por correo, WhatsApp o Facebook, y sugiere poner el enlace o QR en recibos, correos de agradecimiento, al final de un chat o como código impreso en la tienda. Elige el canal que ya usas con tu cliente.", "Si vendes detalles para mamás, planners o empresas con eventos, un mensaje de WhatsApp tras la entrega o una tarjeta con QR dentro del empaque son dos formas naturales de hacerlo. Por ejemplo: «Gracias por confiar en nosotros para tu evento. Si quieres contarnos cómo te fue, aquí tienes el enlace para una reseña honesta».", "La persona puede responder después o no hacerlo. Pedir con amabilidad y sin condiciones es lo que mantiene la reseña auténtica."] },
      { heading: "¿Cómo facilitar la reseña con un enlace, QR o placa NFC?", body: ["Comparte el enlace directo de reseñas de tu ficha por mensaje o usa un código QR para que el cliente lo escanee. También puedes colocar una placa con NFC y QR en recepción, caja o una mesa: el cliente elige cómo abrir el enlace desde su teléfono.", `La [placa de reseñas NFC](/productos/placa-resena-google-nfc) de Yume cuesta $${getProduct("placa-resena-google-nfc")!.price} MXN e incluye adhesivo; el [stand de reseñas NFC](/productos/stand-resena-google-nfc) de Yume cuesta $${getProduct("stand-resena-google-nfc")!.price} MXN y se coloca de pie. Ambos tienen NFC y QR. Un QR impreso o una placa solo reduce pasos: no sustituye pedir la reseña.`, "Si dudas entre formatos, lee la comparación de [placa NFC contra QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) o revisa el [pago único contra suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion). Para ubicarla, mira [dónde poner la placa](/blog/donde-poner-placa-resenas-google) y, al recibirla, [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume).", "Y si buscas ideas para [conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr), empieza por una invitación amable y constante, sin prometer resultados ni condicionar la opinión. Para elegir un formato, escríbenos por WhatsApp."] },
      { heading: "¿Cuándo y cómo responder reseñas?", body: ["Revisa las reseñas con regularidad y responde tanto las positivas como las negativas, procurando hacerlo pronto. Agradece la opinión con un mensaje breve y profesional; si hubo un problema, escucha, discúlpate cuando corresponda y ofrece un canal adecuado para darle seguimiento sin discutir en público.", "No compartas datos privados de la persona ni detalles de su atención, especialmente en un consultorio. Una respuesta respetuosa también ayuda a quienes leen la ficha a entender cómo atiendes los comentarios.", "Si una reseña infringe las políticas de Google, puedes denunciarla desde tu ficha eligiendo el motivo. Una reseña negativa honesta no se denuncia: se responde."] },
    ],
    faq: [
      { q: "¿El perfil de empresa de Google es gratis?", a: "Google permite crear y administrar un perfil de empresa sin costo para negocios elegibles." },
      { q: "¿Necesito verificar mi negocio?", a: "Sigue las indicaciones de Google para verificar el perfil. Las opciones de verificación disponibles pueden variar, y en algunos casos piden un video en vivo grabado desde el móvil." },
      { q: "¿Cuánto tarda la revisión del video de verificación?", a: "Según Google, la revisión puede tardar hasta 5 días hábiles. Si lo rechazan, el perfil muestra los motivos y puedes grabar otro que incluya todo lo del primero más lo que faltaba." },
      { q: "¿Puedo verificar un negocio que solo vende en línea?", a: "Según Google, los negocios solo en línea, sin servicio presencial, no son elegibles para la verificación." },
      { q: "¿Puedo pedir reseñas por WhatsApp?", a: "Sí. Comparte el enlace directo e invita a una opinión honesta, sin incentivos ni presión." },
      { q: "¿Puedo ofrecer un descuento a cambio de una reseña?", a: "No. Según la ayuda de Google Business Profile, ofrecer descuentos o productos gratis a cambio de una reseña está prohibido." },
      { q: "¿Puedo pedir reseñas solo a los clientes contentos?", a: "No conviene. Pide a todos tus clientes reales y acepta lo que escriban, porque la reseña debe reflejar una experiencia auténtica." },
      { q: "¿Puedo pagar para quitar una reseña negativa?", a: "No. Google prohíbe pagar por publicar, cambiar o quitar reseñas, también las negativas." },
      { q: "¿Una placa garantiza más reseñas?", a: "No. Una placa facilita el acceso al enlace; cada cliente decide si deja una reseña y qué escribe." },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["placas-resenas-google-pago-unico-vs-suscripcion", "como-conseguir-mas-resenas-de-google-nfc-qr", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-usar-placa-resenas-google-yume", "que-si-y-que-no-pedir-resenas-google-politicas", "donde-poner-placa-resenas-google", "placa-resenas-google-para-consultorios", "placa-resenas-google-para-restaurantes", "placa-resenas-google-para-salones-esteticas-y-barberias", "placa-resenas-google-para-planners-y-eventos", "como-hacer-una-encuesta-de-satisfaccion-del-cliente"],
    quoteMessage: "Hola, me interesa conocer las placas y stands NFC para reseñas de Google.",
    sources: [
      { label: "Google: consejos para recibir reseñas", url: "https://support.google.com/business/answer/3474122?hl=es" },
      { label: "Google: contenido prohibido y restringido", url: "https://support.google.com/business/answer/7400114?hl=es" },
      { label: "Google: pedir reseñas con enlace o código QR", url: "https://support.google.com/business/answer/16816815?hl=es" },
      { label: "Google: verificación de perfil con video", url: "https://support.google.com/business/answer/14271705?hl=en" },
    ],
  },
  {
    slug: "recuerdos-baby-shower-personalizados",
    title: "Recuerdos baby shower personalizados: ideas y cuánto pedir",
    metaTitle: "Recuerdos baby shower personalizados: ideas y cuánto pedir",
    description: "Recuerdos baby shower personalizados: dulceros, stickers y tatuajes temporales para tus invitados, cómo combinarlos, cuántos pedir y cuándo.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-30",
    intro: "Si buscas recuerdos de baby shower personalizados además de dulces, tienes tres opciones que Yume produce con el diseño de tu fiesta: dulcero, sticker y tatuaje temporal. Aquí las comparas, ves cuál conviene según el invitado, cuántos pedir con un ejemplo de cálculo y con qué tiempo hacerlo, tanto si organizas tú como si trabajas con una planner.",
    sections: [
      {
        heading: "Recuerdos baby shower personalizados: qué elegir",
        body: [
          "Para un baby shower, elige un recuerdo pequeño, igual para cada invitado y con el diseño de tu fiesta. Yume produce tres opciones personalizadas: dulcero, sticker de vinil y tatuaje temporal. Todas pueden compartir nombre, paleta e ilustración, así que combinan con la invitación y la decoración desde el primer momento.",
          "Un [dulcero personalizado](/productos/dulceros-personalizados) llega armado y vacío, tiene asa y se llena con lo que tú decidas. Lo que lo hace especial es el diseño de tu fiesta, no solo el nombre del bebé. Para decidir el relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Qué regalar a los invitados de un baby shower además de dulces",
        body: [
          "Además de dulces, puedes regalar un sticker con el diseño de la fiesta o un tatuaje temporal con el nombre del bebé, solos o dentro de un dulcero. Las tres piezas se diseñan con la misma paleta, así que se ven como una sola propuesta y no como regalos sueltos de distintos lugares.",
          "Un [sticker de vinil](/productos/stickers-vinil-impermeable) se hace con tu diseño, personaje o foto, y un [tatuaje temporal personalizado](/productos/tatuajes-temporales-personalizados) puede llevar el tema de la fiesta. Cada uno es una pieza que solo existe en tu baby shower.",
        ],
      },
      {
        heading: "Dulces, stickers o tatuajes: qué se consume y qué se conserva",
        body: [
          "El dulcero se disfruta al abrirlo, porque su relleno se consume, mientras que el sticker puede quedarse con el invitado. El sticker de vinil es resistente al agua, al sol y a rayones, y el tatuaje es temporal. La tabla compara las tres piezas que Yume produce para tu fiesta.",
        ],
        table: {
          headers: ["Recuerdo", "Qué es", "Personalización", "Se consume o se conserva"],
          rows: [
            ["Dulcero personalizado", "Empaque tipo lunch box con asa, llega armado y vacío", "Nombre y temática", "El relleno se consume y lo eliges tú"],
            ["Sticker de vinil", "Vinil premium con tu diseño, personaje o foto", "Tu diseño, personaje o foto", "Resistente al agua, al sol y a rayones"],
            ["Tatuaje temporal", "Tatuaje temporal personalizado para la fiesta", "Tu diseño", "Es temporal"],
          ],
        },
      },
      {
        heading: "Dulceros para baby shower personalizados: qué poner dentro",
        body: [
          "El dulcero llega armado y vacío, sin dulces, así que tú decides el relleno. Puedes elegir galletas, chocolates o los dulces que más le gusten a tus invitados. Lo que une el relleno con el resto de la fiesta es la personalización: el nombre y la temática que tú definas en el empaque.",
          "Pide tus [dulceros para baby shower](/productos/dulceros-personalizados) con el nombre del bebé o de la mamá y la paleta de tu fiesta.",
        ],
      },
      {
        heading: "Dulcero individual o mesa de dulces: cuál elegir",
        body: [
          "El dulcero individual es una pieza por invitado con empaque personalizado, y se lleva a casa. La mesa de dulces es compartida y se queda en la fiesta como parte de la decoración. Si quieres que cada persona se vaya con un recuerdo propio, elige el dulcero y deja la mesa como complemento.",
          "Dos piezas distintas, dos papeles distintos: la mesa se disfruta durante la fiesta y el dulcero es lo último que se lleva cada invitado. Para ver la mesa en otros eventos, consulta [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda).",
        ],
      },
      {
        heading: "Recuerdos para baby shower de niña, de niño o neutros",
        body: [
          "Para niña, para niño o con paleta neutra, la regla es la misma: usa los colores de la fiesta y repite el diseño en cada pieza. El nombre del bebé o de la mamá va visible. Así dulcero, sticker y tatuaje se ven como parte de la misma celebración.",
          "Para niña puedes usar rosa o crema; para niño, azul o verde; y para una propuesta neutral, beige, blanco o verde suave. Elige una temática propia y deja espacio para el nombre. Antes de producir recibes una prueba digital para revisar el resultado.",
        ],
      },
      {
        heading: "Qué recuerdo conviene según el tipo de invitado",
        body: [
          "Para adultos y abuelas funciona un dulcero con un sticker del mismo diseño, porque combina algo que se come con algo que se queda. Para niños invitados, el dulcero con un tatuaje temporal suma algo para jugar. Si hay de todo, repite el mismo diseño en todas las piezas.",
          "Para más ideas con tatuajes, revisa [tatuajes temporales para fiestas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas) y [cuánto duran los tatuajes temporales](/blog/cuanto-duran-los-tatuajes-temporales-y-como-quitarlos).",
        ],
      },
      {
        heading: "Cómo personalizar un recuerdo de baby shower",
        body: [
          "Personalizar bien es más que escribir un nombre. Define qué nombre va, el del bebé o el de la mamá, la paleta del evento y una ilustración sencilla. Antes de producir recibes una prueba digital para revisar el diseño, y nada se produce hasta que la apruebas.",
          "Si ya tienes la invitación o fotos de la decoración, mándalas por WhatsApp y adaptamos el diseño a esos colores. Los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) se venden por cantidad de piezas, así que puedes repetir la ilustración del dulcero en cada uno.",
        ],
      },
      {
        heading: "Cuántos dulceros pedir para un baby shower y cuánto cuestan",
        body: [
          "Pide un dulcero por invitado confirmado: así cada persona se lleva uno. Primeras 100 piezas: el pedido mínimo es de 10 dulceros y arriba de 100 piezas es precio mayoreo, que se cotiza por WhatsApp. Con la lista de confirmados cerrada, la cuenta es directa.",
          `Ejemplo: con 40 invitados confirmados, 40 dulceros cuestan $${priceOf("dulceros-personalizados", 40)} MXN. Primeras 100 piezas: 10 dulceros cuestan $${priceOf("dulceros-personalizados", 10)} MXN y 50 cuestan $${priceOf("dulceros-personalizados", 50)} MXN.`,
          `Primeras 100 piezas: los stickers de vinil tienen un mínimo de 40 piezas, que cuestan $${priceOf("stickers-vinil-impermeable", 40)} MXN. Cuando cierres la lista de confirmados, decide cuántos stickers sumar a los dulceros.`,
          "Para otras celebraciones, consulta [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
        ],
      },
      {
        heading: "Cuándo pedir los recuerdos de baby shower",
        body: [
          `La producción toma ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles desde la aprobación de la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles de envío nacional o ${PICKUP_EXTRA_DAYS} día hábil para recoger en Guadalajara. Suma esos tiempos a la fecha de tu baby shower y pide con holgura para definir nombre, temática y revisar la prueba. ${EVENT_LEAD.es}`,
          "Para stickers y tatuajes temporales, comparte la fecha del baby shower y la cantidad por WhatsApp y confirmamos la planificación antes de pedir.",
        ],
      },
      {
        heading: "Baby shower con planner: tiempos y trato directo",
        body: [
          "Si organizas el baby shower con una planner, o eres planner, el flujo es simple: compartes fecha, cantidad, nombre y paleta por WhatsApp, recibes una prueba digital y apruebas antes de producir. Así los tiempos quedan claros desde el inicio y el recuerdo combina con el resto del evento.",
          "Atendemos Guadalajara y Zapopan, y enviamos a todo México. Si el evento es en la zona metropolitana de Guadalajara, puedes recoger en una sucursal. Para pedidos en tu ciudad, revisa [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara). Si eres planner, mira la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "tatuajes-temporales-personalizados"],
    relatedBlogSlugs: ["dulceros-para-eventos-sociales-boda-xv-baby-shower", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "tatuajes-temporales-para-boda-eventos-y-fiestas", "guia-planners-proveedor-detalles-personalizados"],
    faq: [
      {
        q: "¿Qué puedo regalar a los invitados de un baby shower además de dulces?",
        a: "Con Yume puedes elegir un dulcero personalizado, un sticker de vinil con el diseño de tu fiesta o un tatuaje temporal personalizado, solos o combinados con el mismo diseño.",
      },
      {
        q: "¿Puedo combinar un dulcero con un sticker?",
        a: "Sí. Puedes repetir el mismo diseño en ambos. El dulcero se pide desde 10 piezas y el sticker de vinil desde 40.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Cuántos dulceros pido si confirman 60 invitados?",
        a: `Uno por invitado confirmado, es decir, 60 dulceros. Primeras 100 piezas: cuestan $${priceOf("dulceros-personalizados", 60)} MXN.`,
      },
      {
        q: "¿El sticker de vinil resiste el agua y el sol?",
        a: "Sí. Es vinil premium resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Puedo ver el diseño antes de que se produzca?",
        a: "Sí. Te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Cuánto tardan en llegar los dulceros?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal de Guadalajara. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: "Sí. Atendemos Guadalajara y Zapopan, y enviamos a todo México.",
      },
    ],
  },
  {
    slug: "recetarios-medicos-personalizados-guadalajara",
    title: "Recetarios médicos personalizados en Guadalajara",
    description:
      `Recetarios médicos personalizados en Guadalajara: qué datos lleva el membrete, tamaño, desde $${recetarioPrice("sin-diseno")} y prueba digital antes de imprimir.`,
    category: "Guías",
    publishedAt: "2026-08-28",
    modifiedAt: "2026-11-11",
    intro:
      "Si tienes un consultorio en Guadalajara, Zapopan o cualquier ciudad de Jalisco, el recetario que usas todos los días también es parte de la imagen de tu consultorio. Uno genérico, comprado en una papelería cualquiera, no comunica lo mismo que uno con tu membrete, tu cédula profesional y el diseño de tu consultorio. Esta guía cubre lo que necesitas saber antes de pedir un [recetario médico personalizado](/productos/recetario-medico-personalizado).",
    sections: [
      {
        heading: "Qué datos lleva tu membrete",
        body: [
          "Tu membrete debe incluir tu nombre completo, especialidad, número de cédula profesional (y de especialidad, si aplica), y los datos de contacto del consultorio: dirección, teléfono y, si quieres, horario. Son los datos fijos que se imprimen una sola vez para que no los escribas a mano en cada receta.",
          "Si compartes consultorio con otros especialistas o trabajas en más de una dirección, es común usar un membrete distinto por ubicación en vez de intentar meter toda la información en uno solo: se ve más limpio y evita confusiones para el paciente.",
          "Antes de cotizar, junta tus datos tal como aparecen en tus documentos oficiales: copia el número de cédula sin reescribirlo de memoria y confirma que el teléfono y la dirección sean los que quieres que use el paciente. Si ya tienes un logo, mándalo; si no, puedes pedir la opción con diseño y lo armamos contigo.",
          "Para saber qué datos se llenan después, ya con cada paciente, y cuáles conviene dejar preimpresos, revisa la guía sobre los [datos de la receta médica en México](/blog/datos-obligatorios-receta-medica-mexico).",
        ],
      },
      {
        heading: "Tamaño y papel del recetario médico",
        body: [
          "En Yume el recetario es Media Carta (14 × 21.5 cm), de 100 hojas, en papel Bond de 90 gr color blanco. Ese es el formato que producimos para el recetario médico personalizado: cabe en un folder o expediente sin doblarse y deja espacio para escribir a mano cada receta.",
          "Si tu consultorio maneja recetas para trámites específicos (por ejemplo, con folio o código de barras para alguna institución), coméntalo al cotizar: es información que hay que confirmar antes de mandar a imprimir, no algo que se pueda improvisar después.",
          "Si lo que te hace dudar es si conviene imprimir o pasarte a una receta digital, revisa la comparación de [recetario impreso o digital](/blog/recetario-medico-impreso-vs-digital) antes de decidir.",
        ],
      },
      {
        heading: "Cuánto cuesta un recetario médico personalizado",
        body: [
          `Un recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} si ya tienes tu diseño listo y $${recetarioPrice("con-diseno")} si lo diseñamos contigo. En ambos casos recibes una prueba digital del membrete y solo producimos cuando la apruebas. Los precios son en pesos mexicanos y por recetario completo.`,
          "La diferencia entre las dos opciones es el trabajo de diseño: la opción sin diseño es para cuando ya tienes un archivo editable con tu membrete, y la opción con diseño incluye que armemos el membrete contigo a partir de tus datos profesionales, con los ajustes que necesites antes de imprimir.",
          "Si necesitas más de un recetario, por ejemplo uno por consultorio, escríbenos por WhatsApp y lo cotizamos juntos. Para decidir entre las dos opciones con calma, la guía de [recetario con diseño o sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno) explica qué incluye cada una.",
        ],
        table: {
          headers: ["Opción", "Precio", "Qué incluye"],
          rows: [
            ["Sin diseño", `$${recetarioPrice("sin-diseno")}`, "Imprimimos tu diseño ya listo en 100 hojas Media Carta"],
            ["Con diseño", `$${recetarioPrice("con-diseno")}`, "Diseñamos el membrete contigo y lo imprimimos en 100 hojas Media Carta"],
          ],
        },
      },
      {
        heading: "El proceso: de la cotización a tener el recetario en mano",
        body: [
          "El proceso es igual en Guadalajara que en cualquier ciudad de México, porque el diseño se aprueba a distancia: cotizas por WhatsApp o en la tienda en línea, mandas tus datos o tu logo, revisas la prueba digital y, hasta que la apruebas, se manda a producción.",
          "Ese paso de aprobación es el que evita el error más común al personalizar papelería: mandar a imprimir sin haber visto el diseño final y encontrar una errata en la cédula profesional o en el teléfono ya con las 100 hojas impresas.",
          "Cuando te llegue la prueba digital, revisa con calma cuatro cosas: que tu nombre esté bien escrito, que el número de cédula coincida con tu documento, que el teléfono marque al consultorio correcto y que la dirección esté completa. Si algo no cuadra, pide el ajuste en ese momento, que es cuando corregirlo es más fácil.",
          "Si quieres ver el paso a paso general de pedir papelería a distancia, lee cómo [pedir papelería personalizada en línea](/blog/como-pedir-papeleria-personalizada-en-linea).",
        ],
      },
      {
        heading: "Tiempos y entrega: cuánto tarda y cómo lo recibes",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles una vez aprobada la prueba digital. Si lo recibes por paquetería, suma de ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles de tránsito; si lo recoges en una sucursal Casa Blanca, suma ${PICKUP_EXTRA_DAYS} día hábil. Son estimaciones que pueden variar en días festivos.`,
          `Producimos en Guadalajara y entregamos de dos formas: recolección en una de las ${CASABLANCA_BRANCHES.length} sucursales Casa Blanca de la zona metropolitana ($${CASABLANCA_PRICE}) o envío a domicilio a todo México ($${NATIONAL_SHIPPING_PRICE}). Las sucursales son: ${casablancaBranchNames}.`,
          `Las dos opciones son gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. Un recetario solo no llega a ese monto, así que aplica el cargo de envío o de recolección, salvo que sumes más piezas del catálogo hasta alcanzarlo.`,
        ],
      },
      {
        heading: "Errores comunes al pedir tu primer recetario",
        body: [
          "Los errores más comunes son tres: aprobar la prueba sin revisar la cédula contra tu documento, imprimir datos que cambian seguido y meter demasiada información en un espacio pequeño. Los tres se evitan con una revisión tranquila de la prueba digital antes de mandar a producción.",
          "Si tu teléfono, tu horario o tu dirección cambian seguido, piensa dos veces antes de imprimirlos en las 100 hojas. Un dato estable, como el correo del consultorio, dura más que uno que vas a tener que corregir en unos meses.",
          "También conviene no saturar el membrete: pocos datos y bien legibles se leen mejor que muchos en letra pequeña, y dejan espacio para escribir a mano. Si trabajas bajo un colegio o una institución con requisitos propios, confírmalos con ellos antes de imprimir.",
        ],
      },
      {
        heading: "Un recetario y una tarjeta con el mismo diseño",
        body: [
          "Si además del recetario quieres una tarjeta de presentación, puedes cotizar ambas con el mismo membrete: misma tipografía, mismos colores y mismos datos. Tu consultorio se ve más consistente, no coordinas dos diseños distintos y el paciente reconoce tu imagen desde la receta hasta la tarjeta que se lleva de la consulta.",
          "Las tarjetas se cotizan caso por caso por WhatsApp. En la guía de [tarjetas de presentación para consultorio](/blog/tarjetas-de-presentacion-consultorio) vemos qué datos preparar. Y si estás comparando proveedores, revisa [Yume frente a otras imprentas](/blog/yume-vs-imprentas-recetarios-medicos).",
        ],
      },
      {
        heading: "Tres preguntas para decidir antes de cotizar",
        body: [
          "Para decidir con calma, empieza por tres preguntas: si imprimirás o usarás receta digital, si ya tienes diseño listo y qué datos van preimpresos. Cada una tiene su guía. Con las respuestas claras, pedir tu recetario médico personalizado en Guadalajara es más sencillo y llegas a la prueba digital con tus datos listos.",
          "Imprimir o digital: la comparación de [recetario impreso o digital](/blog/recetario-medico-impreso-vs-digital) te ayuda a elegir el formato.",
          "Diseño propio o diseño contigo: la guía de [con diseño o sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno) explica la diferencia entre las dos opciones.",
          "Cuando tengas todo claro, puedes pedir tu [recetario médico personalizado](/productos/recetario-medico-personalizado) en la tienda en línea o cotizar por WhatsApp.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un recetario médico personalizado en Yume?",
        a: `Un recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} si ya tienes tu diseño listo y $${recetarioPrice("con-diseno")} si lo diseñamos contigo.`,
      },
      {
        q: "¿Qué tamaño y papel tiene el recetario?",
        a: "Es Media Carta (14 × 21.5 cm), de 100 hojas, en papel Bond de 90 gr color blanco.",
      },
      {
        q: "¿Veo el diseño antes de que se imprima?",
        a: "Sí. Te enviamos una prueba digital del membrete y solo producimos cuando la apruebas. Revisa ahí tu cédula y tu teléfono.",
      },
      {
        q: "¿Puedo mandar mi propio diseño?",
        a: "Sí. Puedes enviar tu diseño en formato editable (opción sin diseño) o pedir que lo diseñemos contigo desde cero (opción con diseño).",
      },
      {
        q: "¿Qué incluye la opción con diseño?",
        a: "Incluye que armemos el membrete contigo a partir de tus datos profesionales, con los ajustes que necesites antes de imprimir.",
      },
      {
        q: "¿Cuánto tarda en llegar mi pedido?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles tras aprobar la prueba. Por paquetería suma de ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles; en sucursal Casa Blanca suma ${PICKUP_EXTRA_DAYS} día hábil.`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí. Producimos en Guadalajara y enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}. En compras de $${FREE_SHIPPING_THRESHOLD} o más el envío es gratis.`,
      },
      {
        q: "¿Dónde puedo recoger mi recetario en Guadalajara?",
        a: `En una de las ${CASABLANCA_BRANCHES.length} sucursales Casa Blanca de la zona metropolitana, por $${CASABLANCA_PRICE}. Las sucursales son: ${casablancaBranchNames}.`,
      },
      {
        q: "¿Puedo pedir más de un recetario?",
        a: "Sí. Si necesitas más de uno, por ejemplo uno por consultorio, escríbenos por WhatsApp y lo cotizamos juntos.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si la necesitas para tu consultorio o clínica, escríbenos por WhatsApp antes de pagar.",
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetario-medico-impreso-vs-digital", "recetario-medico-con-diseno-vs-sin-diseno", "datos-obligatorios-receta-medica-mexico", "tarjetas-de-presentacion-consultorio", "yume-vs-imprentas-recetarios-medicos", "como-pedir-papeleria-personalizada-en-linea"],
  },
  {
    slug: "stickers-personalizados-para-negocios-guadalajara",
    title: "Stickers personalizados en Guadalajara: guía para pedir",
    description:
      "Stickers personalizados en Guadalajara para bodas, eventos y marcas pequeñas: cómo elegir, de qué depende el precio y cómo pedir con prueba digital.",
    category: "Guías",
    publishedAt: "2026-08-28",
    modifiedAt: "2026-11-19",
    intro:
      "Si buscas stickers personalizados en Guadalajara, lo primero es saber qué camino te conviene: un estudio con trato directo, una imprenta industrial o una plataforma en línea. Aquí te explicamos las diferencias, cuándo conviene una etiqueta o un sticker para una boda, un evento o una marca pequeña, de qué depende el precio y cómo pedir paso a paso. Una etiqueta o un sticker con tu diseño hace que un evento o una marca se vean cuidados y consistentes.",
    sections: [
      {
        heading: "Stickers personalizados en Guadalajara: dónde pedirlos",
        body: [
          "En Guadalajara puedes pedir stickers personalizados a un estudio con trato directo, a una imprenta industrial o en una plataforma en línea. Para un evento o una marca pequeña, el estudio suele encajar mejor porque revisas tu diseño con una persona antes de imprimir. Yume produce sobre pedido en Guadalajara y atiende por WhatsApp.",
          "Trabajamos piezas para un evento concreto o una marca pequeña, con prueba digital antes de producir. La producción industrial o en serie no es nuestro enfoque, pero escríbenos por WhatsApp y vemos tu caso.",
        ],
      },
      {
        heading: "Etiqueta o sticker para bodas y eventos: cuál elegir",
        body: [
          "La diferencia es el uso, no el pedido: en ambos eliges corte y acabado y recibes prueba digital. Las etiquetas con logo piden mínimo 50 piezas y van bien con tu logo o un diseño propio. Los stickers de vinil piden mínimo 40 piezas y sirven para cualquier diseño, personaje o foto.",
          "Con las [etiquetas personalizadas con logo](/productos/stickers-logo-personalizado) y los [stickers de vinil](/productos/stickers-vinil-impermeable) puedes cubrir una boda, un bautizo, un baby shower o un cumpleaños. Cuéntanos la ocasión y los colores por WhatsApp y te decimos cuál opción encaja mejor. Si trabajas como planner, puedes pedir por evento la cantidad exacta que necesitas, con prueba digital antes de producir.",
          "Para ver ideas por ocasión, revisa los [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Para qué sirven las etiquetas personalizadas",
        body: [
          "Los usos más comunes son sellar bolsas o cajas de empaque, pegar en el fondo de productos como velas, jabones o frascos, cerrar sobres de envíos o regalarlas sueltas como detalle en el pedido. Funcionan como una tarjeta de presentación pequeña que además decora, y también sirven como detalle para invitados en un evento.",
          "Si vendes en bazares o mercados de Guadalajara, tener etiquetas con tu logo en cada bolsa de papel ayuda a que la gente te reconozca la próxima vez, sin gastar en empaque personalizado caro desde el arranque. Mira más ideas en la guía de [etiquetas para bazares](/blog/etiquetas-personalizadas-bazares-emprendedores-guadalajara).",
        ],
      },
      {
        heading: "De qué depende el precio de los stickers personalizados",
        body: [
          "Vendemos por cantidad de piezas, no por hoja. El precio depende de la opción que elijas, del tamaño (chico, mediano o grande), de la cantidad y del acabado: mate y brillante cuestan igual y el holográfico tiene un costo extra por pieza. La tabla de abajo muestra el precio según la cantidad.",
          "Hay dos opciones: las Etiquetas con tu Logo, pensadas para el logo de tu negocio o tu evento (mínimo 50 piezas), y los Stickers de Vinil Personalizados, para cualquier diseño, personaje o foto (mínimo 40 piezas). Todos nuestros stickers llevan laminado BOPP de alta calidad. Todas son resistentes al agua.",
          `Primeras 100 piezas, en tamaño chico: 100 etiquetas con tu logo cuestan $${priceOf("stickers-logo-personalizado", 100)} y 100 stickers de vinil cuestan $${priceOf("stickers-vinil-impermeable", 100)}. Para más contexto, lee [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).`,
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Tamaños, cortes y acabados que puedes elegir",
        body: [
          "Eliges entre tres tamaños: chico (hasta 4 cm), mediano (de 5 a 6 cm) y grande (de 7 a 8 cm). El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Si necesitas una medida mayor o algo específico, lo cotizamos por WhatsApp.",
          "Si dudas entre los dos cortes, lee la comparación de [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Qué cantidad pedir",
        body: [
          "Como se vende por pieza, pides la cantidad exacta que necesitas en vez de planillas completas. El mínimo es de 50 piezas con tu logo y de 40 en stickers de vinil, así que puedes ajustar el pedido al tamaño real de tu evento o de tu emprendimiento sin comprar de más.",
          "Cuéntanos la forma o el tamaño que prefieres al cotizar y te mandamos una prueba digital antes de imprimir. Si dudas entre formatos, revisa la guía de [rollo, hoja o por pieza](/blog/impresion-de-etiquetas-rollo-hoja-o-por-pieza).",
        ],
      },
      {
        heading: "Recoger en Guadalajara o recibir a domicilio",
        body: [
          `No tenemos tienda física, pero producimos en Guadalajara. En la zona metropolitana puedes recoger tu pedido en una de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca por $${CASABLANCA_PRICE}, o recibirlo a domicilio en todo México por $${NATIONAL_SHIPPING_PRICE}. Desde $${FREE_SHIPPING_THRESHOLD} de compra, ambas opciones son gratis.`,
          `Las sucursales de recolección son: ${casablancaBranchNames}. Eliges la sucursal al pagar.`,
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
          "Si tu evento tiene fecha, revisa [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados) antes de pedir.",
        ],
      },
      {
        heading: "Qué datos mandar para cotizar tu pedido",
        body: [
          "Para cotizar, mándanos por WhatsApp tu logo o diseño, la cantidad de piezas, el uso que le darás y la fecha de tu evento. Con eso te decimos qué opción conviene y preparamos la prueba digital. Si todavía no tienes un logo, dínoslo al cotizar y vemos tu caso.",
          "Si tu archivo necesita ajustes, te avisamos al preparar la prueba digital, antes de producir.",
        ],
      },
      {
        heading: "Cómo pedir stickers personalizados paso a paso",
        body: [
          "Pedir es sencillo: eliges la opción y la cantidad, mandas tu logo o diseño y recibes una prueba digital antes de imprimir. Puedes comprar en la tienda en línea o cotizar primero por WhatsApp si tienes dudas. Nada se produce hasta que apruebas la prueba.",
          "Paso 1: elige entre etiquetas con logo o stickers de vinil, el corte (troquelado o semitroquelado) y el acabado (mate, brillante u holográfico). Paso 2: escribe la cantidad exacta, desde 50 piezas con logo o 40 en vinil. Paso 3: sube tu diseño o mándalo por WhatsApp. Paso 4: revisa la prueba digital, con hasta 2 rondas de ajustes, y apruébala. Paso 5: recoge en una sucursal Casa Blanca o recíbelo en casa.",
          "Si no sabes si te conviene vinil o papel, lee la comparación de [stickers de vinil y de papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Dónde puedo imprimir stickers y etiquetas personalizadas en Guadalajara?",
        a: "Puedes elegir entre un estudio de diseño, una imprenta industrial o una plataforma en línea. Nosotros somos un estudio: producimos sobre pedido en Guadalajara, mandamos prueba digital y atendemos por WhatsApp, sin tienda física.",
      },
      {
        q: "¿Hacen pedidos industriales o en serie?",
        a: "No es nuestro enfoque, pero escríbenos por WhatsApp y vemos tu caso. Trabajamos sobre todo piezas para un evento o una marca pequeña.",
      },
      {
        q: "¿Hacen etiquetas para bodas y eventos?",
        a: "Sí, hacemos stickers y etiquetas para bodas y eventos. Cuéntanos la ocasión y los colores por WhatsApp y te ayudamos a elegir entre etiquetas con logo o stickers de vinil.",
      },
      {
        q: "¿Puedo cotizar por WhatsApp antes de comprar?",
        a: "Sí. Puedes cotizar por WhatsApp o comprar directo en la tienda en línea. En ambos casos recibes una prueba digital y no imprimimos nada hasta que la apruebas.",
      },
      {
        q: "¿Cuántas rondas de ajustes incluye la prueba digital?",
        a: "La prueba digital incluye hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Tienen tienda física en Guadalajara?",
        a: `No. Producimos sobre pedido en Guadalajara y entregamos de dos formas: recolección en una de las ${CASABLANCA_BRANCHES.length} sucursales Casa Blanca de la zona metropolitana ($${CASABLANCA_PRICE}) o envío a domicilio ($${NATIONAL_SHIPPING_PRICE} a todo México). Las dos son gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
      {
        q: "¿Cuánto cuestan 100 etiquetas con mi logo?",
        a: `Primeras 100 piezas, en tamaño chico: $${priceOf("stickers-logo-personalizado", 100)}.`,
      },
      {
        q: "¿Cuánto cuestan 100 stickers de vinil?",
        a: `Primeras 100 piezas, en tamaño chico: $${priceOf("stickers-vinil-impermeable", 100)}.`,
      },
      {
        q: "¿De qué tamaños son los stickers?",
        a: "Hay tres tamaños: chico (hasta 4 cm), mediano (de 5 a 6 cm) y grande (de 7 a 8 cm). Si necesitas una medida mayor o específica, se cotiza por WhatsApp.",
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "50 piezas en las Etiquetas con tu Logo y 40 piezas en los Stickers de Vinil Personalizados.",
      },
      {
        q: "¿Cuánto tarda mi pedido si estoy en Guadalajara?",
        a: `La prueba digital llega en un máximo de 24 horas después del pago. Desde que la apruebas, tu pedido está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles, o llega a tu domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
      },
      {
        q: "¿Las etiquetas son resistentes al agua?",
        a: "Sí, todas nuestras etiquetas y stickers son resistentes al agua.",
      },
      {
        q: "¿Hacen envíos fuera de Guadalajara?",
        a: `Sí, enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}, gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si tu empresa necesita factura, escríbenos por WhatsApp antes de pagar.",
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "stickers-para-empaques-de-negocio", "impresion-de-etiquetas-rollo-hoja-o-por-pieza", "dulceros-personalizados-guadalajara", "etiquetas-stickers-personalizados-cerca-de-mi-guadalajara", "cuanto-cuesta-imprimir-stickers", "stickers-para-bodas-eventos-y-fiestas", "troquelado-vs-semitroquelado-stickers", "cuanto-tarda-un-pedido-de-stickers-personalizados"],
  },
  {
    slug: "papeleria-personalizada-para-negocios-jalisco",
    title: "Papelería personalizada para negocios en Jalisco: por qué vale la pena",
    metaTitle: "Papelería personalizada para negocios en Jalisco",
    description:
      "Papelería personalizada para negocios en Jalisco: recetarios, etiquetas y stickers con tu marca, precios reales, prueba digital y envío a todo México.",
    category: "Negocio local",
    publishedAt: "2026-08-28",
    modifiedAt: "2026-11-12",
    intro:
      "Ya sea que tengas un consultorio médico o un emprendimiento que vende en bazares de Guadalajara, la papelería personalizada que usas todos los días (recetarios, etiquetas) es una de las formas más sencillas de verse consistente. No es la parte más vistosa de un negocio, pero es la que el cliente o paciente tiene literalmente en la mano. Esta guía explica qué piezas puedes personalizar, cuánto cuestan, cómo se trabaja desde Guadalajara y por dónde conviene empezar.",
    sections: [
      {
        heading: "Qué es la papelería personalizada para negocios en Jalisco",
        body: [
          "La papelería personalizada para negocios en Jalisco es todo impreso que lleva tu nombre, logo y datos reales: recetarios, etiquetas, stickers, menús o invitaciones. Sirve porque es lo que tu cliente o paciente tiene en la mano, y bien hecha comunica orden y cuidado sin que rediseñes tu marca completa.",
          "Piensa en el recorrido de una persona con tu negocio: recibe un recetario, abre una bolsa, pega una etiqueta en un frasco o se lleva un recuerdo de tu evento. Cada una de esas piezas es un momento en el que tu marca se ve (o no se ve). Cuando todas se parecen entre sí, el negocio se percibe como uno solo y bien cuidado.",
        ],
      },
      {
        heading: "Consistencia antes que cantidad",
        body: [
          "No hace falta rediseñar todo tu negocio para que se vea más profesional: a veces basta con que el recetario, la bolsa de entrega y la etiqueta que cierra el paquete usen el mismo logo y los mismos colores. Así cada pieza se reconoce como parte de una sola marca.",
          "Por eso en Yume trabajamos sobre pedido y a la medida en vez de vender plantillas genéricas: cada pieza se diseña con tus datos y tu marca real, no con un molde que también está usando otro negocio. Si quieres ver la diferencia con calma, lee nuestra comparación de [papelería personalizada vs. plantillas genéricas](/blog/papeleria-personalizada-vs-plantillas-genericas).",
          "Un buen punto de partida es revisar tres cosas en todo lo que imprimes: que el logo sea el mismo, que los colores coincidan y que el teléfono o WhatsApp de contacto sea el mismo en todas las piezas. Con eso ya tienes una base consistente antes de pedir nada nuevo.",
        ],
      },
      {
        heading: "Qué piezas de papelería puedes pedir en Yume",
        body: [
          "En Yume puedes pedir recetarios médicos, etiquetas con tu logo y stickers de vinil, todos con precio publicado en la tienda. Todos nuestros stickers llevan laminado BOPP de alta calidad. También cotizamos por WhatsApp invitaciones, menús y tatuajes temporales para eventos. Cada pedido pasa por una prueba digital antes de imprimirse.",
          "Para consultorios en Guadalajara, Zapopan o cualquier ciudad de Jalisco, el [recetario médico personalizado](/productos/recetario-medico-personalizado) se pide sin diseño, si ya traes el tuyo, o con diseño, si lo armamos contigo. Hay una guía completa de [recetarios médicos en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara) con los datos que lleva el membrete.",
          "Las [Etiquetas con tu Logo](/productos/stickers-logo-personalizado) y los [stickers de vinil](/productos/stickers-vinil-impermeable) sirven para cerrar empaques, identificar productos o dar un detalle de marca a tus clientes. Se venden por cantidad de piezas, no por hoja. Si vendes productos, también tenemos una guía de [stickers para negocios en Guadalajara](/blog/stickers-personalizados-para-negocios-guadalajara).",
          "Piezas para eventos: invitaciones, menús y tatuajes temporales no tienen precio fijo en la tienda porque dependen del diseño y la cantidad. Se cotizan por WhatsApp, y el diseño pasa por la misma prueba digital que el resto de los pedidos.",
        ],
      },
      {
        heading: "Stickers de vinil: tamaño, corte y acabado a elegir",
        body: [
          "En los Stickers de Vinil Personalizados eliges tamaño, tipo de corte y acabado al pedir. Los tamaños son chico (hasta 4 cm), mediano (de 5 a 6 cm) y grande (de 7 a 8 cm). El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Todos llevan laminado BOPP.",
          "Si dudas entre los dos cortes, revisa la guía de [troquelado vs. semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Si necesitas una medida mayor a 8 cm o algo más específico, se cotiza por WhatsApp.",
        ],
      },
      {
        heading: "Cuánto cuesta la papelería personalizada",
        body: [
          `Primeras 100 piezas de Etiquetas con tu Logo (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} MXN. El recetario médico de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo. El mínimo es de 50 piezas en las etiquetas y de 40 en los stickers de vinil.`,
          "Esta tabla muestra cuánto cuesta cada cantidad, para que pidas lo que de verdad vas a usar:",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Producción en Guadalajara, envíos a todo México",
        body: [
          "Producimos en Guadalajara, Jalisco, y enviamos a todo México. No hay tienda física: cotizas, apruebas la prueba digital y recibes tu pedido por paquetería o lo recoges en una sucursal Casa Blanca de la zona metropolitana. Los plazos cuentan solo días hábiles desde que apruebas.",
          "El proceso de cotización, diseño y aprobación es el mismo sin importar en qué ciudad de México estés, incluidas Zapopan, Tlaquepaque y Tonalá.",
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. El envío cuesta $${NATIONAL_SHIPPING_PRICE} MXN a cualquier parte de México y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
          `Si recoges, tienes ${CASABLANCA_BRANCHES.length} sucursales Casa Blanca para elegir (${casablancaBranchNames}) por $${CASABLANCA_PRICE} MXN, también gratis desde $${FREE_SHIPPING_THRESHOLD} MXN. Eliges la sucursal al pagar.`,
        ],
      },
      {
        heading: "Papelería para los eventos de tu negocio",
        body: [
          "Si tu negocio organiza una posada, un aniversario o un lanzamiento, puedes sumar piezas con el mismo diseño: stickers, invitaciones, menús o tatuajes temporales. Las invitaciones, los menús y los tatuajes se cotizan por WhatsApp según cantidad y diseño, así que escríbenos con la fecha y el número de invitados.",
          "La misma lógica de consistencia aplica a un evento: cuando la invitación, el menú y el detalle que se llevan los invitados comparten diseño, todo se ve planeado. Para ideas de cada pieza, revisa nuestras guías de [invitaciones personalizadas para eventos](/blog/como-pedir-invitaciones-personalizadas-para-eventos), [menú de boda personalizado](/blog/menu-de-boda-personalizado) y [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
          "Si es una posada o un aniversario de tu empresa, tenemos guías de [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados) y de [detalles para aniversario de empresa](/blog/aniversario-empresa-detalles-personalizados).",
          "Si eres planner o coordinas eventos para otras personas, cuéntanos por WhatsApp la cantidad por evento y la fecha: así te decimos cómo armar la prueba digital con tiempo suficiente. Aquí tienes una [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
      },
      {
        heading: "Por dónde empezar",
        body: [
          "Empieza por la pieza que más usas: el recetario si tienes consultorio, las etiquetas con tu logo si vendes un producto. Manda tus datos o tu logo por WhatsApp o desde la tienda, revisa la prueba digital y apruébala. No se imprime nada antes de tu aprobación.",
          "Puedes cotizar directo por WhatsApp o ver el [catálogo de productos](/productos) completo: en ambos casos el siguiente paso es el mismo: mandarnos tus datos o tu logo para armar la prueba digital. Si quieres el paso a paso, lee cómo [pedir papelería personalizada en línea](/blog/como-pedir-papeleria-personalizada-en-linea).",
          "Si todavía no tienes un logo terminado, dínoslo al cotizar: se puede trabajar en conjunto antes de llegar a la prueba digital, no es necesario llegar con todo resuelto.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué papelería personalizada puedo pedir para mi negocio en Jalisco?",
        a: "Recetarios médicos, etiquetas con tu logo y stickers de vinil, con precio publicado en la tienda. También cotizamos por WhatsApp invitaciones, menús y tatuajes temporales para eventos.",
      },
      {
        q: "¿Cuánto cuestan las etiquetas con mi logo?",
        a: `Primeras 100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} MXN.`,
      },
      {
        q: "¿Cuánto cuesta un recetario médico personalizado?",
        a: `El recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo.`,
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "50 piezas en las Etiquetas con tu Logo y 40 piezas en los Stickers de Vinil Personalizados.",
      },
      {
        q: "¿Puedo elegir el acabado y el corte de los stickers de vinil?",
        a: "Sí. El acabado puede ser mate, brillante u holográfico, y el corte troquelado o semitroquelado. Todos llevan laminado BOPP.",
      },
      {
        q: "¿Tienen tienda física en Guadalajara?",
        a: "No. Producimos en Guadalajara, pero el proceso es en línea: cotizas, apruebas la prueba digital y recibes por paquetería o recoges en una sucursal Casa Blanca de la zona metropolitana.",
      },
      {
        q: "¿Cuánto tarda mi pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
      },
      {
        q: "¿Cuánto cuesta el envío?",
        a: `$${NATIONAL_SHIPPING_PRICE} MXN a cualquier parte de México, o $${CASABLANCA_PRICE} MXN si recoges en una sucursal Casa Blanca de la zona metropolitana de Guadalajara. Las dos opciones son gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
      },
      {
        q: "¿Se imprime algo antes de que yo apruebe el diseño?",
        a: "No. Todo pedido pasa primero por una prueba digital y no se manda a producción hasta que la apruebas.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si tu empresa necesita factura, escríbenos por WhatsApp antes de pagar.",
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado", "stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["como-pedir-papeleria-personalizada-en-linea", "papeleria-personalizada-vs-plantillas-genericas", "stickers-personalizados-para-negocios-guadalajara", "recetarios-medicos-personalizados-guadalajara", "como-pedir-invitaciones-personalizadas-para-eventos", "menu-de-boda-personalizado", "guia-planners-proveedor-detalles-personalizados"],
  },
  {
    slug: "como-pedir-papeleria-personalizada-en-linea",
    title: "Cómo hacer un pedido de papelería personalizada en línea",
    metaTitle: "Cómo cotizar y pedir papelería personalizada en línea",
    description:
      "Cómo pedir papelería personalizada en línea en México: qué preparar, cómo funciona la prueba digital, cuánto cuesta y cuánto tarda tu pedido.",
    category: "Guías",
    publishedAt: "2026-08-31",
    modifiedAt: "2026-11-18",
    intro:
      "No necesitas visitar una imprenta física para tener papelería con tu marca: en Yume funcionamos como una imprenta online en Guadalajara, con todo el proceso a distancia y envíos a cualquier ciudad de México. Esta guía explica paso a paso cómo cotizar papelería personalizada y pedirla en línea, para que sepas qué preparar antes de escribirnos.",
    sections: [
      {
        heading: "El proceso paso a paso",
        body: [
          "Pedir papelería personalizada en línea toma cinco pasos y casi todo se hace a distancia: cotizas por WhatsApp o en la tienda, nos mandas tus datos o tu logo, revisas una prueba digital, la apruebas y recibes tu pedido por paquetería o en una sucursal Casa Blanca. No se imprime nada antes de tu aprobación.",
          `1) Cotizas por WhatsApp o desde la tienda en línea, indicando qué producto necesitas y la cantidad. 2) Nos mandas tus datos o tu logo/diseño, según el producto. 3) Te enviamos una prueba digital para que revises que todo esté correcto. 4) Apruebas el diseño y hasta ese momento se manda a producción. 5) Recibes tu pedido por paquetería a la dirección que nos des, en cualquier parte de México, o, si estás en la zona metropolitana de Guadalajara, lo recoges en la sucursal Casa Blanca que elijas ($${CASABLANCA_PRICE} MXN, gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más).`,
          "El único paso presencial que existe es recibir el paquete (o recogerlo en tu sucursal Casa Blanca): todo lo demás, incluida cotizar papelería personalizada y aprobar el diseño, se hace a distancia por WhatsApp o correo.",
        ],
      },
      {
        heading: "Qué producto de papelería conviene pedir en línea",
        body: [
          "Entre lo que puedes pedir en línea están el recetario médico personalizado, las etiquetas con tu logo y los stickers de vinil personalizados. Elige según lo que necesitas: el recetario para tu consultorio, las etiquetas para el logo de tu negocio y los stickers para cualquier diseño, personaje o foto que quieras.",
          "Puedes ver cada producto en su ficha: [recetario médico personalizado](/productos/recetario-medico-personalizado), [etiquetas con tu logo](/productos/stickers-logo-personalizado) y [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Si dudas entre un diseño propio y una plantilla, lee [papelería personalizada vs plantillas genéricas](/blog/papeleria-personalizada-vs-plantillas-genericas).",
        ],
      },
      {
        heading: "Qué necesitas tener listo antes de cotizar",
        body: [
          "Para cotizar rápido, ten a la mano los datos de tu pieza y la cantidad que quieres. En un recetario médico son tu nombre, especialidad, cédula y datos del consultorio; en etiquetas, el archivo de tu logo o diseño. Si algo te falta, dínoslo al cotizar y lo resolvemos juntos.",
          "Para un recetario médico: tu nombre completo, especialidad, número de cédula profesional y los datos de contacto de tu consultorio. Para etiquetas con tu logo: el archivo de tu diseño (idealmente PNG, PDF, AI o SVG con fondo transparente) y la cantidad que quieres.",
          "Si todavía no tienes un logo o diseño terminado, dínoslo al cotizar de todas formas: se puede trabajar en conjunto antes de llegar a la prueba digital, no es necesario llegar con todo resuelto. En el recetario esto se refleja en el precio: tienes la opción sin diseño (ya traes tu diseño listo) y la opción con diseño (lo diseñamos contigo).",
          "Si quieres profundizar en esa decisión, lee nuestra guía de [recetario médico con diseño vs. sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno).",
        ],
      },
      {
        heading: "Cuánto cuesta pedir papelería personalizada",
        body: [
          `El precio depende del producto. El recetario médico de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo. Las etiquetas y los stickers se venden por pieza, con mínimo de 50 y 40 piezas, y el precio cambia según el tamaño que elijas.`,
          "Pides la cantidad que de verdad necesitas, no por hoja. Todos nuestros stickers llevan laminado BOPP de alta calidad. Esta tabla muestra cuánto cuesta cada cantidad:",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cuánto tarda y cómo recibes tu pedido",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. Esos plazos cuentan solo días hábiles.`,
          `El envío a cualquier parte de México cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más. Si estás en Guadalajara o su zona metropolitana, puedes recoger en una de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca (${casablancaBranchNames}) por $${CASABLANCA_PRICE} MXN, también gratis desde $${FREE_SHIPPING_THRESHOLD} MXN. Eliges la sucursal al pagar.`,
          "Como el tiempo corre desde que apruebas la prueba digital, responder rápido es la forma más efectiva de recibir tu pedido antes. Más detalle sobre plazos en nuestra guía de [cuánto tarda un pedido de stickers personalizados](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
      {
        heading: "Cómo revisar la prueba digital sin errores",
        body: [
          "La prueba digital es tu momento para corregir antes de imprimir. Revisa ortografía, teléfono, número de cédula, colores y tamaño del logo con calma, porque una vez impresa la pieza ya no se puede cambiar. No mandamos nada a producción hasta que la apruebas.",
          "En etiquetas y stickers, la prueba incluye hasta 2 rondas de ajustes. Un buen hábito es pedir que otra persona la lea contigo: los errores en un número de teléfono o en una cédula son los más fáciles de pasar por alto cuando ya llevas rato mirando el diseño.",
        ],
      },
      {
        heading: "Por qué no hace falta una imprenta física en Guadalajara",
        body: [
          "No, no necesitas una imprenta física para pedir papelería personalizada. Yume produce en Guadalajara, pero opera en línea: cotizas, apruebas el diseño y recibes tu pedido sin ir a un mostrador ni llevar archivos en USB, desde cualquier ciudad de México.",
          "Aunque producimos en Guadalajara, Jalisco, no operamos como una imprenta de mostrador: somos una imprenta online en Guadalajara. Tu pedido llega a tu domicilio o, dentro de la zona metropolitana, a la sucursal Casa Blanca que te quede más cerca. Todo el proceso, desde cotizar hasta aprobar el diseño final, pasa por WhatsApp o correo, así que el servicio funciona igual si estás en la ciudad o en cualquier otro estado de México.",
          "Eso sí: si estás en la zona metropolitana de Guadalajara el tiempo de entrega suele ser un poco más corto por cercanía, aunque el proceso de cotización y aprobación es idéntico para todo el país. Si tienes un negocio en Jalisco, revisa también la guía de [papelería personalizada para negocios en Jalisco](/blog/papeleria-personalizada-para-negocios-jalisco) y la de [dónde imprimir stickers personalizados](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cómo hago un pedido de papelería personalizada en línea?",
        a: "Cotizas por WhatsApp o en la tienda en línea, nos mandas tus datos o tu logo, revisas la prueba digital y, cuando la apruebas, tu pedido pasa a producción. Después lo recibes por paquetería o lo recoges en una sucursal Casa Blanca.",
      },
      {
        q: "¿Cuánto cuesta un recetario médico personalizado?",
        a: `El recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo.`,
      },
      {
        q: "¿Cuánto cuestan 100 etiquetas con mi logo?",
        a: `Las 100 piezas (tamaño chico) cuestan $${priceOf("stickers-logo-personalizado", 100)} MXN.`,
      },
      {
        q: "¿Cuál es el pedido mínimo de etiquetas y stickers?",
        a: "50 piezas en las Etiquetas con tu Logo y 40 piezas en los Stickers de Vinil Personalizados.",
      },
      {
        q: "¿Cuánto tarda mi pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
      },
      {
        q: "¿Cuánto cuesta el envío?",
        a: `$${NATIONAL_SHIPPING_PRICE} MXN a cualquier parte de México, o $${CASABLANCA_PRICE} MXN si recoges en una sucursal Casa Blanca de la zona metropolitana de Guadalajara. Las dos opciones son gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
      },
      {
        q: "¿Se imprime algo antes de que yo apruebe el diseño?",
        a: "No. Todo pedido pasa primero por una prueba digital y no se manda a producción hasta que la apruebas.",
      },
      {
        q: "¿Puedo pedir si todavía no tengo logo o diseño?",
        a: "Sí. Dínoslo al cotizar y se puede trabajar en conjunto antes de llegar a la prueba digital. En el recetario existe la opción con diseño, en la que lo diseñamos contigo.",
      },
      {
        q: "¿Cuántas rondas de ajustes incluye la prueba de etiquetas y stickers?",
        a: "La prueba de etiquetas y stickers incluye hasta 2 rondas de ajustes.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si tu empresa o consultorio necesita factura, escríbenos por WhatsApp antes de pagar.",
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado", "stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["papeleria-personalizada-para-negocios-jalisco", "papeleria-personalizada-vs-plantillas-genericas", "cuanto-tarda-un-pedido-de-stickers-personalizados", "recetario-medico-con-diseno-vs-sin-diseno", "donde-imprimir-stickers-personalizados-mexico"],
  },
  {
    slug: "recetario-medico-impreso-vs-digital",
    title: "Recetario médico impreso vs digital: ¿cuál conviene para tu consultorio?",
    metaTitle: "Recetario médico impreso vs digital: cuál te conviene",
    description:
      "Recetario médico impreso vs receta digital en México: ventajas, límites, qué dicen la NOM-004 y la NOM-024, y cuándo conviene usar ambos en tu consultorio.",
    category: "Guías",
    publishedAt: "2026-08-31",
    modifiedAt: "2026-10-26",
    intro:
      "Cada vez hay más consultorios usando algún sistema de receta electrónica, pero el recetario impreso sigue siendo parte del día a día de la mayoría de los médicos en México. Antes de decidir si vale la pena seguir imprimiendo o migrar por completo a digital, conviene ver qué resuelve cada opción y dónde falla. Aquí comparamos las dos, revisamos lo que dicen las normas oficiales del expediente clínico y te explicamos cómo combinarlas sin complicarte.",
    sections: [
      {
        heading: "¿Qué resuelve cada opción, la receta impresa o la digital?",
        body: [
          "La receta digital se reenvía por correo o WhatsApp, queda respaldada y es fácil de buscar en el historial. La impresa no depende de internet, batería ni sistema: el paciente sale de la consulta con el papel en la mano. Cada una resuelve un problema distinto, por eso comparar solo por modernidad no ayuda.",
          "La receta digital (desde una app, un sistema del consultorio o una plataforma de expediente electrónico) tiene ventajas claras para el seguimiento: se puede reenviar al paciente, queda respaldada automáticamente y es más fácil de buscar en un historial. El recetario impreso, en cambio, no depende de que haya internet, batería o que el sistema esté funcionando en ese momento.",
          "Para muchos pacientes, sobre todo de mayor edad o que van a llevar la receta directo a una farmacia física, el papel impreso sigue siendo lo que esperan recibir al final de la consulta.",
        ],
        table: {
          headers: ["Aspecto", "Recetario impreso", "Receta digital"],
          rows: [
            ["Internet, batería o sistema", "No depende de ninguno", "Los necesita para generarse y enviarse"],
            ["Cómo la recibe el paciente", "Papel en la mano al salir de la consulta", "Archivo por correo o WhatsApp"],
            ["Respaldo e historial", "Se archiva aparte si quieres conservar copia", "Queda respaldada y se busca en el sistema"],
            ["Curva de aprendizaje", "Ninguna: se llena a mano", "Hay que aprender la plataforma"],
            ["Imagen del consultorio", "Membrete propio preimpreso", "Depende de lo que permita tu sistema"],
          ],
        },
      },
      {
        heading: "¿Qué dicen las normas oficiales sobre el papel y lo digital?",
        body: [
          "La NOM-004-SSA3-2012 permite usar medios electrónicos de forma opcional y acepta firma autógrafa, electrónica o digital en las notas del expediente. La NOM-024-SSA3-2012 aplica a los establecimientos que adoptan sistemas de registro electrónico y pide que los registros sean inalterables. Son normas del expediente clínico, no una guía de formato de receta.",
          "En la NOM-004, el uso de medios electrónicos, magnéticos u ópticos es \"optativo\", y las firmas electrónica y digital se sujetan a las disposiciones jurídicas aplicables. La misma norma pide que las notas sean legibles, sin abreviaturas, enmendaduras ni tachaduras: un punto a favor de tener tus datos fijos preimpresos en lugar de escribirlos a mano cada vez.",
          "La NOM-024 define la firma electrónica avanzada como la que produce los mismos efectos jurídicos que la firma autógrafa, y pide que los sistemas permitan al profesional de la salud usarla. Lo que tu consultorio debe cumplir en concreto depende de tu institución, tu colegio y tu estado, así que confírmalo con ellos antes de cambiar tu forma de recetar.",
        ],
      },
      {
        heading: "¿Cuándo conviene seguir imprimiendo tu recetario?",
        body: [
          "Conviene seguir imprimiendo si no quieres depender de un sistema, si tus pacientes llevan la receta directo a una farmacia física o si necesitas un respaldo para cuando falle la señal. El papel es la opción con menos fricción: no hay plataforma que aprender ni pasos extra para el paciente.",
          "Si tu consultorio no tiene (o no quiere depender de) un sistema digital instalado, el recetario impreso sigue siendo la opción más simple: no hay que aprender una plataforma nueva, no hay riesgo de que un corte de internet detenga la consulta, y el paciente se va con algo físico.",
          "También es común usarlo como respaldo aunque tu consultorio ya tenga un sistema digital: para el día que el sistema falla, no hay señal, o simplemente prefieres no depender de una pantalla frente al paciente.",
          "Y hay un beneficio práctico: con el membrete preimpreso, tu nombre, tu cédula profesional y los datos del consultorio salen siempre completos y legibles, y a mano solo escribes lo que cambia con cada paciente.",
        ],
      },
      {
        heading: "¿Cuándo conviene pasar a receta digital?",
        body: [
          "Conviene digital cuando necesitas historial consultable, reenviar indicaciones al paciente por correo o WhatsApp, o coordinar a varios médicos en un mismo sistema. Es la mejor opción para seguimiento y expediente. Aun así, requiere internet, energía y que el sistema cumpla lo que pida tu institución.",
          "Antes de migrar, vale la pena hacerte cuatro preguntas: ¿mis pacientes pueden recibir y mostrar la receta en su teléfono?, ¿qué hago si el sistema o el internet fallan en plena consulta?, ¿la farmacia a la que van mis pacientes acepta el formato digital?, ¿mi institución o colegio pide algo específico?",
          "Si alguna respuesta te genera dudas, no tienes que decidir de golpe: puedes empezar a usar el sistema digital para el expediente y seguir entregando la receta impresa mientras te acostumbras.",
        ],
      },
      {
        heading: "¿Tiene que ser todo digital o todo impreso?",
        body: [
          "No. Muchos consultorios usan digital para el expediente y el seguimiento, e impreso para lo que el paciente se lleva el mismo día. Un recetario con tu membrete, tu cédula y los datos del consultorio no compite con tu sistema: lo complementa y te cubre cuando falla.",
          "La mayoría de los consultorios que vemos en Guadalajara y el resto de México no eligen uno solo: usan digital para el expediente y el seguimiento, e impreso para la receta que sale de la consulta. Si quieres ver qué datos conviene preimprimir, revisa la guía de formato de receta médica; si dudas entre pedir el membrete ya hecho o que lo diseñemos contigo, compara las opciones con y sin diseño.",
        ],
      },
      {
        heading: "¿Cuánto cuesta y cómo se pide un recetario impreso en Yume?",
        body: [
          `El recetario de 100 hojas, Media Carta (14 × 21.5 cm) en papel Bond 90 gr blanco, cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo. Cotizas, mandas tus datos, apruebas una prueba digital del membrete y hasta entonces pasa a producción.`,
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en una sucursal Casa Blanca de Guadalajara toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio a cualquier parte de México ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
          "El proceso es el mismo si el recetario es tu única opción o un respaldo de tu sistema digital, y no se imprime nada hasta que apruebas el membrete.",
        ],
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-con-diseno-vs-sin-diseno", "datos-obligatorios-receta-medica-mexico", "yume-vs-imprentas-recetarios-medicos"],
    faq: [
      {
        q: "¿La receta digital sustituye por completo al recetario impreso?",
        a: "No necesariamente. La NOM-004-SSA3-2012 establece que el uso de medios electrónicos en el expediente es optativo. Lo que debes cumplir depende de tu institución, tu colegio y tu estado, por eso conviene confirmarlo con ellos.",
      },
      {
        q: "¿Una firma electrónica tiene el mismo valor que la firma a mano?",
        a: "La NOM-024-SSA3-2012 define la firma electrónica avanzada como la que produce los mismos efectos jurídicos que la firma autógrafa. La NOM-004 indica que las firmas electrónica y digital se sujetan a las disposiciones jurídicas aplicables.",
      },
      {
        q: "¿Qué datos lleva el membrete de un recetario?",
        a: "Normalmente tu nombre completo, especialidad, cédula profesional (y de especialidad si aplica), dirección, teléfono y, si quieres, horario de consulta. Son los datos fijos que se preimprimen.",
      },
      {
        q: "¿Cuánto cuesta el recetario médico impreso?",
        a: `El recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo.`,
      },
      {
        q: "¿Qué tamaño y papel tiene el recetario?",
        a: "Media Carta (14 × 21.5 cm), en papel Bond 90 gr blanco, con 100 hojas por recetario.",
      },
      {
        q: "¿Cuánto tarda mi pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
      },
      {
        q: "¿Cuánto cuesta el envío?",
        a: `$${NATIONAL_SHIPPING_PRICE} MXN a cualquier parte de México, o $${CASABLANCA_PRICE} MXN si recoges en una sucursal Casa Blanca de la zona metropolitana de Guadalajara. Las dos opciones son gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
      },
      {
        q: "¿Se imprime algo antes de que yo apruebe el diseño?",
        a: "No. Todo pedido pasa primero por una prueba digital y no se manda a producción hasta que la apruebas.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si tu consultorio necesita factura, escríbenos por WhatsApp antes de pagar.",
      },
    ],
    sources: [
      {
        label: "NOM-004-SSA3-2012, Del expediente clínico, Diario Oficial de la Federación",
        url: "https://dof.gob.mx/nota_detalle_popup.php?codigo=5272787",
      },
      {
        label: "NOM-024-SSA3-2012, Sistemas de información de registro electrónico para la salud, Diario Oficial de la Federación",
        url: "https://dof.gob.mx/nota_detalle_popup.php?codigo=5280847",
      },
    ],
  },
  {
    slug: "tatuajes-temporales-personalizados-para-eventos",
    title: "Tatuajes temporales personalizados en Guadalajara para fiestas y eventos",
    metaTitle: "Tatuajes temporales personalizados en Guadalajara",
    description:
      "Tatuajes temporales personalizados en Guadalajara para bodas, XV años y fiestas: cómo cotizar por WhatsApp y recibir prueba digital antes de producir.",
    category: "Guías",
    publishedAt: "2026-08-31",
    modifiedAt: "2026-11-13",
    intro:
      "Un tatuaje temporal con tu logo o con un diseño hecho para la ocasión deja huella en un evento, y literalmente. Si tu fiesta es en Guadalajara o Zapopan, los tatuajes temporales personalizados funcionan igual para una boda, unos XV años, un baby shower, una posada o un evento de empresa. Aquí te explicamos para qué eventos sirven, cómo diseñarlos, qué cuidar si hay piel sensible, qué necesitamos para cotizar y cómo planear el pedido con tiempo.",
    sections: [
      {
        heading: "¿Cómo pedir tatuajes temporales personalizados para eventos?",
        body: [
          "Los tatuajes temporales personalizados para eventos se piden por WhatsApp, porque no tienen precio fijo publicado: se cotizan con tu diseño, tamaño y cantidad. Te enviamos una prueba digital antes de producir, normalmente en 24 horas, con hasta 2 rondas de ajustes, y no imprimimos nada sin tu aprobación.",
          "No emitimos factura (CFDI); si tu empresa la necesita, avísanos al cotizar.",
          "Para empezar, escríbenos por WhatsApp con la fecha del evento, la cantidad aproximada y tu logo o una referencia del diseño. Con eso te cotizamos y te explicamos los siguientes pasos.",
        ],
      },
      {
        heading: "Tatuajes temporales personalizados en Guadalajara y Zapopan",
        body: [
          "Producimos tus tatuajes temporales personalizados en Guadalajara y enviamos a todo México, así que si tu fiesta es en Guadalajara o Zapopan trabajas directo con quien los hace. Cotizas por WhatsApp, apruebas una prueba digital y nos dices la fecha y la ciudad de entrega.",
          "Esto le sirve a quien organiza una celebración para alguien querido, a las wedding planners y event planners que piden un detalle distinto para cada cliente, y a las empresas que preparan una posada o un evento con clientes. En todos los casos el pedido es por evento, con diseño propio y trato directo.",
          "Si quieres ver cómo se ve el trabajo terminado, en la [galería de trabajos](/galeria) hay fotos de tatuajes temporales que hemos producido.",
        ],
      },
      {
        heading: "Para qué eventos sirven los tatuajes temporales",
        body: [
          "Los tatuajes temporales personalizados sirven para bodas y XV años, activaciones de marca, eventos de empresa y eventos deportivos o escolares. La persona se los lleva puestos y los muestra durante toda la celebración, así que funcionan como un detalle que se mueve por todo el salón y se convierte en recuerdo.",
          "Los vemos más seguido en tres contextos. El primero son las bodas y los XV años, con las iniciales, la fecha o un ícono relacionado con el festejo. El segundo son los eventos de empresa, como posadas, lanzamientos y aniversarios, con el logo de la marca. El tercero son los eventos deportivos o escolares, con el logo del equipo o de la institución.",
          "A diferencia de una etiqueta, un tatuaje temporal se lo lleva la persona puesto. Para ver ideas por ocasión, revisa la guía de [tatuajes temporales para bodas y fiestas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas). Si además buscas otro detalle para el mismo evento, mira los [stickers para eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Ideas de diseño para bodas, XV años y eventos de empresa",
        body: [
          "Un buen diseño de tatuaje temporal es simple y se lee a primera vista: iniciales, una fecha, un ícono del festejo o tu logo. Entre menos detalle tenga, mejor se entiende en un tamaño pequeño sobre la piel, y más fácil es que combine con la decoración del evento.",
          "Para una boda, lo más práctico es usar las iniciales de la pareja y la fecha, o un ícono sencillo que represente su historia. Si tienes la invitación o la paleta de la decoración, mándanos una foto y adaptamos el diseño para que se vea como parte del mismo evento.",
          "Para XV años o un cumpleaños, funciona el nombre de la festejada o del festejado con un detalle de la temática. Para una empresa, lo más fácil es tu logo limpio, sin textos largos, porque se lee mejor en tamaño chico.",
          "Si ya estás armando la mesa de dulces o los souvenirs, piensa el tatuaje como parte del conjunto: el mismo diseño puede acompañar a los [dulceros personalizados](/blog/dulceros-personalizados-guadalajara) y a los [stickers de vinil](/productos/stickers-vinil-impermeable). Así todo el evento se ve planeado.",
        ],
      },
      {
        heading: "¿Son seguros los tatuajes temporales para niños y piel sensible?",
        body: [
          "Depende de las tintas, y por eso conviene preguntar por los ingredientes antes de pedir. La FDA de Estados Unidos recibe reportes de alergias a tintas de tatuaje y dice que una erupción puede indicar reacción alérgica. Si alguien tiene piel sensible, consulta a un profesional de salud ante enrojecimiento, bultos o erupción.",
          "La FDA también explica que el PPD (parafenilendiamina) de algunas tintas puede causar alergia a otros productos, como los tintes para el cabello. Su página trata de tatuajes permanentes, así que la usamos solo como motivo para ser prudentes, no como descripción de las tintas de un tatuaje temporal.",
          "Si en tu evento habrá niños o personas con alergias, escríbenos por WhatsApp antes de pedir y lo revisamos contigo. Para saber cuánto duran y cómo quitarlos, lee [cuánto duran y cómo quitarlos](/blog/cuanto-duran-los-tatuajes-temporales-y-como-quitarlos).",
        ],
      },
      {
        heading: "Qué necesitamos para cotizar tus tatuajes temporales",
        body: [
          "Para cotizar necesitamos tres datos: tu logo o diseño, el tamaño aproximado que buscas y la cantidad para tu evento. Si el diseño lleva texto, como un nombre, una fecha o una frase, avísanos para confirmar que se vea legible en el tamaño final antes de producir.",
          "Si no tienes tu logo a la mano, mándanos lo que tengas y te decimos si se puede usar. Antes de producir te mandamos una prueba digital del diseño para que la apruebes, así confirmas cómo se va a ver antes de que se imprima la cantidad completa.",
          "Puedes empezar desde la página de [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados).",
        ],
      },
      {
        heading: "Por qué personalizarlos en vez de comprar genéricos",
        body: [
          "Un tatuaje temporal genérico, como una carita o una estrella de catálogo, se ve igual en cualquier fiesta y no dice nada de tu evento. Uno personalizado lleva tu logo, tus colores o el nombre del festejo, y quien lo usa queda asociado con tu evento durante el resto del día.",
          "Un diseño propio te permite cuidar el resultado completo: que los colores combinen con tu decoración, que el nombre esté bien escrito y que el logo se vea como debe. Con uno genérico no controlas nada de eso.",
        ],
      },
      {
        heading: "Cómo planear tu pedido con tiempo",
        body: [
          "Lo mejor es escribirnos en cuanto tengas la fecha del evento, aunque el diseño aún no esté definido. Con la fecha, la cantidad aproximada y una referencia de tu logo o tu invitación podemos cotizar, mandarte la prueba digital y confirmar si los tiempos de producción y envío alcanzan.",
          "Si eres wedding planner o event planner, el proceso es el mismo: un pedido por evento, con el diseño de cada cliente y trato directo por WhatsApp. Aquí explicamos cómo funciona la [prueba digital para tu pedido](/blog/prueba-digital-pedido-evento-planners).",
          "Si es para tu empresa o para una celebración familiar, comparte la fecha, la ciudad de entrega y cuántas personas esperas. Cuanto antes nos escribas, más margen hay para ajustar el diseño y aprobar la prueba sin prisas.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["tatuajes-temporales-para-boda-eventos-y-fiestas", "cuanto-duran-los-tatuajes-temporales-y-como-quitarlos", "dulceros-personalizados-guadalajara", "prueba-digital-pedido-evento-planners", "stickers-para-bodas-eventos-y-fiestas"],
    faq: [
      {
        q: "¿Cuánto cuestan los tatuajes temporales personalizados?",
        a: "No tienen precio fijo publicado. Se cotizan por WhatsApp según tu diseño, el tamaño y la cantidad que necesitas para tu evento.",
      },
      {
        q: "¿Mandan una prueba antes de producir?",
        a: "Sí. Te enviamos una prueba digital, normalmente en 24 horas y con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Qué necesito para cotizar?",
        a: "Tu logo o diseño, el tamaño aproximado y la cantidad. Si el diseño lleva texto, dínoslo para confirmar que se vea legible.",
      },
      {
        q: "¿Producen en Guadalajara y envían a todo México?",
        a: "Sí. Producimos en Guadalajara y enviamos a todo México, así que atendemos eventos en Guadalajara, Zapopan y otros estados. Escríbenos por WhatsApp con la fecha y la ciudad de entrega.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Si tu empresa la necesita, avísanos al cotizar.",
      },
      {
        q: "¿Sirven para bodas y XV años?",
        a: "Sí. Se pueden hacer con las iniciales, la fecha o un ícono relacionado con el festejo, y también con tu logo en eventos de empresa, deportivos o escolares.",
      },
      {
        q: "¿Son seguros para niños y piel sensible?",
        a: "Depende de las tintas. La FDA recibe reportes de alergias a tintas de tatuaje y recomienda consultar a un profesional de salud si hay enrojecimiento, bultos o erupción. Si alguien en tu evento tiene piel sensible o alergias, escríbenos antes de pedir.",
      },
      {
        q: "¿Puedo combinarlos con dulceros o stickers?",
        a: "Sí. Producimos dulceros personalizados y stickers de vinil, y puedes usar el mismo diseño en los tres para que el evento se vea unificado.",
      },
      {
        q: "¿Puedo ver ejemplos reales?",
        a: "Sí. En la galería del sitio hay fotos de tatuajes temporales que hemos producido.",
      },
    ],
    sources: [
      { label: "FDA: Piense antes de tatuarse, la seguridad de los tatuajes", url: "https://www.fda.gov/consumers/articulos-para-el-consumidor-en-espanol/piense-antes-de-tatuarse-la-seguridad-de-los-tatuajes" },
    ],
    serviceLink: { href: "/productos/tatuajes-temporales-personalizados", label: "Ver tatuajes temporales personalizados" },
    quoteMessage: "Hola, me interesa cotizar tatuajes temporales personalizados.",
  },
  {
    slug: "como-pedir-invitaciones-personalizadas-para-eventos",
    title: "Cómo pedir invitaciones personalizadas para eventos",
    metaTitle: "Invitaciones personalizadas para eventos en México",
    description:
      "Cómo pedir invitaciones personalizadas para eventos: datos para cotizar, prueba digital, formato impreso o digital y envíos a todo México.",
    category: "Guías",
    publishedAt: "2026-08-31",
    modifiedAt: "2026-11-11",
    intro:
      "Ya sea una boda, unos XV años, un baby shower o un evento corporativo, la invitación suele ser lo primero que tus invitados ven del evento: vale la pena que se vea a la altura de lo que estás organizando. La invitación es solo una pieza dentro de la papelería para eventos (junto con menús, tarjetas de mesa o agradecimientos), y así funciona el proceso para pedir invitaciones personalizadas en México desde Yume.",
    sections: [
      {
        heading: "Qué información necesitamos para cotizar invitaciones personalizadas",
        body: [
          "Para cotizar tus invitaciones necesitamos cinco datos: el tipo de evento y la fecha, la cantidad de invitaciones, el texto completo (nombres, lugar, horario e indicaciones), una referencia de estilo si la tienes y el formato: impresa, digital o ambas. Con eso armamos la cotización por WhatsApp, aunque todavía no tengas todo definido.",
          "La referencia de estilo puede ser una foto, una paleta de colores, la decoración del salón o una invitación que te gustó. No necesitas llegar con el diseño resuelto: justo para eso sirve la propuesta que te enviamos como prueba digital.",
          "Si ya tienes otras piezas del evento, por ejemplo el menú o los detalles de mesa, cuéntanoslo desde el inicio. Así la invitación se diseña pensando en el conjunto y no como una pieza aislada.",
        ],
      },
      {
        heading: "Cómo calcular cuántas invitaciones pedir",
        body: [
          "Cuenta una invitación por hogar o por pareja, no por persona, salvo que quieras una por invitado con su nombre. Dinos la cifra aproximada de tu lista y armamos la cotización con ese número; la ajustamos cuando confirmes a tus invitados.",
          "Si tu lista todavía cambia, empieza con el número que estimas y avísanos cuando se confirme. Es mejor cotizar con una cifra aproximada que esperar semanas a tener la lista final.",
          "Para invitaciones digitales la cantidad pesa menos, porque el mismo archivo se comparte con todos tus invitados. En ese caso lo importante es cuidar que el texto y el diseño queden bien en la pantalla de un celular.",
        ],
      },
      {
        heading: "Cómo redactar el texto de tus invitaciones personalizadas",
        body: [
          "Incluye quién invita, qué se celebra, fecha, hora de inicio, lugar con dirección completa y la forma de confirmar asistencia. Si hay código de vestimenta o una indicación especial, añádela en una línea corta. Revisa nombres y números dos veces: un dato equivocado se repite en cada pieza.",
          "Escribe los nombres como quieres que aparezcan, con apellidos, títulos o apodos si es el caso. Para eventos corporativos, confirma la razón social o el nombre comercial tal como lo usa la empresa.",
          "Si no sabes cómo redactar el mensaje, mándanos lo que tengas, aunque sea una idea general, y te ayudamos a ordenarlo en la propuesta. Mientras más claro sea el texto, menos ajustes hacen falta después.",
        ],
      },
      {
        heading: "El proceso de diseño y aprobación de la prueba digital",
        body: [
          "Con tus datos armamos una propuesta de diseño y te la enviamos como prueba digital. Puedes pedir ajustes antes de aprobarla, y solo cuando apruebas el diseño final pasa a producción. Corregir un color o un texto en esta etapa es mucho más fácil que después de imprimir.",
          "Una vez que apruebas, se manda a producción si pediste invitaciones impresas, o te entregamos el archivo final listo para enviar si son digitales o ambas. Nada se imprime sin tu visto bueno. Si quieres ver cómo funciona la revisión con otros pedidos de evento, lee la guía de [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Invitaciones personalizadas impresas, digitales o ambas",
        body: [
          "Puedes pedir invitación impresa, digital para compartir por WhatsApp, o ambas. El proceso de diseño es el mismo y solo cambia el formato final. Por ejemplo, puedes imprimir para tus invitados más cercanos y enviar la versión digital al resto. Dinos qué prefieres y lo cotizamos así.",
          "La impresa es un detalle que tus invitados pueden conservar. La digital se comparte al instante y es útil cuando la lista crece o cambia cerca de la fecha del evento.",
        ],
      },
      {
        heading: "Que tus invitaciones combinen con el resto de tu papelería",
        body: [
          "La invitación funciona mejor cuando comparte línea de diseño con el resto de los detalles. En Yume también cotizamos [menús de boda](/blog/menu-de-boda-personalizado), [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas), dulceros y tatuajes temporales, y se pueden coordinar bajo el mismo estilo para que el evento se vea planeado de principio a fin.",
          "Si necesitas detalles para la mesa, revisa los [dulceros personalizados](/productos/dulceros-personalizados) y los [stickers de vinil](/productos/stickers-vinil-impermeable), o la guía de [tatuajes temporales para bodas y eventos](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas). Para ver también los dulceros en el contexto de una celebración completa, está la guía de [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
        ],
      },
      {
        heading: "Si eres planner: invitaciones personalizadas para tus clientes",
        body: [
          "Si organizas eventos para otras personas, puedes trabajar con nosotros evento por evento: cada cliente recibe su propia propuesta con prueba digital, y tú la revisas y apruebas con ellos. La atención es directa por WhatsApp, así que dudas y ajustes se resuelven sin intermediarios.",
          "Para cotizar, manda los mismos datos que para cualquier evento: fecha, cantidad, texto, estilo y formato. Si tu cliente ya tiene paleta o referencias de decoración, compártelas desde el primer mensaje para que la propuesta salga alineada.",
        ],
      },
      {
        heading: "Invitaciones personalizadas para boda en Guadalajara y todo México",
        body: [
          "Producimos en Guadalajara y enviamos a todo México, así que puedes pedir invitaciones para una boda en Jalisco o en cualquier otro estado con el mismo proceso de diseño y aprobación de principio a fin. Estar en Guadalajara no es requisito para cotizar con nosotros.",
          "Si tu boda es en Guadalajara o la zona metropolitana, el proceso es el mismo. Para cualquier otra ciudad, el envío se coordina al cotizar. Si todavía estás decidiendo las fechas, revisa [cuándo enviar invitaciones de boda](/blog/cuando-enviar-invitaciones-de-boda).",
        ],
      },
      {
        heading: "Qué revisar antes de aprobar la prueba digital",
        body: [
          "Antes de aprobar la prueba, revisa fechas, horarios, nombres y direcciones una por una. Pide a otra persona que lea la prueba completa y confirma cada dato contra tu fuente: el salón, tu lista de invitados o la información de la empresa.",
          "Revisa también cómo se ve el diseño: que el texto se lea con facilidad, que los colores se parezcan a los que tienes en mente y que no falte ninguna indicación importante. Cuando todo esté bien, nos das tu visto bueno y pasamos a producción.",
        ],
      },
      {
        heading: "Cuándo empezar a cotizar tus invitaciones",
        body: [
          "Conviene cotizar con tiempo de anticipación al evento: así hay margen para ajustar el diseño sin apurar la producción ni el envío. Si tu evento ya tiene fecha, puedes escribirnos desde ahora aunque todavía no tengas todos los detalles definidos. Los tiempos de producción y entrega se confirman al cotizar.",
          "Cuéntanos el tipo de evento, la fecha aproximada y la cantidad que estimas necesitar, y armamos la cotización desde ahí.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué datos necesito para cotizar invitaciones personalizadas?",
        a: "El tipo de evento y la fecha, la cantidad de invitaciones, el texto completo (nombres, lugar, horario e indicaciones), una referencia de estilo si la tienes y si las quieres impresas, digitales o ambas.",
      },
      {
        q: "¿Puedo ver la invitación antes de que se imprima?",
        a: "Sí. Te enviamos una propuesta como prueba digital y puedes pedir ajustes antes de aprobarla. Solo cuando apruebas el diseño final se manda a producción.",
      },
      {
        q: "¿Puedo pedir invitaciones solo digitales?",
        a: "Sí. Puedes pedirlas impresas, digitales para compartir por WhatsApp, o ambas. El proceso de diseño es el mismo y solo cambia el formato final.",
      },
      {
        q: "¿Envían invitaciones fuera de Guadalajara?",
        a: "Sí. Producimos en Guadalajara y enviamos a cualquier estado de México, con el mismo proceso de diseño y aprobación sin importar dónde sea tu evento.",
      },
      {
        q: "¿Cuánto cuestan las invitaciones personalizadas?",
        a: "Se cotizan por WhatsApp según la cantidad y el formato. Escríbenos con el tipo de evento, la fecha y el número aproximado de invitaciones y te preparamos la cotización.",
      },
      {
        q: "¿Puedo combinar la invitación con otras piezas del evento?",
        a: "Sí. Si también pides menús de boda, stickers, dulceros o tatuajes temporales, se pueden coordinar bajo la misma línea de diseño para que todo se vea como un solo conjunto.",
      },
      {
        q: "¿Trabajan con wedding planners y organizadoras de eventos?",
        a: "Sí. Puedes cotizar evento por evento: cada cliente recibe su propia propuesta con prueba digital, y la atención es directa por WhatsApp.",
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["menu-de-boda-personalizado", "stickers-para-bodas-eventos-y-fiestas", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "tatuajes-temporales-para-boda-eventos-y-fiestas", "papeleria-personalizada-vs-plantillas-genericas", "como-pedir-papeleria-personalizada-en-linea", "prueba-digital-pedido-evento-planners", "cuando-enviar-invitaciones-de-boda"],
    quoteMessage: "Hola, me interesa cotizar invitaciones personalizadas para un evento.",
  },
  {
    slug: "stickers-personalizados-para-mascotas",
    title: "Stickers personalizados para mascotas: perro o gato",
    metaTitle: "Stickers personalizados para mascotas con su foto",
    description:
      "Stickers personalizados para mascotas con la foto de tu perro o gato: qué imagen enviar, cómo queda, precio por piezas y cuánto tarda tu pedido.",
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-11-10",
    intro:
      "Los stickers personalizados para mascotas están entre los pedidos más comunes de Stickers de Vinil Personalizados: no llevan un logo ni un personaje de caricatura, sino la foto de tu perro o gato. Convertirlo en un sticker troquelado con su silueta es un pedido sencillo de cotizar. Esta guía te explica qué foto enviar, cómo se ve el resultado, cuánto cuesta, cuánto tarda y qué ideas funcionan para regalar o vender stickers de mascotas.",
    sections: [
      {
        heading: "Qué foto enviar para stickers personalizados para mascotas",
        body: [
          "Envía una foto donde tu perro o gato se vea completo, con buena luz y sin que otra cosa le tape el cuerpo. Entre mejor definido esté el contorno contra el fondo, más limpio sale el corte troquelado alrededor de la silueta. No necesitas una foto profesional para empezar a cotizar.",
          "Si tienes varias fotos de la misma mascota, mándanoslas todas al cotizar: a veces una funciona mejor que otra para el recorte, y así elegimos juntos la mejor antes de armar la prueba digital.",
        ],
      },
      {
        heading: "Cómo se ve el resultado",
        body: [
          "El sticker se corta a la forma exacta de la silueta de tu mascota, o de la foto completa si prefieres conservar un fondo o marco. No es un cuadrado ni un círculo genérico: por eso hablamos de vinil troquelado. Antes de imprimir recibes una prueba digital para confirmar corte y colores.",
          "Puedes ver ejemplos reales de mascotas ya convertidas en sticker en [nuestra galería](/galeria). Funciona igual que con cualquier otro diseño que trabajamos: no se imprime hasta que apruebas la prueba.",
          "Al pedir eliges el tipo de corte: troquelado o semitroquelado. Si dudas cuál te conviene para tu mascota, revisa la comparación de [troquelado vs. semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "También eliges el acabado: mate, brillante u holográfico. Todos nuestros stickers llevan laminado BOPP de alta calidad. El holográfico tiene un costo extra por pieza, que ves al elegirlo en la página del producto.",
        ],
      },
      {
        heading: "Cantidad y precio de los stickers de tu mascota",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}. Los stickers de vinil se venden por cantidad de piezas, no por planilla, con un mínimo de compra de 40 piezas. Pide la cantidad exacta que necesitas: la eliges o la escribes al hacer tu pedido.`,
          `Como referencia: 150 piezas quedan en $${priceOf("stickers-vinil-impermeable", 150)} y 200 en $${priceOf("stickers-vinil-impermeable", 200)}. Puedes ver todas las opciones en la página de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).`,
          "Es el mismo vinil premium resistente al agua, al sol y a rayones que usamos para cualquier otro diseño personalizado, así que aguanta bien en botellas de agua, laptops o donde quieras pegarlo. Si quieres comparar materiales, lee [vinil vs. papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
        table: {
          ...sizeTable(["stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cuánto tarda y cómo se entrega",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, el pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles si lo recoges en una sucursal Casa Blanca de Guadalajara.`,
          `El envío a domicilio a todo México cuesta $${NATIONAL_SHIPPING_PRICE} y la recolección en sucursal $${CASABLANCA_PRICE}. En compras de $${FREE_SHIPPING_THRESHOLD} o más, ambos son gratis.`,
          "Si es un regalo con fecha, cotiza con tiempo para tener margen de ajustar la prueba. Para ver todos los plazos, revisa [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
      {
        heading: "Ideas para usar stickers de mascotas",
        body: [
          "Un sticker de mascota funciona como regalo, como recuerdo y como producto para vender. Lo más práctico es pensar en quién lo va a recibir y dónde lo va a pegar, porque de eso depende el tamaño y la cantidad que te conviene pedir. Aquí van ideas por tipo de uso.",
          "Para uso personal, pide pocas piezas con la foto de tu perro o gato y pégalas en tu botella, tu laptop o tu casco. Para regalo, una mascota recortada es un detalle fácil de personalizar para cumpleaños o para quien acaba de adoptar. Si tu mascota ya falleció, un sticker con su silueta es una forma sencilla de conservar su imagen.",
          "Para negocios del ramo, como estéticas caninas, veterinarias, guarderías o tiendas de mascotas, puedes usar la foto de las mascotas de tus clientes (con su permiso) o tu propia mascota como imagen de marca.",
          "Si organizas un evento, como una boda donde la mascota es parte de la familia, también puedes incluir un sticker con su silueta entre los detalles. Mira más ideas en [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo pedir un sticker con la foto de mi perro o gato?",
        a: "Sí. Los stickers de vinil se hacen con tu diseño, personaje o foto, y se cortan a la forma de la silueta de tu mascota. Antes de imprimir recibes una prueba digital para confirmar el corte y los colores.",
      },
      {
        q: "¿Qué tipo de foto funciona mejor?",
        a: "Una donde la mascota se vea completa, con buena luz y con el contorno bien definido contra el fondo. No necesitas una foto profesional. Si tienes varias, mándalas todas al cotizar y elegimos juntos la mejor.",
      },
      {
        q: "¿Cuánto cuestan los stickers de mi mascota?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}. El mínimo de compra es de 40 piezas.`,
      },
      {
        q: "¿Qué corte y acabado puedo elegir?",
        a: "Puedes elegir corte troquelado o semitroquelado, y acabado mate, brillante u holográfico. El holográfico tiene un costo extra por pieza, que ves al elegirlo en la página del producto.",
      },
      {
        q: "¿Los stickers resisten el agua y el sol?",
        a: "Sí. Se imprimen en vinil premium resistente al agua, al sol y a rayones, según la ficha del producto.",
      },
      {
        q: "¿Puedo pedir ajustes a la prueba digital?",
        a: "Sí. La prueba incluye hasta 2 rondas de ajustes y no imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Cuánto tarda mi pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí, enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}, gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "troquelado-vs-semitroquelado-stickers", "stickers-para-bodas-eventos-y-fiestas", "cuanto-tarda-un-pedido-de-stickers-personalizados"],
  },
  {
    slug: "recetario-medico-con-diseno-vs-sin-diseno",
    title: "Recetario médico con diseño vs sin diseño: ¿cuál elegir?",
    metaTitle: "Recetario médico con diseño vs sin diseño",
    description: `Recetario médico con diseño vs sin diseño: qué incluye cada uno, cuánto cuesta ($${recetarioPrice("sin-diseno")} sin diseño, $${recetarioPrice("con-diseno")} con diseño) y cuál te conviene.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-11-11",
    intro:
      "Al cotizar el recetario médico personalizado en Yume vas a ver dos opciones con precio distinto: \"sin diseño\" y \"con diseño\". No es solo una diferencia de precio: es una diferencia real en el trabajo que hacemos por ti. Aquí comparamos el recetario médico con diseño vs sin diseño: qué incluye cada opción, qué necesitas tener listo, cómo es el proceso y cuánto tarda, para que elijas la que te conviene sin dar vueltas.",
    sections: [
      {
        heading: "Recetario médico con diseño vs sin diseño: qué incluye cada opción",
        body: [
          `La opción sin diseño ($${recetarioPrice("sin-diseno")}) es para quien ya tiene su membrete en un archivo editable y solo necesita imprimirlo. La opción con diseño ($${recetarioPrice("con-diseno")}) incluye que armemos el membrete contigo desde cero. En ambos casos recibes un recetario de 100 hojas Media Carta en papel Bond 90 gr, con prueba digital antes de imprimir.`,
          `Para la opción con diseño nos das tus datos (nombre, cédula profesional, especialidad, dirección del consultorio) y armamos una propuesta visual que ajustamos contigo hasta que quede como quieres, antes de imprimir.`,
          `La diferencia de precio entre una y otra es de $${recetarioPrice("con-diseno") - recetarioPrice("sin-diseno")}: es lo que cuesta que alguien arme y afine el diseño de tu membrete en lugar de que tú lo traigas resuelto.`,
        ],
        table: {
          headers: ["", "Sin diseño", "Con diseño"],
          rows: [
            ["Precio", `$${recetarioPrice("sin-diseno")}`, `$${recetarioPrice("con-diseno")}`],
            ["Hojas por recetario", "100", "100"],
            ["Tamaño y papel", "Media Carta (14 × 21.5 cm), Bond 90 gr", "Media Carta (14 × 21.5 cm), Bond 90 gr"],
            ["Membrete", "Tú lo envías en formato editable", "Lo diseñamos contigo desde cero"],
            ["Prueba digital antes de imprimir", "Sí", "Sí"],
          ],
        },
      },
      {
        heading: "Cuándo conviene el recetario con diseño y cuándo sin diseño",
        body: [
          `Elige "sin diseño" si ya tienes tu membrete en un archivo editable y solo necesitas imprimirlo; elige "con diseño" si es tu primer recetario personalizado, si el que tenías se ve anticuado o si no tienes el archivo a la mano. La decisión depende de qué tan resuelto esté tu membrete hoy, no del tamaño de tu consultorio.`,
          `Si ya trabajaste tu membrete con un diseñador o lo tienes de una imprenta anterior en formato editable, "sin diseño" es la opción más rápida y económica: nosotros solo producimos lo que ya tienes resuelto.`,
          `Si es tu primer recetario personalizado, si el que tenías se ve anticuado, o simplemente no tienes el archivo editable a la mano, "con diseño" te ahorra tener que resolver esa parte por tu cuenta o contratar a alguien más antes de poder imprimir.`,
          `Un caso intermedio: tienes tu logo pero no el membrete completo armado. Ahí también conviene "con diseño", porque el trabajo está en acomodar tu logo y tus datos en la hoja, no solo en imprimirlos.`,
        ],
      },
      {
        heading: "Qué necesitas tener listo para empezar",
        body: [
          `Para "sin diseño" necesitas tu membrete en un archivo editable; para "con diseño" solo necesitas tus datos profesionales y, si lo tienes, tu logo. En ambos casos conviene revisar tus datos antes de cotizar, porque son lo que va a quedar impreso en las 100 hojas.`,
          `Los datos que normalmente van en el membrete son tu nombre completo, especialidad, número de cédula profesional (y cédula de especialidad si aplica), dirección del consultorio, teléfono y, si quieres, horario de consulta. Si tienes dudas sobre qué incluir, revisa [qué datos lleva una receta médica en México](/blog/datos-obligatorios-receta-medica-mexico).`,
          `Si trabajas en más de un consultorio, dilo desde la cotización: lo más limpio suele ser un membrete por ubicación. Cuéntanos cuántos necesitas por WhatsApp y lo cotizamos contigo.`,
        ],
      },
      {
        heading: "El proceso es el mismo en ambos casos",
        body: [
          `Elijas la opción que elijas, el paso de aprobación es igual: antes de mandar a producción te enviamos una prueba digital del membrete final. Nada se imprime hasta que tú la apruebas, así confirmas que la cédula, el teléfono y el resto de tus datos estén correctos.`,
          `Puedes cambiar de opción durante la cotización si al ver el proceso decides que prefieres que lo diseñemos nosotros: solo dínoslo por WhatsApp antes de aprobar la prueba digital.`,
          `Revisa la prueba con calma y dato por dato: la cédula, el número telefónico y la dirección son los que más importa que salgan exactos, porque después de la aprobación se manda a producción.`,
        ],
      },
      {
        heading: "Cuánto tarda y cuánto cuesta el envío",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, el recetario llega a tu domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. Los plazos son iguales con o sin diseño.`,
          `El envío a cualquier parte de México cuesta $${NATIONAL_SHIPPING_PRICE}, y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. Todo el diseño se aprueba a distancia, así que el proceso es el mismo vivas en Guadalajara o en cualquier otra ciudad de México.`,
        ],
      },
      {
        heading: "Cómo decidir en un minuto",
        body: [
          `Hazte tres preguntas: ¿tengo mi membrete en un archivo que pueda editar?, ¿me gusta cómo se ve?, ¿tengo todos mis datos a la mano? Si respondes sí a las tres, "sin diseño" es suficiente. Si alguna respuesta es no, "con diseño" te resuelve ese pendiente dentro del mismo pedido.`,
          `Y si ya tienes el recetario resuelto, el mismo membrete te sirve de base para otras piezas del consultorio, como tus [tarjetas de presentación para consultorio](/blog/tarjetas-de-presentacion-consultorio), sin empezar de cero cada vez.`,
          `Si no estás seguro, escríbenos por WhatsApp con tu archivo o tu logo y te decimos cuál opción aplica a tu caso antes de que pagues. Cuando estés listo, elige tu opción en el [recetario médico personalizado](/productos/recetario-medico-personalizado).`,
        ],
      },
      {
        heading: "Más guías para tu recetario médico personalizado",
        body: [
          `Si todavía comparas opciones para tu consultorio, estas guías te ayudan a decidir antes de pagar: ve el [recetario médico personalizado](/productos/recetario-medico-personalizado) con su precio y opciones, compara [recetario impreso vs digital](/blog/recetario-medico-impreso-vs-digital) y revisa cómo [Yume se compara con otras imprentas de recetarios](/blog/yume-vs-imprentas-recetarios-medicos).`,
          `Si tu consultorio está en Guadalajara, también tienes la guía de [recetarios médicos personalizados en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).`,
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta el recetario médico con y sin diseño?",
        a: `El recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} si ya tienes tu diseño y $${recetarioPrice("con-diseno")} si lo diseñamos contigo.`,
      },
      {
        q: "¿Qué tamaño y papel tiene el recetario?",
        a: "Es Media Carta (14 × 21.5 cm), de 100 hojas, en papel Bond 90 gr blanco. Es igual en las dos opciones.",
      },
      {
        q: "¿Qué formato de archivo necesito para la opción sin diseño?",
        a: "Un archivo editable de tu membrete, con tu logo, tus datos y el layout que quieres. Si no lo tienes, la opción con diseño lo resuelve.",
      },
      {
        q: "¿Se imprime algo antes de que yo apruebe?",
        a: "No. Antes de producir te enviamos una prueba digital del membrete y nada se manda a producción hasta que la apruebas.",
      },
      {
        q: "¿Puedo cambiar de sin diseño a con diseño?",
        a: "Sí. Avísanos por WhatsApp durante la cotización, antes de aprobar la prueba digital.",
      },
      {
        q: "¿Puedo pedir un membrete distinto para cada consultorio?",
        a: "Sí. Dilo desde la cotización y cuéntanos por WhatsApp cuántos necesitas: lo más limpio suele ser un membrete por ubicación.",
      },
      {
        q: "¿Cuánto tarda en llegar?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí, enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}, gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-impreso-vs-digital", "datos-obligatorios-receta-medica-mexico", "tarjetas-de-presentacion-consultorio", "yume-vs-imprentas-recetarios-medicos"],
  },
  {
    slug: "datos-obligatorios-receta-medica-mexico",
    title: "Datos obligatorios de una receta médica en México",
    metaTitle: "Datos obligatorios de una receta médica en México",
    description: "Qué datos lleva una receta médica en México, los tipos de receta del artículo 226 de la LGS, su vigencia y qué conviene preimprimir en tu recetario.",
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-11-10",
    intro:
      "Si estás por pedir tu primer recetario personalizado, es normal preguntarte cuáles son los datos obligatorios de una receta médica en México. Esta es información general basada en la Ley General de Salud, la NOM-004-SSA3-2012 del expediente clínico y lo que se acostumbra en consultorios (las fuentes están al final): no sustituye lo que tu colegio de médicos, tu estado o tu institución exijan, así que confírmalo antes de mandar a imprimir. Aquí separamos los tipos de receta, lo que va fijo en el membrete y lo que escribes con cada paciente.",
    sections: [
      {
        heading: "Qué datos debe llevar una receta médica en México",
        body: [
          "Una receta médica en México lleva los datos de quien prescribe (nombre, domicilio completo y cédula profesional), la fecha, la firma autógrafa y las indicaciones del tratamiento: dosis, presentación, vía, frecuencia y duración. Estos datos se atribuyen a la normativa sanitaria y conviene confirmarlos con tu colegio o institución.",
          "Del lado de quien prescribe van el nombre, el domicilio completo y la cédula profesional. Del lado del tratamiento van la dosis, la presentación, la vía, la frecuencia y la duración. La fecha y la firma autógrafa cierran la receta. En un recetario personalizado, lo fijo va en el membrete y lo demás lo escribes tú.",
        ],
      },
      {
        heading: "Tipos de receta según el artículo 226 de la LGS",
        body: [
          "El artículo 226 de la Ley General de Salud divide los medicamentos en seis fracciones según la receta que exigen: especial, retenida, surtible hasta tres veces, resurtible, y dos grupos que se venden sin receta. Por eso no todas las recetas funcionan igual ni duran lo mismo.",
          "La fracción de un medicamento no depende del diseño de tu recetario. Para saber cuál aplica a un medicamento concreto, consulta a tu médico o a la farmacia.",
        ],
        table: {
          headers: ["Fracción", "Receta que exige", "Cómo se surte"],
          rows: [
            ["I", "Receta o permiso especial", "Consulta a tu médico o a la farmacia"],
            ["II", "Receta retenida", "Se retiene; vigencia de 30 días desde su elaboración"],
            ["III", "Receta que se sella en cada surtido", "Hasta 3 veces; se retiene en el tercero"],
            ["IV", "Receta", "Se resurte las veces que indique el médico"],
            ["V", "Sin receta", "Solo en farmacias"],
            ["VI", "Sin receta", "No requiere receta"],
          ],
        },
      },
      {
        heading: "Cuánto dura una receta médica: vigencia y surtido",
        body: [
          "Los 30 días de vigencia que se mencionan mucho corresponden a la receta retenida de la fracción II del artículo 226, no a todas las recetas. Cuenta desde que el médico la elabora. Para otros tipos de receta y casos particulares, pregunta a tu médico o a la farmacia.",
          "La receta de la fracción II puede incluir hasta dos presentaciones del mismo producto. La de la fracción III se surte hasta 3 veces, se sella en cada surtido y la farmacia la retiene en el tercero.",
        ],
      },
      {
        heading: "Nombre genérico o marca: cómo se indica el medicamento",
        body: [
          "El artículo 226 de la LGS indica que el médico prescribe por denominación genérica. Puede añadir una marca de su preferencia, siempre que informe al paciente sobre las opciones terapéuticas. Ante cualquier duda sobre el medicamento indicado, pregunta a tu médico o a la farmacia.",
          "Esto aplica a lo que escribe quien prescribe en cada receta; no cambia lo que va preimpreso en el membrete.",
        ],
      },
      {
        heading: "Recetas de estupefacientes: un caso aparte",
        body: [
          "Los estupefacientes no se prescriben en una receta común. Se usan recetarios especiales con código de barras asignado por la Secretaría de Salud o por las autoridades sanitarias estatales, y los formulan los profesionales autorizados para tratamientos no mayores de 30 días. Confirma el trámite con la autoridad sanitaria.",
          "El recetario personalizado de Yume es para la receta común. Si necesitas folio o código de barras para algún trámite o institución, avísalo al cotizar.",
        ],
      },
      {
        heading: "Qué dice la NOM-004-SSA3-2012 sobre lo que escribes",
        body: [
          "La NOM-004-SSA3-2012 regula el expediente clínico, no la receta como formato aparte. Pide que las notas médicas lleven fecha, hora, nombre completo y firma de quien las elabora, que los medicamentos indiquen dosis, vía de administración y periodicidad, y que se escriban con letra legible, sin enmendaduras ni tachaduras.",
          "Esos puntos están en los apartados 5.10, 5.11 y 6.2.6 de la norma. El apartado 5.9 agrega que las notas llevan el nombre completo, la edad y el sexo del paciente. En las partes de la norma que revisamos no hay una sección dedicada a la receta, así que para el formato exacto confirma con tu colegio, tu estado o tu institución.",
        ],
      },
      {
        heading: "Datos de tu membrete",
        body: [
          "El membrete es la parte fija de la receta: tu nombre completo, especialidad, número de cédula profesional (y cédula de especialidad si aplica) y los datos de contacto del consultorio, como dirección, teléfono y, si quieres, horario de consulta. Son datos que no cambian de un paciente a otro.",
          "Estos son justo los datos que van preimpresos en el membrete cuando pides un recetario personalizado: así no tienes que escribirlos a mano en cada receta, solo lo que cambia con cada paciente.",
          "Si trabajas en más de un consultorio, lo más limpio es un membrete por ubicación, cada uno con su dirección y teléfono, en lugar de juntar todo en un solo diseño.",
        ],
      },
      {
        heading: "Datos que se llenan por paciente",
        body: [
          "Con cada paciente se escribe su nombre completo, la fecha de la consulta, el medicamento con dosis y duración del tratamiento y tu firma. El diagnóstico, la edad o el peso dependen de tu forma de trabajar y de la dosis. Son los datos que cambian en cada receta, por eso no se preimprimen.",
          "Algunos consultorios agregan también la edad o el peso del paciente cuando es relevante para la dosis, sobre todo en consultorios pediátricos. Si quieres ahorrarte tiempo, puedes pedir que el diseño deje renglones o espacios marcados para esos datos.",
        ],
        table: {
          headers: ["Dato", "Va preimpreso en el membrete", "Lo escribes con cada paciente"],
          rows: [
            ["Nombre, especialidad y cédula", "Sí", "No"],
            ["Dirección, teléfono y horario del consultorio", "Sí", "No"],
            ["Nombre completo del paciente", "No", "Sí"],
            ["Fecha de la consulta", "No", "Sí"],
            ["Medicamento, dosis y duración", "No", "Sí"],
            ["Firma", "No", "Sí"],
          ],
        },
      },
      {
        heading: "Por qué conviene preimprimir lo fijo",
        body: [
          "Preimprimir el membrete evita errores y letra ilegible en los datos que se repiten en cada receta: tu cédula, tu especialidad y el teléfono del consultorio. Apruebas el diseño una sola vez y cada receta que llenas a mano ya sale con esos datos correctos y legibles.",
          "Cada vez que escribes a mano tu cédula profesional o el teléfono del consultorio hay una oportunidad de error o de que el dato salga ilegible: algo que puede causar problemas si el paciente lleva la receta a una farmacia que valida esos datos.",
          "Además, como la norma pide letra legible y sin tachaduras en las notas médicas, cada dato fijo que ya viene impreso es un dato menos que puede quedar con una enmienda.",
        ],
      },
      {
        heading: "Qué incluye el recetario de Yume y cuánto tarda",
        body: [
          `El [Recetario Médico Personalizado](/productos/recetario-medico-personalizado) trae 100 hojas tamaño Media Carta (14 × 21.5 cm) en papel Bond de 90 gr, color blanco, con tu membrete preimpreso. Cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo, y apruebas una prueba digital antes de imprimir.`,
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en una sucursal Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, en cualquier parte de México.`,
          "Si todavía no tienes logo o membrete, la opción con diseño sirve para armarlo desde cero con tus datos profesionales. Si ya lo tienes en formato editable, la opción sin diseño es suficiente.",
        ],
      },
      {
        heading: "Qué revisar antes de mandar a imprimir",
        body: [
          "Antes de aprobar revisa cuatro cosas: que tu nombre y tu cédula coincidan con tu documento, que el teléfono y la dirección estén vigentes, que tu colegio o institución no pida otro formato, y que todo se lea bien en la prueba digital. Un error preimpreso se repite en las 100 hojas.",
          "Pídele a alguien más que lea la prueba digital contigo, sobre todo los números de cédula y de teléfono: es fácil no ver un dígito cambiado en tus propios datos.",
        ],
      },
      {
        heading: "Qué revisar en una receta antes de ir a la farmacia",
        body: [
          "Antes de salir del consultorio, revisa que la receta traiga los datos de quien prescribe, la fecha, la firma y el medicamento con dosis, vía, frecuencia y duración, todo con letra legible. Si algo falta o no se entiende, pídele a tu médico que lo aclare antes de ir a la farmacia.",
          "Si estás por pedir tu recetario, compara [recetario impreso o digital](/blog/recetario-medico-impreso-vs-digital) y [con diseño o sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno). Si trabajas en Guadalajara, revisa los [recetarios médicos personalizados en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).",
        ],
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-impreso-vs-digital", "recetario-medico-con-diseno-vs-sin-diseno", "tarjetas-de-presentacion-consultorio", "yume-vs-imprentas-recetarios-medicos"],
    faq: [
      {
        q: "¿La NOM-004-SSA3-2012 dice qué datos lleva una receta?",
        a: "La norma regula el expediente clínico, no la receta como formato aparte. Para las notas médicas pide fecha, hora, nombre completo y firma de quien las elabora, y que los medicamentos indiquen dosis, vía de administración y periodicidad.",
      },
      {
        q: "¿Debo escribir la receta con letra legible?",
        a: "Sí. El apartado 5.11 de la NOM-004-SSA3-2012 pide que las notas se escriban con letra legible, sin abreviaturas, sin enmendaduras ni tachaduras. Preimprimir los datos fijos te deja menos texto que escribir a mano.",
      },
      {
        q: "¿Qué datos van preimpresos y cuáles se escriben a mano?",
        a: "Preimpresos van los datos fijos del membrete: nombre, especialidad, cédula y datos del consultorio. A mano se escribe lo que cambia con cada paciente: su nombre, la fecha, el medicamento con dosis y duración, y tu firma.",
      },
      {
        q: "¿Toda receta médica vale 30 días?",
        a: "No. Según el artículo 226 de la Ley General de Salud, los 30 días desde su elaboración corresponden a la receta retenida de la fracción II. Para otros casos, consulta a tu médico o a la farmacia.",
      },
      {
        q: "¿Cuántas veces se puede surtir una receta?",
        a: "Depende de la fracción del medicamento. La de la fracción III se surte hasta 3 veces, se sella en cada surtido y se retiene en el tercero; la de la fracción IV se resurte las veces que indique el médico.",
      },
      {
        q: "¿La receta debe ir con el nombre genérico del medicamento?",
        a: "Sí. El artículo 226 de la LGS indica que se prescribe por denominación genérica, y el médico puede indicar una marca de su preferencia informando al paciente sobre las opciones terapéuticas.",
      },
      {
        q: "¿Qué tamaño y cuántas hojas tiene el recetario de Yume?",
        a: "100 hojas tamaño Media Carta (14 × 21.5 cm), en papel Bond de 90 gr, color blanco.",
      },
      {
        q: "¿Cuánto cuesta un recetario médico personalizado?",
        a: `El recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo.`,
      },
      {
        q: "¿Cuánto tarda mi recetario?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
      },
      {
        q: "¿Se imprime algo antes de que yo apruebe el diseño?",
        a: "No. Todo pedido pasa primero por una prueba digital y no se manda a producción hasta que la apruebas.",
      },
    ],
    sources: [
      {
        label: "NOM-004-SSA3-2012, Diario Oficial de la Federación",
        url: "https://dof.gob.mx/nota_detalle_popup.php?codigo=5272787",
      },
      {
        label: "Ley General de Salud, artículo 226",
        url: "https://mley.mx/LGS/articulo/226/",
      },
      {
        label: "Ley General de Salud, artículo 241",
        url: "https://mley.mx/LGS/articulo/241/",
      },
      {
        label: "Artículo académico sobre la receta médica, SciELO México",
        url: "https://www.scielo.org.mx/pdf/prh/v38n2/2524-1710-prh-38-2-60.pdf",
      },
    ],
  },
  {
    slug: "yume-vs-imprentas-online-stickers",
    title: "Yume vs. imprentas online de stickers: qué comparar antes de pedir",
    metaTitle: "Yume vs. imprentas online de stickers",
    description: `Comparamos Yume con imprentas online de stickers en México. 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}, con prueba digital y envío a todo México.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-10-26",
    intro:
      "Antes de pedir stickers para tu boda, tu evento o tu negocio vale la pena comparar bien. En septiembre de 2026 revisamos los precios públicos de varias imprentas mexicanas de stickers personalizados y los pusimos junto a los de Yume. Aquí están los números, qué más conviene revisar además del precio por pieza y cómo pedir sin comprar de más.",
    sections: [
      {
        heading: "¿En qué se diferencia Yume de otras imprentas online de stickers?",
        body: [
          "Yume vende por cantidad exacta de piezas, desde 40 en vinil y 50 en etiquetas con logo, con prueba digital antes de imprimir y envío a todo México. Todos nuestros stickers llevan laminado BOPP de alta calidad, y el acabado lo eliges tú. Su precio por pieza queda dentro del rango de las imprentas mexicanas que revisamos en septiembre de 2026, y su mínimo de compra es menor que el de todas ellas.",
          "La diferencia que más se nota al pedir es que no tienes que comprar planillas completas: eliges cuántas piezas necesitas, ya sea para los invitados de una boda, las mesas de una fiesta o el empaque de tu marca.",
        ],
      },
      {
        heading: "Cómo comparamos",
        body: [
          "Convertimos el precio público de cada imprenta a precio por pieza y anotamos su mínimo de compra en pesos. Así se pueden comparar negocios que venden por planilla, por rollo o por cantidad de piezas. Todos los precios son los publicados en el sitio de cada competidor en septiembre de 2026, no estimaciones.",
          "Dejamos fuera cualquier dato que no estuviera publicado a la vista. Como los precios cambian, antes de decidir conviene volver a revisar el sitio de cada imprenta: lo que ves aquí es una foto de esa fecha, no una garantía de precios actuales de otros negocios.",
        ],
      },
      {
        heading: "Los números",
        body: [
          `100 piezas (tamaño chico) en Yume: $${priceOf("stickers-vinil-impermeable", 100)} en vinil y $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con logo, con mínimo de compra de $${priceOf("stickers-vinil-impermeable", 40)} MXN en vinil. Las imprentas mexicanas que revisamos cobran de $1.83 a $11.00 MXN por pieza y piden mínimos de $319 a $550 MXN.`,
          "En algunas imprentas el mínimo real solo se alcanza comprando varias planillas completas de una vez, por eso conviene mirar el mínimo en pesos y no solo el precio por pieza.",
        ],
        table: {
          headers: ["", "Precio por pieza", "Mínimo de compra"],
          rows: [
            ["Imprentas mexicanas revisadas (precios públicos, septiembre 2026)", "$1.83 a $11.00 MXN", "$319 a $550 MXN"],
            ["Yume: Stickers y Etiquetas con tu Logo (100 piezas, tamaño chico)", `$${perPiece("stickers-logo-personalizado", 100)} MXN`, `$${priceOf("stickers-logo-personalizado", 50)} MXN (50 piezas)`],
            ["Yume: Stickers de Vinil Personalizados (100 piezas, tamaño chico)", `$${perPiece("stickers-vinil-impermeable", 100)} MXN`, `$${priceOf("stickers-vinil-impermeable", 40)} MXN (40 piezas)`],
          ],
        },
      },
      {
        heading: "Cuánto cuesta cada tamaño en Yume",
        body: [
          "100 piezas (tamaño chico): precio normal por pieza. Por eso el precio por pieza baja un poco cuando pides más. La tabla muestra el total y el precio por pieza en cantidades comunes para un evento o un negocio.",
          `Como ejemplo, 200 piezas de vinil cuestan $${priceOf("stickers-vinil-impermeable", 200)} ($${perPiece("stickers-vinil-impermeable", 200)} c/u). Pide la cantidad que necesitas: la eliges o la escribes al hacer tu pedido.`,
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Qué significa esto para ti",
        body: [
          "Si pides detalles para un evento, el mínimo bajo importa más que el precio por pieza: puedes pedir cerca del número real de invitados o mesas, sin comprar planillas completas. Con Yume pides la cantidad exacta y apruebas una prueba digital antes de que se imprima nada.",
          `Con Yume puedes entrar desde $${priceOf("stickers-vinil-impermeable", 40)} MXN, mientras que las imprentas revisadas piden entre $319 y $550 de mínimo. Si solo quieres probar con poca cantidad, o necesitas pocas piezas para una celebración, puedes hacerlo sin comprometerte a un pedido grande.`,
        ],
      },
      {
        heading: "Qué más comparar además del precio",
        body: [
          "Compara cuatro cosas: si venden por pieza o por planilla, si te muestran una prueba digital antes de imprimir, cuánto tarda el pedido y cuánto cuesta el envío. En Yume, la prueba llega normalmente en máximo 24 horas tras el pago e incluye hasta 2 rondas de ajustes.",
          `Desde que apruebas la prueba, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
          "Si tu evento tiene fecha fija, pide con margen para poder ajustar la prueba antes de producir. En la guía de cuánto tarda un pedido de stickers personalizados explicamos cada etapa.",
        ],
      },
      {
        heading: "Cómo comparar dos cotizaciones sin equivocarte",
        body: [
          "Pide a cada imprenta el mismo pedido: mismo número de piezas, mismo tamaño, mismo material y mismo acabado. Luego suma envío y revisa si la prueba digital y los ajustes están incluidos. Dos precios por pieza solo se pueden comparar si el pedido es idéntico.",
          "Revisa también el material. Los stickers de Yume son de vinil premium, resistente al agua, al sol y a rayones según la ficha del producto, y puedes elegir corte troquelado o semitroquelado. Si otra imprenta te cotiza papel, no estás comparando lo mismo: te explicamos la diferencia en la guía de stickers de vinil vs. papel.",
          "Por último, confirma cómo se cuenta la cantidad. Algunas imprentas venden por planilla y otras por pieza; en Yume siempre es por pieza, así que 100 stickers son 100 stickers, no el número de hojas.",
        ],
      },
      {
        heading: "Para qué tipo de pedido conviene Yume",
        body: [
          "Yume es buena opción cuando quieres un detalle con nombre, fecha o tema: stickers para sellar bolsitas de regalo, cerrar sobres de invitación, decorar botellas del brindis o acompañar recuerdos de bodas, XV años, baby showers y bautizos. También se usan para el logo o el empaque de un negocio.",
          "Si organizas bodas o eventos de otras personas, puedes pedir por evento la cantidad exacta, mostrar la prueba digital a tu cliente antes de aprobar y coordinar todo por WhatsApp. En la guía de stickers para bodas, eventos y fiestas hay ideas de uso y tamaños.",
          "Si ya tienes invitaciones o un menú de boda personalizado, usar el mismo diseño en los stickers hace que el evento se vea como una sola pieza. También puedes revisar los dulceros personalizados y los tatuajes temporales para fiestas.",
        ],
      },
      {
        heading: "Cómo pedir los tuyos",
        body: [
          "Mándanos tu logo, nombres, fecha, foto o el diseño que tengas, aunque no esté terminado, por WhatsApp o desde la tienda en línea. Armamos una prueba digital y no producimos nada hasta que la apruebas. Producimos en Guadalajara y enviamos a todo México.",
          "El proceso es a distancia: cotizas, apruebas el diseño y recibes tu pedido en casa, sin importar en qué ciudad estés. Para ver más opciones de dónde pedir, revisa la guía de dónde imprimir stickers personalizados en México.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Yume es una imprenta online?",
        a: "Puedes pedir en línea o por WhatsApp, apruebas una prueba digital y recibes el pedido en casa. Producimos en Guadalajara y enviamos a todo México.",
      },
      {
        q: "¿Cuál es el mínimo de compra en Yume?",
        a: `40 piezas en Stickers de Vinil Personalizados ($${priceOf("stickers-vinil-impermeable", 40)} MXN) y 50 piezas en Stickers y Etiquetas con tu Logo ($${priceOf("stickers-logo-personalizado", 50)} MXN).`,
      },
      {
        q: "¿Cuánto cuestan los stickers en Yume?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en vinil y $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con logo.`,
      },
      {
        q: "¿Se venden por planilla o por pieza?",
        a: "Por cantidad de piezas, no por planilla. Pides el número exacto que necesitas.",
      },
      {
        q: "¿De dónde salen los precios de las otras imprentas?",
        a: "Son los precios públicos que cada imprenta mexicana mostraba en su sitio en septiembre de 2026. Pueden haber cambiado, así que conviene revisar el sitio de cada una antes de decidir.",
      },
      {
        q: "¿Puedo ver cómo quedará antes de imprimir?",
        a: "Sí. Te enviamos una prueba digital, normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Cuánto tarda el pedido y cuánto cuesta el envío?",
        a: `Desde que apruebas la prueba, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. El envío cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
      {
        q: "¿Puedo pedir pocas piezas para una boda o fiesta?",
        a: "Sí. Desde 40 piezas en vinil y 50 en etiquetas con logo, así que puedes pedir cerca del número de invitados o mesas de tu evento.",
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "donde-imprimir-stickers-personalizados-mexico", "stickers-para-bodas-eventos-y-fiestas", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers", "menu-de-boda-personalizado", "como-pedir-invitaciones-personalizadas-para-eventos"],
  },
  {
    slug: "stickers-vinil-vs-papel-diferencias",
    title: "Stickers de vinil vs papel: cuál elegir para tu evento",
    metaTitle: "Stickers de vinil vs papel: ¿cuál te conviene?",
    description: `Stickers de vinil vs papel para bodas y fiestas: qué cambia con agua y sol. Primeras 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-11-13",
    intro:
      "Si vas a regalar o a preparar un detalle para una boda, unos XV años, un bautizo o un baby shower, elegir entre stickers de vinil y de papel cambia cómo aguanta la pieza en la mesa, en la copa o en la bolsita. Aquí te explicamos la diferencia, qué pasa con el agua y el hielo, cuándo conviene cada material, cuánto cuesta y por qué en Yume trabajamos solo vinil.",
    sections: [
      {
        heading: "Stickers de vinil vs papel: la diferencia que importa",
        body: [
          "La diferencia principal entre stickers de vinil y de papel es el material. Según la ficha de nuestros stickers, el vinil premium resiste el agua, el sol y los rayones, por eso lo usamos en piezas que se manipulan, se mojan o se exponen a la luz, como botellas y laptops.",
          "Del papel no te damos cifras de duración: Yume no lo produce y no tenemos pruebas propias. Cuando compares cotizaciones, pregunta siempre el material exacto y el acabado, porque ahí está la diferencia real de lo que vas a recibir.",
        ],
      },
      {
        heading: "¿Qué pasa con una copa, un vaso o un frasco con hielo?",
        body: [
          "Los stickers de vinil de Yume son resistentes al agua, según la ficha del producto, así que una copa, un vaso o un frasco con hielo es un uso razonable como detalle de mesa. No los prometemos para remojo prolongado ni lavado intenso. Si tienes un caso especial, escríbenos por WhatsApp y lo revisamos antes de producir.",
          "Para bodas, XV años, bautizos o baby showers, estos stickers suelen ir en copas, vasos, bolsitas o frascos de recuerdo. Cuéntanos dónde va a ir el tuyo, por ejemplo una copa con bebida fría o un frasco con hielo, y te decimos con honestidad qué esperar antes de producir.",
          "Para más ideas de uso en celebraciones, revisa la guía de [stickers para bodas y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Cuándo conviene vinil y cuándo otro material",
        body: [
          "Conviene vinil cuando el sticker se moja, le da la luz o lo toca mucha gente, como en copas, botellas, laptops o empaques. Si es una invitación interior de un solo uso, otro material puede alcanzar, pero en Yume solo hacemos vinil. Hazte tres preguntas: ¿se moja, le da el sol, lo toca mucha gente?",
          "Si contestas que sí a cualquiera de las tres, pide vinil. Si las tres son no y la pieza es de un solo uso, la decisión es tuya, y te contamos con claridad que nosotros no producimos otro material.",
        ],
        table: {
          headers: ["Situación", "Qué conviene"],
          rows: [
            ["Copa, vaso o frasco de recuerdo", "Vinil, por el contacto con agua o hielo"],
            ["Botella de agua, termo o hielera", "Vinil, por el contacto con agua"],
            ["Laptop, maleta o patineta", "Vinil, por el roce y los rayones"],
            ["Carro o ventana", "Vinil, por la exposición al sol"],
            ["Empaque o bolsita de regalo", "Vinil, para que llegue y dure igual"],
            ["Invitación interior de un solo uso", "Otro material puede alcanzar; en Yume solo hacemos vinil"],
          ],
        },
      },
      {
        heading: "Por qué en Yume trabajamos solo vinil",
        body: [
          "En Yume trabajamos solo vinil porque preferimos ofrecer un material que sabemos que aguanta. Nuestros dos productos de sticker, [Stickers de Vinil Personalizados](/productos/stickers-vinil-impermeable) y [Stickers y Etiquetas con tu Logo](/productos/stickers-logo-personalizado), se hacen en vinil premium con corte troquelado o semitroquelado, y siempre recibes prueba digital antes de producir.",
          "Para un detalle de boda, de XV años o de baby shower, el producto es Stickers de Vinil Personalizados: cualquier diseño, personaje o foto. Si es el logo de tu negocio, es Stickers y Etiquetas con tu Logo. Ambos se venden por cantidad de piezas, no por planilla.",
        ],
      },
      {
        heading: "Corte y acabado: lo que sí puedes elegir",
        body: [
          "Con el vinil eliges dos cosas al pedir: el corte, que puede ser troquelado o semitroquelado, y el acabado, que puede ser mate, brillante u holográfico. Todos nuestros stickers llevan laminado BOPP de alta calidad. El holográfico tiene un costo extra por pieza.",
          "El material no cambia: sigue siendo el mismo vinil premium, así que son decisiones de diseño. Si dudas cuál corte te conviene, lee la comparación de [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Antes de imprimir recibes una prueba digital para confirmar cómo se ve el diseño.",
          "También eliges el tamaño: chico hasta 4 cm, mediano de 5 a 6 cm y grande de 7 a 8 cm. Si necesitas una medida más grande o algo específico, lo cotizamos por WhatsApp.",
        ],
      },
      {
        heading: "Cuánto cuestan los stickers de vinil",
        body: [
          `Primeras 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en Stickers de Vinil Personalizados y $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con tu logo. El mínimo es de 40 piezas en vinil y de 50 en etiquetas con logo, y pides la cantidad exacta que necesitas, porque se venden por pieza.`,
          `Arriba de 100 piezas es precio mayoreo: 150 piezas de vinil cuestan $${priceOf("stickers-vinil-impermeable", 150)} y 200 piezas cuestan $${priceOf("stickers-vinil-impermeable", 200)}. Puedes ver todas las opciones en la página de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).`,
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 150, 200, 300], "es"),
        },
      },
      {
        heading: "Cómo pedirlos y cuándo llegan",
        body: [
          `Mándanos tu diseño por WhatsApp o desde la tienda y te enviamos una prueba digital, normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. Desde que la apruebas, llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
          `Si estás en Guadalajara, tu pedido puede estar listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. Puedes enviarnos tu logo, personaje, foto o idea en el formato que tengas, aunque no sea el ideal. Producimos en Guadalajara y enviamos a todo México.`,
          "Para ver el detalle de plazos, lee [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados). Si quieres comparar Yume con otras opciones, revisa la [comparación con imprentas online](/blog/yume-vs-imprentas-online-stickers) o la guía de [dónde imprimir stickers en México](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Se imprimen en vinil premium resistente al agua, al sol y a rayones, según la ficha del producto. No los prometemos para remojo prolongado ni lavado intenso.",
      },
      {
        q: "¿Puedo poner un sticker en una copa, un vaso o un frasco con hielo?",
        a: "El vinil de Yume es resistente al agua, según la ficha del producto, así que es un uso razonable como detalle de mesa. Para remojo prolongado o lavado intenso no lo prometemos. Si tienes un caso especial, escríbenos por WhatsApp.",
      },
      {
        q: "¿Yume hace stickers de papel?",
        a: "No. Nuestros dos productos de sticker están hechos en vinil premium. Preferimos ofrecer un solo material que sabemos que aguanta.",
      },
      {
        q: "¿Qué tipos de corte y acabado puedo elegir?",
        a: "Puedes elegir corte troquelado o semitroquelado, y acabado mate, brillante u holográfico. El holográfico tiene un costo extra por pieza que ves al elegirlo en la página del producto.",
      },
      {
        q: "¿Qué tamaños de sticker hay?",
        a: "Chico (hasta 4 cm), mediano (de 5 a 6 cm) y grande (de 7 a 8 cm). Si necesitas una medida más grande o algo específico, lo cotizamos por WhatsApp.",
      },
      {
        q: "¿Cuánto cuestan los stickers de vinil?",
        a: `Primeras 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}. Arriba de 100 piezas es precio mayoreo. El mínimo de compra es de 40 piezas.`,
      },
      {
        q: "¿Se venden por planilla o por pieza?",
        a: "Por cantidad de piezas, no por planilla. Pides la cantidad exacta que necesitas, desde 40 piezas en vinil y desde 50 en etiquetas con tu logo.",
      },
      {
        q: "¿Puedo ver cómo quedará antes de imprimir?",
        a: "Sí. Te enviamos una prueba digital, normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Puedo pedir stickers para una boda o una fiesta?",
        a: "Sí. Puedes pedir stickers de vinil con el diseño de tu evento. Mándanos tu idea por WhatsApp y te enviamos una prueba digital antes de producir.",
      },
      {
        q: "¿Cuánto tarda el pedido y cuánto cuesta el envío?",
        a: `Desde que apruebas la prueba, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. El envío cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["troquelado-vs-semitroquelado-stickers", "stickers-para-bodas-eventos-y-fiestas", "yume-vs-imprentas-online-stickers", "donde-imprimir-stickers-personalizados-mexico", "cuanto-tarda-un-pedido-de-stickers-personalizados", "stickers-personalizados-para-mascotas", "stickers-personalizados-para-negocios-guadalajara"],
  },
  {
    slug: "menu-de-boda-personalizado",
    title: "Menú de boda personalizado: cómo pedirlo y cuándo",
    metaTitle: "Menú de boda personalizado: cómo pedirlo y cuándo",
    description:
      "Menú de boda personalizado: qué texto poner, uno por invitado o por mesa, cómo se aprueba el diseño y cuándo cotizar por WhatsApp.",
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-11-11",
    intro:
      "Un menú de boda personalizado es una de las piezas de la papelería del evento, y se decide junto con el save the date, la invitación y los stickers. Esta guía te da un orden de decisiones, referencias de calendario, los datos que necesitas para cotizar y cómo pedirlo en Yume. Para tiempos y precios reales, cotizamos por WhatsApp.",
    sections: [
      {
        heading: "Menú de boda personalizado: qué es y qué piezas lo acompañan",
        body: [
          "Un menú de boda personalizado es la tarjeta con los platillos de tu banquete, diseñada con los nombres de los novios, la fecha y el estilo de tu evento. Forma parte de la papelería de boda, junto con el save the date, la invitación y los stickers, y conviene que todas compartan una misma línea gráfica.",
          "Las piezas dependen unas de otras: la lista de invitados define cuántas necesitas y el banquete define el texto del menú. Por eso el orden importa más que la fecha exacta de cada pedido.",
          "Yume cotiza el menú, las [invitaciones personalizadas para eventos](/blog/como-pedir-invitaciones-personalizadas-para-eventos) y los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) para cerrar sobres o sellar bolsitas. Si necesitas otra pieza, como place cards o programas, pregúntanos por WhatsApp si podemos cotizarla.",
        ],
      },
      {
        heading: "Calendario hacia atrás: cuándo pedir cada pieza",
        body: [
          "No existe un plazo único: según guías del sector, el save the date se envía entre 10 y 12 meses antes de la boda y las invitaciones unos 3 meses antes, pero otras guías dan rangos distintos. Usa estas cifras como referencia, cuenta hacia atrás desde tu fecha y cotiza por WhatsApp para saber tiempos reales.",
          "Son rangos de referencia de guías, no tiempos de producción de Yume. Si tu boda es pronto, escríbenos cuanto antes con tu fecha.",
        ],
        table: {
          headers: ["Pieza", "Referencia", "Qué debe llevar o qué necesitas"],
          rows: [
            ["Save the date", "Se envía entre 10 y 12 meses antes (referencia de guías del sector)", "Nombres, fecha completa y, si aplica, la ciudad. No necesita sede, mapa, dress code ni RSVP."],
            ["Invitación", "Se envía unos 3 meses antes (referencia de guías del sector); pídela antes de esa fecha", "Los datos que el save the date deja fuera, como sede, mapa, dress code y RSVP"],
            ["Menú", "Después de cerrar el banquete; las guías en español casi no dan fecha de impresión", "Cantidad, texto exacto en orden, fecha del evento y estilo"],
            ["Stickers y detalles", "Sin plazo de referencia en las fuentes; cotiza por WhatsApp", "Cantidad y la misma línea de diseño del resto de la papelería"],
          ],
        },
      },
      {
        heading: "Por qué cerrar el menú antes de pedir el resto",
        body: [
          "El texto del menú sale del banquete, así que depende de que esté confirmado. Si pides invitaciones y menú con un diseño ya aprobado y después cambia un platillo, habría que ajustar piezas ya diseñadas. Por eso conviene fijar primero el menú definitivo y después encargar la papelería que lo acompaña.",
          "En las guías en español que revisamos, el menú casi no aparece en los plazos: la degustación se trata como un paso aparte y sin fecha de impresión. Cierra el banquete, escribe el texto del menú y entonces fija el diseño de toda la papelería, para que cada pieza use la misma línea gráfica.",
        ],
      },
      {
        heading: "¿Cambia el calendario si viajan tus invitados o es temporada alta?",
        body: [
          "Puede cambiar, y por eso conviene avisarnos. Si tu boda es en temporada alta o tus invitados viajan, dínoslo al cotizar para tenerlo en cuenta al fijar el calendario. Las guías dan rangos distintos para estos casos, así que no hay una cifra única: cuenta hacia atrás desde tu fecha y confirma por WhatsApp los tiempos reales de cada pieza.",
        ],
      },
      {
        heading: "Si eres planner: cómo coordinar la papelería de varias bodas",
        body: [
          "Si coordinas bodas, la papelería es un solo proyecto con varias piezas que dependen unas de otras. Reúne por cliente la lista de invitados, el menú definitivo y la referencia visual, y cotiza el conjunto en un solo mensaje por WhatsApp. Así recibes una propuesta con prueba digital y una línea de diseño común.",
          "Pide la prueba digital de cada pieza y confirma con tu cliente antes de aprobar: solo cuando se aprueba el diseño final pasa a producción. Si trabajas con varias bodas al año, escríbenos por WhatsApp para coordinar cantidades y fechas de cada evento.",
          "Para más detalle, revisa la [guía para wedding planners en Guadalajara](/blog/guia-wedding-planners-detalles-personalizados-guadalajara) y cómo funciona la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Qué información necesitamos para cotizar tu menú de boda personalizado",
        body: [
          "Para cotizar un menú de boda necesitamos cuatro cosas: la cantidad de menús, el texto exacto de cada uno, la fecha del evento y una idea de estilo. Con eso preparamos la cotización y la propuesta de diseño. Si todavía no tienes todo definido, escríbenos igual y lo vamos completando contigo.",
          "La cantidad suele ser un menú por invitado o por mesa, según cómo lo quieras montar. El texto son los platillos, en el orden en que se sirven. Y la referencia visual importa sobre todo si quieres que combine con las invitaciones u otra papelería que ya estés pidiendo para el mismo evento.",
          "También ayuda saber si el menú va a ir solo (una tarjeta por lugar) o junto con otros elementos como el nombre del invitado o la mesa asignada. Esa decisión cambia el diseño desde el inicio, así que conviene tenerla clara antes de la prueba digital.",
        ],
      },
      {
        heading: "Un menú por invitado o uno por mesa",
        body: [
          "Un menú por invitado se coloca en cada lugar y cada persona lo tiene a la mano; uno por mesa se comparte entre quienes se sientan juntos. La diferencia principal es la cantidad que pides y cuánto texto cabe cómodo. Elige según el tamaño de tu banquete y el estilo de la boda.",
          "Por invitado se ve más personal y permite incluir el nombre de cada persona en el mismo diseño. Por mesa pides menos piezas y funciona bien si el menú es corto o si prefieres un solo elemento decorativo al centro. Si dudas, cuéntanos el número de invitados y de mesas y te orientamos.",
          "Piensa también en las restricciones de tus invitados. Si en el banquete habrá opciones vegetarianas, sin gluten o para niños, decide si van en el mismo menú o en una línea aparte, para que el diseño no se sature y cada invitado encuentre rápido lo suyo.",
        ],
      },
      {
        heading: "Qué texto poner y cómo revisarlo",
        body: [
          "El texto de un menú de boda lleva el título (por ejemplo los nombres de los novios o la fecha), los tiempos de la comida en orden y los platillos de cada uno. Antes de enviarlo, confirma cada nombre con tu banquetero: el texto que mandes es el que se imprime tal cual.",
          "Una estructura posible: entrada, sopa o crema, plato fuerte, postre y, si aplica, la bebida o el brindis. Entre más corto y claro el texto, más espacio queda para el diseño.",
          "Para revisar sin errores, pide a una segunda persona que lea el texto completo, sobre todo nombres propios, acentos y cantidades. Revisa también que el orden coincida con el que realmente se va a servir. En la prueba digital tienes oportunidad de pedir correcciones antes de que se imprima algo.",
        ],
      },
      {
        heading: "El proceso de diseño y aprobación",
        body: [
          "El proceso tiene tres pasos: nos mandas tus datos, te enviamos una propuesta de diseño como prueba digital, y cuando la apruebas pasa a producción. Puedes pedir ajustes antes de aprobar. Este paso existe para que ninguna errata llegue a papel.",
          "Es más fácil corregir el orden de los platillos o un color en esta etapa que después de que los menús ya están impresos.",
          "Una vez que apruebas el diseño final, se manda a producción. Si además estás pidiendo invitaciones u otra papelería para la misma boda, se puede coordinar todo bajo la misma línea de diseño para que se vea como un solo set, no piezas sueltas.",
        ],
      },
      {
        heading: "Cómo combinar el menú con el resto de tu papelería",
        body: [
          "Para que el menú se vea como parte del mismo evento, usa la misma línea de diseño que tus invitaciones: mismos colores, misma tipografía y mismos detalles. Así la mesa, el sobre y la bolsita de regalo se leen como un solo conjunto y no como piezas compradas por separado.",
          "Para sellar bolsitas o cerrar sobres con el mismo diseño, revisa los [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas), y para el detalle que se lleva cada invitado, los [dulceros para bodas](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower) o los [dulceros personalizados](/productos/dulceros-personalizados).",
          "También puedes alinear los detalles del evento con [tatuajes temporales para boda](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas) en la pista de baile. Para el resto de la mesa, mira los [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados). Cuando tengas el diseño del menú, pídenos que lo adaptemos al resto de piezas: reutilizar la misma línea evita rehacer decisiones de estilo desde cero.",
        ],
      },
      {
        heading: "Cuándo cotizar tu papelería con Yume",
        body: [
          "Cotiza en cuanto tengas fecha, lista aproximada de invitados y banquete cerrado, aunque falten ajustes menores. Escríbenos por WhatsApp con el tipo de evento, la fecha y las piezas que quieres, y te damos tiempos y precios reales. Producimos en Guadalajara y enviamos a todo México.",
          "Si dudas entre un diseño a medida y algo prediseñado, revisa [papelería personalizada frente a plantillas](/blog/papeleria-personalizada-vs-plantillas-genericas).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Con cuánta anticipación pido la papelería de mi boda?",
        a: "No hay un plazo único. Cuenta hacia atrás desde la fecha de tu boda, cierra primero el menú y cotiza por WhatsApp para conocer los tiempos y precios reales de cada pieza.",
      },
      {
        q: "¿Cuándo se envía el save the date?",
        a: "Según guías del sector, entre 10 y 12 meses antes de la boda, con los nombres, la fecha completa y, si aplica, la ciudad. Otras guías dan rangos distintos, así que tómalo como referencia.",
      },
      {
        q: "¿Qué datos necesito para cotizar un menú de boda?",
        a: "La cantidad de menús, el texto exacto (los platillos en el orden en que se sirven), la fecha de la boda y, si la tienes, una referencia de estilo. Si ya pides invitaciones u otra papelería, avísanos para alinear el diseño.",
      },
      {
        q: "¿Puedo ver el diseño antes de que se imprima?",
        a: "Sí. Te enviamos una propuesta como prueba digital y puedes pedir ajustes antes de aprobarla. Solo cuando apruebas el diseño final se manda a producción.",
      },
      {
        q: "¿Hago un menú por invitado o por mesa?",
        a: "Las dos opciones son comunes. Por invitado queda en cada lugar y permite incluir el nombre de cada persona; por mesa pides menos piezas. Dinos cuántos invitados y mesas tienes y te orientamos.",
      },
      {
        q: "¿Puedo combinar el menú con mis invitaciones?",
        a: "Sí. Si pides invitaciones u otra papelería para la misma boda, se puede coordinar todo bajo la misma línea de diseño para que se vea como un solo set.",
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: "Sí. Producimos en Guadalajara y enviamos a cualquier parte de México. El proceso de diseño y aprobación es el mismo sin importar dónde sea tu boda.",
      },
      {
        q: "¿Cuánto cuesta el menú de boda personalizado?",
        a: "Se cotiza caso por caso según la cantidad y el diseño. Escríbenos por WhatsApp con tu fecha y número de menús y te preparamos la cotización.",
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "dulceros-personalizados"],
    relatedBlogSlugs: ["como-pedir-invitaciones-personalizadas-para-eventos", "stickers-para-bodas-eventos-y-fiestas", "papeleria-personalizada-vs-plantillas-genericas", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "tatuajes-temporales-para-boda-eventos-y-fiestas", "detalles-de-mesa-boda-personalizados", "guia-wedding-planners-detalles-personalizados-guadalajara"],
    quoteMessage: "Hola, me interesa cotizar la papelería de mi boda (menú, invitaciones y stickers).",
  },
  {
    slug: "tarjetas-de-presentacion-consultorio",
    title: "Tarjetas de presentación para consultorio: cómo pedirlas",
    description:
      "Tarjetas de presentación para consultorio: qué datos necesitas, cómo verificar tu cédula, la prueba digital y cómo cotizarlas junto con tu recetario.",
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-11-10",
    intro:
      "Si ya pediste tu recetario médico personalizado, es común querer tarjetas de presentación para consultorio con el mismo diseño: es lo primero que el paciente se lleva de la consulta, junto con la receta. Esta guía te explica qué datos preparar, cómo verificar tu cédula, qué conviene poner en la tarjeta y cómo es el proceso para cotizar la tuya en Yume.",
    sections: [
      {
        heading: "Qué datos necesitas para cotizar tus tarjetas de presentación de consultorio",
        body: [
          "Para cotizar tus tarjetas de presentación de consultorio necesitamos tu nombre completo, especialidad, número de cédula profesional (y de especialidad, si aplica), los datos de contacto del consultorio y la cantidad de tarjetas. Son los mismos datos que lleva tu recetario, así que si ya lo pediste, casi todo está listo.",
          "Los datos de contacto son la dirección del consultorio, el teléfono y, si quieres, redes sociales, correo o sitio web. Si trabajas en más de un consultorio, dinos cuál debe aparecer en la tarjeta o si prefieres una tarjeta distinta por cada lugar.",
          "Si ya tienes tu membrete o logo de una pieza anterior (como el recetario), dínoslo al cotizar: podemos usar el mismo diseño en la tarjeta para que ambas piezas se vean consistentes, en vez de armar algo nuevo desde cero.",
        ],
      },
      {
        heading: "Cómo verificar tu cédula profesional antes de imprimir",
        body: [
          "Antes de imprimir, copia el número de cédula tal como aparece en tu cédula oficial, sin reescribirlo de memoria. La cédula la tramita la Dirección General de Profesiones de la SEP, y el número exacto es el que debe ir impreso. Si tienes cédula de especialidad, es un número distinto y conviene confirmarlo por separado.",
          "Si tramitaste tu cédula en línea, la SEP la entrega en formato digital por correo electrónico. Según el boletín de la SEP, las cédulas físicas mantienen su vigencia, así que cualquiera de las dos sirve para tomar el número exacto.",
          "Un solo dígito equivocado obliga a reimprimir todo el tiraje. Por eso, cuando te enviemos la prueba digital, revisa el número de cédula contra tu documento antes de aprobar. Para saber qué datos lleva una receta, consulta [los datos obligatorios de una receta médica en México](/blog/datos-obligatorios-receta-medica-mexico).",
        ],
      },
      {
        heading: "Qué poner en la tarjeta de presentación (y qué dejar fuera)",
        body: [
          "Una tarjeta de consultorio funciona mejor con pocos datos y legibles: tu nombre, especialidad, número de cédula, teléfono, dirección y un medio de contacto digital. Es una recomendación de diseño, no una regla: tu colegio, institución o estado pueden pedir otros datos, así que confírmalo con ellos si trabajas bajo alguna.",
          "Deja fuera lo que cambia seguido. Si tu horario, tu teléfono o tus tarifas se actualizan cada pocos meses, no los imprimas en toda una tanda de tarjetas: prefiere un dato estable, como tu correo o un código QR a tu página o tu agenda en línea.",
          "Si usas un QR, pruébalo con tu celular en la prueba digital antes de aprobar. Cuida también que el texto sea de un tamaño cómodo de leer: el paciente suele revisar la tarjeta días después, en casa, no en el consultorio.",
          "Si además quieres que tus pacientes te dejen reseñas, mira la [placa de reseñas para consultorios](/blog/placa-resenas-google-para-consultorios).",
        ],
      },
      {
        heading: "El proceso de diseño y aprobación de tu tarjeta",
        body: [
          "El proceso es: nos mandas tus datos, armamos una propuesta de diseño, te enviamos una prueba digital y solo mandamos a producción cuando la apruebas. Puedes pedir ajustes en la prueba, que es el momento más barato para corregir un error, como la cédula o el teléfono.",
          "Una vez que apruebas el diseño final, se manda a producción. El proceso es el mismo si pides la tarjeta sola o junto con tu recetario en la misma cotización. Producimos en Guadalajara y enviamos a cualquier parte de México; los tiempos y el costo de tu pedido te los confirmamos al cotizar.",
        ],
      },
      {
        heading: "Por qué pedir tus tarjetas junto con tu recetario",
        body: [
          "Pedirlas juntas te da un solo membrete para las dos piezas: misma tipografía, mismos colores y mismos datos. Tu consultorio se ve más consistente y no pagas ni coordinas dos diseños distintos. Es la misma lógica de imagen profesional que aplica al resto de tu papelería.",
          `Si ya tienes el membrete listo, el [recetario médico personalizado](/productos/recetario-medico-personalizado) de 100 hojas Media Carta cuesta $${recetarioPrice("sin-diseno")}. Si quieres que lo diseñemos contigo, cuesta $${recetarioPrice("con-diseno")}. Ese mismo diseño es la base para tu tarjeta, así no empiezas de cero con cada pieza.`,
          "Si todavía no tienes tu recetario personalizado, puedes cotizar ambos juntos desde cero y armamos un solo diseño de membrete que funcione para las dos piezas. Para entender qué cambia entre las dos opciones, lee [recetario con diseño vs. sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno). Si estás en Guadalajara, mira también los [recetarios médicos personalizados en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cómo cotizar tus tarjetas de presentación por WhatsApp",
        body: [
          "Escríbenos por WhatsApp con tus datos, la cantidad de tarjetas y, si lo tienes, tu logo o membrete. Las tarjetas de presentación se cotizan caso por caso, así que te respondemos con el precio de tu pedido en particular, no con una tarifa genérica.",
          "Para que la cotización salga rápida, ten a la mano lo que muestra esta tabla. Si aún no hay recetario, dinos y cotizamos ambas piezas juntas.",
        ],
        table: {
          headers: ["Dato", "Cómo tenerlo listo"],
          rows: [
            ["Nombre y especialidad", "Tal como quieres que aparezcan"],
            ["Cédula(s)", "Copiadas de tu documento oficial"],
            ["Contacto", "Teléfono, dirección, correo o redes"],
            ["Cantidad", "Cuántas tarjetas necesitas"],
            ["Diseño", "Logo o membrete, o el mismo de tu recetario"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "¿Qué datos necesito para cotizar mis tarjetas de presentación?",
        a: "Tu nombre completo, especialidad, número de cédula profesional (y de especialidad, si aplica), los datos de contacto del consultorio y la cantidad de tarjetas. Si ya tienes membrete o logo, mándalo para reutilizar el diseño.",
      },
      {
        q: "¿Puedo usar el mismo diseño de mi recetario?",
        a: "Sí. Si ya tienes tu membrete o logo de otra pieza, como el recetario, podemos usar el mismo diseño en la tarjeta para que ambas piezas se vean consistentes.",
      },
      {
        q: "¿Veo la tarjeta antes de que se imprima?",
        a: "Sí. Te mandamos una prueba digital y solo producimos cuando la apruebas. Revisa ahí tu número de cédula y tu teléfono, porque es más fácil corregirlos antes de imprimir.",
      },
      {
        q: "¿Cuánto cuestan las tarjetas de presentación?",
        a: "Se cotizan caso por caso según el diseño y la cantidad. Escríbenos por WhatsApp con tus datos y te preparamos la cotización de tu pedido.",
      },
      {
        q: "¿Cuánto cuesta el recetario que puedo pedir junto con la tarjeta?",
        a: `El recetario de 100 hojas Media Carta cuesta $${recetarioPrice("sin-diseno")} si ya tienes tu diseño y $${recetarioPrice("con-diseno")} si lo diseñamos contigo.`,
      },
      {
        q: "¿Qué hago si trabajo en más de un consultorio?",
        a: "Dinos al cotizar cuál consultorio debe aparecer en la tarjeta o si prefieres una tarjeta distinta por cada lugar.",
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: "Sí. Producimos en Guadalajara y enviamos a cualquier parte de México.",
      },
      {
        q: "¿Sirve mi cédula física o necesito la digital?",
        a: "Según la SEP, las cédulas físicas mantienen su vigencia, y quien prefiere la digital la puede solicitar en línea. Para la tarjeta solo necesitas copiar el número exacto de tu cédula.",
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-impreso-vs-digital", "recetario-medico-con-diseno-vs-sin-diseno", "datos-obligatorios-receta-medica-mexico", "yume-vs-imprentas-recetarios-medicos", "placa-resenas-google-para-consultorios"],
    sources: [
      {
        label: "SEP: Simplifica SEP el trámite de cédulas profesionales; cédulas físicas mantienen su vigencia (Boletín 142)",
        url: "https://www.gob.mx/sep/prensa/boletin-142-simplifica-sep-el-tramite-de-cedulas-profesionales-cedulas-fisicas-mantienen-su-vigencia-sep",
      },
    ],
    quoteMessage: "Hola, me interesa cotizar tarjetas de presentación para mi consultorio.",
  },
  {
    slug: "yume-vs-imprentas-recetarios-medicos",
    title: "Yume vs. otras imprentas de recetarios médicos: comparación real de precios",
    metaTitle: "Yume vs. otras imprentas de recetarios médicos",
    description: `Recetario médico personalizado de Yume vs. imprentas mexicanas: $${recetarioPrice("sin-diseno")} sin diseño, $${recetarioPrice("con-diseno")} con diseño, qué incluye y qué revisar al cotizar.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-10-26",
    intro:
      "Antes de cotizar tu recetario médico personalizado vale la pena saber qué incluye el precio que te dan, y no solo cuánto cuesta. En septiembre de 2026 revisamos los precios públicos de varias imprentas mexicanas de recetarios médicos y los comparamos contra los de Yume. Aquí encuentras los números, lo que incluye cada opción y una lista de qué revisar en cualquier cotización, para que elijas con calma y sin sorpresas.",
    sections: [
      {
        heading: "¿Cómo comparamos los recetarios de otras imprentas con el de Yume?",
        body: [
          "Comparamos lo mismo en todos los casos: el precio público de un recetario médico personalizado de 100 hojas Media Carta y si ese precio incluye el diseño del membrete. Así ves el costo del trabajo completo y no solo el de la impresión. Los datos vienen de los sitios de cada imprenta en septiembre de 2026.",
          "Todos los precios son los publicados directamente en el sitio de cada competidor a esa fecha; no son estimaciones. Pueden cambiar con el tiempo, así que antes de decidir confirma el precio vigente en el sitio de cada imprenta.",
          "Anotamos el diseño del membrete porque es la parte que más se pasa por alto. Un recetario con tu nombre, tu especialidad, tu cédula y la dirección de tu consultorio necesita un diseño antes de imprimirse, y alguien tiene que hacerlo: tú, un diseñador externo o la imprenta.",
        ],
      },
      {
        heading: "¿Cuánto cuestan los recetarios médicos en otras imprentas y en Yume?",
        body: [
          `Entre las imprentas mexicanas que revisamos, los precios públicos van de $300 a $900 MXN por partida, en papel Bond u Opalina. En Yume, el recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN con tu diseño listo o $${recetarioPrice("con-diseno")} MXN con el diseño del membrete incluido, en papel Bond 90 gr.`,
          "Las partidas que revisamos van de 100 hojas a un bloque completo, así que antes de comparar números conviene fijarse en cuántas hojas trae cada una. Ninguna de las opciones revisadas aclara o incluye el diseño del membrete como parte del precio; en algunos casos ni siquiera lo menciona.",
        ],
        table: {
          headers: ["Opción", "Precio", "Diseño del membrete"],
          rows: [
            ["Yume: sin diseño (100 hojas Media Carta)", `$${recetarioPrice("sin-diseno")} MXN`, "No incluido: llevas tu diseño listo"],
            ["Yume: con diseño (100 hojas Media Carta)", `$${recetarioPrice("con-diseno")} MXN`, "Incluido: lo armamos contigo"],
            ["Imprentas mexicanas revisadas (septiembre 2026)", "$300 a $900 MXN por partida", "No aclarado en el precio público"],
          ],
        },
      },
      {
        heading: "¿Qué incluye el recetario de Yume además del precio?",
        body: [
          "Incluye 100 hojas Media Carta (14 × 21.5 cm) en papel Bond 90 gr blanco, tu membrete con nombre, cédula, especialidad y dirección del consultorio, y una prueba digital que apruebas antes de producir. En la opción con diseño, armamos el membrete contigo desde cero.",
          "Producimos sobre pedido, así que tu recetario se hace con tus datos y no sale de un stock genérico. Puedes enviarnos tu diseño en formato editable o pedirnos que lo diseñemos contigo, y en ambos casos el paso de aprobación es el mismo.",
          "Si ya pediste o piensas pedir una tarjeta de presentación para tu consultorio, podemos usar el mismo membrete en las dos piezas. Lo explicamos en la guía de tarjetas de presentación para tu consultorio.",
        ],
      },
      {
        heading: "¿Cuándo conviene la opción sin diseño y cuándo la opción con diseño?",
        body: [
          "Elige sin diseño si ya tienes tu membrete en un archivo editable con logo, datos y distribución. Elige con diseño si es tu primer recetario personalizado, el que usas se ve anticuado o no tienes el archivo a la mano. Puedes cambiar de opción por WhatsApp antes de aprobar la prueba digital.",
          "Con diseño, nos das tus datos (nombre, cédula profesional, especialidad y dirección del consultorio), armamos una propuesta visual y la ajustamos contigo hasta que quede como quieres, antes de imprimir.",
          "Sin diseño es la ruta más directa cuando el trabajo de diseño ya está hecho, por ejemplo con un diseñador o con una imprenta anterior. Tienes el detalle completo de ambas opciones en la guía de recetario con diseño vs. sin diseño.",
        ],
      },
      {
        heading: "¿Qué debes revisar en cualquier cotización de recetarios médicos?",
        body: [
          "Revisa cinco cosas: cuántas hojas trae la partida, el tamaño, el papel, si el diseño del membrete va incluido y si recibes una prueba digital antes de imprimir. Con esos datos comparas cotizaciones equivalentes, aunque el precio final cambie de una imprenta a otra.",
          "Pide ver siempre una prueba antes de producir. Los errores más comunes están en la cédula profesional y en el teléfono, y descubrirlos con las 100 hojas ya impresas obliga a repetir el trabajo. En la prueba, compara cada dato contra tu cédula y tus datos reales.",
          "Sobre el contenido de la receta, la NOM-004-SSA3-2012 pide que las notas del expediente clínico lleven fecha, hora y nombre completo de quien las elabora, con letra legible, y no define un formato específico de receta. Es información general: tu colegio, tu estado o la institución donde trabajas pueden pedir algo más, así que confírmalo antes de imprimir.",
          "Para ver qué datos van preimpresos en el membrete y cuáles se llenan por paciente, lee la guía sobre el formato de receta médica en México.",
        ],
      },
      {
        heading: "¿Cuánto tarda y cuánto cuesta el envío de un recetario?",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. El envío a todo México cuesta $${NATIONAL_SHIPPING_PRICE} MXN.`,
          `Las compras de $${FREE_SHIPPING_THRESHOLD} MXN o más tienen envío y recolección gratis. Si prefieres recoger, tienes ${CASABLANCA_BRANCHES.length} sucursales Casa Blanca en la zona metropolitana de Guadalajara. Esos plazos cuentan solo días hábiles.`,
          "Producimos en Guadalajara y enviamos a cualquier parte de México. Como la aprobación del diseño se hace a distancia, el proceso es el mismo si tu consultorio está en Zapopan, Monterrey o en cualquier otra ciudad.",
        ],
      },
      {
        heading: "¿Qué significa esta comparación para ti?",
        body: [
          "Lo que cambia entre cotizaciones no es solo el precio de impresión, sino quién resuelve el membrete. En las imprentas que revisamos, el diseño no aparece en el precio público; en Yume, la opción de $" + recetarioPrice("con-diseno") + " MXN lo incluye y se aprueba contigo antes de imprimir.",
          "No encontramos ninguna imprenta que anunciara \"diseñamos tu membrete contigo\" dentro del costo, que es justo lo que cubre la opción con diseño de Yume. Si ya tienes tu membrete resuelto, la opción sin diseño te lleva directo a producción.",
          "Si no lo tienes, la opción con diseño te ahorra resolverlo por tu cuenta o contratar a alguien más antes de poder imprimir. Escríbenos por WhatsApp con tus datos y te ayudamos a elegir la opción que te conviene.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta el recetario médico personalizado de Yume?",
        a: `El recetario de 100 hojas Media Carta cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo.`,
      },
      {
        q: "¿Qué diferencia hay entre con diseño y sin diseño?",
        a: "Con diseño incluye que armemos tu membrete contigo desde cero. Sin diseño es para cuando ya tienes el membrete en un archivo editable y solo necesitas que lo imprimamos.",
      },
      {
        q: "¿Qué tamaño y qué papel tiene el recetario?",
        a: "Son 100 hojas tamaño Media Carta (14 × 21.5 cm), en papel Bond 90 gr blanco.",
      },
      {
        q: "¿Veo el diseño antes de que se imprima?",
        a: "Sí. Te enviamos una prueba digital y solo mandamos a producción cuando la apruebas. Revisa ahí tu cédula y tu teléfono.",
      },
      {
        q: "¿Cuánto tarda mi pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, el envío a domicilio toma ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles y la recolección en Casa Blanca ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí. Producimos en Guadalajara y enviamos a todo México por $${NATIONAL_SHIPPING_PRICE} MXN, gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
      },
      {
        q: "¿La NOM-004 define un formato de receta?",
        a: "No. La NOM-004-SSA3-2012 no establece un formato específico de receta. Pide que las notas del expediente clínico lleven fecha, hora y nombre completo de quien las elabora, con letra legible. Confirma con tu colegio o institución si te piden algo más.",
      },
      {
        q: "¿Los precios de las otras imprentas siguen vigentes?",
        a: "Son los precios públicos que revisamos en septiembre de 2026 y pueden cambiar. Confirma el precio actual en el sitio de cada imprenta antes de decidir.",
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-impreso-vs-digital", "recetario-medico-con-diseno-vs-sin-diseno", "datos-obligatorios-receta-medica-mexico", "tarjetas-de-presentacion-consultorio"],
    sources: [
      {
        label: "NOM-004-SSA3-2012, Diario Oficial de la Federación",
        url: "https://dof.gob.mx/nota_detalle_popup.php?codigo=5272787",
      },
    ],
  },
  {
    slug: "como-conseguir-mas-resenas-de-google-nfc-qr",
    title: "Placa de reseñas de Google con NFC: qué es y cuánto cuesta",
    metaTitle: "Placa de reseñas de Google con NFC: qué es y cuánto cuesta",
    description:
      "Qué es una placa de reseñas de Google con NFC y QR, cómo funciona, qué incluye su precio y qué reglas de Google debes respetar al pedir reseñas.",
    category: "Guías",
    publishedAt: "2026-09-15",
    modifiedAt: "2026-11-18",
    intro:
      "Pedir una reseña de Google casi siempre es incómodo: le dictas a tu cliente el nombre del negocio, él lo busca, filtra entre varios resultados parecidos y a veces se rinde antes de encontrar el correcto. Una placa de reseñas de Google con NFC y código QR resuelve justo ese paso: lleva directo a la ficha correcta, sin que el cliente tenga que buscar nada. Aquí tienes qué es, cómo funciona, qué incluye su precio y el método completo: cuándo pedir la reseña, qué decir, dónde colocar la placa, qué reglas de Google respetar y cómo responder cuando lleguen las opiniones.",
    sections: [
      {
        heading: "Qué es una placa de reseñas de Google con NFC",
        body: [
          "Una placa de reseñas de Google es una pieza física con un chip NFC y un código QR, ambos ligados al enlace de reseñas de tu negocio. El cliente acerca su teléfono o escanea el código y llega directo a la pantalla para escribir su opinión en tu ficha de Google.",
          "Según quién la venda, la encontrarás como placa NFC, tarjeta de reseñas, soporte NFC o «google review stand» cuando va sobre una base. En Yume tenemos dos formatos: la [placa de reseñas NFC](/productos/placa-resena-google-nfc), que se pega en un punto fijo, y el [stand de reseñas](/productos/stand-resena-google-nfc), que se coloca de pie.",
          "Lo que no hace: no publica reseñas por sí sola ni garantiza una calificación. La reseña siempre la escribe tu cliente, con su cuenta de Google, y lo que diga depende de su experiencia contigo.",
        ],
      },
      {
        heading: "Cómo funciona una placa de reseñas, paso a paso",
        body: [
          "El cliente acerca su teléfono a la placa, o escanea el código QR con la cámara, y se abre la pantalla de reseña de tu ficha de Google. Ahí inicia sesión con su cuenta de Google, escribe su opinión y la publica, sin que tú le dictes nada.",
          "Visto desde tu lado son tres momentos. Primero, tú mencionas la reseña al terminar la atención. Segundo, el cliente toca o escanea la placa. Tercero, escribe lo que piensa y tú respondes cuando llegue.",
          "La placa de Yume y el stand se entregan ya programados con el enlace de reseñas de tu negocio, y el QR de respaldo ya va impreso, así que no tienes que configurar nada para empezar.",
        ],
      },
      {
        heading: "Cómo conseguir más reseñas de Google: el método en tres pasos",
        body: [
          "Para conseguir más reseñas de Google, pídela al terminar la atención, cuando la experiencia sigue fresca, dale un acceso de un solo paso a tu ficha y responde cada reseña que llegue. Una placa con NFC y código QR resuelve el segundo punto: lleva al cliente directo a tu ficha, sin buscar.",
          "El primer paso es el momento. El segundo es quitar fricción: que el cliente no tenga que escribir el nombre de tu negocio ni elegir entre resultados parecidos. El tercero es la constancia: responder lo que llega y volver a pedir con cada cliente nuevo.",
          "Una placa no garantiza una cantidad de reseñas ni una calificación determinada: solo facilita el camino. Si aún no tienes tu ficha lista, empieza por la guía de [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas).",
        ],
      },
      {
        heading: "Por qué el momento importa más que el mensaje",
        body: [
          "El mejor momento para pedir una reseña es cuando el cliente acaba de recibir tu servicio: al pagar, al recoger su pedido o al salir del consultorio. Si en ese instante tiene que buscar tu negocio a mano, muchos lo dejan para después y ya no lo hacen.",
          "Una placa NFC y QR quita esa fricción: el cliente toca su teléfono o escanea el código y llega directo a la pantalla de «dejar una reseña» de tu ficha de Google.",
          "Un dato práctico: según la ayuda de Google Business Profile, los clientes deben iniciar sesión en una cuenta de Google para dejar una reseña. Si alguien no puede entrar en ese momento, no insistas: invítalo a hacerlo después, con calma.",
        ],
      },
      {
        heading: "NFC y QR juntos, no uno u otro",
        body: [
          "El NFC funciona al acercar el teléfono a la placa, sin abrir ninguna app, siempre que el teléfono tenga NFC y lo tenga activado. El código QR es el respaldo: sirve con la cámara cuando el NFC no está disponible. Tener los dos en una misma placa cubre a más clientes.",
          "Por eso el QR visible es obligatorio y el NFC es un complemento: hay teléfonos sin NFC o con el NFC apagado, y personas que prefieren apuntar la cámara. Google mismo menciona el enlace y el código QR como formas de recordar a tus clientes que pueden dejar una reseña.",
          "Para ver la comparación a detalle, revisa la guía de [placa NFC contra QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) y la de [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
        ],
      },
      {
        heading: "Dónde colocar la placa para que realmente se use",
        body: [
          "Colócala donde el cliente ya está frente a ti cuando decide si quedó satisfecho: junto a la caja, en el mostrador de recepción, en la mesa al llegar la cuenta o en el escritorio del consultorio. Debe quedar a la vista, a la altura de la mano y sin estorbar el pago.",
          "Piensa en el recorrido de tu cliente: ¿en qué punto ya recibió lo que vino a buscar y todavía no se ha ido? Ahí va la placa. Si la dejas en un rincón, casi nadie la tocará.",
          "La placa lleva adhesivo y se pega en puntos fijos como el mostrador, la caja o una pared. El stand se coloca de pie, sin pegar. Más ejemplos en la guía de [dónde poner la placa](/blog/donde-poner-placa-resenas-google).",
        ],
      },
      {
        heading: "Qué decir al pedir la reseña",
        body: [
          "Pide la reseña con una frase corta y en persona, al terminar la atención: «Si quieres contarnos cómo te fue, nos ayudas mucho con una reseña honesta; solo toca tu teléfono aquí». Pide una opinión honesta, sin sugerir calificación ni ofrecer algo a cambio.",
          "La placa no sustituye tu voz: quien ve el letrero sin que nadie se lo mencione puede pasar de largo. Basta con mencionarlo una vez y señalar dónde está la placa, de modo que el cliente sienta que puede decir que no sin presión.",
        ],
      },
      {
        heading: "Qué no hacer: las reglas de Google sobre pedir reseñas",
        body: [
          "No ofrezcas descuentos ni productos gratis a cambio de una reseña: según la ayuda de Google Business Profile, ofrecer algo así está estrictamente prohibido y cuenta como interacción falsa. Pide a todos tus clientes reales, no solo a quienes crees que estarán contentos, y acepta lo que escriban.",
          "Por eso la placa no debe ir acompañada de frases como «déjanos 5 estrellas y te damos un descuento». Google también prohíbe pagar por cambiar o quitar reseñas negativas.",
          "La política de contenido de Google desaconseja pedir reseñas positivas solo a ciertos clientes o impedir las negativas, y señala que una mezcla de comentarios positivos y negativos resulta más creíble. Para más detalle, revisa las [reglas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas).",
        ],
      },
      {
        heading: "Cómo responder las reseñas que lleguen",
        body: [
          "Responde las reseñas que lleguen, las buenas y las malas. Google recomienda responderlas para mostrar que la opinión del cliente importa, con un tono amable y profesional y respuestas breves. Si la reseña es negativa, discúlpate cuando haga falta, responde pronto y no compartas datos privados de quien la escribió.",
          "Una respuesta corta basta: agradece, menciona algo concreto de lo que el cliente contó y, si hubo un problema, di qué harás al respecto. Evita discutir o atacar a la persona: tu respuesta también la leerán otros clientes.",
        ],
      },
      {
        heading: "Placa o stand: cuál te conviene",
        body: [
          "Elige la placa si tienes un punto fijo donde pegarla, como el mostrador, la caja o una pared. Elige el stand si prefieres colocarla de pie sobre un escritorio o una mesa, sin adhesivo permanente, o si cambias de lugar con frecuencia.",
          "Si dudas, escríbenos por WhatsApp, cuéntanos cómo es tu local y te ayudamos a elegir. Para ver cómo se usa paso a paso, revisa la guía de [cómo usar la placa](/blog/como-usar-placa-resenas-google-yume).",
          "Si buscabas un «google review stand», es este formato: la misma idea de la placa, pero de pie sobre una base.",
        ],
      },
      {
        heading: "Para qué negocios sirve una placa de reseñas",
        body: [
          "Una placa de reseñas sirve a cualquier negocio local cuyos clientes pasen por un punto de atención: restaurantes, consultorios, salones, barberías y proveedores de eventos. Lo importante es que el cliente real tenga la placa a la vista justo al terminar su experiencia, no el giro del negocio.",
          "Tenemos guías por giro: [placa para restaurantes](/blog/placa-resenas-google-para-restaurantes), [placa para consultorios](/blog/placa-resenas-google-para-consultorios), [salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias) y [planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos).",
        ],
      },
      {
        heading: "Cuánto cuesta una placa de reseñas de Google y qué incluye",
        body: [
          "Yume vende la placa y el stand con pago único, sin suscripción ni app, desde una pieza, en blanco o negro. El precio vigente aparece siempre en la ficha de cada producto, con la opción de agregar tu logo. Ya llegan programadas con el enlace de reseñas de tu negocio.",
          "Si comparas con otras opciones del mercado, no mires solo el precio. Revisa si lleva NFC y código QR de respaldo, si cobra una mensualidad por redirigir el enlace y quién la deja lista. Para ver la diferencia, lee [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion).",
          "Y recuerda que ninguna placa garantiza reseñas: lo que cambia es qué tan fácil se lo pones a tu cliente.",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["placas-resenas-google-pago-unico-vs-suscripcion", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-usar-placa-resenas-google-yume", "como-configurar-perfil-de-google-y-pedir-resenas", "placa-nfc-funciona-iphone-android", "donde-poner-placa-resenas-google", "que-si-y-que-no-pedir-resenas-google-politicas", "placa-resenas-google-para-consultorios", "placa-resenas-google-para-restaurantes", "placa-resenas-google-para-salones-esteticas-y-barberias", "placa-resenas-google-para-planners-y-eventos", "como-hacer-una-encuesta-de-satisfaccion-del-cliente"],
    faq: [
      {
        q: "¿Qué es una placa de reseñas de Google?",
        a: "Es una pieza física con un chip NFC y un código QR ligados al enlace de reseñas de tu negocio. El cliente toca o escanea con su teléfono y llega directo a la pantalla para dejar su reseña en tu ficha de Google.",
      },
      {
        q: "¿Cuánto cuesta una placa de reseñas de Google?",
        a: "El precio vigente de la placa y del stand de Yume aparece en la página de cada producto. Se eligen en blanco o negro, con opción de agregar tu logo, y son de pago único, sin suscripción.",
      },
      {
        q: "¿Qué es un google review stand?",
        a: "Es la versión de la placa que se coloca de pie sobre un escritorio o una mesa, sin adhesivo. En Yume es el stand de reseñas de Google con NFC y QR.",
      },
      {
        q: "¿Una placa NFC y QR garantiza más reseñas?",
        a: "No. La placa solo quita fricción: lleva al cliente directo a tu ficha. Que deje la reseña, y qué escriba, depende de su experiencia contigo y de que se lo pidas en el momento adecuado.",
      },
      {
        q: "¿Mis clientes necesitan cuenta de Google para dejar una reseña?",
        a: "Sí. Según la ayuda de Google Business Profile, los clientes deben iniciar sesión en una cuenta de Google para dejar una reseña.",
      },
      {
        q: "¿Puedo dar un descuento a cambio de una reseña?",
        a: "No. Google indica que ofrecer productos o servicios gratis o con descuento a cambio de reseñas está estrictamente prohibido y se considera interacción falsa.",
      },
      {
        q: "¿Puedo pedir reseñas solo a los clientes contentos?",
        a: "No conviene. La política de contenido de Google desaconseja pedir reseñas positivas solo a ciertos clientes o impedir las negativas. Invita a todos tus clientes reales y deja que cada uno diga lo que piensa.",
      },
      {
        q: "¿Funciona en todos los celulares?",
        a: "El NFC requiere que el teléfono lo tenga y lo tenga activado. Si no, el código QR de respaldo, que va siempre visible en la placa, funciona con la cámara.",
      },
      {
        q: "¿Debo responder las reseñas?",
        a: "Sí. Google recomienda responderlas para mostrar que la opinión del cliente importa: con tono amable y profesional, respuestas breves y, en las negativas, disculpas si hacen falta, sin compartir información privada del cliente.",
      },
      {
        q: "¿Qué es mejor, la placa o el stand?",
        a: "La placa se pega en un punto fijo, como mostrador, caja o pared. El stand se coloca de pie sobre un escritorio o mesa sin adhesivo, útil si cambias de lugar con frecuencia.",
      },
      {
        q: "¿Necesito una app o una suscripción?",
        a: "No. La placa y el stand de Yume son de pago único, sin suscripción ni app, y se entregan programados con el enlace de reseñas de tu negocio.",
      },
      {
        q: "¿Cómo pido reseñas con un enlace o código QR?",
        a: "Google menciona en su ayuda que puedes recordar a tus clientes que pueden dejar reseñas compartiendo un enlace de Google o un código QR de tu ficha. La placa NFC y QR de Yume reúne ambos accesos en una sola pieza.",
      },
    ],
    sources: [
      {
        label: "Ayuda de Google Business Profile: Leer y responder reseñas, y pedir reseñas a clientes",
        url: "https://support.google.com/business/answer/3474122?hl=es",
      },
      {
        label: "Ayuda de Google: Política de contenido generado por usuarios, reseñas",
        url: "https://support.google.com/contributionpolicy/answer/7400114?hl=es",
      },
    ],
  },
  {
    slug: "placa-nfc-vs-codigo-qr-impreso-resenas",
    title: "Placa NFC vs. código QR impreso para reseñas de Google",
    metaTitle: "Placa NFC vs. QR impreso para reseñas de Google",
    description:
      "Placa NFC vs. código QR impreso para reseñas de Google: diferencias, costo, cuándo usar cada uno y por qué conviene una pieza con ambos.",
    category: "Guías",
    publishedAt: "2026-09-15",
    modifiedAt: "2026-11-28",
    intro:
      "¿Basta con un código QR impreso en el mostrador o conviene una placa con NFC? Aquí comparamos placa NFC vs. código QR impreso para pedir reseñas de Google: cómo se usa cada uno, cuál elegir, qué cambia en costo y configuración y qué reglas debes respetar.",
    sections: [
      {
        heading: "Placa NFC vs. código QR: la diferencia en la práctica",
        body: [
          "La diferencia principal es cómo llega el cliente a la reseña. Con el QR abre la cámara y escanea. Con el NFC acerca el teléfono a la placa y toca. Los dos llevan a la misma página, así que cambian la comodidad y los requisitos del teléfono.",
          "Un QR impreso necesita que el teléfono tenga cámara. Para que se lea bien, debe ser lo bastante grande y tener espacio libre alrededor. El NFC permite un solo toque, sin apuntar ni enfocar, pero depende de que el cliente lo tenga activado, y la ubicación y el material de la superficie pueden afectar la lectura.",
          "Estos puntos sobre lectura vienen de una guía de tarjetas de reseña de un proveedor, no de una prueba independiente. Por eso no damos porcentajes.",
        ],
        table: {
          headers: ["Aspecto", "Código QR", "NFC"],
          rows: [
            ["Cómo se usa", "Abre la cámara y escanea", "Acerca el teléfono y toca"],
            ["Qué necesita el teléfono", "Una cámara", "NFC activado"],
            ["Qué cuidar", "Tamaño suficiente y espacio libre alrededor", "La ubicación y la superficie, que pueden afectar la lectura"],
          ],
        },
      },
      {
        heading: "Cuándo conviene el QR y cuándo el NFC",
        body: [
          "El código QR conviene cuando quieres que cualquier teléfono con cámara pueda usarlo, incluso desde material impreso. El NFC conviene cuando buscas un toque rápido y tus clientes lo tienen activado. Como eso no pasa en todos los teléfonos, lo más seguro es ofrecer las dos opciones juntas.",
          "Piensa en el lugar donde va la pieza y en quién la va a usar. En una recepción o un mostrador, el cliente está cerca de ella. En la mesa de un evento hay invitados con teléfonos distintos, así que un QR visible sirve de respaldo si el toque no funciona.",
          "Si te preocupa qué equipos leen la placa, revisa la guía de [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
        ],
      },
      {
        heading: "Por qué la mejor opción es una placa con NFC y QR",
        body: [
          "La opción más segura es una sola pieza que tenga NFC y QR. Quien tiene el NFC activado acerca su teléfono y toca; quien lo tiene apagado, o un equipo donde la detección falla, abre la cámara y escanea. Así no dependes de un solo método para pedir la reseña.",
          "Nuestra [placa de reseñas NFC](/productos/placa-resena-google-nfc) reúne las dos formas de uso en el mismo objeto, y el [stand de reseñas NFC](/productos/stand-resena-google-nfc) lo hace en versión de pie.",
          "Antes de usar cualquiera en tu negocio o en un evento, pruébala con dos o tres teléfonos distintos, el tuyo y el de alguien más. También puedes ver cómo [usar la placa de reseñas](/blog/como-usar-placa-resenas-google-yume) frente al cliente.",
        ],
      },
      {
        heading: "Placa, stand o QR en hoja: cómo elegir",
        body: [
          "Elige la placa si quieres fijar la pieza con su adhesivo, el stand si prefieres tenerla de pie sin pegar nada y una hoja con QR si solo buscas una opción gratuita que tú preparas. La placa y el stand combinan NFC con QR; la hoja ofrece únicamente escaneo.",
          "Si quieres que la pieza lleve tu marca, revisa la opción de [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo). Si estás valorando otro formato, compara con la [tarjeta NFC para reseñas](/blog/tarjeta-nfc-resenas-google-que-elegir).",
        ],
        table: {
          headers: ["Aspecto", "QR en hoja", "Placa", "Stand"],
          rows: [
            ["Formas de uso", "Escaneo", "Toque NFC o escaneo", "Toque NFC o escaneo"],
            ["Cómo se coloca", "Tú decides cómo ponerla", "Con adhesivo", "De pie, sin pegar"],
            ["Enlace de reseñas", "Tú lo generas", "Llega programado", "Llega programado"],
            ["Pago", "Imprimirla es gratis", "Pago único", "Pago único"],
          ],
        },
      },
      {
        heading: "Qué cambia en costo y configuración",
        body: [
          "En costo, imprimir un QR en una hoja es gratis, pero tú generas el enlace y lo imprimes. En configuración, nuestra placa y nuestro stand llegan programados con el enlace de reseñas de tu negocio y con el QR de respaldo impreso, así que ese paso ya viene resuelto.",
          "Si comparas con placas que cobran mensualidad, mira el análisis de [pago único vs. suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion). Si todavía no tienes listo tu negocio en Google, revisa cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas).",
        ],
      },
      {
        heading: "Imagen y diseño: que la pieza se vea parte de tu marca o evento",
        body: [
          "Una placa o un stand puede verse como parte de tu marca o de tu evento, algo distinto a una hoja suelta con un QR. Nuestras dos piezas se ofrecen en blanco o negro, para combinar con el espacio donde las coloques, ya sea una recepción, un mostrador o una mesa.",
          "Si organizas eventos, la pieza también puede sumarse a la mesa de bienvenida o al módulo de atención a invitados. Para elegir el lugar, revisa [dónde poner la placa](/blog/donde-poner-placa-resenas-google).",
        ],
      },
      {
        heading: "Reglas de Google que aplican igual al QR y al NFC",
        body: [
          "Google permite pedir reseñas genuinas, y sus límites son los mismos para una placa NFC y para un código QR: nada de incentivos a cambio, nada de pedir solo opiniones positivas y nada de desalentar las negativas. El medio que uses no cambia la política.",
          "Según la política de contenido de Google Maps, no se debe ofrecer pago, descuentos, bienes o servicios gratis a cambio de una reseña. Por eso la placa no debe decir cosas como 'deja 5 estrellas y te regalamos algo'.",
          "La política también indica no pedir contenido específico ni presionar al personal para que deje calificaciones en el local. Aquí tienes con más detalle las [reglas para pedir reseñas](/blog/que-si-y-que-no-pedir-resenas-google-politicas).",
        ],
      },
      {
        heading: "Qué esperar: una facilidad, no una garantía de más reseñas",
        body: [
          "Ni la placa NFC ni el código QR aseguran más reseñas por sí solos, y no hay una cifra confiable que lo respalde. Una pieza bien ubicada y una petición amable pueden ayudar. Tómalas como una forma de facilitar el paso, nunca como un resultado garantizado.",
          "Lo que sí puedes controlar es que la pieza esté a la vista y que la petición sea honesta. Para más ideas, revisa cómo [conseguir más reseñas de Google](/blog/como-conseguir-mas-resenas-de-google-nfc-qr).",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["tarjeta-nfc-resenas-google-que-elegir", "placa-nfc-personalizada-con-logo", "placas-resenas-google-pago-unico-vs-suscripcion", "placa-nfc-funciona-iphone-android", "donde-poner-placa-resenas-google", "que-si-y-que-no-pedir-resenas-google-politicas", "como-conseguir-mas-resenas-de-google-nfc-qr", "como-usar-placa-resenas-google-yume", "como-configurar-perfil-de-google-y-pedir-resenas", "placa-resenas-google-para-consultorios", "placa-resenas-google-para-restaurantes", "placa-resenas-google-para-salones-esteticas-y-barberias", "placa-resenas-google-para-planners-y-eventos", "como-hacer-una-encuesta-de-satisfaccion-del-cliente"],
    faq: [
      {
        q: "¿Hay que instalar una app o pagar suscripción?",
        a: "No. La placa y el stand de Yume funcionan sin app y sin suscripción.",
      },
      {
        q: "¿Puedo comprar una sola placa o un solo stand?",
        a: "Sí. Ambos se venden desde una pieza.",
      },
      {
        q: "¿Todos los teléfonos leen la placa por NFC?",
        a: "No damos una lista exacta de compatibilidad, porque depende del modelo y de los ajustes de cada teléfono.",
      },
      {
        q: "¿Qué texto conviene poner en la placa?",
        a: "Uno neutral, por ejemplo 'Cuéntanos tu experiencia', que invita sin dictar qué escribir.",
      },
      {
        q: "¿Puedo ofrecer algo para que un cliente quite una reseña negativa?",
        a: "No. La política de Google tampoco permite incentivar que alguien modifique o quite una reseña negativa.",
      },
    ],
    sources: [
      {
        label: "Política de contenido de Google Maps: reseñas",
        url: "https://support.google.com/contributionpolicy/answer/7400114",
      },
    ],
  },
  {
    slug: "como-usar-placa-resenas-google-yume",
    title: "Cómo usar tu placa de reseñas de Google Yume",
    description:
      "Cómo usar tu placa de reseñas de Google: qué enlace mandarnos, cómo probar el NFC y QR al recibirla y dónde colocarla para que dejen su reseña.",
    category: "Guías",
    publishedAt: "2026-09-15",
    modifiedAt: "2026-11-11",
    intro:
      "A diferencia de otras placas NFC que venden «en blanco» y te piden programarlas tú mismo con una app, en Yume el NFC y el QR ya vienen configurados con el enlace de tu negocio desde que la producimos: la sacas de la caja y ya está lista para que tus clientes la usen. Esta guía te explica, paso a paso, qué nos mandas, cómo la pruebas, dónde la pones y qué hacer si algo cambia en tu negocio.",
    sections: [
      {
        heading: "Qué necesitamos de ti antes de producir tu placa de reseñas de Google",
        body: [
          "Solo necesitamos el enlace de tu reseña de Google o, si no lo tienes a la mano, el nombre exacto de tu negocio tal como aparece en Google. Te lo pedimos por WhatsApp después de tu compra, y con eso programamos el NFC y generamos el código QR antes de producir tu placa.",
          "Mientras más preciso sea el dato, mejor: si tu negocio comparte nombre con otros, mándanos el enlace directo o la dirección de tu ficha para que la placa lleve a la correcta. Para eso existe este paso: tus clientes no tendrán que buscarte entre resultados parecidos.",
          "No tienes que descargar ninguna app, crear una cuenta con nosotros ni pagar una suscripción. Es un pago único y la placa no depende de ningún servicio mensual para funcionar.",
        ],
      },
      {
        heading: "Qué incluye y qué medidas tiene cada versión",
        body: [
          "Hay dos versiones con la misma configuración: la Placa, de 12 × 12 cm y 0.2 cm de grosor, con adhesivo para pegarla, y el Stand, de 12.75 cm de alto y 7.6 cm de ancho, con base de 5 cm de profundidad. Ambas vienen en blanco o negro y llevan NFC y código QR.",
          "Elige la Placa si tienes un punto fijo donde pegarla, como la pared junto a la caja o el frente del mostrador. Elige el Stand si la vas a cambiar de lugar o prefieres no usar adhesivo, porque se apoya sobre cualquier superficie plana. Las dos se producen sobre pedido.",
          "Puedes ver los detalles de la [Placa de reseñas de Google](/productos/placa-resena-google-nfc) y del [Stand de reseñas de Google](/productos/stand-resena-google-nfc) en sus páginas de producto.",
        ],
        table: {
          headers: ["", "Placa", "Stand"],
          rows: [
            ["Medidas", "12 × 12 cm, 0.2 cm de grosor", "12.75 cm de alto, 7.6 cm de ancho, base de 5 cm"],
            ["Cómo se coloca", "Con adhesivo incluido", "De pie, sin pegamento ni cinta"],
            ["Colores", "Blanco o negro", "Blanco o negro"],
            ["Tecnología", "NFC + código QR", "NFC + código QR"],
          ],
        },
      },
      {
        heading: "El día que la recibes: cómo probar tu placa",
        body: [
          "La placa llega funcionando: no hay nada que instalar ni escanear para activarla. Antes de dejarla a la vista, acerca tu propio teléfono a la placa y, después, escanea el QR con la cámara. Ambos deben llevarte directo a la pantalla para dejar una reseña de tu negocio.",
          "Si usas la versión sin base, pégala con el adhesivo que ya trae en la parte trasera, en una superficie limpia y seca. Si usas el Stand, solo colócalo en su lugar.",
          "Haz la prueba con tu teléfono y, si puedes, con el de alguien más, por ejemplo un Android y un iPhone. Así confirmas que el recorrido funciona igual para quien no tiene tu configuración. Si algo no te lleva a donde esperabas, escríbenos por WhatsApp con una captura y lo revisamos.",
        ],
      },
      {
        heading: "Cómo lo usa tu cliente para dejar su reseña",
        body: [
          "Tu cliente tiene dos caminos y ambos terminan en el mismo lugar: acerca su teléfono a la placa (NFC) o escanea el código QR con la cámara. No instala nada y no necesita crear cuenta con nosotros. Solo llega a la pantalla para dejar su reseña de tu negocio.",
          "El QR existe como respaldo: sirve cuando el teléfono tiene el NFC desactivado o cuando la persona prefiere usar la cámara. Por eso conviene que el código quede visible y sin tapar, aunque el NFC sea la vía más rápida. Si quieres comparar ambas opciones, revisa [placa NFC vs QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas).",
          "Un buen momento para mencionarla es cuando tu cliente ya está contento: al pagar, al recoger su pedido o al terminar la consulta. Una frase breve basta: «Si hoy quedaste a gusto, puedes dejarnos tu reseña tocando aquí con tu teléfono».",
        ],
      },
      {
        heading: "Dónde colocar tu placa para que se use",
        body: [
          "Colócala donde tu cliente ya esté frente a ti en el momento de decidir si quedó satisfecho: junto a la caja, en el mostrador de recepción, en la mesa al llegar la cuenta o en el escritorio al terminar una consulta. Evita esquinas o paredes alejadas, donde nadie se detiene.",
          "Cuida que el frente de la placa no quede detrás de objetos, tarjeteros o cables, porque el NFC se lee acercando el teléfono y el QR necesita verse completo. Revisa de vez en cuando que siga limpia y a la vista.",
          "Tenemos guías de ubicación para [consultorios](/blog/placa-resenas-google-para-consultorios), [restaurantes](/blog/placa-resenas-google-para-restaurantes), [salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias) y [eventos](/blog/placa-resenas-google-para-planners-y-eventos).",
        ],
      },
      {
        heading: "Si tu negocio cambia de nombre o de ficha de Google",
        body: [
          "Escríbenos por WhatsApp y lo revisamos contigo: dependiendo del caso, puede resolverse reprogramando la misma placa o puede requerir una nueva. Cuéntanos qué cambió y cuál es el enlace nuevo, para darte una respuesta concreta. Si la placa lleva a una ficha equivocada, avísanos antes de dejarla en uso.",
        ],
      },
      {
        heading: "Después de colocarla: cómo conseguir más reseñas",
        body: [
          "Colocar la placa es el primer paso; lo que sigue es acostumbrarte a mencionarla cuando tu cliente queda contento. Si tu ficha de negocio aún no está lista, revisa cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) y pedir reseñas. Para ideas de cuándo y cómo pedirlas, lee cómo [conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr) con NFC y QR.",
          "Si dudas entre un modelo de pago único y uno de suscripción, compara [pago único vs suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion). Y para conocer mejor a tus clientes, puedes [hacer una encuesta de satisfacción](/blog/como-hacer-una-encuesta-de-satisfaccion-del-cliente).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Tengo que programar el NFC yo mismo?",
        a: "No. Nosotros programamos el NFC y generamos el código QR con el enlace de tu reseña de Google antes de enviarte tu placa, así que la recibes lista para usar.",
      },
      {
        q: "¿Qué datos me piden después de comprar?",
        a: "El enlace de tu reseña de Google o el nombre exacto de tu negocio tal como aparece en Google. Te lo pedimos por WhatsApp para configurar tu placa antes de producirla.",
      },
      {
        q: "¿Mis clientes necesitan instalar una app?",
        a: "No. Solo acercan el teléfono para leer el NFC o escanean el QR con la cámara, sin instalar nada.",
      },
      {
        q: "¿Hay suscripción o pagos mensuales?",
        a: "No. Es un pago único y la placa no necesita ninguna aplicación ni suscripción para funcionar.",
      },
      {
        q: "¿Cómo la pego?",
        a: "La Placa trae adhesivo en la parte trasera, lista para pegarse en mostrador, caja o mesa. El Stand no necesita pegamento: tiene base propia y se coloca de pie sobre una superficie plana.",
      },
      {
        q: "¿Qué medidas tienen?",
        a: "La Placa mide 12 × 12 cm con 0.2 cm de grosor. El Stand mide 12.75 cm de alto y 7.6 cm de ancho, con base de 5 cm de profundidad.",
      },
      {
        q: "¿En qué colores viene?",
        a: "En blanco y en negro, con el mismo precio en ambos colores.",
      },
      {
        q: "¿Qué hago si mi negocio cambia de nombre o de ficha?",
        a: "Escríbenos por WhatsApp. Según el caso, se puede reprogramar la misma placa o puede hacer falta una nueva.",
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["placas-resenas-google-pago-unico-vs-suscripcion", "como-conseguir-mas-resenas-de-google-nfc-qr", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-configurar-perfil-de-google-y-pedir-resenas", "placa-resenas-google-para-consultorios", "placa-resenas-google-para-restaurantes", "placa-resenas-google-para-salones-esteticas-y-barberias", "placa-resenas-google-para-planners-y-eventos", "como-hacer-una-encuesta-de-satisfaccion-del-cliente"],
  },
  {
    slug: "papeleria-personalizada-vs-plantillas-genericas",
    title: "Papelería personalizada vs. plantillas genéricas",
    metaTitle: "Papelería personalizada vs. plantillas genéricas",
    description:
      "Papelería personalizada vs. plantillas genéricas: qué cambia en una boda, un evento o tu marca y cuándo conviene el diseño a medida.",
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-11-28",
    intro:
      "Cuando cotizas papelería es fácil toparte con dos tipos de proveedor muy distintos: el que te vende una plantilla genérica ya lista, y el que diseña la pieza a la medida de tu evento o de tu marca. Los dos resuelven tener papelería impresa, pero no resuelven lo mismo. Si estás planeando una boda, un bautizo, unos XV años o un detalle para alguien especial, la diferencia se nota en la mesa. Aquí está lo que cambia entre papelería personalizada y plantilla, y cuándo cada opción tiene sentido.",
    sections: [
      {
        heading: "Qué es una plantilla genérica (y por qué es tan barata)",
        body: [
          "Una plantilla genérica es un molde de diseño ya hecho en el que solo cambias un dato, como tu nombre o la fecha, sin tocar la composición. La tipografía, los colores y la distribución los define el proveedor, no tú. Es barata porque el mismo molde se reutiliza para muchos clientes distintos.",
          "El problema no es que se vea mal, sino que no se ve tuyo: es común encontrarte con otro negocio usando exactamente la misma plantilla, solo con el nombre cambiado. En un evento pasa igual: si tus invitados ya vieron esa misma invitación en otra fiesta, el detalle pierde el efecto de algo hecho para ustedes.",
        ],
      },
      {
        heading: "Papelería personalizada vs. plantilla: qué cambia para tu marca",
        body: [
          "Con diseño a medida, la pieza se arma desde cero con tus colores, tu tipografía si ya tienes una y la información real de tu evento, negocio o consultorio. Con plantilla eliges de un catálogo cerrado y solo rellenas campos. La diferencia está en el control: tú decides cómo se ve, no el molde.",
          "Eso importa más de lo que parece en papelería personalizada: es la pieza que tu invitado, cliente o paciente tiene literalmente en la mano, así que comunica tanto como tu logo en la fachada. Si es para tu negocio, revisa la guía de [papelería personalizada para negocios](/blog/papeleria-personalizada-para-negocios-jalisco).",
          "La otra diferencia práctica es el proceso: con diseño a medida te mandamos una prueba digital del diseño final antes de imprimir, para que apruebes (o pidas ajustes) antes de que se produzca una sola pieza.",
        ],
        table: {
          headers: ["", "Plantilla genérica", "Diseño a medida"],
          rows: [
            ["Punto de partida", "Molde ya hecho del proveedor", "Tus datos, tus colores y tu estilo"],
            ["Qué puedes cambiar", "Nombre, fecha o logo", "Composición, tipografía, textos y formato"],
            ["Prueba antes de imprimir", "Depende del proveedor", "Prueba digital que apruebas tú"],
            ["Riesgo de verse igual a otro", "Alto", "Bajo, la pieza se arma contigo"],
          ],
        },
      },
      {
        heading: "Para bodas y eventos: por qué el detalle a medida sí se nota",
        body: [
          "En un evento, la papelería es lo que tus invitados tocan, leen y a veces se llevan a casa. Cuando el menú, la invitación o el sticker comparten estilo y llevan los nombres reales de la ocasión, el evento se ve planeado. Una plantilla suelta rara vez logra esa coherencia entre piezas.",
          "Si ya tienes paleta de colores o una referencia visual, la usamos de base para que todas las piezas se vean como una sola familia. Si estás armando una boda, empieza por el [menú de boda personalizado](/blog/menu-de-boda-personalizado), que suele ser la pieza que más se luce en la mesa. También puedes ver cómo [pedir invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos) y las ideas de [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas).",
          "Si eres wedding planner o event planner, puedes mostrarle el diseño a tu cliente antes de que se imprima y pasar a producción cuando lo apruebe. Conoce más en la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
      },
      {
        heading: "Qué papelería personalizada y detalles puedes pedir en Yume",
        body: [
          "En Yume puedes pedir recetarios médicos, etiquetas con tu logo, stickers de vinil, dulceros y tatuajes temporales personalizados, además de menús de boda e invitaciones por cotización. Cada pieza parte de tu diseño, tus datos o tu temática, así que eliges según la ocasión: consultorio, negocio, boda, cumpleaños o un regalo.",
          "Conoce las opciones de [stickers con tu logo](/productos/stickers-logo-personalizado), [stickers de vinil](/productos/stickers-vinil-impermeable), [dulceros personalizados](/productos/dulceros-personalizados) y [tatuajes temporales](/productos/tatuajes-temporales-personalizados).",
        ],
        table: {
          headers: ["Pieza", "Qué personalizas", "Pedido mínimo o cotización"],
          rows: [
            ["Stickers y etiquetas con tu logo", "El logo de tu negocio", "Desde 50 piezas"],
            ["Stickers de vinil", "Cualquier diseño, personaje o foto", "Desde 40 piezas"],
            ["Dulceros", "Nombre y temática", "Desde 10 piezas"],
            ["Menús de boda e invitaciones", "Colores, textos y nombres de la ocasión", "Se cotiza según cantidad y formato"],
          ],
        },
      },
      {
        heading: "Cuándo sí conviene una plantilla",
        body: [
          "Una plantilla puede bastar si la pieza es temporal, interna o de un solo uso, y no necesitas que se distinga de otras. También funciona para arrancar rápido cuando todavía no defines tu identidad. Si la pieza representa tu marca o tu evento ante otras personas, el diseño a medida suele valer la diferencia.",
          "Una pregunta útil para decidir: ¿alguien más va a ver esta pieza y la va a asociar contigo o con tu evento? Si la respuesta es sí, conviene que sea tuya. Si es un borrador, una prueba o algo que se tira después de usarse, una plantilla es una opción razonable.",
        ],
      },
      {
        heading: "Por qué elegir una imprenta personalizada en Guadalajara",
        body: [
          "Yume opera como una imprenta personalizada en Guadalajara, no como una imprenta de plantillas. Cada recetario, etiqueta o pieza de papelería se diseña con los datos reales de quien la pide, pasa por una prueba digital que tú apruebas y se envía a todo México desde Guadalajara.",
          "Si ya tienes un logo o una identidad de marca, la adaptamos directo a la pieza; si no la tienes, la construimos contigo antes de llegar a la prueba digital. En ambos casos, lo que recibes es una pieza que es tuya, no una plantilla con tu nombre encima.",
          `El [recetario médico personalizado](/productos/recetario-medico-personalizado) de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo. Para elegir, compara el [recetario con o sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno).`,
        ],
      },
      {
        heading: "Cómo empezar tu pedido a medida",
        body: [
          "Escríbenos por WhatsApp con el tipo de pieza, la cantidad y, si los tienes, tu logo o referencias de estilo. Te mandamos una prueba digital y no se produce nada hasta que la apruebas. Después recibes tu pedido por paquetería o lo recoges en una sucursal Casa Blanca.",
          `Una vez aprobada la prueba, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. Para un evento con fecha, conviene cotizar con tiempo para que haya margen de ajustes. Para el paso a paso completo, revisa cómo [pedir papelería personalizada en línea](/blog/como-pedir-papeleria-personalizada-en-linea).`,
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué datos mando para cotizar la papelería de un evento?",
        a: "Cuéntanos por WhatsApp el tipo de evento, la fecha y la cantidad estimada.",
      },
      {
        q: "¿Cuánto cuestan las etiquetas con mi logo?",
        a: `Primeras 100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} MXN.`,
      },
      {
        q: "¿Cuándo llega la prueba digital?",
        a: "Normalmente llega en un máximo de 24 horas después del pago.",
      },
      {
        q: "¿Puedo elegir el corte y el acabado de mis stickers de vinil?",
        a: "Sí. Eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. El holográfico tiene un costo extra por pieza.",
      },
      {
        q: "¿Cuánto cuesta el envío?",
        a: `El envío a domicilio a todo México cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["papeleria-personalizada-para-negocios-jalisco", "como-pedir-papeleria-personalizada-en-linea", "menu-de-boda-personalizado", "como-pedir-invitaciones-personalizadas-para-eventos", "stickers-para-bodas-eventos-y-fiestas", "guia-planners-proveedor-detalles-personalizados"],
  },
  {
    slug: "stickers-para-empaques-de-negocio",
    title: "Guía de stickers para empaques de negocio: cómo usarlos y qué pedir",
    metaTitle: "Stickers para empaques de negocio: guía y qué pedir",
    description:
      "Cómo usar stickers para empaques de negocio y de eventos: cierre de cajas y bolsas, qué pedir, qué archivo mandar y cómo pedir tu prueba digital.",
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-11-05",
    intro:
      "El empaque es uno de los puntos de contacto más fáciles de mejorar: no necesitas cambiar tu caja o tu bolsa, basta con cerrarla o decorarla con un sticker que lleve tu logo, tu nombre o el de los festejados. Esta guía cubre los usos más comunes de los stickers para empaques de negocio y de evento, qué pedir, qué archivo mandar y cómo cotizar.",
    sections: [
      {
        heading: "Para qué sirven los stickers para empaques de negocio",
        body: [
          "Los stickers para empaques de negocio sirven para cerrar una bolsa o una caja, identificar el producto y darle un detalle de marca sin cambiar el empaque. Se colocan en la solapa, la tapa o el frente, y funcionan igual en una tienda, un regalo de boda o un kit de bienvenida.",
          "Los usos que más vemos: sellar la solapa de una bolsa de papel o kraft, cerrar una caja de cartón, etiquetar la tapa de un frasco o pegarlo directo en el producto, como velas, jabones o cosméticos. En todos los casos, el sticker cumple dos funciones a la vez: cierra el empaque y lo identifica como tuyo.",
          "Nuestros stickers y etiquetas con logo son resistentes al agua, según la ficha del producto. Si tu empaque va a viajar o a manipularse mucho, confirma por WhatsApp el material que mejor se ajusta a tu caso antes de decidir."
        ],
      },
      {
        heading: "Cómo colocar el sticker según el tipo de empaque",
        body: [
          "Cada empaque pide un lugar distinto: en una bolsa el sticker va en la solapa para sellarla, en una caja de regalo sobre la tapa o el cierre, y en una tarjeta o un detalle para invitados en una esquina o al centro. Elige el sitio antes de definir el tamaño.",
          "Pensar primero en el lugar te evita pedir un sticker que tape el diseño de la caja o que se quede corto en la solapa. Si tienes el empaque a la mano, mídelo y mándanos la medida junto con tu logo."
        ],
        table: {
          headers: ["Empaque", "Dónde va el sticker", "Qué logra"],
          rows: [
            ["Bolsa de papel o kraft", "Sobre la solapa", "Sella la bolsa y muestra tu marca"],
            ["Caja de cartón o de regalo", "En la tapa o en el cierre", "Cierra la caja y la identifica"],
            ["Frasco o producto", "En la tapa o directo en el producto", "Etiqueta el producto"],
            ["Tarjeta o detalle para invitados", "En una esquina o al centro", "Personaliza el detalle"]
          ],
        },
      },
      {
        heading: "Stickers para empaques de eventos: bodas, regalos y kits",
        body: [
          "En un evento, el sticker convierte un empaque simple en un detalle planeado: sella la bolsa de recuerdos, cierra la caja de regalo o identifica el kit de bienvenida con el nombre de los festejados o el logo de la empresa. Se pide por pieza, así que ajustas la cantidad al número de invitados.",
          "Sirve para bodas, bautizos, XV años, baby showers, posadas y eventos de empresa. Si organizas eventos para otras personas, puedes pedir un diseño distinto para cada evento y aprobarlo en la prueba digital antes de producir.",
          "Si además piensas en un detalle para la mesa de dulces, mira nuestros [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara): puedes repetir los colores y el nombre del sticker para que todo se vea coordinado."
        ],
      },
      {
        heading: "Etiquetas personalizadas para empaques: qué pedir",
        body: [
          "Al pedir define cuatro cosas: la forma de corte, el acabado, la cantidad y el tamaño. En Yume eliges corte troquelado o semitroquelado, y acabado mate, brillante u holográfico. Todos nuestros stickers llevan laminado BOPP de alta calidad. Se venden por pieza, no por planilla, y antes de imprimir recibes una prueba digital para aprobar.",
          "Para el logo de tu negocio o de tu evento, revisa los [stickers con tu logo](/productos/stickers-logo-personalizado), que se piden desde 50 piezas. Si quieres convertir un personaje, una mascota o una foto en sticker, los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) se piden desde 40 piezas. El acabado holográfico tiene un costo extra por pieza.",
          "Como pides la cantidad exacta, no compras de más solo para llenar una planilla. En los stickers de vinil, la prueba digital llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. Si dudas entre materiales, lee la comparación de [vinil contra papel](/blog/stickers-vinil-vs-papel-diferencias)."
        ],
      },
      {
        heading: "Qué archivo mandar y qué revisar antes de imprimir",
        body: [
          "Manda tu logo en el mejor formato que tengas y revisa que nada importante quede pegado al borde. Como referencia general, algunos talleres piden arte vectorial o imágenes de al menos 300 PPI, y cada taller tiene su propia plantilla. Confirma las medidas con quien imprime tu pedido.",
          "En Yume puedes mandar tu logo en PNG, PDF, AI o SVG con fondo transparente directo por WhatsApp. Si todavía no tienes un logo definido, también podemos ayudarte a construir uno simple para arrancar.",
          "Sangrado: es el margen de diseño que se extiende más allá de la línea de corte. Como referencias generales, algunos proveedores usan 1/16 de pulgada y otros recomiendan 1/8 de pulgada (3 mm). No es una norma universal: varía según el proveedor.",
          "Márgenes y texto: como referencia general, se sugiere dejar logotipos, códigos QR y texto clave al menos 1/8 de pulgada (3 mm) dentro del corte. Otra referencia indica que el cuerpo de texto debe superar los 6 pt y el nombre de marca o la información importante los 8 pt. Conviene ver el archivo al 100 %, que es el tamaño real de impresión.",
        ],
      },
      {
        heading: "Tiempos y cotización por WhatsApp",
        body: [
          "Para cotizar, escríbenos por WhatsApp con tu logo, la cantidad y el tamaño que buscas. Te preparamos una prueba digital antes de imprimir y nada se produce sin tu aprobación. Producimos en Guadalajara y enviamos a todo México, así que el proceso es igual para un evento local o uno en otro estado.",
          "Si tu empaque lleva fecha, como una boda o una posada, pide con tiempo y revisa cuánto tarda un pedido en la guía de [tiempos de un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
          "Si todavía decides si tu marca necesita pocos o muchos stickers, la guía de [stickers para marca pequeña o grande](/blog/stickers-para-marca-pequena-vs-grande) te ayuda a pensar la cantidad."
        ],
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-para-marca-pequena-vs-grande", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados", "dulceros-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Los stickers se venden por planilla?",
        a: "No. Se venden por cantidad de piezas, así que pides la cantidad exacta que necesitas.",
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "Los stickers y etiquetas con tu logo se piden desde 50 piezas. Los stickers de vinil personalizados, para cualquier diseño, personaje o foto, desde 40 piezas.",
      },
      {
        q: "¿Qué cortes y acabados puedo elegir?",
        a: "Corte troquelado o semitroquelado, y acabado mate, brillante u holográfico. El holográfico tiene un costo extra por pieza.",
      },
      {
        q: "¿Qué formato de archivo puedo mandar?",
        a: "Puedes mandar tu logo en PNG, PDF, AI o SVG con fondo transparente por WhatsApp. Como referencia general, algunos proveedores piden arte vectorial o imágenes de al menos 300 PPI.",
      },
      {
        q: "¿Cuánto sangrado necesita el diseño?",
        a: "Depende del proveedor: como referencias generales, algunos usan 1/16 de pulgada y otros recomiendan 1/8 de pulgada (3 mm). No son una norma universal, así que confirma con la plantilla de quien imprime.",
      },
      {
        q: "¿Veo el diseño antes de imprimir?",
        a: "Sí. Te mandamos una prueba digital y no imprimimos nada sin tu aprobación. En los stickers de vinil llega normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes.",
      },
    ],
  },
  {
    slug: "stickers-para-marca-pequena-vs-grande",
    title: "Stickers para marca pequeña vs grande: cuántos pedir",
    metaTitle: "Stickers para marca pequeña vs grande",
    description: `Cuántos stickers pedir si tu marca es chica o grande, o si es para un evento. 100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)}, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-10-26",
    intro:
      "Una marca que recién arranca y una que ya vende seguido no necesitan la misma cantidad de stickers, y un evento tampoco: una boda de 80 invitados, una posada de empresa o un regalo para alguien especial piden otra cuenta. En Yume se vende por cantidad de piezas, no por planilla, así que puedes pedir lo que realmente necesitas. Aquí te explicamos cómo elegir la cantidad correcta según tu etapa, qué cuesta cada opción y qué esperar del proceso.",
    sections: [
      {
        heading: "Si tu marca es pequeña: entra sin comprometerte a un pedido grande",
        body: [
          `Si tu marca es pequeña, pide el mínimo: 50 piezas en Stickers y Etiquetas con tu Logo ($${priceOf("stickers-logo-personalizado", 50)}) o 40 piezas en Stickers de Vinil Personalizados ($${priceOf("stickers-vinil-impermeable", 40)}). Se venden por cantidad de piezas y no por planilla completa, así que no inmovilizas dinero en inventario que tardará meses en usarse.`,
          "Si apenas estás probando tu marca o vendes en bazares de forma ocasional, un pedido chico te deja ver cómo reacciona la gente a tu diseño y ajustar antes de comprometerte a una cantidad mayor.",
          "Un sticker bien hecho también funciona como detalle de marca: sellar una bolsa de regalo, cerrar una caja o acompañar un pedido. Para ver ideas de uso en empaque, revisa nuestra guía de stickers para empaques de negocio.",
        ],
      },
      {
        heading: "Si tu marca ya vende seguido: el precio por pieza baja",
        body: [
          `Si ya vendes seguido, conviene pedir más: las 100 piezas (tamaño chico) cuestan $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con tu logo y $${priceOf("stickers-vinil-impermeable", 100)} en vinil.`,
          "Es el mismo proceso y el mismo proveedor: pagas menos por pieza sin cambiar nada más. Si necesitas una cantidad mayor a la que muestra el selector, cotiza directo por WhatsApp y ajustamos el pedido.",
          "La tabla de abajo muestra el total y el precio por pieza en cantidades típicas, tomados del catálogo.",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Si es para un evento o un regalo: cuenta invitados, no ventas",
        body: [
          "Si el sticker es para una boda, un bautizo, unos XV años o una posada, no cuentes ventas: cuenta personas. Una pieza por invitado si va en bolsitas o botellas, una por sobre si sellas invitaciones, y unas cuantas más para mesas, letreros y fotos. Si tu lista de invitados es menor al mínimo, el mínimo sigue siendo 50 o 40 piezas, y las que sobren sirven para mesas y fotos.",
          "El sticker lleva el nombre, la fecha o el tema de la celebración, así que cada invitado se lleva un recuerdo con su nombre en vez de un detalle genérico. Para ver usos, tamaños y formatos, lee nuestra guía de stickers para bodas, eventos y fiestas.",
          "Si además tienes invitaciones o menú de boda, usa el mismo diseño en todo: el evento se ve planeado y no armado con piezas sueltas.",
        ],
      },
      {
        heading: "Cómo elegir la cantidad correcta para tu etapa",
        body: [
          `Elige según lo que sabes hoy. Si no sabes cuánto vas a usar, empieza con el mínimo (50 o 40 piezas) y repite el pedido conforme se agote. Para un evento, pide cerca del número real de invitados.`,
          "En todos los casos el proceso es idéntico: mandas tu logo o diseño, te enviamos una prueba digital, apruebas y se produce. Lo único que cambia es la cantidad que eliges.",
          "Tampoco necesitas decidir todo de una vez. Puedes pedir una primera tanda, ver cómo se usa y repetir el mismo diseño después sin volver a empezar.",
        ],
      },
      {
        heading: "Qué material y qué corte elegir sin importar el tamaño de tu pedido",
        body: [
          "Elige vinil si el sticker va a mojarse, a estar al sol o a rayarse, y elige corte troquelado si quieres que siga la silueta exacta de tu diseño. El vinil de Yume resiste agua, sol y rayones, según la ficha del producto. Cada producto te deja escoger entre troquelado y semitroquelado al pedir.",
          "También eliges el acabado: mate, brillante u holográfico. Todos nuestros stickers llevan laminado BOPP de alta calidad. El holográfico tiene un costo extra por pieza que ves en la página del producto. Si dudas entre material o corte, estas dos guías te ayudan: stickers de vinil vs. papel y troquelado vs. semitroquelado.",
        ],
      },
      {
        heading: "Cuánto tarda y cómo se entrega según tu pedido",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
          `El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y la recolección en sucursal $${CASABLANCA_PRICE}; en compras de $${FREE_SHIPPING_THRESHOLD} o más, ambos son gratis. Si tu pedido tiene fecha fija, pide con margen para ajustar la prueba antes de producir. Más detalles en nuestra guía de cuánto tarda un pedido de stickers.`,
        ],
      },
      {
        heading: "Cómo cotizar el tuyo",
        body: [
          "Mándanos por WhatsApp tu logo o diseño (PNG, PDF, AI o SVG con fondo transparente funcionan mejor), la cantidad y el tamaño que buscas. Te preparamos una prueba digital y no se produce nada hasta que la apruebas. Producimos en Guadalajara y enviamos a todo México.",
          "Si todavía no tienes un diseño definido, cuéntanos para qué lo quieres y lo vemos juntos. También puedes comparar opciones en nuestra guía de dónde imprimir stickers personalizados en México.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál es el pedido mínimo de stickers?",
        a: "50 piezas en Stickers y Etiquetas con tu Logo y 40 piezas en Stickers de Vinil Personalizados. Se venden por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿Cuánto cuestan los stickers si apenas empiezo?",
        a: `El mínimo cuesta $${priceOf("stickers-logo-personalizado", 50)} por 50 piezas en etiquetas con tu logo y $${priceOf("stickers-vinil-impermeable", 40)} por 40 piezas en vinil. 100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con logo y $${priceOf("stickers-vinil-impermeable", 100)} en vinil.`,
      },
      {
        q: "¿El precio cambia según el tamaño?",
        a: `Sí: el precio por pieza depende del tamaño. Chico (hasta 4 cm) es el precio base, mediano (de 5 a 6 cm) suma $1.50 por pieza y grande (de 7 a 8 cm) suma $3. Por ejemplo, 200 piezas de vinil chicas cuestan $${priceOf("stickers-vinil-impermeable", 200)}.`,
      },
      {
        q: "¿Puedo usar los stickers para un evento y no para mi negocio?",
        a: "Sí. Puedes pedir stickers con nombres, fecha o el tema de tu boda, XV años, bautizo, baby shower o evento de empresa. Mándanos tu diseño o la idea y te enviamos una prueba digital antes de imprimir.",
      },
      {
        q: "¿Los stickers resisten el agua?",
        a: "Los stickers de vinil son resistentes al agua, al sol y a rayones, y las etiquetas con tu logo son resistentes al agua, según la ficha de cada producto.",
      },
      {
        q: "¿Cuánto tarda el pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí, enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}, gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-para-bodas-eventos-y-fiestas", "stickers-para-empaques-de-negocio", "stickers-vinil-vs-papel-diferencias", "troquelado-vs-semitroquelado-stickers", "cuanto-tarda-un-pedido-de-stickers-personalizados", "donde-imprimir-stickers-personalizados-mexico"],
  },
  {
    slug: "stickers-para-bodas-eventos-y-fiestas",
    title: "Stickers personalizados para bodas, eventos y fiestas",
    description: `Stickers personalizados para bodas, eventos y fiestas: bolsitas, cajas y botellas. 100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)}, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-11-30",
    intro:
      "Un sticker con el nombre de los novios, la fecha o el tema de la fiesta convierte una bolsita o una caja de recuerdo en un detalle que se ve planeado. Esta guía explica cómo usar stickers para bodas, eventos y fiestas en bolsitas de recuerdo, cajas, sobres y botellas, qué formato pedir, cuántos encargar y con qué anticipación hacerlo, para bodas, XV años, bautizos y fiestas.",
    sections: [
      {
        heading: "Stickers para bodas, eventos y fiestas: por qué hacen especial un recuerdo",
        body: [
          "Un sticker personalizado con nombres, fecha o tema convierte un recuerdo genérico en un detalle hecho para tu evento. Se ve en las fotos, sella bolsitas, cajas y botellas, y mantiene una sola estética en toda la mesa. Sirve para bodas, XV años, bautizos y fiestas infantiles.",
          "Crónica describe una tendencia hacia recuerdos de autor, funcionales y con estética propia, donde una etiqueta sobria personaliza el detalle. Un sticker con nombres o fecha cumple ese papel.",
        ],
      },
      {
        heading: "Stickers personalizados para bolsitas de recuerdo",
        body: [
          "Para sellar una bolsita de recuerdo, pide un sticker con las iniciales de los novios, la fecha o el nombre de la festejada. Se pide por pieza, así que puedes encargar casi el mismo número que invitados, y recibes una prueba digital antes de imprimir.",
          "Estas ideas sirven según el tipo de celebración:",
          "Boda: iniciales de los novios y fecha para bolsitas de detalle, sobres de invitación o frascos de la mesa de dulces. XV años: el nombre de la festejada o el tema de la fiesta en bolsitas, botellas y recuerdos.",
          "Baby shower, bautizo o primera comunión: el nombre del festejado o un ícono del tema en cajitas y bolsas de recuerdo. Fiesta infantil: el personaje o diseño del tema en dulceros y bolsitas sorpresa. Despedida de soltera o evento de empresa: una frase, un logo o el nombre del evento en botellas y regalos para los asistentes.",
        ],
      },
      {
        heading: "Cajas de recuerdo y otros empaques",
        body: [
          "En una caja de recuerdo, el sticker sirve de sello o de etiqueta con el nombre del evento. También se usa en sobres de invitación, frascos de la mesa de dulces y botellas del brindis. Elige vinil si el empaque puede mojarse, porque el vinil de Yume resiste agua, sol y rayones.",
          "Si dudas entre vinil y papel, revisa la guía de [stickers de vinil vs. papel](/blog/stickers-vinil-vs-papel-diferencias). Y si el recuerdo es un dulcero, mira los [dulceros para bodas](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower), que combinan muy bien con un sticker del mismo diseño.",
        ],
      },
      {
        heading: "Qué formato pedir según el empaque",
        body: [
          "Al pedir eliges el corte: troquelado, que sigue la forma exacta de tu diseño, o semitroquelado. También eliges el acabado: mate, brillante u holográfico, este último con un costo extra por pieza. Todos nuestros stickers llevan laminado BOPP de alta calidad. Mándanos qué vas a sellar y verás el resultado en la prueba digital.",
          "Para entender mejor la diferencia entre cortes, lee [troquelado vs. semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "Para un logo o un monograma de los novios, las [etiquetas con tu logo](/productos/stickers-logo-personalizado) son resistentes al agua. Para cualquier otro diseño, personaje o ilustración del tema, pide los [stickers de vinil](/productos/stickers-vinil-impermeable). En Yume se venden por cantidad de piezas, no por planilla.",
        ],
      },
      {
        heading: "Cómo cuadrar el sticker con la paleta del evento",
        body: [
          "Usa la misma paleta, tipografía e iniciales en el sticker, la invitación y el menú, y el evento se ve como una sola pieza. Define el diseño una vez y pídelo con el mismo archivo en cada pieza, así colores y estilo coinciden en toda la papelería del evento.",
          "Si todavía no tienes la papelería, empieza por las [invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos) y el [menú de boda personalizado](/blog/menu-de-boda-personalizado), y deja los stickers para el final: ya tendrás el diseño definido. Para los invitados más pequeños, también hay [tatuajes temporales para fiestas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas).",
          "Si organizas el evento de una clienta, mándanos el diseño del evento y la cantidad: trabajamos con prueba digital y trato directo por WhatsApp.",
        ],
      },
      {
        heading: "Cuántos stickers pedir y cuánto cuestan",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con tu logo y $${priceOf("stickers-vinil-impermeable", 100)} en stickers de vinil. El mínimo de compra es de 50 piezas en etiquetas con logo y de 40 en vinil, así que pides cerca del número real de invitados o mesas de tu evento.`,
          "Precio por cantidad:",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cuánto tarda y con cuánta anticipación pedirlo",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. ${EVENT_LEAD.es}`,
          `El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y la recolección en sucursal $${CASABLANCA_PRICE}; en compras de $${FREE_SHIPPING_THRESHOLD} o más, ambos son gratis. Para ver el proceso completo, lee [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).`,
        ],
      },
      {
        heading: "Dónde imprimir tus stickers y cómo cotizar",
        body: [
          "Para cotizar, mándanos nombres, fecha, estilo o colores (o tu diseño ya armado) y la cantidad que necesitas. Te preparamos una prueba digital antes de imprimir, y no se produce nada hasta que la apruebas. Producimos en Guadalajara y enviamos a todo México.",
          "Si comparas opciones, revisa [dónde imprimir stickers personalizados](/blog/donde-imprimir-stickers-personalizados-mexico). Si tu evento ya tiene invitaciones o un menú personalizado, cuéntanos: podemos alinear el sticker al mismo diseño. El proceso es el mismo sin importar dónde sea tu boda, evento o fiesta.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué sticker conviene para sellar bolsitas de recuerdo?",
        a: "Puedes pedirlo troquelado o semitroquelado, en acabado mate, brillante u holográfico. Mándanos el diseño, los nombres y la fecha, y ves la prueba digital antes de imprimir.",
      },
      {
        q: "¿Cuánto cuestan los stickers para mi evento?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con tu logo y $${priceOf("stickers-vinil-impermeable", 100)} en stickers de vinil.`,
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "50 piezas en etiquetas con tu logo y 40 piezas en stickers de vinil. Se venden por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿Puedo pedir stickers con los nombres y la fecha de mi boda?",
        a: "Sí. Mándanos los nombres, la fecha y el estilo o colores que quieres, o tu diseño ya armado, y te enviamos una prueba digital antes de imprimir.",
      },
      {
        q: "¿Puedo alinear el sticker con mis invitaciones o mi menú?",
        a: "Sí. Si tu evento ya tiene invitaciones o un menú personalizado, cuéntanos y alineamos el sticker al mismo diseño.",
      },
      {
        q: "¿Resisten el agua los stickers para botellas y hieleras?",
        a: "Los stickers de vinil se imprimen en vinil premium resistente al agua, al sol y a rayones, según la ficha del producto. Para algo que se moja, pídelos en vinil.",
      },
      {
        q: "¿Cuánto tarda el pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí, enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}, gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["tatuajes-temporales-para-boda-eventos-y-fiestas", "menu-de-boda-personalizado", "como-pedir-invitaciones-personalizadas-para-eventos", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers", "donde-imprimir-stickers-personalizados-mexico"],
    sources: [
      {
        label: "Crónica: recuerdos de boda que sí se quedan tus invitados en 2026",
        url: "https://www.cronica.com.mx/tendencias/2026/09/04/dile-adios-a-los-recuerdos-de-boda-que-terminan-en-la-basura-esto-es-lo-que-si-se-quedan-tus-invitados-en-2026/",
      },
    ],
  },
  {
    slug: "tatuajes-temporales-para-boda-eventos-y-fiestas",
    title: "Tatuajes temporales para fiestas en México: ideas por evento",
    metaTitle: "Tatuajes temporales para fiestas en México: ideas",
    description: "Ideas de tatuajes temporales para fiestas en México por tipo de evento: boda, XV años, baby shower y posada, con cuidados de piel y cómo cotizar.",
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-11-28",
    intro:
      "Un tatuaje temporal con las iniciales de los novios, el nombre de la festejada o el motivo de la fiesta es un detalle que el invitado se lleva puesto el resto del evento. Aquí encuentras tatuajes temporales para fiestas en México ordenados por tipo de evento: boda, despedida, XV años, primera comunión, bautizo, baby shower, cumpleaños, graduación, posada y evento de empresa, con cuidados de piel y lo que necesitamos para cotizar. Si buscas la versión para marcas, revisa nuestra guía de [tatuajes temporales para eventos](/blog/tatuajes-temporales-personalizados-para-eventos).",
    sections: [
      {
        heading: "Tatuajes temporales para fiestas en México: qué tipo conviene",
        body: [
          "Para una fiesta en México conviene elegir tatuajes temporales de calcomanía con un diseño pensado para el evento: nombre, fecha, motivo o paleta de la celebración. Se aplican en el momento, se lucen durante la fiesta y salen en las fotos. Así el detalle se ve planeado y no genérico.",
          "Nosotros los trabajamos por evento: nos cuentas la ocasión y adaptamos el diseño.",
        ],
      },
      {
        heading: "Ideas de tatuajes temporales por tipo de evento",
        body: [
          "Cada fiesta pide un detalle distinto. Esta tabla reúne ideas de diseño para diez tipos de evento en México y el momento en que conviene entregarlos. Son ideas de partida: cuéntanos el nombre, la fecha, el motivo y la paleta de tu evento y armamos la propuesta a tu medida.",
        ],
        table: {
          headers: ["Evento", "Idea de diseño", "Cuándo entregarlo"],
          rows: [
            ["Boda", "Iniciales de los novios o fecha, en la paleta de la boda", "Mesa de bienvenida o recuerdo al salir"],
            ["Despedida de soltera", "Frase, fecha o ícono del grupo", "Al inicio, para las fotos"],
            ["XV años", "Nombre de la festejada y motivo de la fiesta", "Durante la recepción"],
            ["Primera comunión", "Nombre del niño o la niña y un símbolo sencillo", "Al llegar los invitados"],
            ["Bautizo", "Nombre y fecha en tonos suaves", "Como recuerdo en la mesa"],
            ["Baby shower", "Nombre del bebé o motivo de la fiesta", "Mesa de bienvenida"],
            ["Cumpleaños", "Nombre y edad, o personajes del tema", "Como actividad para los invitados"],
            ["Graduación", "Nombre, generación o escuela", "Después de la ceremonia"],
            ["Posada", "Motivo navideño y nombre del grupo", "Al llegar"],
            ["Evento corporativo", "Logo y nombre del evento", "En el registro o en el kit de bienvenida"],
          ],
        },
      },
      {
        heading: "Tatuajes temporales para boda: iniciales, fecha y paleta",
        body: [
          "En una boda, los tatuajes temporales pueden llevar las iniciales de los novios, su nombre o la fecha, adaptados a la paleta de la celebración. Si ya tienes decoración definida, mándanos una foto o una referencia y adaptamos el diseño para que el recuerdo se vea parte de ese día.",
          "Si estás reuniendo los recuerdos de la celebración, revisa las ideas de [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados) y de [detalles de mesa de boda](/blog/detalles-de-mesa-boda-personalizados). Si te acompaña una organizadora, compártele la [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Tatuajes temporales para XV años y celebraciones familiares",
        body: [
          "Para XV años, primera comunión, bautizo, baby shower, cumpleaños o graduación, el diseño parte de lo que distingue a cada celebración: el nombre de la persona festejada, la fecha, el motivo o la temática. Así el recuerdo que se llevan tus invitados habla de esa persona y de ese día en particular.",
          "Si en la fiesta también habrá [dulceros personalizados](/productos/dulceros-personalizados), su personalización incluye el nombre y la temática, así que los dos detalles pueden compartir la misma idea.",
        ],
      },
      {
        heading: "¿Cómo se usan los tatuajes temporales durante la fiesta?",
        body: [
          "Se pueden repartir de tres maneras: en la mesa de bienvenida como detalle para cada invitado, como recuerdo al final de la fiesta o en una estación de aplicación donde los invitados se los ponen durante el evento. La opción depende del tipo de fiesta y de cuánto tiempo tengan tus invitados.",
          "En una boda o unos XV años, la mesa de bienvenida puede funcionar bien porque el invitado lo luce desde el inicio. En un cumpleaños o un baby shower, una estación de aplicación se vuelve una actividad. Si organiza una planner, puede incluirlo en el recorrido del evento.",
        ],
      },
      {
        heading: "Cuidados de la piel con tatuajes temporales de fiesta",
        body: [
          "Antes del evento conviene hacer una prueba en una zona pequeña de la piel, sobre todo si hay invitados de piel sensible, y no aplicar el tatuaje sobre piel irritada. La FDA advierte que las tintas o colorantes pueden irritar la piel y causar erupciones. Esta prueba es una recomendación general, no una norma de la FDA.",
          "Según una nota de Voz de América sobre la advertencia de la FDA, los tatuajes temporales deben usar solo colores aprobados para cosméticos en la piel. Y según especialistas citados por Crónica, en una nota sobre maquillaje de temporada, conviene hacer la prueba de alergia al menos 24 horas antes y tener la piel hidratada.",
          "En esa misma nota, COFEPRIS recomienda no comprar maquillaje en establecimientos informales y revisar la etiqueta. Habla de maquillaje, no de tatuajes temporales, así que lo tomamos solo como analogía. No encontramos una norma mexicana específica para tatuajes temporales.",
        ],
      },
      {
        heading: "¿Cuánto duran los tatuajes temporales para fiestas?",
        body: [
          "Depende del tipo de producto. Según la FDA, los tatuajes temporales de calcomanía se van en horas o días, mientras que los de henna pueden durar hasta 3 o 4 semanas. Los de calcomanía son los de duración corta, así que piensa en ellos como un recuerdo para el día del evento.",
          "Por eso no te prometemos una cifra exacta de días: la duración varía según el producto y la piel de cada persona. Si quieres más detalle sobre este tema, revisa [cuánto duran y cómo quitarlos](/blog/cuanto-duran-los-tatuajes-temporales-y-como-quitarlos).",
        ],
      },
      {
        heading: "Calcomanía o henna negra: cuál elegir para una fiesta",
        body: [
          "Para una fiesta con invitados, elige tatuajes de calcomanía. La FDA indica que la henna negra puede llevar tinte para el cabello u otros colorantes para que dure más, y que no ha aprobado la henna ni el tinte para el cabello para uso en la piel. Evita la henna negra de un puesto improvisado.",
          "Si alguien te ofrece henna para tu fiesta, pregunta qué lleva antes de aplicarla en la piel de tus invitados.",
        ],
      },
      {
        heading: "Tatuajes temporales para planners y eventos de empresa",
        body: [
          "Si organizas bodas o eventos, trabajamos por evento: te mandamos una prueba digital antes de producir y hablas directo con nosotros por WhatsApp. La cantidad la defines según el número de invitados. Sirve para wedding planners, event planners y empresas que organizan posadas, aniversarios o lanzamientos.",
          "En un evento de empresa, el tatuaje puede llevar el logo y el nombre del evento y entregarse en el registro. Para ver cómo funciona la aprobación, revisa la guía de [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners). Si preparas el convivio de diciembre, mira también los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados).",
        ],
      },
      {
        heading: "Qué necesitamos para cotizar tatuajes temporales para tu fiesta",
        body: [
          "Necesitamos el diseño, nombre o frase que quieres, o una referencia del tema si aún no tienes diseño, el tamaño aproximado y la cantidad según el número de invitados. Con esos datos te preparamos la cotización de tu celebración por WhatsApp.",
          "Entra a la página de [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados) para empezar.",
        ],
      },
      {
        heading: "Cómo combinarlos con el resto de tu papelería",
        body: [
          "Si ya personalizas invitaciones, menú de boda o stickers para la celebración, usa el mismo diseño o la misma paleta de colores en los tatuajes temporales. Así se sienten parte del mismo festejo y no un producto aparte. Cuéntanos qué otras piezas tienes en proceso para alinear el diseño.",
          "Si además quieres un detalle que se pueda pegar y guardar, mira nuestros [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Para más ideas, revisa cómo pedir [invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos), el [menú de boda personalizado](/blog/menu-de-boda-personalizado) y los [stickers para bodas y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "dulceros-personalizados"],
    relatedBlogSlugs: ["tatuajes-temporales-personalizados-para-eventos", "cuanto-duran-los-tatuajes-temporales-y-como-quitarlos", "souvenirs-de-boda-personalizados", "detalles-de-mesa-boda-personalizados", "stickers-para-bodas-eventos-y-fiestas", "menu-de-boda-personalizado", "como-pedir-invitaciones-personalizadas-para-eventos", "prueba-digital-pedido-evento-planners"],
    serviceLink: { href: "/productos/tatuajes-temporales-personalizados", label: "Ver tatuajes temporales personalizados" },
    quoteMessage: "Hola, me interesa cotizar tatuajes temporales para una boda, evento o fiesta.",
    faq: [
      {
        q: "¿Con cuánta anticipación debo pedirlos?",
        a: "Depende de tu diseño y de la fecha del evento. Escríbenos por WhatsApp con la fecha y te confirmamos los tiempos.",
      },
      {
        q: "¿Cuánto cuestan los tatuajes temporales?",
        a: "Se cotizan por WhatsApp según tu diseño y la cantidad, porque no tienen un precio publicado en el sitio.",
      },
      {
        q: "¿Envían a todo México?",
        a: "Sí. Producimos en Guadalajara y enviamos a cualquier parte de México, así que puedes cotizar sin importar dónde sea la celebración.",
      },
      {
        q: "¿Sirven para fiestas infantiles?",
        a: "Sí, se pueden usar como actividad en una fiesta infantil, con personajes o diseños del tema.",
      },
    ],
    sources: [
      {
        label: "FDA: Tatuajes y maquillaje permanente (Tattoos and Permanent Makeup)",
        url: "https://www.fda.gov/consumers/free-publications-women/tatuajes-y-maquillaje-permanente-tattoos-and-permanent-makeup",
      },
      {
        label: "Voz de América: La FDA advierte sobre tatuajes temporales y sus consecuencias",
        url: "https://www.vozdeamerica.com/a/fda-advierte-sobre-tatuajes-temporales-y-consecuencias/1916158.html",
      },
      {
        label: "Crónica: Recomendaciones para maquillarte en Halloween o Día de Muertos",
        url: "https://www.cronica.com.mx/tendencias/2026/10/29/te-vas-a-maquillar-para-halloween-o-dia-de-muertos-estas-son-las-mejores-recomendaciones-para-evitar-danos-y-cuidar-tu-piel/",
      },
    ],
  },
  {
    slug: "donde-imprimir-stickers-personalizados-mexico",
    title: "Dónde mandar hacer stickers personalizados: evento o regalo",
    metaTitle: "Dónde mandar hacer stickers personalizados",
    description: "Dónde mandar hacer stickers personalizados para tu evento o regalo: compara plataformas, marketplaces y estudios con prueba digital.",
    category: "Guías",
    publishedAt: "2026-09-29",
    modifiedAt: "2026-11-23",
    intro:
      "Si buscas dónde mandar hacer stickers personalizados para un evento o un regalo, tienes tres caminos: plataformas internacionales de impresión, marketplaces con catálogo y un estudio que diseña contigo. Esta guía los compara con criterios claros, explica qué stickers pedir para cada ocasión y cómo funciona el proceso para imprimirlos en línea en México, sin comprar equipo ni ir a una imprenta física.",
    sections: [
      {
        heading: "Dónde mandar hacer stickers personalizados: plataforma, marketplace o estudio",
        body: [
          "Para un evento o un regalo con fecha, conviene mandar hacer los stickers donde te den prueba digital, tirada corta y producción en México. Las plataformas internacionales, los marketplaces y un estudio con diseño sirven para cosas distintas; esta tabla compara lo que sus páginas publican.",
          "En las páginas que revisamos, una plataforma internacional publica prueba digital gratis, 4 días de producción y tamaños de 25 a 100 mm o personalizado; otra ofrece formas estándar, troquelado con arte propio y servicio de diseño. Ninguna publica su precio en esas páginas.",
          "En los marketplaces hay muchos vendedores de stickers para vasos, dulceros y etiquetas temáticas. En las tiendas que revisamos el modelo es de catálogo y plantillas, con poca personalización real y sin trato directo de diseño. También hay tiendas de nicho con producción en México, como una tienda de Etsy ubicada en Mérida.",
          "Un estudio con diseño es la opción para cuando quieres que el sticker combine con la paleta de tu evento. En Yume mandas tu diseño o una referencia, recibes la prueba digital y pides ajustes antes de producir. Los pides en [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
        ],
        table: {
          headers: ["Opción", "Mínimo de piezas", "Prueba digital", "Tiempos publicados"],
          rows: [
            ["Plataforma internacional (mínimo 50)", "50", "Gratis, con cambios hasta quedar conforme", "4 días de producción y envío gratis"],
            ["Plataforma internacional (mínimo 25)", "25, hasta 5,000", "No lo indica en su página", "No los indica en su página"],
            ["Marketplace con catálogo", "Varía por vendedor", "Varía por vendedor", "Varía por vendedor"],
            ["Yume (estudio en Guadalajara)", "40 en vinil, 50 en etiquetas con logo", "Sí, con hasta 2 rondas de ajustes", `Producción de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles tras aprobar, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} de envío nacional`],
          ],
        },
      },
      {
        heading: "¿Cuánto cuesta imprimir stickers personalizados en México?",
        body: [
          "Los stickers de vinil cuestan desde $3.50 c/u (mínimo 40) y las etiquetas con tu logo desde $3 c/u (mínimo 50), según el tamaño. Se venden por pieza, no por planilla. Para ver la tabla por cantidad, ejemplos y el envío, lee [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
      },
      {
        heading: "Stickers para imprimir en casa vs. mandarlos a imprimir",
        body: [
          "Si quieres stickers troquelados, resistentes al agua y en la cantidad que necesitas, lo más práctico es pedirlos ya impresos. Mandarlos a hacer evita comprar equipo de corte y recortar pieza por pieza. Imprimir en casa solo tiene sentido para pocas piezas, si ya tienes impresora y herramientas.",
          "Muchas búsquedas empiezan con «stickers para imprimir» o «pegatinas personalizadas» (así les dicen en varias partes de México). Quien imprime en casa tiene que recortar pieza por pieza.",
          "Para un pedido de 40, 50 o 100 piezas, lo más simple suele ser mandarlo a hacer: no hay que comprar ni aprender a usar una máquina. Puedes ver el producto en [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "Cómo elegir dónde imprimir stickers personalizados sin equivocarte",
        body: [
          "Compara cinco cosas antes de elegir: si te mandan prueba digital antes de imprimir, qué tipo de corte ofrecen, el mínimo de piezas, si cobran por pieza o por planilla y cuánto cuesta el envío. Así comparas ofertas parecidas sin fijarte solo en el precio de lista.",
          "En Yume te mandamos una prueba digital y no se produce nada hasta que la apruebas. Tú eliges troquelado o semitroquelado, el mínimo es de 40 piezas en vinil y 50 en etiquetas con logo, se vende por pieza y el envío es gratis desde $750 MXN.",
          "Si quieres ver cómo se compara este proceso con otras opciones en línea, revisa [Yume vs imprentas online](/blog/yume-vs-imprentas-online-stickers).",
        ],
      },
      {
        heading: "Vinil o etiquetas con logo: cuál pedir",
        body: [
          "Stickers y Etiquetas con tu Logo está pensado para el logo de tu negocio y se pide desde 50 piezas. Stickers de Vinil Personalizados sirve para cualquier diseño, personaje, mascota o foto y se pide desde 40 piezas. Es el mismo tipo de vinil, con distinto mínimo y precio por pieza.",
          "Si buscas un diseño propio, un personaje o la foto de tu mascota, entra a [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Si lo que quieres es sellar o identificar con tu marca, mira [etiquetas con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Qué necesitas tener listo antes de cotizar",
        body: [
          "Necesitas tres cosas: tu diseño, logo o foto, el tamaño aproximado que quieres y la cantidad de piezas. No tiene que estar terminado: con una referencia o un boceto ya podemos empezar a cotizar y ajustar antes de la prueba digital. Si es para un evento, suma la fecha.",
          "Sobre el tamaño, no hace falta que sea exacto: si no estás seguro, dinos dónde lo vas a pegar y lo ajustamos en la prueba digital. Y sobre la cantidad, puedes escribir el número exacto que necesitas desde el mínimo.",
          "Si tu diseño tiene una forma especial o un color clave, como el de la paleta de un evento, avísanos desde el inicio y lo revisamos contigo antes de producir. Con la fecha de tu evento revisamos contigo los tiempos antes de que apruebes la prueba digital.",
        ],
      },
      {
        heading: "Corte y acabado: cómo elegir tus stickers personalizados",
        body: [
          "Al pedir eliges el tipo de corte (troquelado o semitroquelado) y el acabado (mate, brillante u holográfico). Todos nuestros stickers llevan laminado BOPP de alta calidad. Los dos cortes y los acabados mate y brillante cuestan lo mismo; el holográfico suma $0.50 por pieza.",
          "El troquelado corta el material y el respaldo siguiendo la silueta del diseño: cada sticker queda individual, ideal para sellar una bolsita o pegarlo en una copa. El semitroquelado corta solo el material y deja el respaldo, útil si los vas a entregar en hoja o los vas a pegar uno por uno. Hay más detalle en [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "El vinil es premium y resiste el agua, el sol y los rayones. Las etiquetas con tu logo también son resistentes al agua. Si dudas entre vinil y papel, revisa las [diferencias entre vinil y papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Cómo funciona pedir stickers personalizados en línea",
        body: [
          "Mandas tu diseño y la cantidad por WhatsApp o desde la tienda en línea, te confirmamos el precio y te enviamos una prueba digital antes de imprimir. Puedes pedir ajustes de tamaño o color; cuando la apruebas, se produce y se envía a cualquier parte de México.",
          "La prueba digital llega normalmente en un máximo de 24 horas después de tu pago e incluye hasta 2 rondas de ajustes. Para saber cuándo te llega tu pedido, revisa [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
      {
        heading: "Qué stickers pedir para una boda, baby shower, posada o regalo",
        body: [
          "Para un evento, lo importante es que el sticker tenga un uso claro: sellar una bolsita, cerrar una caja de regalo, acompañar un detalle de mesa o pegar uno en una copa. Con ese uso defines el tamaño y la cantidad, que cuadras al número de invitados desde 40 piezas en vinil.",
          "Por ejemplo, un diseño con los nombres y la fecha para los recuerdos de una boda o un bautizo, o el personaje favorito del festejado en un cumpleaños. Para un regalo, una foto de tu mascota o de un ser querido convertida en sticker troquelado. Más ideas en [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas), [recuerdos de baby shower](/blog/recuerdos-baby-shower-personalizados) y [stickers para mascotas](/blog/stickers-personalizados-para-mascotas).",
          "Algunas plataformas muestran otros usos de evento, como reservas (save the date), invitaciones, tarjetas de agradecimiento y name tags, siguiendo la temática o los colores elegidos. Cuéntanos tu idea y la fecha por WhatsApp y revisamos contigo el diseño y los tiempos.",
          "Si organizas el evento de otra persona, como wedding planner o planner de eventos, mándanos por WhatsApp el diseño que aprobó tu clienta, la cantidad y la fecha. Si es un evento de tu empresa, como una [posada con detalles personalizados](/blog/detalles-posada-empresa-personalizados), suma tu logo y la cantidad según los asistentes. Trabajamos con prueba digital y trato directo, así cada evento queda con su propio diseño y sin sorpresas.",
        ],
      },
      {
        heading: "Impresión de stickers troquelados: qué incluye tu pedido",
        body: [
          "Un pedido de stickers troquelados incluye el vinil premium con laminado BOPP de alta calidad, el corte a la silueta de tu diseño, el acabado que elijas (mate, brillante u holográfico) y una prueba digital antes de imprimir, con hasta 2 rondas de ajustes. Todo eso ya está en el precio por pieza.",
          `Lo único que suma al total es el acabado holográfico ($0.50 por pieza) y el envío, que es gratis desde $${FREE_SHIPPING_THRESHOLD} MXN. El corte, ya sea troquelado o semitroquelado, cuesta lo mismo.`,
        ],
      },
      {
        heading: "Cómo es el proceso de impresión de stickers troquelados, paso a paso",
        body: [
          `Son seis pasos: eliges producto, tamaño y cantidad; mandas tu diseño, personaje o foto; recibes la prueba digital, normalmente en un máximo de 24 horas después del pago; la apruebas o pides ajustes; se produce en ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles desde que la apruebas; y se envía a todo México en ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
          "No se imprime nada sin tu aprobación. Si prefieres entender primero la diferencia entre los cortes, lee [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Ejemplos reales de stickers troquelados",
        body: [
          "En la [galería](/galeria) puedes ver trabajos reales de vinil troquelado: planillas con personajes, un termo y una laptop cubiertos de stickers, siluetas de mascotas hechas con fotos de clientes y logos en bolsas de café. Sirve para ver tamaños, acabados y recortes antes de decidir cómo quieres los tuyos, sea para un evento o para un regalo.",
        ],
      },
      {
        heading: "Cuánto antes pedir tus stickers personalizados",
        body: [
          "Pide con margen: el pedido se produce sobre pedido y el reloj empieza cuando apruebas la prueba digital, no cuando pagas. Cuéntanos la fecha de tu evento por WhatsApp y revisamos contigo los tiempos de producción y envío antes de que apruebes.",
          "Un orden que funciona: primero decide el diseño y la cantidad, luego envía tu diseño, revisa la prueba digital con calma (incluye hasta 2 rondas de ajustes) y solo entonces apruébala.",
        ],
      },
      {
        heading: "Dónde imprimir stickers personalizados en Guadalajara y el resto de México",
        body: [
          "Producimos en Guadalajara, Jalisco, y enviamos a todo México; si estás en la zona metropolitana puedes recoger en una de las 11 sucursales Casa Blanca. Todo el proceso es a distancia, así que pedir desde otra ciudad es igual de fácil.",
          "El envío a domicilio cuesta $199 MXN y la recolección en sucursal Casa Blanca cuesta $20 MXN; ambos son gratis desde $750 MXN.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["yume-vs-imprentas-online-stickers", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers", "stickers-para-bodas-eventos-y-fiestas", "impresion-de-stickers-para-eventos", "cuanto-cuesta-imprimir-stickers", "stickers-personalizados-para-negocios-guadalajara", "etiquetas-stickers-personalizados-cerca-de-mi-guadalajara"],
    sources: [
      { label: "Sticker Mule México: etiquetas para baby shower", url: "https://www.stickermule.com/mx/uses/baby-shower-labels" },
      { label: "Vistaprint México: stickers para fiestas", url: "https://www.vistaprint.com/es/etiquetas-adhesivos/adhesivos-personalizados/stickers-para-fiestas" },
      { label: "Mercado Libre México: tienda de stickers para eventos", url: "https://www.mercadolibre.com.mx/tienda/linmago" },
      { label: "Etsy: tienda de stickers con sede en Mérida, México", url: "https://www.etsy.com/shop/CustomStickerAndTag" },
    ],
    faq: [
      {
        q: "¿Dónde mandar hacer stickers personalizados para un evento?",
        a: "Tienes tres opciones: plataformas internacionales de impresión, marketplaces con catálogo y un estudio que diseña contigo. Para un evento con fecha, compara el mínimo de piezas, si hay prueba digital y si el tiempo de producción está publicado. En Yume se producen en Guadalajara, con prueba digital y envío a todo México.",
      },
      {
        q: "¿Qué mínimo piden las plataformas internacionales?",
        a: "En las páginas que revisamos, una pide mínimo de 50 piezas y otra de 25. En Yume el mínimo es de 40 piezas en vinil y de 50 en etiquetas con tu logo.",
      },
      {
        q: "¿Sirve un marketplace para stickers de un evento?",
        a: "Hay muchos vendedores con stickers para vasos, dulceros y etiquetas temáticas. En las tiendas que revisamos el modelo es de catálogo y plantillas, con poca personalización real y sin trato directo de diseño. Si quieres tu propio diseño, conviene un estudio con prueba digital.",
      },
      {
        q: "¿Trabajan con wedding planners y planners de eventos?",
        a: "Sí. Mándanos por WhatsApp el diseño que aprobó tu clienta, la cantidad y la fecha. Trabajamos con prueba digital y trato directo, así cada evento queda con su propio diseño.",
      },
      {
        q: "¿Qué incluye el precio de los stickers troquelados?",
        a: "Incluye el vinil premium con laminado BOPP, el corte a la silueta, el acabado mate o brillante y la prueba digital con hasta 2 rondas de ajustes. Solo el acabado holográfico y el envío suman al total.",
      },
      {
        q: "¿Cuánto tarda la impresión de stickers troquelados?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, la producción toma ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles y el envío a todo México ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max}.`,
      },
      {
        q: "¿Puedo ver ejemplos de stickers troquelados ya hechos?",
        a: "Sí, en la galería de Yume hay trabajos reales: planillas de personajes, mascotas hechas con fotos de clientes, laptops, termos y logos en bolsas.",
      },
      {
        q: "¿Cuántos stickers mínimo puedo pedir?",
        a: "El mínimo es de 40 piezas en stickers de vinil y de 50 piezas en etiquetas con tu logo. Se venden por cantidad de piezas, no por planilla, y puedes escribir la cantidad exacta que necesitas.",
      },
      {
        q: "¿Cuánto cuestan 100 stickers personalizados?",
        a: "Stickers de vinil desde $3.50 c/u y etiquetas con tu logo desde $3 c/u, según el tamaño (chico hasta 4 cm, mediano de 5 a 6 cm, grande de 7 a 8 cm). Por ejemplo, 100 stickers de vinil chicos son $350 y 100 medianos son $500.",
      },
      {
        q: "¿Qué debo enviar para pedir mis stickers?",
        a: "Tu diseño, logo, foto o una referencia, el tamaño aproximado y la cantidad. No tiene que estar terminado: con una referencia o un boceto podemos empezar a cotizar y ajustar en la prueba digital.",
      },
      {
        q: "¿Qué diferencia hay entre troquelado y semitroquelado?",
        a: "El troquelado corta el material y el respaldo siguiendo la silueta, y deja cada sticker individual. El semitroquelado corta solo el material y deja el respaldo. En Yume eliges uno u otro al pedir y el precio es el mismo.",
      },
      {
        q: "¿Veo cómo quedan antes de imprimir?",
        a: "Sí. Te mandamos una prueba digital, normalmente en un máximo de 24 horas después de tu pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Los stickers resisten el agua y el sol?",
        a: "Los stickers de vinil son de vinil premium resistente al agua, al sol y a rayones. Las etiquetas con tu logo son resistentes al agua.",
      },
      {
        q: "¿Puedo elegir troquelado o semitroquelado y el acabado?",
        a: "Sí, eliges el tipo de corte (troquelado o semitroquelado) y el acabado (mate, brillante u holográfico) al pedir. El holográfico suma $0.50 por pieza; los demás no.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota o un personaje?",
        a: "Sí. Envíanos la foto o la referencia y te preparamos una prueba digital antes de imprimir. También puedes pedirlos con personajes o diseños propios.",
      },
      {
        q: "¿Puedo pedir stickers para una boda o un evento?",
        a: "Sí. Puedes pedirlos con los nombres de los festejados, una fecha o un diseño de la ocasión, desde 40 piezas en vinil. Cuéntanos la fecha de tu evento por WhatsApp y revisamos contigo los tiempos.",
      },
      {
        q: "¿Cuánto cuesta el envío y hay recolección en Guadalajara?",
        a: "El envío a domicilio a todo México cuesta $199 MXN y es gratis desde $750 MXN. Si estás en Guadalajara o su zona metropolitana, puedes recoger en una de las 11 sucursales Casa Blanca por $20 MXN, también gratis desde $750 MXN.",
      },
    ],
  },
  {
    slug: "cuanto-tarda-un-pedido-de-stickers-personalizados",
    title: "¿Cuánto tarda un pedido de stickers personalizados en llegar? Tiempos reales",
    metaTitle: "Cuánto tarda un pedido de stickers personalizados",
    description:
      "Cuánto tarda un pedido de stickers personalizados en Yume: prueba digital, producción y envío a todo México o recolección en Guadalajara.",
    category: "Guías",
    publishedAt: "2026-10-06",
    modifiedAt: "2026-11-30",
    intro:
      "Si necesitas tus stickers para una fecha, ya sea una boda, un cumpleaños, un baby shower, un evento de tu empresa o un lanzamiento, lo primero es saber cuántos días tarda cada etapa. Estos son los tiempos reales de un pedido en Yume, desde que pagas hasta que lo tienes en tus manos, y cómo contar hacia atrás desde tu fecha para pedir a tiempo.",
    sections: [
      {
        heading: "¿Cuánto tarda en llegar un pedido de stickers personalizados?",
        body: [
          `Desde que apruebas la prueba digital, un pedido tarda ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en llegar a tu domicilio en cualquier parte de México, o ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles si lo recoges en una sucursal Casa Blanca en Guadalajara. La prueba digital llega normalmente en un máximo de 24 horas después del pago. ${EVENT_LEAD.es}`,
          "La cuenta completa tiene cuatro partes: la prueba digital, tu aprobación, la producción y el envío o la recolección. La tabla muestra el tiempo de cada etapa; el total empieza a contar cuando apruebas la prueba, no cuando pagas.",
        ],
        table: {
          headers: ["Etapa", "Tiempo"],
          rows: [
            ["Prueba digital (incluye hasta 2 rondas de ajustes)", "Normalmente en un máximo de 24 horas después del pago"],
            ["Producción", `${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba`],
            ["Envío a domicilio (todo México)", `${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles`],
            ["Recolección en sucursal Casa Blanca (Guadalajara)", `${PICKUP_EXTRA_DAYS} día hábil`],
            ["Total desde que apruebas la prueba", `${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles a domicilio · ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} en sucursal`],
          ],
        },
      },
      {
        heading: "Las etapas de tu pedido, una por una",
        body: [
          "Un pedido de stickers pasa por la prueba digital, tu aprobación, la producción y la entrega, ya sea a domicilio o en sucursal. La prueba llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. Nada se imprime sin tu aprobación, y el reloj de producción empieza cuando la apruebas.",
          "Prueba digital: es la imagen de cómo quedará tu sticker. Si quieres un cambio, puedes pedirlo, hasta 2 rondas de ajustes.",
          `Producción: cuando apruebas la prueba, tu pedido entra a producción, que toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles. ${EVENT_LEAD.es}`,
          `Entrega: el envío a domicilio a todo México suma de ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles. Si recoges en una sucursal Casa Blanca de Guadalajara, se suma ${PICKUP_EXTRA_DAYS} día hábil.`,
        ],
      },
      {
        heading: "Qué hace que tarde más o menos",
        body: [
          "Lo que más mueve el plazo es qué tan rápido apruebas la prueba digital, porque el reloj de producción empieza ahí y no cuando pagas. Los días son hábiles: los fines de semana no cuentan, y los festivos tampoco están contados en la estimación, así que es un cálculo aproximado.",
          "Si pides ajustes en la prueba, tu aprobación puede llegar más tarde, y con ella el inicio de la producción.",
          "Elegir envío a domicilio o recolección en Guadalajara también cambia el total, como ves en la tabla.",
        ],
      },
      {
        heading: "Qué eliges antes de pagar: corte, acabado y tamaño",
        body: [
          "Antes de pagar eliges la cantidad, el tamaño, el tipo de corte y el acabado de tus stickers. El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Decidirlo desde el primer mensaje te ayuda a planear tus fechas con claridad.",
          "Los tamaños son chico (hasta 4 cm), mediano (de 5 a 6 cm) y grande (de 7 a 8 cm). Para elegir el corte, revisa [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers); para ver cuánto cuesta cada tamaño, consulta [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
      },
      {
        heading: "Cómo planear hacia atrás desde la fecha de tu evento",
        body: [
          `Parte de la fecha de tu evento y cuenta hacia atrás: primero el envío o la recolección, luego los ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles de producción y, antes de todo, los días que tardes en aprobar la prueba digital. Con esa suma sabes qué día debes pagar, y conviene dejar un margen por si pides un ajuste. ${EVENT_LEAD.es}`,
          `En un envío a domicilio, la estimación va de ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles desde la aprobación; en recolección, de ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS}. A esa cifra súmale los días que tardes tú en revisar y aprobar la prueba.`,
          "Esta cuenta sirve para una boda, un cumpleaños, un baby shower o un evento de empresa. Si organizas varios eventos, haz la misma cuenta para cada uno, con su propia fecha.",
          "Cuando tengas la fecha clara, elige entre [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), para cualquier diseño, personaje o foto, y [stickers con tu logo](/productos/stickers-logo-personalizado), para tu marca o tu evento. Todos nuestros stickers llevan laminado BOPP de alta calidad, y el acabado lo eliges tú.",
        ],
      },
      {
        heading: "Qué avisarnos si tu pedido es para un evento",
        body: [
          "Si tu pedido es para una boda, un cumpleaños, un baby shower o un evento de tu empresa, avísanos la fecha desde el primer mensaje. Con ese dato revisamos contigo si el calendario alcanza, antes de que pagues. Es la forma más segura de evitar sorpresas cuando el evento no se puede mover.",
          "Si tu fecha es muy justa, escríbenos por WhatsApp antes de pagar y revisamos juntos si alcanza. Cuéntanos también si prefieres envío a domicilio o recolección en Guadalajara, porque cambia la cuenta.",
          "Para ideas de uso, revisa [stickers para bodas, eventos y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas) e [impresión de stickers para eventos](/blog/impresion-de-stickers-para-eventos). Si todavía estás comparando opciones, mira [dónde imprimir stickers en México](/blog/donde-imprimir-stickers-personalizados-mexico) y [Yume frente a otras imprentas](/blog/yume-vs-imprentas-online-stickers).",
        ],
      },
      {
        heading: "¿Y si estoy en Guadalajara?",
        body: [
          "Puedes elegir recoger tu pedido en una de las sucursales Casa Blanca de la zona metropolitana: se suma solo 1 día hábil a la producción. La recolección cuesta $20 MXN y es gratis en compras de $750 MXN o más, igual que el envío a domicilio.",
          "Son 11 sucursales Casa Blanca en la zona metropolitana de Guadalajara, así que puedes elegir la que te quede más cerca.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["donde-imprimir-stickers-personalizados-mexico", "yume-vs-imprentas-online-stickers", "cuanto-cuesta-imprimir-stickers", "troquelado-vs-semitroquelado-stickers", "impresion-de-stickers-para-eventos"],
    faq: [
      {
        q: "¿Cuánto tarda un pedido de stickers personalizados?",
        a: `Desde que apruebas la prueba digital, tarda ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles a domicilio en cualquier parte de México, o ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles si recoges en una sucursal Casa Blanca en Guadalajara. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Cuándo empieza a contar el tiempo de producción?",
        a: "Empieza cuando apruebas la prueba digital, no cuando pagas. Cuanto más rápido la revises y apruebes, antes entra tu pedido a producción.",
      },
      {
        q: "¿Cuánto tarda la prueba digital?",
        a: "La prueba digital llega normalmente en un máximo de 24 horas después de tu pago, e incluye hasta 2 rondas de ajustes.",
      },
      {
        q: "¿Se imprime algo antes de que apruebe la prueba?",
        a: "No. No imprimimos nada sin tu aprobación de la prueba digital.",
      },
      {
        q: "¿Los fines de semana y los festivos cuentan en los plazos?",
        a: "Los plazos son en días hábiles, así que los fines de semana no cuentan. Los días festivos no están contados en la estimación, por eso es un cálculo aproximado.",
      },
      {
        q: "¿Cuánto tarda si recojo mi pedido en Guadalajara?",
        a: `Se suma ${PICKUP_EXTRA_DAYS} día hábil a la producción si recoges en una sucursal Casa Blanca de la zona metropolitana de Guadalajara. La recolección cuesta $20 MXN y es gratis en compras de $750 MXN o más.`,
      },
      {
        q: "¿Qué tipos de corte y acabado puedo elegir?",
        a: "El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Todos los stickers llevan laminado BOPP de alta calidad.",
      },
      {
        q: "¿Cuánto cuesta el envío a domicilio?",
        a: "El envío a domicilio a todo México cuesta $199 MXN y es gratis en compras de $750 MXN o más.",
      },
      {
        q: "¿Qué hago si mi evento tiene una fecha muy justa?",
        a: "Escríbenos por WhatsApp antes de pagar, con la fecha de tu evento, y revisamos juntos si alcanza.",
      },
    ],
  },
  {
    slug: "troquelado-vs-semitroquelado-stickers",
    title: "Troquelado vs semitroquelado: qué tipo de corte elegir para tus stickers",
    metaTitle: "Troquelado vs semitroquelado: cuál elegir en stickers",
    description:
      "Troquelado vs semitroquelado (die cut y kiss cut): qué cambia, cuál elegir para souvenirs y eventos, y cómo pedirlo en Yume con prueba digital.",
    category: "Guías",
    publishedAt: "2026-10-16",
    modifiedAt: "2026-11-10",
    intro:
      "Al pedir stickers personalizados te topas con dos palabras: troquelado y semitroquelado. En Yume hacemos los dos y tú eliges al pedir. Esta guía explica qué es cada uno, en qué se diferencian y cuál te conviene según el uso que le vas a dar, sea un souvenir de boda, un detalle para tus invitados, un regalo o el empaque de tu marca.",
    sections: [
      {
        heading: "Troquelado vs semitroquelado: qué es cada corte",
        body: [
          "En el troquelado (die cut) el corte atraviesa el vinil y también la base, así que cada sticker queda como una pieza suelta. En el semitroquelado (kiss cut) el corte atraviesa solo el vinil y la base queda entera alrededor del diseño. En ambos casos la forma sigue el contorno de tu diseño.",
          "Dicho de otra forma: en un sticker troquelado cada pieza queda separada de su base y la recibes suelta, con la forma exacta de tu logo, personaje o foto, lista para usar.",
          "En un sticker semitroquelado el contorno queda marcado en el vinil, pero la hoja de respaldo sigue entera. Los despegas uno por uno cuando los vas a usar, y esa hoja entera hace más fácil despegarlos y manipularlos.",
        ],
        table: {
          headers: ["Aspecto", "Troquelado (die cut)", "Semitroquelado (kiss cut)"],
          rows: [
            ["Qué se corta", "Vinil y base, por completo", "Solo el vinil; la base queda entera"],
            ["Cómo lo recibes", "Cada sticker suelto", "Stickers sobre su hoja de respaldo"],
            ["Forma del sticker", "La del diseño", "La del diseño"],
          ],
        },
      },
      {
        heading: "¿Cuál conviene según el uso?",
        body: [
          "Elige troquelado si el sticker se entrega o se pega de uno en uno, y semitroquelado si quieres tenerlos juntos y protegidos hasta usarlos. Los dos usan el mismo vinil premium y la misma forma de tu diseño: lo que cambia es el corte y cómo recibes el pedido.",
          "El troquelado conviene sobre todo cuando la forma del sticker es parte del diseño, porque cada pieza ya viene recortada y lista para usar: un sello para cerrar una bolsa, un regalo para un cliente o un detalle para cada invitado.",
          "El semitroquelado conviene cuando quieres tus stickers juntos y ordenados hasta usarlos: para llevarlos a un bazar o una feria, repartirlos en un evento o guardar una cantidad para ir usándola.",
          "Si no estás seguro, piensa en cómo vas a usarlos: uno por uno, o en tanda.",
        ],
        table: {
          headers: ["Si tu caso es...", "Te conviene"],
          rows: [
            ["Cada persona recibe su sticker suelto", "Troquelado"],
            ["Vas a repartir o colocar los stickers desde una hoja", "Semitroquelado"],
            ["La forma recortada es parte del diseño", "Troquelado"],
            ["Quieres despegarlos con más facilidad", "Semitroquelado"],
          ],
        },
      },
      {
        heading: "¿Qué corte conviene para souvenirs, bodas y eventos?",
        body: [
          "Para un evento, el troquelado suele ser lo más práctico si cada invitado se lleva su sticker, y el semitroquelado si tú o tu planner van a repartirlos o a colocarlos en la mesa. Es una guía de uso, no una regla: cualquiera de los dos funciona en un evento.",
          "Imagina un sticker con el nombre de los novios y la fecha para cerrar la bolsita de un recuerdo, o uno con el nombre del festejado para la mesa de dulces. En esos casos el troquelado llega listo para pegar, sin que nadie tenga que cortar nada.",
          "Si vas a armar los detalles con calma antes del evento, por ejemplo pegando un sticker en cada caja o bolsa en una tarde, el semitroquelado te los deja ordenados en su hoja mientras trabajas.",
          "Una referencia: según una referencia del sector, el respaldo sobrante del semitroquelado puede llevar información extra, como un logo o instrucciones de cuidado. Si te interesa usar el respaldo así, escríbenos por WhatsApp antes de pagar y lo revisamos. Para más ideas de uso, lee nuestra [guía de stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "¿Qué corte conviene para tu marca, empaque o regalos?",
        body: [
          "Si vas a sellar empaques o pegar etiquetas una por una, el troquelado te ahorra pasos. Si vas a llevar stickers a una feria o repartirlos en tanda, el semitroquelado los mantiene juntos. En ambos casos eliges el corte en la página del producto antes de pagar.",
          "Para el logo de tu negocio, la opción es [Stickers y Etiquetas con tu Logo](/productos/stickers-logo-personalizado). Para un personaje, una mascota, una foto o cualquier otro diseño, es [Stickers de Vinil Personalizados](/productos/stickers-vinil-impermeable). Los dos aceptan los dos cortes, así que la decisión del producto y la del corte son independientes.",
          "En Yume los stickers se venden por cantidad de piezas, no por planilla. Si tu duda es entre vinil y papel, revisa la comparación de [stickers de vinil vs papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Cómo elegir el tipo de corte al pedir",
        body: [
          "Eliges el corte, Troquelado o Semitroquelado, en la página del producto antes de agregar al carrito, junto con el acabado: mate, brillante u holográfico. Todos nuestros stickers llevan laminado BOPP de alta calidad. Lo que elijas queda guardado en tu pedido, y antes de imprimir recibes una prueba digital para confirmar cómo se ve.",
          "El acabado holográfico tiene un costo extra de $0.50 por pieza, que ves al elegirlo. El corte no agrega costo por pieza.",
          "La prueba digital llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. Nada se imprime sin tu aprobación, así que si compras para un cliente o para una clienta, puedes mostrarle el diseño antes de producir.",
          "Si tienes dudas sobre cuál te conviene para tu caso, escríbenos por WhatsApp antes de pagar y lo revisamos contigo.",
        ],
      },
      {
        heading: "¿Cuánto cuestan los stickers troquelados y semitroquelados?",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} MXN en Stickers de Vinil Personalizados y $${priceOf("stickers-logo-personalizado", 100)} MXN en Stickers y Etiquetas con tu Logo. El mínimo de compra es de 40 piezas en vinil y de 50 en etiquetas con logo.`,
          "Elegir troquelado o semitroquelado no cambia el precio base que ves en la tabla. Pide la cantidad exacta que necesitas: la eliges o la escribes al hacer tu pedido.",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "¿Cuánto tarda mi pedido y cómo lo recibo?",
        body: [
          `Desde que apruebas la prueba digital, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. Producimos en Guadalajara y enviamos a todo México, y los días se cuentan desde la aprobación de tu prueba.`,
          `El envío cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más. Si tu evento tiene fecha, calcula estos días hacia atrás y deja margen para la prueba digital. Para más detalle, lee [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).`,
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál es la diferencia entre troquelado y semitroquelado?",
        a: "El troquelado se corta por completo, vinil y base, y lo recibes suelto. El semitroquelado se corta solo en el vinil y llega pegado a su hoja de respaldo. En ambos casos la forma sigue el contorno de tu diseño.",
      },
      {
        q: "¿Qué significan die cut y kiss cut?",
        a: "Son los nombres en inglés: die cut es troquelado y kiss cut es semitroquelado.",
      },
      {
        q: "¿Cuál se despega más fácil?",
        a: "El semitroquelado. Como el respaldo queda entero, este corte es más fácil de despegar y manipular.",
      },
      {
        q: "¿Qué se puede hacer con el respaldo del semitroquelado?",
        a: "Según una referencia del sector, el respaldo sobrante puede llevar información extra, como un logo o instrucciones de cuidado. Si quieres usarlo así en Yume, escríbenos por WhatsApp antes de pagar para confirmarlo.",
      },
      {
        q: "¿Puedo elegir el corte al pedir?",
        a: "Sí. En la página de Stickers de Vinil Personalizados y de Stickers y Etiquetas con tu Logo eliges Troquelado o Semitroquelado antes de agregar al carrito.",
      },
      {
        q: "¿El corte cambia el material o el precio?",
        a: "No. Los dos cortes se hacen en el mismo vinil premium. El corte es una decisión de diseño y uso, no cambia el precio base de la tabla.",
      },
      {
        q: "¿Qué acabados puedo elegir?",
        a: "Mate, brillante u holográfico. El holográfico cuesta $0.50 más por pieza.",
      },
      {
        q: "¿Cuánto cuestan?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} MXN en vinil y $${priceOf("stickers-logo-personalizado", 100)} MXN en etiquetas con logo. El mínimo es de 40 piezas en vinil y de 50 en etiquetas con logo.`,
      },
      {
        q: "¿Veo cómo queda antes de imprimir?",
        a: "Sí. Recibes una prueba digital, normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Cuánto tarda y cuánto cuesta el envío?",
        a: `Desde que apruebas la prueba, llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. El envío cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "stickers-para-bodas-eventos-y-fiestas", "cuanto-tarda-un-pedido-de-stickers-personalizados", "donde-imprimir-stickers-personalizados-mexico"],
  },
  {
    slug: "cuanto-duran-los-tatuajes-temporales-y-como-quitarlos",
    title: "¿Cuánto duran los tatuajes temporales y cómo se quitan?",
    metaTitle: "Cuánto duran los tatuajes temporales y cómo quitarlos",
    description:
      "Cuánto duran los tatuajes temporales, de qué depende, cómo aplicarlos y quitarlos con aceite, y por qué conviene evitar la henna negra.",
    category: "Guías",
    publishedAt: "2026-10-17",
    modifiedAt: "2026-11-18",
    intro:
      "Cuánto duran los tatuajes temporales es la duda más común antes de una fiesta, una boda o una activación. La respuesta corta: de 1 a 7 días, según el tipo de producto, la zona del cuerpo y cuánto se froten. Aquí encuentras una tabla por zona y tipo, qué los borra antes, cuándo aplicarlos antes de un evento, cómo quitarlos con calma y una alerta sobre la henna negra.",
    sections: [
      {
        heading: "¿Cuánto duran los tatuajes temporales?",
        body: [
          "Un tatuaje temporal dura entre 1 y 7 días, según el tipo y la zona. El papel de transferencia que usamos indica al menos 48 horas si no se frota, y las tiendas dan rangos de 3 a 7 días. Son referencias, no garantías: cambian con el roce, el agua y el producto.",
          "Para una fiesta, una boda o una activación de un día alcanza con holgura: son tatuajes pensados para celebraciones, no para durar semanas. Lo que más los acorta es el roce constante y la ropa apretada. Si los quieres para un evento, mira nuestros [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados).",
        ],
      },
      {
        heading: "Qué cambia la duración: zona del cuerpo y tipo de producto",
        body: [
          "La duración cambia sobre todo con la zona del cuerpo y con el tipo de producto. Donde hay roce, sudor o aceite el tatuaje se gasta antes; donde casi no hay fricción aguanta más. Una calcomanía, una tinta semipermanente y la henna no duran lo mismo, así que conviene saber cuál tienes.",
          "Ink-Bond explica que los semipermanentes duran más porque tiñen la capa superior de la piel, pero no da una cifra de días. Son estimaciones de un vendedor, sin estudio independiente, así que tómalas como orientación.",
        ],
      },
      {
        heading: "Duración por zona del cuerpo y por tipo de tatuaje",
        body: [
          "Según Ink-Bond, un vendedor de tatuajes temporales, la muñeca dura de 2 a 4 días como máximo y la cara de 1 a 3 días. El brazo superior, el hombro, la espalda alta y la pantorrilla lateral aguantan más. Son estimaciones del vendedor, no una norma, y varían con el producto.",
          "La tabla resume los rangos de esa misma fuente. Úsala como referencia para planear, no como promesa.",
        ],
        table: {
          headers: ["Caso", "Duración orientativa", "Detalle"],
          rows: [
            ["Transfer estándar", "Unos 1 a 3 días", "Estimación de Ink-Bond"],
            ["Resistente al agua", "Unos 3 a 5 días si no se frota", "Estimación de Ink-Bond"],
            ["Actividad normal", "3 a 5 días, hasta 7 con cuidado", "Estimación de Ink-Bond"],
            ["Fricción fuerte o humedad constante", "1 a 2 días", "Estimación de Ink-Bond"],
            ["Muñeca", "2 a 4 días como máximo", "Lavado de manos, reloj y movimiento"],
            ["Cara", "1 a 3 días", "Sebo y desmaquillado"],
            ["Brazo superior, hombro, espalda alta y pantorrilla lateral", "Duran más que en muñeca y cara", "Zonas donde mejor aguantan según Ink-Bond"],
          ],
        },
      },
      {
        heading: "Qué hace que un tatuaje temporal se borre antes",
        body: [
          "Se borran antes por piel que no estaba limpia, mojarlos antes de que fijen, aplicar crema muy pronto, la fricción de toallas, la ropa ajustada o el equipo de gimnasio, y el sudor fuerte. Según Ink-Bond, la actividad con fricción fuerte o humedad constante los deja en 1 a 2 días.",
          "Nadar a diario acorta la duración y un baño caliente largo es arriesgado, según Ink-Bond. Una ducha rápida no es problema.",
        ],
      },
      {
        heading: "Cómo se aplican, paso a paso",
        body: [
          "Se aplican en cuatro pasos: retira la película de plástico, coloca el tatuaje con el diseño hacia la piel limpia y seca, humedece bien el papel con agua y presiona 20 a 30 segundos, y retira el papel con suavidad. Espera unos segundos a que seque antes de tocar el tatuaje.",
          "Ese es el procedimiento de la tarjeta de instrucciones que usamos en Yume. Dos detalles ayudan a que quede mejor: piel limpia, seca y sin crema antes de aplicar, y no mover el papel mientras lo presionas.",
        ],
      },
      {
        heading: "Cómo preparar la piel para que duren más",
        body: [
          "Para que duren más, las guías de tiendas recomiendan lavar la piel con agua y jabón, secarla por completo y no poner crema ni aceite antes, porque funcionan como barrera contra el adhesivo. También sugieren evitar el roce, el sol y el agua después de aplicar. Es consejo de vendedores, no de un estudio.",
          "Si vas a usar el tatuaje en una fiesta, aplícalo con la piel recién lavada y seca, y deja las cremas y los aceites para después, cuando quieras quitarlo.",
        ],
      },
      {
        heading: "Cuándo aplicarlo antes de una fiesta, boda o posada",
        body: [
          "Aplícalo el mismo día del evento o el anterior, sobre piel limpia, seca y sin crema. Ink-Bond recomienda esperar de 6 a 8 horas antes de bañarse, y estima 1 a 3 días para un transfer estándar. Con esos tiempos, un evento de una noche debería quedar cubierto.",
          "Evita los productos con aceite y la exfoliación antes de aplicarlo, y si se moja, seca a toques sin frotar.",
        ],
      },
      {
        heading: "Cómo se quitan los tatuajes temporales",
        body: [
          "Para quitarlo, lo habitual es usar aceite de bebé, de coco o de oliva: se aplica sobre el tatuaje, se deja actuar un momento, se frota suave con algodón y se lava con agua y jabón. No hace falta raspar ni usar objetos.",
          "El alcohol isopropílico es más fuerte y reseca la piel. Úsalo con moderación, pruébalo antes en una zona pequeña, no lo acerques a los ojos ni a mucosas y no lo uses sobre piel irritada.",
          "Después de quitar el tatuaje, conviene hidratar la piel. Repite el paso con aceite si todavía queda diseño.",
        ],
      },
      {
        heading: "Henna negra: por qué no es lo mismo que un tatuaje temporal",
        body: [
          "La «henna negra» no es lo mismo que un tatuaje temporal de transferencia. La FDA de Estados Unidos advierte que suele oscurecerse con PPD (parafenilendiamina), un tinte de cabello que la ley de ese país no permite en cosméticos para la piel. Es una advertencia estadounidense, no una norma mexicana.",
          "Las reacciones pueden aparecer de inmediato o hasta 2 a 3 semanas después. Incluyen enrojecimiento, ampollas, lesiones con secreción, pérdida de pigmento, más sensibilidad al sol y cicatrices permanentes; algunos casos necesitaron atención de urgencias. Quien se sensibiliza puede reaccionar también al látex, a tintes de cabello y a colorantes textiles.",
          "La FDA indica además que la henna tradicional está aprobada solo para el cabello, no para la piel.",
        ],
      },
      {
        heading: "Dónde se pueden poner y qué precauciones tener",
        body: [
          "En las fotos de nuestros pedidos se ven aplicados en el brazo, la muñeca, la mano, el cuello y la pierna. Son de uso externo: no se aplican en los ojos ni sobre piel lastimada. Si tienes piel sensible o alergias, prueba primero con uno pequeño; en niños, que un adulto los aplique y supervise.",
          "El fabricante del papel no indica una edad mínima ni publica certificaciones dermatológicas, así que preferimos decirlo tal cual en lugar de prometer lo que no podemos comprobar.",
        ],
      },
      {
        heading: "Tatuajes temporales personalizados para fiestas y eventos",
        body: [
          "En Yume hacemos tatuajes temporales a la medida con tu logo, tu diseño o tus fotos: estampillas, personajes, fotos de pareja o de infancia. Se cotizan por WhatsApp según diseño, tamaño y cantidad. La producción toma 2 a 3 días hábiles después del anticipo del 50% y enviamos a todo México o puedes recogerlos en Guadalajara.",
          "Puedes ver el servicio en [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados).",
          "Más ideas: [tatuajes para eventos](/blog/tatuajes-temporales-personalizados-para-eventos), [tatuajes para bodas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas) y [stickers de vinil](/productos/stickers-vinil-impermeable) con el mismo diseño.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["tatuajes-temporales-personalizados-para-eventos", "tatuajes-temporales-para-boda-eventos-y-fiestas", "stickers-para-bodas-eventos-y-fiestas"],
    faq: [
      {
        q: "¿Cuánto duran los tatuajes temporales?",
        a: "El fabricante del papel de transferencia que usamos indica que duran al menos 48 horas si no se frotan. Algunas tiendas dan un rango de 3 a 7 días para calcomanías. Es una referencia: cambia con la zona del cuerpo y el roce.",
      },
      {
        q: "¿Cuánto dura un tatuaje temporal en la muñeca o en la cara?",
        a: "Según Ink-Bond, en la muñeca dura de 2 a 4 días como máximo y en la cara de 1 a 3 días. Es una estimación de un vendedor y cambia con el producto.",
      },
      {
        q: "¿Qué acorta la duración de un tatuaje temporal?",
        a: "El roce constante, la ropa ajustada, el equipo de gimnasio, el sudor fuerte, los productos con aceite y la crema aplicada muy pronto. Según Ink-Bond, con fricción fuerte o humedad constante duran de 1 a 2 días.",
      },
      {
        q: "¿Cuándo puedo mojarlo después de aplicarlo?",
        a: "Ink-Bond recomienda esperar de 6 a 8 horas antes de bañarte. Una ducha rápida no es problema, pero un baño caliente largo es arriesgado.",
      },
      {
        q: "¿Cómo se quita un tatuaje temporal?",
        a: "Con aceite corporal, de bebé, de coco o de oliva: se aplica, se deja actuar un momento, se frota suave con algodón y se lava con agua y jabón. No hace falta raspar. Después conviene hidratar la piel.",
      },
      {
        q: "¿Puedo quitarlo con alcohol?",
        a: "El alcohol isopropílico es más fuerte y reseca la piel. Úsalo con moderación, prueba antes en una zona pequeña, no lo acerques a los ojos ni a mucosas y no lo uses sobre piel irritada.",
      },
      {
        q: "¿Qué es la henna negra y por qué se advierte sobre ella?",
        a: "Según la FDA de Estados Unidos, la henna negra suele oscurecerse con PPD, un tinte de cabello que la ley de ese país no permite en cosméticos para la piel. Las reacciones pueden aparecer hasta 2 a 3 semanas después.",
      },
      {
        q: "¿Se pueden poner a niños?",
        a: "Son de uso externo. Si hay piel sensible o alergias, prueba primero con uno pequeño, y en niños que un adulto los aplique y supervise. El fabricante del papel no indica una edad mínima.",
      },
      {
        q: "¿Puedo personalizar tatuajes temporales con mi logo?",
        a: "Sí. En Yume los hacemos a la medida con tu logo, tu diseño o tus fotos, y se cotizan por WhatsApp según diseño, tamaño y cantidad.",
      },
      {
        q: "¿Cuánto tarda un pedido de tatuajes temporales personalizados?",
        a: "La producción toma 2 a 3 días hábiles después del anticipo del 50%. Se cotizan por WhatsApp según diseño, tamaño y cantidad, y enviamos a todo México o puedes recogerlos en Guadalajara.",
      },
    ],
    serviceLink: { href: "/productos/tatuajes-temporales-personalizados", label: "Ver tatuajes temporales personalizados" },
    quoteMessage: "Hola, quiero cotizar tatuajes temporales personalizados.\n\nTamaño:\nCantidad:\n¿Ya tengo diseño? (sí / no):",
    sources: [
      { label: "Ink-Bond: cuánto duran los tatuajes temporales según tipo y zona de la piel", url: "https://www.ink-bond.com/en-ca/blogs/news/how-long-do-temporary-tattoos-last-by-type-skin-area" },
    ],
  },
  {
    slug: "etiquetas-escolares-personalizadas-guadalajara",
    title: "Etiquetas escolares personalizadas en Guadalajara: guía",
    metaTitle: "Etiquetas escolares personalizadas en Guadalajara",
    description: `Etiquetas escolares personalizadas en Guadalajara: qué llevan y cuándo pedirlas. Primeras 100 piezas chicas: $${priceOf("stickers-vinil-impermeable", 100)}, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-10-17",
    modifiedAt: "2026-11-28",
    intro:
      "Las etiquetas escolares son pegatinas con el nombre del niño (y a veces su grupo o un dibujo) para marcar cuadernos, loncheras, botellas y mochilas, y que nada se pierda ni se confunda en el salón. En Yume las hacemos en vinil, con el diseño que tú elijas. Esta guía explica qué llevan, en qué útiles se pegan, qué tamaños y acabados hay, cómo se piden, cuántas pedir, cuándo hacerlo en el ciclo 2026-2027 y cómo recibirlas en tu casa o en una sucursal en Guadalajara.",
    sections: [
      {
        heading: "Etiquetas escolares personalizadas: qué llevan",
        body: [
          "Una etiqueta escolar lleva, como mínimo, el nombre del niño o la niña en letra grande y fácil de leer. Muchas familias agregan el grado o el grupo, y un dibujo o ícono para que los más pequeños reconozcan sus cosas aunque todavía no lean. Tú decides el diseño.",
          "Si lo prefieres, también puedes poner un teléfono de contacto en las etiquetas de la mochila y la lonchera. Cuéntanos qué quieres incluir y lo preparamos contigo antes de imprimir.",
          "Para saber más sobre cómo marcar botellas, loncheras y mochilas, visita la guía de [etiquetas con nombre](/blog/etiquetas-con-nombre-para-botellas-loncheras-y-mochilas).",
        ],
      },
      {
        heading: "¿En qué útiles se pegan las etiquetas?",
        body: [
          "Las etiquetas escolares se pegan en cuadernos, libros, estuches, loncheras, botellas de agua, termos y mochilas. El vinil premium de Yume es resistente al agua, al sol y a los rayones, y según la ficha del producto aguanta bien en botellas y en superficies que se mojan o se exponen al sol.",
          "Para nombres y diseños, usa los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Para kits de una escuela o un grupo con logo, están las [etiquetas con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "¿Qué tamaños, corte y acabado puedes elegir?",
        body: [
          "Hay tres tamaños: chico de hasta 4 cm, mediano de 5 a 6 cm y grande de 7 a 8 cm. Al pedir eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Todas llevan laminado BOPP, y el holográfico tiene un costo extra por pieza.",
          "Para comparar los dos cortes, revisa [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Para decidir el material, revisa la diferencia entre [vinil y papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "¿Cómo se piden las etiquetas escolares personalizadas?",
        body: [
          "Se cotizan por WhatsApp: nos mandas el nombre o los nombres, el diseño que te gusta y cuántas piezas necesitas. Te mandamos una prueba digital, normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
          "Así se ve el precio por cantidad:",
        ],
        table: {
          ...sizeTable(["stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "¿Cuántas etiquetas pedir para el ciclo escolar?",
        body: [
          "La cantidad depende de cuántos útiles quieras marcar y para cuántos niños. El mínimo es de 40 piezas en stickers de vinil y de 50 en etiquetas con logo. Como se venden por cantidad de piezas y no por planilla, puedes pedir cerca del número que realmente necesitas.",
          "En los stickers de vinil puedes elegir la cantidad exacta o escribirla. Si ya tienes la lista de útiles, escríbenos con ella por WhatsApp y te ayudamos a calcular cuántas etiquetas necesitas.",
        ],
      },
      {
        heading: "¿Cuándo pedir etiquetas en el ciclo escolar 2026-2027?",
        body: [
          "El ciclo escolar 2026-2027 de educación básica empezó el 31 de agosto de 2026 y termina el 9 de julio de 2027. Con el ciclo en marcha, el pedido de regreso a clases ya pasó, pero hay tiempo para planear etiquetas nuevas o de reposición antes del 7 de enero de 2027.",
          "Estas son las fechas del calendario de la SEP que sirven para planear un pedido:",
        ],
        table: {
          headers: ["Fecha", "Qué pasa"],
          rows: [
            ["31 de agosto de 2026", "Inicio del ciclo escolar 2026-2027"],
            ["21 de diciembre de 2026 al 5 de enero de 2027", "Vacaciones de invierno"],
            ["7 de enero de 2027", "Regreso a clases"],
            ["22 de marzo al 3 de abril de 2027", "Semana Santa"],
            ["9 de julio de 2027", "Fin del ciclo escolar"],
          ],
        },
      },
      {
        heading: "¿Cómo recibir las etiquetas en Guadalajara o en todo México?",
        body: [
          `Desde que apruebas la prueba digital, el pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. Producimos en Guadalajara y puedes elegir la sucursal al pagar.`,
          "Para ver cada etapa, revisa [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados) de stickers personalizados.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuestan las etiquetas escolares personalizadas?",
        a: `Primeras 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} MXN. El precio depende del tamaño y de la cantidad.`,
      },
      {
        q: "¿Puedo pedir etiquetas con los nombres de varios hermanos?",
        a: "Sí. Mándanos por WhatsApp el nombre de cada uno, junto con el diseño que te gusta y la cantidad.",
      },
      {
        q: "¿Puedo usar un personaje, una mascota o una foto?",
        a: "Sí. Los stickers de vinil se personalizan con tu diseño, personaje o foto. Envíanos la imagen o una referencia.",
      },
      {
        q: "¿Puedo pedir una etiqueta de más de 8 cm o con una medida específica?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí, enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}, gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. En la zona metropolitana de Guadalajara también puedes recoger en una de las ${CASABLANCA_BRANCHES.length} sucursales Casa Blanca por $${CASABLANCA_PRICE}.`,
      },
    ],
    sources: [
      { label: "UnoTV: calendario escolar 2026-2027 de la SEP", url: "https://www.unotv.com/nacional/cuando-regresan-a-clases-sep-fija-la-fecha-para-iniciar-el-ciclo-escolar-2026-2027/" },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["etiquetas-con-nombre-para-botellas-loncheras-y-mochilas", "troquelado-vs-semitroquelado-stickers", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados"],
    serviceLink: { href: "/productos/stickers-vinil-impermeable", label: "Ver stickers de vinil personalizados" },
    quoteMessage: "Hola, quiero cotizar etiquetas escolares personalizadas.\n\nNombre(s):\nCantidad aproximada:\n¿Ya tengo diseño? (sí / no):",
  },
  {
    slug: "etiquetas-con-nombre-para-botellas-loncheras-y-mochilas",
    title: "Etiquetas con nombre para botellas, loncheras y mochilas: dónde pegarlas y cómo cuidarlas",
    metaTitle: "Etiquetas con nombre para botellas, loncheras y mochilas",
    description:
      "Dónde pegar etiquetas con nombre en botellas, loncheras y mochilas, cómo aplicarlas para que duren y qué diseño elegir. Vinil resistente al agua. Todos nuestros stickers llevan laminado BOPP de alta calidad, y el acabado lo eliges tú.",
    category: "Guías",
    publishedAt: "2026-10-17",
    modifiedAt: "2026-10-26",
    intro:
      "Una botella, una lonchera o una mochila sin nombre se pierde más fácil, y en un salón donde todos tienen la misma, se confunde. Una etiqueta con nombre lo resuelve en segundos. Esta guía explica dónde pegarla en cada objeto, cómo aplicarla para que dure, cómo cuidarla durante el ciclo escolar, qué diseño elegir, cuántas pedir y cuánto cuestan. Las hacemos en vinil resistente al agua, en Guadalajara, y enviamos a todo México.",
    sections: [
      {
        heading: "Dónde pegar la etiqueta con nombre en cada objeto",
        body: [
          "Pega la etiqueta en una parte lisa y plana de cada objeto: en el cuerpo de la botella o el termo, lejos de la tapa y de la base; en la tapa o en un costado liso de la lonchera; y en una zona plana por fuera de la mochila. Evita costuras, orillas y relieves, donde se despega primero.",
          "Si no quieres que el nombre se vea a simple vista, en la mochila también puedes pegarla por dentro. En el estuche, igual que en la lonchera, elige una parte lisa por fuera. La tabla resume dónde conviene en cada caso.",
        ],
        table: {
          headers: ["Objeto", "Dónde pegarla", "Evita"],
          rows: [
            ["Botella o termo", "En una parte lisa del cuerpo", "Cerca de la tapa y de la base"],
            ["Lonchera", "En la tapa o en un costado liso", "Costuras y orillas"],
            ["Mochila", "En una zona plana por fuera, o por dentro", "Bolsillos con relieve y costuras"],
            ["Estuche", "En una parte lisa por fuera", "Cierres y orillas"],
          ],
        },
      },
      {
        heading: "Cómo aplicar la etiqueta para que dure",
        body: [
          "Limpia y seca la superficie, despega el respaldo sin tocar el adhesivo y presiona desde el centro hacia las orillas para sacar el aire. Después espera un rato antes de mojarla por primera vez. Con ese cuidado, el vinil resistente al agua, al sol y a los rayones aguanta el uso diario.",
          "Primero, limpia el objeto y déjalo secar por completo. El adhesivo necesita una superficie limpia y seca para pegar bien.",
          "Segundo, despega el respaldo con cuidado y trata de no tocar el lado del adhesivo con los dedos. Coloca primero el centro de la etiqueta en el lugar elegido.",
          "Tercero, presiona con el dedo desde el centro hacia las orillas, para que salga el aire y quede pareja. Si la superficie es curva, como una botella, hazlo con calma y por partes.",
          "Por último, deja pasar un rato antes de mojarla o meterla a la mochila. Así el adhesivo se asienta antes del primer uso.",
        ],
      },
      {
        heading: "Cómo cuidar las etiquetas durante el ciclo escolar",
        body: [
          "El vinil que usamos resiste el agua, el sol y los rayones, según la ficha del producto, pero no es indestructible. Para que dure todo el ciclo, no raspes la etiqueta ni dejes el objeto en remojo largo. Si una orilla se levanta, revisa si quedó sobre una costura o un relieve.",
          "Las botellas y los termos son los objetos que más se mojan y se lavan, así que ahí conviene más el cuidado: lávalos con calma y no talles la etiqueta con una esponja áspera. En loncheras y mochilas, que se arrastran y se golpean, la mejor protección es haberlas pegado en una zona plana, lejos de las orillas.",
          "Si cambias de botella o de lonchera a mitad del ciclo, lo práctico es tener unas etiquetas de repuesto desde el principio.",
        ],
      },
      {
        heading: "Qué diseño elegir para una etiqueta con nombre",
        body: [
          "Elige letra grande y colores con buen contraste entre la letra y el fondo, para que el nombre se lea de lejos. A los más chicos les ayuda un dibujo para reconocer sus cosas; para los más grandes funciona mejor algo sencillo con nombre y apellido.",
          "Si son varios hermanos, pide un color distinto para cada uno: así saben cuál es la suya sin leer. También puedes agregar el grado o el grupo, o un teléfono de contacto en las etiquetas de la mochila y la lonchera.",
          "No necesitas tener el diseño listo. Cuéntanos qué nombre y qué estilo te gustan y te mandamos una prueba digital para aprobar antes de imprimir.",
        ],
      },
      {
        heading: "Cuántas etiquetas con nombre pedir",
        body: [
          "Cuenta cada objeto que quieres marcar, multiplícalo por el número de hijos y suma unas cuantas de repuesto. Se venden por cantidad de piezas, no por planilla, con un mínimo de 40 piezas, así que puedes pedir cerca del número que realmente necesitas.",
          "Un ejemplo: una botella, un termo, una lonchera, una mochila y un estuche son 5 etiquetas por niño; con dos hermanos son 10, y con repuestos para cuadernos y libros llegas a las 40 piezas del mínimo. Si además quieres marcar los útiles, lee nuestra guía de etiquetas escolares personalizadas, que incluye la cuenta completa.",
          "Si no sabes cuántas necesitas, escríbenos con tu lista de objetos y te ayudamos a calcularlo.",
        ],
      },
      {
        heading: "Cuánto cuestan las etiquetas con nombre y cómo cotizarlas",
        body: [
          `Las etiquetas de vinil personalizadas empiezan en 40 piezas. 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}. Mándanos por WhatsApp el nombre, el diseño y la cantidad, y te mandamos una prueba digital antes de imprimir.`,
          "La prueba llega normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación. Así se ve el precio por cantidad:",
        ],
        table: {
          ...sizeTable(["stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cuándo llegan y cuánto cuesta el envío",
        body: [
          `Desde que apruebas la prueba, el pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
          `El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y la recolección en sucursal $${CASABLANCA_PRICE}; en compras de $${FREE_SHIPPING_THRESHOLD} o más, ambos son gratis. Conviene pedirlas con unas semanas de anticipación al inicio de clases. Para ver cada etapa con detalle, revisa cuánto tarda un pedido de stickers personalizados.`,
          "Si te preguntas por qué usamos vinil y no papel, lo explicamos en la guía de vinil vs. papel. Y si lo que buscas son etiquetas para tu negocio y no para la escuela, mira cómo se piden en rollo, hoja o por pieza.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Dónde conviene pegar la etiqueta en una botella?",
        a: "En una parte lisa del cuerpo, lejos de la tapa y de la base. Evita costuras, orillas y relieves, que es donde la etiqueta se despega primero.",
      },
      {
        q: "¿Las etiquetas aguantan el agua?",
        a: "Se imprimen en vinil resistente al agua, al sol y a los rayones, según la ficha del producto. Aun así, no las raspes ni dejes el objeto en remojo largo.",
      },
      {
        q: "¿Cuánto cuestan las etiquetas con nombre?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}.`,
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "40 piezas. Se venden por cantidad de piezas, no por planilla, así que puedes pedir cerca del número que necesitas.",
      },
      {
        q: "¿Puedo ver la etiqueta antes de que se imprima?",
        a: "Sí. La prueba digital llega normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Cuánto tarda el pedido?",
        a: `Desde que apruebas la prueba, llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: `Sí, enviamos a todo México por $${NATIONAL_SHIPPING_PRICE}, gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. En la zona metropolitana de Guadalajara también puedes recoger en una de las ${CASABLANCA_BRANCHES.length} sucursales Casa Blanca por $${CASABLANCA_PRICE}.`,
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["etiquetas-escolares-personalizadas-guadalajara", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados", "impresion-de-etiquetas-rollo-hoja-o-por-pieza", "stickers-personalizados-para-mascotas"],
    serviceLink: { href: "/productos/stickers-vinil-impermeable", label: "Ver stickers de vinil personalizados" },
    quoteMessage: "Hola, quiero cotizar etiquetas con nombre para botellas, loncheras y mochilas.\n\nNombre(s):\nCantidad aproximada:\n¿Ya tengo diseño? (sí / no):",
  },
  {
    slug: "impresion-de-etiquetas-rollo-hoja-o-por-pieza",
    title: "Impresión de etiquetas personalizadas: en rollo, en hoja o por pieza",
    metaTitle: "Impresión de etiquetas: en rollo, en hoja o por pieza",
    description:
      "Impresión de etiquetas en rollo, en hoja o por pieza: cuál elegir según cantidad, diseños y material, con precios reales desde 50 piezas.",
    category: "Guías",
    publishedAt: "2026-10-20",
    modifiedAt: "2026-11-07",
    intro:
      "Cuando buscas dónde mandar a hacer la impresión de etiquetas, la primera decisión no es el diseño sino el formato: hay imprentas que trabajan etiquetas en rollo, otras que imprimen hojas completas y otras que te entregan cada etiqueta cortada a su forma. Cada formato tiene sentido para una necesidad distinta, ya sea el empaque de tu negocio, los detalles de una boda o el souvenir de un baby shower, y elegir el equivocado es la forma más común de pagar de más o de terminar con etiquetas que no te sirven.",
    sections: [
      {
        heading: "Impresión de etiquetas: qué cambia entre rollo, hoja y pieza",
        body: [
          "La diferencia está en cómo llegan y cómo se aplican. El rollo es una tira continua sobre un respaldo, pensada para tiradas largas y volúmenes altos. La hoja viene precortada y se despega a mano. La pieza se corta a la forma de tu diseño y la pides por cantidad exacta.",
          "La hoja es una opción para pruebas de diseño y tiradas cortas de temporada, y el rollo para pedidos grandes. La pieza cortada a la forma de tu diseño es lo que hacemos en Yume.",
          "Con estas tres ideas claras, el resto de la guía te ayuda a decidir según cantidad, forma de aplicación, número de diseños y material.",
        ],
      },
      {
        heading: "Etiquetas en rollo: para volumen y máquinas etiquetadoras",
        body: [
          "Las etiquetas en rollo convienen cuando repites el mismo diseño muchas veces y las aplicas con una máquina etiquetadora. Se pueden usar también a mano desde un soporte, pero su ventaja real aparece en tiradas largas. En Yume no tenemos rollo en el catálogo, así que escríbenos por WhatsApp antes de pedir si lo necesitas.",
          "Otra diferencia práctica es la impresión: un rollo imprimible necesita una impresora específica. Como referencia general, con prensas digitales no hay cargos por placas ni por cuatricromía, y con flexografía es probable que haya cargos extra.",
          "La contraparte es que se suelen trabajar en tirajes grandes del mismo diseño: si apenas estás arrancando o cambias de diseño seguido, terminas comprando más de las que vas a usar.",
        ],
      },
      {
        heading: "Etiquetas en hoja: varias en un mismo pliego",
        body: [
          "La hoja trae varias etiquetas precortadas en un pliego de 8.5 x 11 pulgadas que se despegan a mano. Es práctica para necesidades pequeñas u ocasionales y para probar un diseño, y se imprime en impresoras estándar de inyección de tinta o láser. Su límite son las medidas y formas ya definidas.",
          "Si estás pensando en imprimirlas en casa, en nuestra guía de [dónde imprimir stickers personalizados](/blog/donde-imprimir-stickers-personalizados-mexico) comparamos imprimir tú mismo contra mandarlas a hacer.",
        ],
      },
      {
        heading: "Etiquetas por pieza: cortadas a la forma de tu diseño",
        body: [
          "La etiqueta por pieza sigue la silueta de tu logo o diseño y la pides por cantidad exacta, no por hoja ni por rollo. Puedes elegir troquelado, con cada etiqueta suelta, o semitroquelado, cortada a la forma sobre su respaldo. Es el formato que trabajamos en Yume, desde 50 piezas con tu logo.",
          "Es el formato que mejor le queda a quien pega a mano y necesita variedad: empaques, bolsas, frascos, velas, cajas de envío o detalles de un evento. Pides sin comprometerte a un tiraje grande, y antes de imprimir te mandamos una prueba digital para aprobar.",
          "Puedes ver las [etiquetas con tu logo](/productos/stickers-logo-personalizado) o los [stickers de vinil](/productos/stickers-vinil-impermeable) con tu diseño, personaje o foto.",
        ],
      },
      {
        heading: "Etiquetas para eventos: por qué casi nunca necesitas rollo",
        body: [
          "Un evento suele pedir varios diseños en cantidades pequeñas: una para los souvenirs, otra para la mesa de dulces, otra para las copas. Por eso encaja mejor la hoja o la pieza, y el rollo se queda para repetir el mismo diseño muchas veces.",
          "Si tu boda, baby shower, bautizo o evento de empresa lleva un diseño distinto por cada detalle, con la etiqueta por pieza pides la cantidad exacta de cada uno: desde 50 piezas en las etiquetas con tu logo y desde 40 en los stickers de vinil con tu diseño.",
        ],
      },
      {
        heading: "Material y acabado: el formato no da la resistencia al agua",
        body: [
          "Lo que resiste el agua es el material, no el formato. Una etiqueta de papel no se vuelve impermeable, y los consejos para proteger la impresión funcionan mejor con base de película. Nuestras etiquetas son de vinil y resistentes al agua; si habrá hielo, hieleras o botellas frías, pide siempre un material resistente.",
          "Los Stickers de Vinil Personalizados además resisten el sol y los rayones. En acabado eliges mate, brillante u holográfico (el holográfico suma $0.50 por pieza). Todos nuestros stickers llevan laminado BOPP de alta calidad. La comparación completa está en nuestra guía de [vinil vs. papel](/blog/stickers-vinil-vs-papel-diferencias).",
          "Si imprimes en casa con inyección de tinta, Una guía recomienda usar el ajuste de papel fotográfico o brillante y dejar secar al menos unas horas, idealmente 24. Para protección extra menciona barniz en spray transparente brillante o una hoja de sobrecapa transparente.",
        ],
      },
      {
        heading: "Cuánto cuesta la impresión de etiquetas por pieza",
        body: [
          `100 piezas (tamaño chico): precios reales de nuestro catálogo en la tabla. El envío va aparte: $${NATIONAL_SHIPPING_PRICE} a todo México o $${CASABLANCA_PRICE} si recoges en una sucursal de Guadalajara, y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
          "El pedido mínimo es de 50 piezas en las etiquetas con tu logo y de 40 piezas en los stickers de vinil, así que pides cerca del número que de verdad vas a usar.",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cómo elegir en 4 preguntas",
        body: [
          "Cuatro preguntas resuelven casi todo: cuántas necesitas y de cuántos diseños, cómo las vas a pegar, qué forma tiene tu logo y si se van a mojar. Con esas respuestas sabes si te conviene rollo, hoja o pieza, sin comprar de más ni quedarte con etiquetas que no te sirven.",
          "¿Cuántas necesitas? Si son decenas o cientos, por pieza. Si son miles del mismo diseño cada mes, vale la pena cotizar en rollo.",
          "¿Cómo las vas a pegar? A mano: por pieza o en hoja. Con máquina etiquetadora: en rollo.",
          "¿Qué forma tiene tu logo? Si no es un rectángulo o un círculo, una etiqueta cortada a su forma se ve mucho mejor que un cuadro con fondo blanco alrededor.",
          "¿Se va a mojar o a manejar mucho? Entonces pide un material resistente, como el vinil, y no papel.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es mejor, etiquetas en rollo o en hoja?",
        a: "Depende de cómo las aplicas: en rollo si usas máquina etiquetadora o despachador y pides tirajes grandes del mismo diseño; en hoja o por pieza si las pegas a mano y necesitas cantidades más chicas.",
      },
      {
        q: "¿Puedo imprimir etiquetas en hoja con mi impresora de oficina?",
        a: "Como referencia general, las hojas de etiquetas se imprimen en impresoras estándar de inyección de tinta o láser, a diferencia de un rollo imprimible, que necesita una impresora específica.",
      },
      {
        q: "¿Cuál es el mínimo para imprimir etiquetas en Yume?",
        a: "50 piezas en las Etiquetas con tu Logo y 40 piezas en los Stickers de Vinil Personalizados.",
      },
      {
        q: "¿Cuánto cuestan 100 etiquetas personalizadas?",
        a: `100 piezas (tamaño chico): 100 etiquetas con tu logo cuestan $${priceOf("stickers-logo-personalizado", 100)} y 100 stickers de vinil con tu diseño cuestan $${priceOf("stickers-vinil-impermeable", 100)}.`,
      },
      {
        q: "¿Imprimen etiquetas en rollo?",
        a: "No tenemos etiquetas en rollo en el catálogo: trabajamos etiquetas troqueladas o semitroqueladas por pieza. Si tu producción usa etiquetadora, escríbenos por WhatsApp antes de pedir.",
      },
      {
        q: "¿Las etiquetas resisten el agua?",
        a: "Sí, todas nuestras etiquetas y stickers son de vinil resistente al agua. Lo que decide la resistencia es el material y no el formato: una etiqueta de papel no se vuelve impermeable.",
      },
      {
        q: "¿Cuánto tarda la impresión de mis etiquetas?",
        a: `La prueba digital llega en un máximo de 24 horas después del pago. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en una sucursal de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "donde-imprimir-stickers-personalizados-mexico"],

  },
  {
    slug: "etiquetas-navidenas-personalizadas",
    title: "Etiquetas para posada y fin de año personalizadas",
    metaTitle: "Etiquetas para posada y navideñas: PDF gratis o vinil",
    description:
      "Etiquetas para posada y fin de año: qué pedir para aguinaldos, bebidas e intercambio, con prueba digital y fechas. Vinil o PDF gratis.",
    category: "Guías",
    publishedAt: "2026-10-19",
    modifiedAt: "2026-11-17",
    intro:
      "Una posada tiene varios momentos que piden un detalle con nombre: el aguinaldo, la mesa de bebidas, el intercambio y el recuerdo del invitado. Las etiquetas para posada de Yume se hacen en vinil, con tu diseño y en la forma que quieras, para la familia, la escuela o la empresa. Aquí va qué etiqueta va en cada momento, qué material elegir, cuánto cuestan y cuándo pedirlas para que lleguen a tiempo.",
    sections: [
      {
        heading: "Qué llevan las etiquetas navideñas personalizadas",
        body: [
          "Las etiquetas navideñas personalizadas llevan un mensaje corto y un dibujo de temporada: un pino, una esfera, una estrella o un muñeco de nieve. También puedes sumar el nombre de cada persona, una foto o el logo de tu negocio con un toque navideño. Tú dices qué quieres decir y te mandamos una prueba digital.",
          "Algunos mensajes que funcionan bien son “Feliz Navidad”, “Con cariño de la familia López” o “Felices fiestas 2026”.",
          "La prueba digital llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
        ],
      },
      {
        heading: "En qué se usan las etiquetas para regalos y botellas",
        body: [
          "Las etiquetas navideñas se usan sobre todo en regalos, botellas, bolsitas de aguinaldo y dulceros de posada. También sirven para empaques y cajas de pedidos de diciembre. Como son de vinil, resistentes al agua, aguantan botellas que salen del refrigerador o bolsas que se mojan.",
          "Para regalos van en la caja o la bolsa, en vez de la tarjetita de papel que se pierde. Para botellas de vino, ponche o licor que vas a regalar, una etiqueta con el nombre de quien la recibe cambia por completo la presentación. En las bolsitas de aguinaldo y en los dulceros de la posada, la misma etiqueta une todo el set. Si quieres dulceros, revisa los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
          "Si tienes un negocio, puedes ponerlas en los empaques, bolsas y cajas de tus pedidos de diciembre, o en los regalos para tus clientes. Aquí hay más ideas de [stickers para empaques](/blog/stickers-para-empaques-de-negocio).",
        ],
      },
      {
        heading: "Etiquetas para posada: cuál va en cada momento",
        body: [
          "En una posada hay cuatro momentos naturales para una etiqueta: la bolsita de aguinaldo, la mesa de bebidas, el regalo del intercambio y el recuerdo que se lleva cada invitado. Con el mismo diseño y un texto distinto en cada una, toda la posada se ve planeada.",
          "Según la guía de posadas de Pluxee, los aguinaldos suelen ser bolsitas con dulces, cacahuates, mandarinas, tejocotes o fruta, y la fiesta suma piñata, ponche, tamales, pozole, juegos e intercambio de regalos. Varios de esos elementos admiten su propia etiqueta.",
          "Si en lugar de una fiesta grande haces una cena con invitados, el nombre de cada persona en su copa o en su regalo, con un mismo diseño en toda la mesa, logra el mismo efecto.",
        ],
        table: {
          headers: ["Momento", "Qué lleva la etiqueta", "Ejemplo de texto"],
          rows: [
            ["Aguinaldo", "Nombre del invitado y un mensaje corto", "“Feliz posada, Ana”"],
            ["Mesa de bebidas", "Nombre de la bebida o de la familia", "“Ponche de la familia López”"],
            ["Intercambio", "Para y De", "“Para: Luis. De: Marta”"],
            ["Recuerdo", "Nombre y evento", "“Posada, familia López”"],
          ],
        },
      },
      {
        heading: "Etiquetas para posada de empresa o de planner",
        body: [
          "Para una posada de empresa o de un evento que organiza una planner, la etiqueta lleva el nombre de la empresa, el nombre del evento y, si quieres, el de cada colaborador o invitado. Así cada regalo, bolsa y botella se identifica y el evento se ve cuidado de principio a fin.",
          "Runa HR señala que la posada y los regalos a empleados pueden ser deducibles como previsión social, y que los regalos y eventos para clientes también pueden serlo. Eso no significa que aplique de forma automática a las etiquetas: consulta a tu contador antes de decidir.",
          "Para ideas de regalos de empresa, revisa los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados). Si organizas varios eventos, mira la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) y cómo funciona la [prueba digital de eventos](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Qué etiqueta elegir según dónde va a estar",
        body: [
          "Si la etiqueta va en una botella con hielo o refrigerador, en una bolsa que se moja o en algo que se maneja mucho, elige vinil: es resistente al agua, al sol y a rayones. Si es una hoja para pocos regalos en interior, el PDF gratis puede bastar.",
          "Para el logo de tu negocio, usa las [etiquetas con tu logo](/productos/stickers-logo-personalizado). Para nombres, personajes, mascotas o fotos, elige los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Es el mismo tipo de vinil, con distinto mínimo y escalón de precio.",
        ],
      },
      {
        heading: "Etiquetas navideñas para imprimir gratis",
        body: [
          "Descarga nuestra hoja gratis en PDF: trae 12 etiquetas por hoja con espacio para “Para” y “De”, en una versión a color y otra en blanco y negro para que los niños las coloreen. Imprímela en tamaño carta, en cartulina o en papel adhesivo y recórtala por la línea punteada.",
          "Para muchos regalos, botellas o empaques, las de vinil impreso resisten el agua y llevan tu propio diseño, nombre o logo. Puedes ver trabajos reales en la [galería de trabajos](/galeria).",
        ],
      },
      {
        heading: "Forma, acabado y precio de las etiquetas en vinil",
        body: [
          "El corte sigue la forma de tu diseño: redondas, de esfera, de estrella o cuadradas. Eliges troquelado o semitroquelado al pedir. El acabado puede ser mate, brillante u holográfico, y el holográfico tiene un costo extra por pieza. Todos nuestros stickers llevan laminado BOPP de alta calidad.",
          `Primeras 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), con mínimo de 40 piezas, y $${priceOf("stickers-logo-personalizado", 100)} en las [etiquetas con tu logo](/productos/stickers-logo-personalizado), con mínimo de 50 piezas.`,
          "Si dudas entre los dos cortes, compara [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          ...sizeTable(["stickers-vinil-impermeable", "stickers-logo-personalizado"], [100], "es"),
        },
      },
      {
        heading: "Cómo pedir las etiquetas de tu posada por WhatsApp",
        body: [
          "Para pedir las etiquetas de tu posada, escríbenos por WhatsApp con la fecha del evento, los momentos en que usarás etiquetas (aguinaldo, bebidas, intercambio o recuerdo) y el texto de cada una. Con eso preparamos la prueba digital de cada etiqueta antes de producir.",
          "Si tu posada es de empresa, dinos el nombre de la empresa y del evento; si eres planner, el de cada cliente. Si también necesitas dulceros para los aguinaldos, puedes pedir todo junto desde la ficha de [dulceros personalizados](/productos/dulceros-personalizados).",
        ],
      },
      {
        heading: "Cuándo pedir tus etiquetas para posada antes de Navidad",
        body: [
          "Las posadas tradicionales van del 16 al 24 de diciembre, pero hoy muchas familias, escuelas y empresas hacen una sola en el mes. Por eso cuenta hacia atrás desde la fecha de tu evento, no desde el 16: resta el envío, la producción y la prueba digital.",
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, el pedido tarda ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en llegar a tu domicilio en cualquier parte de México, o ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles si lo recoges en una sucursal Casa Blanca en Guadalajara.`,
          "Para entender cada etapa, revisa [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["dulceros-navidenos-personalizados", "detalles-posada-empresa-personalizados", "guia-planners-proveedor-detalles-personalizados", "prueba-digital-pedido-evento-planners", "stickers-para-empaques-de-negocio", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers", "buen-fin-2026-stickers-y-dulceros-personalizados"],
    faq: [
      {
        q: "¿Cuánto cuestan las etiquetas navideñas personalizadas?",
        a: `Primeras 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en stickers de vinil personalizados (mínimo 40 piezas) y $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con tu logo (mínimo 50 piezas).`,
      },
      {
        q: "¿Hay etiquetas navideñas gratis para imprimir?",
        a: "Sí. Puedes descargar una hoja en PDF con 12 etiquetas por hoja, con espacio para Para y De, en versión a color y en blanco y negro. Se imprime en tamaño carta.",
      },
      {
        q: "¿Las etiquetas de vinil resisten el agua?",
        a: "Sí. Los stickers de vinil personalizados son de vinil premium resistente al agua, al sol y a rayones, y las etiquetas con tu logo son resistentes al agua.",
      },
      {
        q: "¿Qué formas y acabados puedo elegir?",
        a: "El corte puede ser troquelado o semitroquelado, y lo eliges al pedir. El acabado puede ser mate, brillante u holográfico; el holográfico tiene un costo extra por pieza.",
      },
      {
        q: "¿Qué diferencia hay entre stickers de vinil y etiquetas con logo?",
        a: "Es el mismo tipo de vinil, con distinto mínimo y escalón de precio. Las etiquetas con tu logo están pensadas para el logo de tu negocio (desde 50 piezas); los stickers de vinil personalizados sirven para cualquier diseño, personaje, mascota o foto (desde 40 piezas).",
      },
      {
        q: "¿Puedo ver el diseño antes de que se imprima?",
        a: "Sí. Recibes una prueba digital con hasta 2 rondas de ajustes, y no imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Cuánto tardan en llegar las etiquetas?",
        a: `Desde que apruebas la prueba, el pedido tarda ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en llegar a tu domicilio en México, o ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles si lo recoges en una sucursal Casa Blanca en Guadalajara.`,
      },
      {
        q: "¿Hay envío gratis o recolección en Guadalajara?",
        a: `Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Si estás en la zona metropolitana de Guadalajara, puedes recoger por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
      },
      {
        q: "¿En qué fechas se hacen las posadas?",
        a: "Según Pluxee, las posadas tradicionales van del 16 al 24 de diciembre, nueve noches. Hoy muchas familias, escuelas y empresas hacen una sola posada en diciembre.",
      },
      {
        q: "¿Puedo pedir etiquetas para la posada de mi empresa con el nombre de cada colaborador?",
        a: "Sí. Puedes sumar el nombre de la empresa, el del evento y el de cada persona, y te mandamos una prueba digital antes de imprimir. Escríbenos por WhatsApp con los detalles de tu evento.",
      },
    ],
    sources: [
      { label: "Pluxee México: cómo organizar una posada navideña", url: "https://www.pluxee.mx/blog/posada-navidena/" },
      { label: "Runa HR: ¿puedo deducir los gastos de la posada y los regalos de mi empresa?", url: "https://runahr.com/mx/hr-management/puedo-deducir-los-gastos-de-la-posada-y-los-regalos-de-mi-empresa/" },
    ],
    download: { href: "/descargas/etiquetas-navidenas-para-imprimir.pdf", label: "Descarga gratis: etiquetas navideñas para imprimir (PDF, color y blanco y negro)" },
  },
  {
    slug: "souvenirs-de-boda-personalizados",
    title: "Souvenirs de boda personalizados: ideas con nombre y fecha",
    metaTitle: "Souvenirs de boda personalizados: ideas y precios",
    description:
      "Souvenirs de boda personalizados con nombre y fecha: dulceros, stickers y tatuajes temporales, cuántos pedir, precios por cantidad y cuándo cotizar.",
    category: "Guías",
    publishedAt: "2026-10-28",
    modifiedAt: "2026-11-30",
    intro:
      "Los souvenirs de boda personalizados convierten un detalle de mesa en algo que tus invitados sí quieren llevarse a casa: un recuerdo con el nombre de los novios y la fecha, dentro de un diseño propio. Hoy el nombre y la fecha solos ya no bastan, lo que se queda es una pieza pensada para tu boda. Esta guía te explica qué puedes pedir en Yume, cómo darle un diseño elegante, cuántos pedir, cómo combinarlo con tu papelería y cuándo cotizar para llegar con calma a tu boda.",
    sections: [
      {
        heading: "¿Qué regalar a los invitados de una boda?",
        body: [
          "Para elegir qué regalar a los invitados de una boda, busca un detalle que cada persona pueda llevarse y conservar, con el nombre de los novios y la fecha dentro de un diseño propio. En Yume puedes pedir dulceros, stickers de vinil y tatuajes temporales, y ves el diseño en prueba digital antes de producir.",
          "Más abajo verás cómo funciona cada una de esas tres piezas, cuántas conviene pedir según tu lista de invitados, cuánto cuestan por cantidad y con cuánta anticipación conviene cotizar.",
        ],
      },
      {
        heading: "¿Qué hace especial a un souvenir de boda personalizado?",
        body: [
          "Un souvenir de boda personalizado es un detalle que cada invitado se lleva con el nombre de los novios, la fecha o el diseño de la boda. Sirve para agradecer su presencia y dejar un recuerdo tangible. Lo que lo hace valioso es que tenga un uso o un lugar después de la fiesta.",
          "Crónica reporta, en septiembre de 2026, que la tendencia es la hiperpersonalización: piezas que los invitados usen, exhiban o disfruten, en lugar de imanes, dulces o velas desechables. Publimetro México suma que una ilustración numerada hecha para la boda puede funcionar como decoración, a diferencia de un recuerdo impreso solo con nombres y fecha. Ambos artículos están en Fuentes, al final.",
          "Esas notas citan ejemplos como botellas con etiqueta, arte numerado y fragancias para el hogar. Esas piezas no las hacemos. Lo nuestro es papel y vinil con tu diseño, y la idea de fondo se aplica igual: un detalle pensado para tu boda, con tus colores y tu historia, no uno genérico.",
        ],
      },
      {
        heading: "¿Cómo personalizar recuerdos de boda con nombre y fecha de forma elegante?",
        body: [
          "Para que el nombre y la fecha se vean elegantes, intégralos a un diseño con los colores de la pareja y un detalle de su historia, en lugar de dejarlos como texto suelto. Publimetro apunta que las piezas con colores e ilustraciones propios de la pareja se vuelven conservables. En Yume lo ves antes en prueba digital.",
          "Publimetro también menciona dos ideas: un diseño neutro y funcional con una sola pieza para todos los invitados, y dar menos piezas pero elegidas con más intención. Con nuestro papel y vinil, eso se traduce en un solo diseño para todos, con tus colores, donde el nombre y la fecha son parte de la composición.",
          "Cuando nos escribas, cuéntanos tu paleta y si hay un detalle de su historia que quieran en el diseño, como un lugar, una flor o una ilustración. Lo llevamos a la prueba digital y no producimos nada hasta que la apruebas.",
        ],
      },
      {
        heading: "Ideas de souvenirs de boda personalizados con nombre y fecha",
        body: [
          "Con Yume puedes hacer tres tipos de souvenir de boda: dulceros con los nombres de los novios, stickers con iniciales y fecha para sellar tus detalles, y tatuajes temporales para la pista de baile. Los tres se diseñan contigo y te mostramos una prueba digital antes de producir.",
          "Dulceros: una cajita con asa en cartulina opalina, con el nombre de los novios y la temática de tu boda. Llega armada y vacía, lista para llenar. Puede ir en la mesa de dulces, para que cada invitado arme la suya, o ya llena en cada lugar como recuerdo. Conoce los [dulceros personalizados](/productos/dulceros-personalizados) y la guía de [dulceros para bodas, XV y baby shower](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
          "Stickers: iniciales y fecha en [stickers de vinil](/productos/stickers-vinil-impermeable), resistentes al agua, para sellar bolsitas de detalle, cerrar sobres de invitación o decorar frascos de la mesa de dulces. Si buscas más ideas, revisa los [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
          "Tatuajes temporales: las iniciales de los novios o la fecha como detalle en la mesa de bienvenida o en la pista. El invitado se lo lleva puesto el resto de la fiesta y aparece en las fotos. Se cotizan según tu diseño y la cantidad. Mira los [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados) y la guía de [tatuajes temporales para boda](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas).",
        ],
      },
      {
        heading: "¿Cuántos recuerdos de boda pedir y cuánto cuestan?",
        body: [
          "Pide un souvenir por invitado confirmado. En Yume se vende por pieza exacta, así que parte de tu lista de asistentes: el mínimo es de 10 piezas en dulceros y de 40 en stickers de vinil, y los tatuajes temporales se cotizan por WhatsApp según diseño y cantidad.",
          "Para decidir cantidades y presupuesto, revisa [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento) y el [presupuesto de recuerdos por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado).",
          `100 dulceros cuestan $${priceOf("dulceros-personalizados", 100)} y 100 stickers de vinil chicos (hasta 4 cm) cuestan $${priceOf("stickers-vinil-impermeable", 100)}. Precio por cantidad:`,
        ],
        table: {
          ...sizeTable(["dulceros-personalizados", "stickers-vinil-impermeable"], [50, 100, 200], "es"),
        },
      },
      {
        heading: "¿Cómo combinar los recuerdos con tus invitaciones y tu menú?",
        body: [
          "Usa el mismo diseño en todo: mismos colores, misma tipografía y mismas iniciales en la invitación, el menú y el souvenir. Así la boda se lee como un solo conjunto planeado y no como piezas sueltas. Define el diseño una vez, aprueba la prueba digital y pide cada pieza con ese mismo archivo.",
          "Si todavía no tienes la papelería, empieza por las invitaciones y el menú de boda, y deja los souvenirs para después: ya tendrás la línea de diseño definida. Aquí tienes la guía para [pedir invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos) y la del [menú de boda personalizado](/blog/menu-de-boda-personalizado).",
          "Si organizas la boda de un cliente como wedding planner, mándanos la paleta, el estilo y la lista de invitados confirmada. El trato es directo por WhatsApp y puedes ver la prueba digital con tu cliente antes de aprobar.",
        ],
      },
      {
        heading: "¿Cuándo pedir los recuerdos de boda?",
        body: [
          "Cotiza en cuanto tengas fecha, lugar y una idea de los colores, y pide en firme cuando la lista de invitados esté casi cerrada. Así queda margen para revisar la prueba digital, hacer ajustes y recibir el pedido sin prisas antes de la boda, sobre todo si tu evento tiene fecha fija.",
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. ${EVENT_LEAD.es}`,
          `El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. Si también pides invitaciones o menús, conviene coordinar todo en la misma conversación para que los tiempos de cada pieza se acomoden a tu fecha. Para el calendario completo, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).`,
        ],
      },
      {
        heading: "Recuerdos de boda elegantes y sencillos",
        body: [
          "Un diseño sencillo puede reunir los nombres de la pareja, la fecha y los colores de la celebración. Piensa primero en cómo quieres entregar el detalle: un dulcero personalizado ofrece espacio para que elijas su contenido, mientras que un sticker de vinil puede cerrar una bolsita o decorar un frasco.",
          "Los dulceros llegan armados y vacíos, y los stickers llevan el diseño que compartas. Puedes usar la misma idea visual en ambos o elegir una sola pieza para cada invitado. Antes de producir, recibirás una prueba digital para revisar el diseño. Para coordinarlo con los lugares de tus invitados, consulta las ideas de [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados).",
        ],
      },
      {
        heading: "Recuerdos de boda civil y de iglesia",
        body: [
          "Tanto en una boda civil como en una ceremonia de iglesia, el recuerdo puede reflejar el estilo que la pareja eligió para celebrar. Un dulcero con nombre y temática permite preparar un detalle para cada invitado; llega armado y vacío para que ustedes decidan qué poner dentro. También pueden elegir stickers de vinil con su diseño.",
          "Si después de la ceremonia habrá una recepción, consideren en qué momento quieren entregar las piezas y cuántas personas asistirán. Los tatuajes temporales son otra opción para la fiesta y se cotizan por WhatsApp según el diseño y la cantidad. Compartan su fecha al pedir información para organizar el pedido con tiempo.",
        ],
      },
      {
        heading: "Recuerdos de boda para invitados: qué entregar",
        body: [
          "Para elegir qué entregar, parte de tu lista de invitados y del momento de la celebración. Puedes preparar un dulcero por persona y llenarlo con lo que elijas, o colocar los dulceros en una mesa para que cada quien tome uno. La guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) reúne ideas para organizar ese espacio.",
          "Otra alternativa son los stickers de vinil con el diseño de la boda, solos o para cerrar un detalle que ya tengas. Si prefieres tatuajes temporales, consulta la cotización por WhatsApp con tu diseño y la cantidad. Revisa la prueba digital antes de aprobar para que nombres y fecha estén como los quieres.",
        ],
      },
      {
        heading: "Cómo cotizar tus recuerdos de boda",
        body: [
          "Escríbenos por WhatsApp con los nombres de los novios, la fecha, los colores o tu diseño ya armado y el número de invitados. Te preparamos la cotización, y antes de producir te mandamos una prueba digital: no producimos nada hasta que la apruebas. Producimos en Guadalajara y enviamos a todo México.",
          "Si tu boda es en Guadalajara, también puedes recoger en una sucursal Casa Blanca. Si es en otra ciudad, el proceso de diseño y aprobación es el mismo.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué regalar a los invitados de una boda si quiero algo más que nombre y fecha?",
        a: "Crónica recomienda personalizar según el gusto y la identidad de la pareja, no solo con la fecha o las iniciales. Cuéntanos tu paleta y un detalle de su historia, y lo llevamos a la prueba digital de tu dulcero o tus stickers.",
      },
      {
        q: "¿Qué recuerdos de boda puedo dar a los invitados?",
        a: "Puedes dar dulceros personalizados para llenar, stickers de vinil con tu diseño o tatuajes temporales, que se cotizan por WhatsApp según el diseño y la cantidad.",
      },
      {
        q: "¿Cuáles son recuerdos de boda sencillos?",
        a: "Un dulcero con los nombres y la temática de la boda o un sticker de vinil con iniciales y fecha son opciones sencillas que puedes personalizar.",
      },
      {
        q: "¿Qué souvenirs de boda personalizados puedo pedir en Yume?",
        a: "Dulceros personalizados con el nombre de los novios y la temática de tu boda, stickers de vinil con iniciales y fecha, y tatuajes temporales con tu diseño. No hacemos botellas ni aromas.",
      },
      {
        q: "¿Qué tipo de souvenir de boda está en tendencia?",
        a: "Según Crónica (septiembre de 2026), la tendencia es la hiperpersonalización: piezas que los invitados usen, exhiban o disfruten, en lugar de imanes, dulces o velas desechables. Publimetro suma que los colores e ilustraciones propios de la pareja hacen que la pieza se conserve.",
      },
      {
        q: "¿Puedo ver el diseño antes de que se produzca?",
        a: "Sí. Te enviamos una prueba digital antes de producir y no se fabrica nada hasta que la apruebas. Llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes.",
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "10 piezas en dulceros personalizados y 40 piezas en stickers de vinil. Se venden por cantidad exacta de piezas, no por planilla.",
      },
      {
        q: "¿Los dulceros llegan con dulces?",
        a: "No. Los dulceros llegan armados y vacíos, listos para que los llenes con lo que quieras.",
      },
      {
        q: "¿Envían a otras ciudades de México?",
        a: `Sí. Producimos en Guadalajara y enviamos a todo México. El envío cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
      {
        q: "¿Cuánto cuestan los tatuajes temporales para boda?",
        a: "Se cotizan según el diseño y la cantidad. Escríbenos por WhatsApp con la fecha de tu boda y el número de invitados y te preparamos la cotización.",
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-para-eventos-sociales-boda-xv-baby-shower", "stickers-para-bodas-eventos-y-fiestas", "como-pedir-invitaciones-personalizadas-para-eventos", "menu-de-boda-personalizado", "tatuajes-temporales-para-boda-eventos-y-fiestas", "cuando-pedir-souvenirs-de-boda", "cuantos-souvenirs-pedir-por-evento", "presupuesto-recuerdos-de-boda-por-invitado"],
    serviceLink: { href: "/productos/tatuajes-temporales-personalizados", label: "Ver tatuajes temporales personalizados" },
    quoteMessage: "Hola, me interesa cotizar souvenirs de boda personalizados.",
    sources: [
      { label: "Crónica: Dile adiós a los recuerdos de boda que terminan en la basura, lo que sí se quedan tus invitados en 2026", url: "https://www.cronica.com.mx/tendencias/2026/09/04/dile-adios-a-los-recuerdos-de-boda-que-terminan-en-la-basura-esto-es-lo-que-si-se-quedan-tus-invitados-en-2026/" },
      { label: "Publimetro México: Souvenirs para bodas 2026, las tendencias que ganan terreno", url: "https://www.publimetro.com.mx/virales/2026/10/02/souvenirs-para-bodas-2026-las-tendencias-que-ganan-terreno/" },
    ],
  },
  {
    slug: "buen-fin-2026-stickers-y-dulceros-personalizados",
    title: "Buen Fin 2026: stickers y dulceros personalizados con 15% de descuento",
    metaTitle: "Buen Fin 2026: stickers y dulceros personalizados",
    description: "Buen Fin 2026, del 13 al 17 de noviembre: 15% en stickers y dulceros personalizados con el cupón YumeBuenFin, sin mínimo de compra. Así se aplica.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-04",
    intro: "El Buen Fin 2026 va del 13 al 17 de noviembre y en Studio Yume tienes 15% de descuento en stickers, dulceros y más productos de la tienda en línea con el cupón YumeBuenFin, sin monto mínimo. Aquí encuentras las fechas, cómo aplicar el cupón, qué productos entran, cómo funciona el envío y cómo comprar un pedido personalizado con calma, ya sea para una boda, un baby shower, unos XV años o la posada de tu empresa.",
    sections: [
      {
        heading: "Buen Fin 2026: fechas reales y descuento en stickers y dulceros",
        body: [
          "El Buen Fin 2026 va del 13 al 17 de noviembre, de viernes a martes, y coincide con el fin de semana largo por la Revolución Mexicana. En Studio Yume el cupón YumeBuenFin da 15% de descuento sobre los productos de la tienda en línea, sin monto mínimo, durante esos mismos cinco días.",
          "El cupón es válido del 13 de noviembre a las 00:00 al 17 de noviembre a las 23:59, hora de Ciudad de México. Fuera de esas fechas la tienda no lo acepta. Aplica igual a un pedido chico que a uno grande.",
          "El Buen Fin lo coordinan la Secretaría de Economía y Concanaco Servytur, y participan cadenas, micro, pequeñas y medianas empresas y comercios digitales. Como cae en puente largo, conviene tener definido tu pedido antes del viernes 13.",
        ],
      },
      {
        heading: "Cómo aplicar el cupón YumeBuenFin en tu pedido",
        body: [
          "Agrega tus productos al carrito, entra a la página de pago y busca el campo «¿Tienes un cupón?» en el resumen del pedido. Escribe YumeBuenFin, sin importar mayúsculas o minúsculas, y toca «Aplicar». El descuento aparece en tu total antes de pagar. Solo funciona del 13 al 17 de noviembre.",
          "Si el cupón no se acepta, revisa la fecha: antes del 13 o después del 17 de noviembre no es válido.",
        ],
      },
      {
        heading: "Qué stickers y dulceros personalizados entran en el Buen Fin",
        body: [
          "El cupón aplica a los productos de la tienda en línea, como [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), [etiquetas con tu logo](/productos/stickers-logo-personalizado) y [dulceros personalizados](/productos/dulceros-personalizados). Todos nuestros stickers llevan laminado BOPP de alta calidad, y el acabado lo eliges tú. Los tatuajes temporales se cotizan por WhatsApp según diseño y cantidad, por lo que no se pagan con el cupón en la tienda.",
          "Esto es lo que ofrece cada uno y desde cuántas piezas se pide:",
        ],
        table: {
          headers: ["Producto", "Pedido mínimo", "Para qué sirve"],
          rows: [
            ["Stickers de vinil personalizados", "40 piezas", "Cualquier diseño, personaje, mascota o foto"],
            ["Stickers y etiquetas con tu logo", "50 piezas", "El logo o diseño de tu marca"],
            ["Dulceros personalizados", "10 piezas", "Nombre y temática, incluido el logo de tu marca"],
          ],
        },
      },
      {
        heading: "Cómo comprar tranquilo un pedido personalizado",
        body: [
          "Un pedido personalizado se hace a tu medida, así que conviene comprarlo con calma. Antes de pagar, revisa los términos de entrega, devoluciones y costos de envío, y guarda tus comprobantes y confirmaciones electrónicas, como recomienda Profeco. En Studio Yume recibes una prueba digital antes de imprimir y nada se produce sin tu aprobación.",
          "Antes del Buen Fin también ayuda definir un presupuesto y anotar el precio base de lo que quieres, para compararlo con la oferta. El micrositio «Quién es Quién en los Precios de El Buen Fin», según medios que citan a Profeco, muestra historial de precios de categorías como electrodomésticos, cómputo, televisores y línea blanca. No incluye artículos personalizados, así que en un pedido a la medida compara cotizaciones y condiciones directamente.",
          "Si tienes dudas sobre tu pedido, escríbenos por WhatsApp antes de pagar.",
        ],
      },
      {
        heading: "Envío y recolección durante el Buen Fin",
        body: [
          `El envío a todo México cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. Esa regla se calcula con el total antes del descuento, así que el cupón no te quita el envío gratis. Si estás en Guadalajara, también puedes recoger en una sucursal Casa Blanca por $${CASABLANCA_PRICE}, gratis desde $${FREE_SHIPPING_THRESHOLD}.`,
          "Como el Buen Fin cae en puente largo, pregúntanos por WhatsApp los tiempos para la fecha de tu evento antes de pagar.",
        ],
      },
      {
        heading: "Buen Fin para bodas, baby showers, XV años y posadas",
        body: [
          "El Buen Fin sirve para adelantar los detalles de eventos que ya tienes en el calendario: bodas, baby showers, bautizos, comuniones, XV años y posadas de empresa. Los dulceros y stickers personalizados con el nombre de quien celebra se pueden pedir con el descuento, siempre que tengas claros el diseño, el texto y la cantidad.",
          "Si eres wedding planner o event planner, puedes aprovechar para pedir las piezas de un evento ya confirmado de tus clientes. Mándanos el diseño, el texto y la cantidad, y te enviamos la prueba digital antes de producir.",
          "Para una posada o un evento de empresa, el dulcero lleva el nombre y el logo de tu marca. Si necesitas ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero), y si estás en la zona, consulta los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Qué tener listo antes del 13 de noviembre",
        body: [
          "Para pedir sin prisas, ten a la mano tu logo o diseño, el texto exacto que quieres imprimir, como nombres, fechas y mensajes, y la cantidad. Los pedidos mínimos son 10 piezas en dulceros y 40 piezas en stickers de vinil. Con eso listo, aplicas el cupón y pasas directo al pago.",
          "Después de tu pago te enviamos la prueba digital normalmente en un máximo de 24 horas, con hasta 2 rondas de ajustes. No se imprime nada sin tu aprobación.",
          "Si piensas en regalos o posadas de diciembre, revisa las guías de [etiquetas navideñas personalizadas](/blog/etiquetas-navidenas-personalizadas) y de [dulceros navideños](/blog/dulceros-navidenos-personalizados).",
        ],
      },
    ],
    faq: [
      { q: "¿Cuándo es el Buen Fin 2026 en Studio Yume?", a: "Del 13 al 17 de noviembre de 2026, hora de Ciudad de México." },
      { q: "¿Cuántos días dura el Buen Fin 2026?", a: "Son cinco días continuos, de viernes a martes, y coincide con el fin de semana largo por la Revolución Mexicana." },
      { q: "¿Quién coordina el Buen Fin?", a: "La Secretaría de Economía y Concanaco Servytur." },
      { q: "¿Cuál es el cupón del Buen Fin?", a: "YumeBuenFin: 15% de descuento sobre los productos de la tienda en línea, sin monto mínimo." },
      { q: "¿El cupón se puede usar después del 17 de noviembre?", a: "No. Solo es válido durante las fechas del Buen Fin." },
      { q: "¿El cupón quita el envío gratis?", a: `No. El envío gratis desde $${FREE_SHIPPING_THRESHOLD} se calcula con el total antes del descuento.` },
      { q: "¿Aplica a los tatuajes temporales?", a: "Los tatuajes temporales se cotizan por WhatsApp y no se pagan con el cupón de la tienda en línea." },
      { q: "¿Puedo pedir detalles para una boda o un baby shower con el cupón?", a: "Sí, si el producto se compra en la tienda en línea, como los dulceros personalizados o los stickers. Para piezas que se cotizan por WhatsApp, escríbenos y te contestamos." },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["etiquetas-navidenas-personalizadas", "dulceros-navidenos-personalizados", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara"],
    sources: [
      { label: "El Buen Fin 2026: fechas oficiales y recomendaciones de Profeco (Ruptura 360)", url: "https://ruptura360.mx/periodismo-de-servicio/el-buen-fin-2026-fechas-oficiales-mexico/" },
      { label: "Profeco lanza micrositio para comparar precios en el Buen Fin 2026 (Publimetro)", url: "https://www.publimetro.com.mx/noticias/2026/10/27/profeco-lanza-micrositio-para-comparar-precios-en-el-buen-fin-2026/" },
    ],
  },
  // Dulceros cluster lives in its own file (blog-dulceros.ts).
  ...dulceroPosts,
  {
    slug: "detalles-posada-empresa-personalizados",
    title: "Dulceros para posada de empresa personalizados",
    metaTitle: "Dulceros para posada de empresa personalizados",
    description:
      "Dulceros para posada de empresa personalizados: cuántos pedir, cómo poner tu logo, cuándo pedirlos y qué consultar con tu contador.",
    category: "Guías",
    publishedAt: "2026-11-04",
    modifiedAt: "2026-11-17",
    intro:
      "Las posadas de empresa se acercan y con ellas la pregunta de qué entregar a tu equipo y a tus clientes. Los dulceros para posada de empresa personalizados, con el nombre de cada persona o tu logo, son una opción sencilla y se sienten pensados. Aquí tienes cuántos pedir, cómo se aplica el logo, ideas por tipo de invitado, una referencia de presupuesto por persona, un calendario para contar hacia atrás y lo que conviene consultar con tu contador.",
    sections: [
      {
        heading: "Regalos corporativos de Navidad personalizados: ideas elegantes y originales",
        body: [
          "Para una posada de empresa conviene elegir el detalle según quién lo recibe: el equipo, los clientes o ambos. Un dulcero con nombre y logo, o stickers con el diseño de la posada, son una opción sencilla. Lo importante es que el diseño se sienta hecho para ese evento y no un regalo genérico.",
          "Muchas guías de regalos de fin de año se enfocan en despensas, kits, termos o tarjetas de regalo. Un detalle de evento va por otro lado: lleva el nombre de la persona o el diseño de tu posada, y por eso se siente parte de la celebración y no un obsequio genérico.",
          "Nuestro [dulcero personalizado](/productos/dulceros-personalizados) es tipo lunch box, con asa, llega armado y vacío, y su personalización incluye nombre, temática y logo de tu marca. Si buscas ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero); para la temporada, mira los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
          "Si prefieres algo que no sea comestible, los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) llevan el diseño que tú nos mandes, como el nombre de la posada o la ilustración del evento. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
        ],
      },
      {
        heading: "Dulceros para posada de empresa personalizados: cuántos pedir",
        body: [
          "Para saber cuántos dulceros pedir, empieza por las personas confirmadas, separa equipo y clientes, y suma un margen para invitados de última hora, personal que se incorpore y reposición. Es una regla práctica de Yume, no un estándar. El pedido mínimo es de 10 piezas, así que puedes ajustar la cantidad a tu lista.",
          "Cuenta cada grupo por separado: el equipo recibe un dulcero con su nombre o con el nombre del equipo, y los clientes uno con tu logo y el nombre de la posada. Si tu equipo está en varias ubicaciones, define la lista por ubicación antes de cotizar, porque enviamos a todo México.",
        ],
      },
      {
        heading: "Cómo poner el logo de tu empresa en un dulcero",
        body: [
          "Nuestro dulcero incluye en su personalización nombre, temática y el logo de tu marca. Envíanos tu logo por WhatsApp junto con el nombre de la posada; antes de producir te mandamos una prueba digital y nada se produce hasta que la apruebas.",
          "Si quieres que el dulcero combine con la decoración o la invitación de tu posada, mándanos una foto y adaptamos el diseño a esos colores. Para el equipo puedes usar el nombre de cada persona y, para clientes, tu logo con el nombre de la posada. Revisa las opciones en la página del [dulcero personalizado](/productos/dulceros-personalizados).",
        ],
      },
      {
        heading: "Un pedido para un evento concreto, no un pedido industrial",
        body: [
          "Tu pedido es para un evento concreto: una posada con su fecha, su lista de invitados y su diseño. El dulcero llega armado y vacío, y tú decides qué lleva dentro. Puedes pedir la cantidad que necesitas para esa celebración, desde 10 piezas.",
          "Para ideas de relleno revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). Si tu lista combina equipo y clientes, escríbenos por WhatsApp con el número de invitados de cada grupo y la fecha de la posada.",
        ],
      },
      {
        heading: "Cuánto presupuestar por persona: equipo y clientes",
        body: [
          "Como referencia, una guía del sector sugiere por persona: de $300 a $700 MXN para equipo operativo o masivo, de $700 a $1,500 para mandos medios y más de $1,500 para ejecutivos o clientes clave. Es una guía comercial, no una norma, y sirve para dividir tu lista.",
          "Con esa referencia, la lista se ordena fácil. Para todo el equipo, piensa en un detalle uniforme con el nombre de cada persona o del equipo, como un dulcero personalizado. Para clientes clave, conviene una pieza con más diseño y tu logo.",
          "El precio de nuestras piezas depende del producto y de la cantidad, y aparece en cada página: revisa el [dulcero personalizado](/productos/dulceros-personalizados) o los [stickers con tu logo](/productos/stickers-logo-personalizado) para ver el precio vigente. Si tu lista combina equipo y clientes, escríbenos por WhatsApp y te ayudamos a cotizar ambos grupos.",
        ],
      },
      {
        heading: "Detalles para tu equipo: un extra que no sustituye el aguinaldo",
        body: [
          "El detalle de posada para tu equipo es un extra y no reemplaza el aguinaldo. La Ley Federal del Trabajo, en su artículo 87, fija el aguinaldo en al menos 15 días de salario, pagado antes del 20 de diciembre. Piensa el detalle como un extra con nombre o diseño del equipo.",
          "Para una posada en la oficina, un dulcero con el nombre de cada persona, o con el nombre del equipo y tu logo, es un detalle sencillo. Si tu equipo trabaja en varias ubicaciones, enviamos a todo México, así que conviene definir la lista de personas antes de cotizar.",
          "Antes de entregar cualquier regalo a tu equipo, consulta con tu contador cómo se clasifica: como prestación, ingreso en especie u otro concepto. La forma de entrega y el nombre comercial no lo determinan.",
        ],
      },
      {
        heading: "La posada no es obligatoria: qué considerar si el costo se reparte",
        body: [
          "La posada laboral no es obligatoria. Según una nota de El Imparcial, la empresa no puede imponer la asistencia ni la cooperación económica, ni descontar dinero, afectar la evaluación o condicionar prestaciones por no participar. Es una nota periodística, no el texto de la ley, así que ante dudas consulta a un especialista.",
          "Si tu empresa paga los dulceros, no hay cooperación forzada del personal y el dulcero funciona como un detalle que da la empresa. Si piensas repartir el costo, la nota recuerda que la cooperación no se puede imponer.",
        ],
      },
      {
        heading: "Detalles para clientes: qué considerar antes de regalar",
        body: [
          "Para clientes, elige un detalle ligado a tu marca y al evento, no un regalo individual. Según referencias del sector, los obsequios a clientes en general no son deducibles, salvo los ligados a la venta de productos o con fin publicitario. Consulta a tu contador antes de decidir.",
          "Un dulcero con tu logo y el nombre de la posada, o [stickers con tu logo](/productos/stickers-logo-personalizado), son detalles de marca que tus clientes se llevan del evento. Esto no promete que sean deducibles: los regalos individuales suelen tener restricciones fiscales, y tu contador valida cada caso.",
          "Una referencia del sector también recomienda llevar un control de entrega con firma o sello de quien recibe. Pregunta a tu contador si te conviene en tu caso.",
        ],
      },
      {
        heading: "Otros eventos de empresa: aniversario y eventos con clientes",
        body: [
          "Una posada no es el único evento de empresa que pide detalles personalizados. Si celebras un aniversario o recibes a clientes, el mismo dulcero con logo funciona, y cada ocasión tiene su propia guía. Elige la que se parezca a tu evento y escríbenos por WhatsApp con la fecha y el número de invitados.",
          "Para un aniversario, revisa el [aniversario de tu empresa](/blog/aniversario-empresa-detalles-personalizados). Para recibir invitados, mira los [eventos con clientes](/blog/detalles-evento-con-clientes-personalizados). Si organizas algo más grande, consulta los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales).",
        ],
      },
      {
        heading: "Calendario inverso: cuándo pedir los detalles de tu posada",
        body: [
          "Para que tus detalles lleguen a tiempo, cuenta hacia atrás desde la fecha de tu posada: primero la entrega, luego la producción, después la aprobación de la prueba digital y al inicio el diseño. Así ves cuándo debes escribirnos, sin depender de que los tiempos se junten en diciembre.",
          "Una guía del sector recomienda planear los regalos varias semanas antes de la entrega, sobre todo si hay personalización, volumen o envíos a varias ubicaciones. Por eso conviene escribirnos cuando ya tengas la fecha y una lista aproximada de invitados, y no la semana de la posada.",
          "La producción empieza cuando apruebas la prueba digital, así que esa aprobación es la fecha que más cuenta. La fecha estimada de entrega aparece en la página del producto y en el carrito.",
          "Enviamos a todo México y, si estás en la zona metropolitana de Guadalajara, puedes recoger en una sucursal. Si quieres ver opciones desde Jalisco, revisa los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Escríbenos por WhatsApp con la fecha de tu posada y contamos hacia atrás contigo.",
        ],
      },
      {
        heading: "Factura y contador: qué consultar antes de cotizar",
        body: [
          "Antes de cotizar, consulta con tu contador si necesitas factura, porque un CFDI válido por sí solo no garantiza la deducción. También hay que acreditar la operación, que el gasto sea estrictamente indispensable y que el pago sea por un medio autorizado. Tu contador es quien decide qué aplica en tu caso.",
          "Como referencia, una guía del sector menciona estos puntos de comprobación: pagos de más de $2,000 MXN por transferencia, cheque nominativo o tarjeta, CFDI, registro contable y una lista de beneficiarios como buena práctica. Es la guía de un proveedor, no asesoría fiscal.",
          "Cuéntanos por WhatsApp cuántos invitados son, separando equipo y clientes, y la fecha de la posada, y te cotizamos tus detalles.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["dulceros-navidenos-personalizados", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "dulceros-para-eventos-empresariales", "aniversario-empresa-detalles-personalizados", "detalles-evento-con-clientes-personalizados", "detalles-fin-de-ano-clientes-colaboradores-personalizados", "detalles-personalizados-intercambio-navideno"],
    faq: [
      {
        q: "¿Cuántos dulceros debo pedir para una posada de empresa?",
        a: "Cuenta las personas confirmadas, separa equipo y clientes y suma un margen para imprevistos. Es una regla práctica de Yume, no un estándar de la industria. El pedido mínimo es de 10 piezas.",
      },
      {
        q: "¿Puedo poner el logo de mi empresa en el dulcero?",
        a: "Sí. Envíanos tu logo por WhatsApp junto con el nombre de la posada y te mandamos una prueba digital antes de producir. Nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Es obligatorio participar o cooperar en la posada de la empresa?",
        a: "Según una nota de El Imparcial, la empresa no puede imponer la asistencia ni la cooperación económica, ni descontar dinero o afectar la evaluación por no participar. Es una nota periodística, no el texto de la ley.",
      },
      {
        q: "¿El detalle de posada sustituye el aguinaldo?",
        a: "No. El artículo 87 de la Ley Federal del Trabajo fija el aguinaldo en al menos 15 días de salario, pagado antes del 20 de diciembre, y el patrón no puede alegar dificultades económicas para no pagarlo ni reducirlo. El detalle de posada es un extra.",
      },
      {
        q: "¿Los detalles de una posada de empresa son deducibles?",
        a: "No hay una deducción general y automática para posadas ni cenas navideñas. Depende de la finalidad, los beneficiarios y la documentación. Referencias del sector indican que los obsequios a clientes en general no son deducibles. Consulta a tu contador.",
      },
      {
        q: "¿Cuánto presupuestar por persona en una posada de empresa?",
        a: "Como referencia general: de $300 a $700 MXN para equipo operativo o masivo, de $700 a $1,500 para mandos medios y más de $1,500 para ejecutivos o clientes clave. Es una guía comercial de un proveedor, no una norma.",
      },
      {
        q: "¿Cuándo debo pedir los detalles de mi posada?",
        a: "Una guía del sector recomienda planear varias semanas antes, sobre todo con personalización, volumen o varias ubicaciones. Cuenta hacia atrás desde la fecha de la posada: entrega, producción, aprobación de la prueba digital y diseño. La fecha estimada aparece en la página del producto y en el carrito.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Qué incluye la personalización de un dulcero?",
        a: "El nombre (de la persona, del equipo o de tu empresa) y la temática que elijas, incluido el logo de tu marca. Te mandamos una prueba digital antes de producir.",
      },
      {
        q: "¿Qué comprobantes conviene guardar de los detalles de la posada?",
        a: "Como referencia general: CFDI, registro contable, pago por medio autorizado (transferencia, cheque nominativo o tarjeta en pagos de más de $2,000 MXN) y una lista de beneficiarios como buena práctica. Tu contador confirma qué aplica en tu caso.",
      },
      {
        q: "¿Envían los detalles a todo México?",
        a: "Sí, enviamos a todo México. Si estás en la zona metropolitana de Guadalajara, puedes recoger en una sucursal.",
      },
    ],
    sources: [
      { label: "El Imparcial: ¿pueden obligarme a cooperar para la posada de mi trabajo?", url: "https://www.elimparcial.com/mexico/2025/12/01/pueden-obligarme-a-cooperar-para-la-posada-de-mi-trabajo-esto-dice-la-lft/" },
    ],
  },
  {
    slug: "guia-planners-proveedor-detalles-personalizados",
    title: "Proveedor de detalles personalizados para wedding planner en Guadalajara",
    metaTitle: "Proveedor de detalles para wedding planner Guadalajara",
    description:
      "Proveedor de detalles personalizados para wedding planner en Guadalajara: brief, prueba digital, aprobación por escrito y calendario hacia atrás.",
    category: "Guías",
    publishedAt: "2026-10-29",
    modifiedAt: "2026-11-17",
    intro:
      "Si organizas bodas en Guadalajara, tu trabajo es que todo llegue a tiempo y que la pareja quede feliz. Un proveedor de detalles personalizados puede ayudarte o complicarte la vida. Esta guía explica cómo trabajamos en Yume con wedding planners: qué datos reunir, cómo es el flujo del pedido, cómo se aprueba la prueba digital y cómo se coordina todo por WhatsApp, evento por evento.",
    sections: [
      {
        heading: "Qué esperar de un proveedor de detalles personalizados para wedding planner en Guadalajara",
        body: [
          "Un buen proveedor de detalles personalizados le da a la planner tres cosas: una prueba digital que la pareja pueda aprobar, fechas claras por escrito y trato directo por WhatsApp. Así no tiene que adivinar ni perseguir a nadie, y su cliente ve el detalle antes de que se produzca nada.",
          "Por eso conviene que la prueba llegue en un formato que puedas reenviar a la pareja sin complicaciones. En Yume trabajamos desde Guadalajara, con envíos a todo México. Si ya trabajas con nosotros o quieres hacerlo, conoce la página de [Yume para planners](/planners) y la guía de [detalles personalizados para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Qué productos puedes pedir para un evento",
        body: [
          "Para un evento puedes pedir dulceros con nombre y temática, stickers con el diseño de la boda, tatuajes temporales, menús de boda e invitaciones. Los stickers y los dulceros tienen precio publicado en el sitio; los menús, las invitaciones y los tatuajes se cotizan por WhatsApp según el evento.",
          "El dulcero llega armado y vacío, con el nombre y la temática que elijas, para que tú decidas qué lleva dentro. Puedes ver los [dulceros personalizados](/productos/dulceros-personalizados) o revisar nuestra guía de [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Si quieres un detalle con el diseño de la boda, mira los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Todos nuestros stickers llevan laminado BOPP de alta calidad.",
          "Para otras piezas del evento, revisa los [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados), el [menú de boda personalizado](/blog/menu-de-boda-personalizado) y cómo [pedir invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos).",
        ],
      },
      {
        heading: "Qué datos reunir antes de hacer el pedido",
        body: [
          "Antes de escribirnos, reúne cinco datos: nombres de la pareja, fecha de la boda, paleta de colores, número de invitados y las referencias que tengas, como una foto de la invitación o de la decoración. Con eso armamos la prueba digital sin ir y venir de mensajes, y cada pieza queda pensada para ese evento.",
          "Si todavía no tienes definido el diseño, manda la foto de la invitación o de la decoración y partimos de ahí. Para menús, invitaciones y tatuajes temporales, te damos la cotización y los tiempos por WhatsApp según tu evento. Para ordenar tu información, usa este [checklist para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
      },
      {
        heading: "Cómo es el flujo de un pedido, de la cotización a la entrega",
        body: [
          "El flujo es sencillo: la planner envía el brief por WhatsApp, preparamos la prueba digital, la pareja la revisa, se aprueba por escrito, se produce y se entrega. En los productos de la tienda, la producción se cuenta desde la aprobación de la prueba digital.",
          "Para menús, invitaciones y tatuajes temporales, que se cotizan caso por caso, el proceso y los tiempos se confirman por WhatsApp según tu evento.",
        ],
        table: {
          headers: ["Paso", "Qué pasa"],
          rows: [
            ["1. Brief", "La planner envía los datos del evento por WhatsApp"],
            ["2. Prueba digital", "Preparamos el diseño para que lo revise la pareja"],
            ["3. Aprobación", "Se aprueba por escrito en el mismo chat"],
            ["4. Producción", "En los productos de la tienda, se cuenta desde la aprobación"],
            ["5. Entrega", "Envío a todo México o recolección en la zona metropolitana"],
          ],
        },
      },
      {
        heading: "Cómo se aprueba una prueba digital sin enredos",
        body: [
          "La prueba digital es el diseño que ves antes de producir. En los stickers de vinil llega normalmente en un máximo de 24 horas después del pago, incluye hasta 2 rondas de ajustes y no se imprime nada sin tu aprobación. Para otros productos, confirma el proceso por WhatsApp.",
          "Conviene enviar la prueba como imagen en el chat y dejar la aprobación escrita en el mismo hilo. Así todos ven la misma versión y nada se produce hasta que se aprueba. Antes de producir el lote completo, conviene confirmar el color en la prueba aprobada.",
          "Al aprobar, escribe también la cantidad final de piezas. Esa línea evita dudas si después cambia la lista de invitados. Si quieres ver el proceso con más detalle, lee cómo funciona la [prueba digital en pedidos de evento](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Qué confirmar por escrito antes de prometer una fecha",
        body: [
          "Antes de prometerle una fecha a tu cliente, confirma por escrito tres datos con tu proveedor: la cantidad final de piezas, la fecha límite para aprobar la prueba digital y la fecha de entrega. Con esos tres datos en el mismo chat, cualquier cambio queda registrado y nadie discute después qué se acordó.",
          "Si cada pieza lleva el nombre del invitado, la confirmación de asistencia marca el calendario, así que ayuda acordar desde el inicio una fecha de cierre de la lista de invitados.",
        ],
      },
      {
        heading: "Cuándo empezar: el calendario hacia atrás desde la boda",
        body: [
          "Empieza en cuanto tengas la fecha y una idea del diseño, porque el tiempo de producción se cuenta desde que se aprueba la prueba digital, no desde que haces el pedido. Mientras más tarde se apruebe, más tarde llega tu pedido.",
          "Piensa el calendario hacia atrás desde la fecha de la boda: primero la entrega, luego la producción, después la aprobación de la prueba, el cierre de la lista de invitados y el brief. Los días de producción y envío de los productos de la tienda aparecen en la página de cada uno.",
          "Para menús, invitaciones y tatuajes, pregúntanos la fecha por WhatsApp antes de prometer nada a tu cliente. Si buscas ideas para los invitados, lee [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda) o mira estos [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados). Para las invitaciones, revisa [cuándo enviar invitaciones de boda](/blog/cuando-enviar-invitaciones-de-boda).",
        ],
      },
      {
        heading: "Pedidos por evento, no en serie",
        body: [
          "Yume trabaja por evento, no en volumen industrial. Cada boda tiene sus nombres, su fecha y su paleta, así que cada pedido se prepara por separado. Si manejas varias bodas al año, puedes escribirnos para cada una y platicar cómo acomodar tus pedidos, siempre con la misma ruta de brief, prueba y aprobación.",
          "Si trabajas con nosotros de forma recurrente, conoce la página de [Yume para planners](/planners).",
        ],
      },
      {
        heading: "Entrega y trato por WhatsApp para que tu cliente quede contento",
        body: [
          "Yume produce en Guadalajara y envía a todo México; en la zona metropolitana también puedes recoger en una sucursal. Dinos la sede y la fecha del evento desde el inicio para que la entrega quede planeada junto con tu calendario. Todo el trato es por WhatsApp: cotización, prueba digital y aprobación en un solo chat.",
          "Si además quieres que tu servicio de planeación se vea más en Google, conoce la [placa de reseñas de Google para planners](/blog/placa-resenas-google-para-planners-y-eventos).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["souvenirs-de-boda-personalizados", "dulceros-personalizados-guadalajara", "prueba-digital-pedido-evento-planners", "checklist-planners-pedido-detalles-evento", "guia-wedding-planners-detalles-personalizados-guadalajara", "cuando-pedir-souvenirs-de-boda"],
    faq: [
      {
        q: "¿Qué productos puedo pedir para un evento?",
        a: "Dulceros, stickers, tatuajes temporales, menús de boda e invitaciones. Los stickers y dulceros tienen precio publicado en el sitio; menús, invitaciones y tatuajes se cotizan por WhatsApp.",
      },
      {
        q: "¿Cuánto tarda la prueba digital y cuántas rondas incluye?",
        a: "En los stickers de vinil llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. Para otros productos, confirma el tiempo y las rondas por WhatsApp.",
      },
      {
        q: "¿Se produce algo antes de que yo apruebe?",
        a: "No. En los stickers de vinil no imprimimos nada sin tu aprobación, y el tiempo de producción se cuenta desde que apruebas la prueba digital.",
      },
      {
        q: "¿Qué datos necesito para pedir un detalle personalizado de boda?",
        a: "Nombres de la pareja, fecha de la boda, paleta de colores, número de invitados y las referencias que tengas, como una foto de la invitación o de la decoración.",
      },
      {
        q: "¿Qué debo confirmar por escrito antes de prometer una fecha?",
        a: "La cantidad final de piezas, la fecha límite para aprobar la prueba digital y la fecha de entrega. Para los productos de la tienda, los días de producción y envío aparecen en la página de cada uno; para menús, invitaciones y tatuajes, pregunta por WhatsApp.",
      },
      {
        q: "¿Desde cuándo se cuenta el tiempo de producción?",
        a: "En los productos de la tienda, desde que apruebas la prueba digital, no desde que haces el pedido. Para menús, invitaciones y tatuajes, pregunta la fecha por WhatsApp.",
      },
      {
        q: "¿Qué pasa si cambia la lista de invitados?",
        a: "Al aprobar la prueba, escribe la cantidad final de piezas en el chat. Esa línea evita dudas si después cambia la lista.",
      },
      {
        q: "¿Trabajan por evento o por volumen?",
        a: "Por evento. Cada boda se prepara por separado, con su brief, su prueba digital y su aprobación, y el trato es directo por WhatsApp.",
      },
      {
        q: "¿El dulcero incluye dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Dónde producen y a dónde envían?",
        a: "Producimos en Guadalajara, Jalisco, y enviamos a todo México. En la zona metropolitana de Guadalajara también puedes recoger en una sucursal.",
      },
    ],
  },
  {
    slug: "detalles-de-mesa-boda-personalizados",
    title: "Detalles personalizados para mesa de boda: menú y stickers",
    metaTitle: "Detalles personalizados para mesa de boda: menú y stickers",
    description:
      "Detalles personalizados para mesa de boda: cómo unir menú, dulcero y stickers con un mismo diseño para que la mesa se vea planeada.",
    category: "Guías",
    publishedAt: "2026-10-29",
    modifiedAt: "2026-11-17",
    intro:
      "Una mesa de boda se ve planeada cuando cada pieza parece parte de lo mismo. Menú, dulcero y stickers pueden llevar el mismo color, la misma letra y el mismo símbolo, y entonces el conjunto se siente cuidado. Aquí tienes cómo combinarlos, qué lleva la tarjeta de menú, cómo tratar las alergias, cuándo cerrar el diseño y qué revisar por invitado y por mesa antes de cotizar.",
    sections: [
      {
        heading: "Qué detalles personalizados para mesa de boda funcionan juntos",
        body: [
          "Los detalles personalizados para mesa de boda funcionan juntos cuando comparten un mismo sistema: una paleta, una tipografía y un símbolo o monograma que se repite. El menú, el dulcero y los stickers son piezas distintas, pero con ese hilo conductor la mesa se lee como un solo conjunto y no como compras sueltas.",
          "Los stickers son los que más lugares alcanzan. Un blog de bodas menciona etiquetas para botellas de vino o agua, que también sirven como marcadores de mesa con número, frases o monogramas en cubiertos o platos, velas y frascos de recuerdo. Si tienes una idea distinta, escríbenos por WhatsApp y vemos si se puede hacer.",
        ],
      },
      {
        heading: "El menú de boda como tarjeta de lugar",
        body: [
          "Una forma de simplificar la mesa es usar el menú también como tarjeta de lugar, con el nombre de cada invitado arriba del menú. Así una sola pieza cumple dos funciones y la mesa se ve más limpia. Si quieres ver más ideas, revisa el [menú de boda personalizado](/blog/menu-de-boda-personalizado) de Yume, que se cotiza por WhatsApp.",
          "Una guía de papelería de boda propone además un solo detalle por puesto, por ejemplo un florero pequeño, una galleta de fiesta con etiqueta o una mini botella con etiqueta con el nombre. Menos piezas por lugar, pero todas con el mismo diseño, dan un resultado más elegante que muchas piezas distintas.",
        ],
      },
      {
        heading: "Qué lleva la tarjeta de menú de boda",
        body: [
          "Una tarjeta de menú lleva un encabezado con el nombre de la pareja o el monograma, la fecha si quieres, y los platos en orden de servicio con una descripción breve. Los maridajes y la frase de cierre son opcionales. Esa referencia viene de una guía de papelería y no es una norma.",
          "Mándanos tu menú por WhatsApp y lo cotizamos.",
        ],
      },
      {
        heading: "Alergias y dietas en el menú de boda",
        body: [
          "Si quieres marcar dietas en el menú, una guía de papelería recomienda abreviaturas con letras (V, VE, GF, DF, N, SF) después del nombre del plato, con una leyenda al pie. Para alergias graves sugiere una línea que remita al equipo de catering, porque la tarjeta no es un documento de gestión de alergias.",
          "Una guía de bodas propone dejar espacio en el RSVP para alergias y dietas, pedirle al catering la lista de ingredientes de cada plato y compartirla con los invitados que tienen alergias. También sugiere publicar el menú en el sitio web de la boda y, si hay buffet, etiquetar los platos (vegano, vegetariano, sin gluten, sin nueces) y dejar que quien tiene alergias se sirva primero.",
          "Por eso, en la tarjeta conviene poner solo las abreviaturas y la leyenda, y dejar el manejo de alergias en manos del catering. Cuéntanos cuáles quieres marcar y las acomodamos en el diseño.",
        ],
      },
      {
        heading: "Dulcero y stickers: un detalle por puesto",
        body: [
          "Para que la mesa no se sature, elige un solo detalle por puesto y repite su diseño en lo demás. Puede ser un dulcero con el nombre del invitado o un sticker con el monograma de la boda en una etiqueta. Lo importante es que colores y símbolo coincidan con el menú.",
          "El dulcero llega armado y vacío, así que tú decides qué lleva dentro, y la personalización incluye nombre y temática. Puedes verlo en la ficha de [dulceros personalizados](/productos/dulceros-personalizados) o en la guía de [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Para etiquetas y marcadores con tu monograma, están los [stickers con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Orden de decisiones para una mesa que se vea planeada",
        body: [
          "Decide en este orden: primero la paleta, luego la tipografía y por último el símbolo o monograma que se repetirá. Con esas tres decisiones tomadas, cada pieza se diseña sobre la misma base y no hay que rehacer nada al sumar el menú, el dulcero o los stickers.",
          "Escríbenos por WhatsApp para cotizar y te decimos cómo alinear el diseño con tu paleta. En stickers y dulceros te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas. Si trabajas con una wedding planner, comparte con ella la paleta y la prueba para que las piezas coincidan con el resto de la decoración.",
        ],
      },
      {
        heading: "Cuándo cerrar el diseño del menú y pedir las piezas",
        body: [
          "Cierra el diseño del menú cuando el catering ya lo haya confirmado. Una referencia de papelería indica que eso suele ocurrir entre 6 y 8 semanas antes de la boda, pero no es un estándar del sector. Para los tiempos de tu pedido con Yume, escríbenos por WhatsApp.",
          "El menú de boda se cotiza por WhatsApp. En los [stickers de vinil](/productos/stickers-vinil-impermeable) te enviamos una prueba digital antes de imprimir y no imprimimos nada sin tu aprobación.",
        ],
      },
      {
        heading: "Checklist por invitado y por mesa",
        body: [
          "Un checklist corto evita olvidos: por invitado, revisa tarjeta o menú con su nombre, un detalle de recuerdo y la etiqueta o sticker que lo acompaña; por mesa, revisa marcador con número, menú o carta y la pieza compartida. Confirma todo contra tu lista de invitados antes de pedir.",
          "Suma a la lista las alergias y dietas que reporten tus invitados en el RSVP y confírmalas con el catering antes de cerrar el texto del menú. Las cantidades dependen de tu lista de invitados y de cuántas mesas tengas. Escríbenos por WhatsApp con esos números y te cotizamos el menú y el resto de las piezas. Estamos en Guadalajara y enviamos a todo México.",
        ],
      },
      {
        heading: "Qué planear después de los detalles de mesa",
        body: [
          "Si ya tienes definido el sistema de la mesa, el siguiente paso es decidir el recuerdo que se llevan los invitados y la mesa de dulces. Cada tema tiene su guía: aquí te dejamos los enlaces para seguir planeando con el mismo diseño y sin empezar de cero cada pieza.",
          "Revisa la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda), el [presupuesto de recuerdos por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado) y [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda). Para el recuerdo que se llevan a casa, mira también los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable", "dulceros-personalizados"],
    relatedBlogSlugs: ["menu-de-boda-personalizado", "souvenirs-de-boda-personalizados", "dulceros-personalizados-guadalajara", "que-poner-en-un-dulcero", "mesa-de-dulces-para-boda"],
    faq: [
      {
        q: "¿Cuánto cuesta el menú de boda?",
        a: "El menú de boda se cotiza por WhatsApp según tu diseño y la cantidad que necesites.",
      },
      {
        q: "¿Puedo usar el menú como tarjeta de lugar?",
        a: "Sí. Es una opción que sugiere una guía de papelería de boda: poner el nombre del invitado arriba del menú para que una sola pieza cumpla dos funciones. Cuéntanos cómo lo quieres y lo cotizamos.",
      },
      {
        q: "¿Puedo ver el diseño antes de producir?",
        a: "En stickers y dulceros sí: te mandamos una prueba digital y nada se produce hasta que la apruebas. El menú de boda se cotiza por WhatsApp.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Qué piezas puedo combinar en la mesa con un mismo diseño?",
        a: "Menú de boda (se cotiza por WhatsApp), dulceros personalizados y stickers para etiquetas y marcadores. Lo importante es que compartan paleta, tipografía y símbolo.",
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: "Sí. Trabajamos desde Guadalajara y enviamos a todo México.",
      },
      {
        q: "¿Qué lleva una tarjeta de menú de boda?",
        a: "Según una guía de papelería, lleva un encabezado con el nombre de la pareja o el monograma, la fecha (opcional), los platos en orden de servicio con una descripción breve, símbolos dietéticos y una leyenda. Los maridajes y la frase de cierre son opcionales.",
      },
      {
        q: "¿Cómo marco alergias o dietas en el menú?",
        a: "Una guía de papelería recomienda abreviaturas con letras (V, VE, GF, DF, N, SF) tras el nombre del plato, con una leyenda al pie, y una línea que remita al catering en alergias graves, porque la tarjeta no es un documento de gestión de alergias.",
      },
      {
        q: "¿Cuándo debo cerrar el diseño del menú?",
        a: "Cuando el catering ya confirmó el menú. Una referencia de papelería indica que suele ser entre 6 y 8 semanas antes de la boda, pero no es un estándar del sector. Para los tiempos de tu pedido con Yume, escríbenos por WhatsApp.",
      },
    ],
  },
  {
    slug: "mesa-de-dulces-para-boda",
    title: "Mesa de dulces para boda: cómo armarla y personalizar los dulceros",
    metaTitle: "Mesa de dulces para boda: cómo armarla y personalizarla",
    description:
      "Cómo armar una mesa de dulces para boda: cuántos dulces calcular, qué poner en cada dulcero, cómo montarla y personalizar dulceros con prueba digital.",
    category: "Guías",
    publishedAt: "2026-11-10",
    modifiedAt: "2026-11-17",
    intro:
      "Una mesa de dulces para boda bien pensada se ve, se fotografía y se disfruta. En esta guía encuentras cuántos dulces calcular, cuántos dulceros necesitas, qué poner en cada uno, cómo montar la mesa, qué debe decir cada etiqueta y cómo personalizar los dulceros para que combinen con la paleta de tu boda. También hay una sección para wedding planners.",
    sections: [
      {
        heading: "Cuántos dulces calcular para la mesa de dulces de tu boda",
        body: [
          "Como punto de partida, una guía del sector propone unos 150 g de dulces por invitado en bodas pequeñas, unos 100 g en medianas y unos 80 g en grandes. Para 100 invitados serían unos 10 kg si la mesa es sobre todo de golosinas. Son cifras orientativas de una guía de España, no una norma.",
          "Si añades mini brownies, donuts, bombones o galletas, puedes reducir la cantidad de dulce suelto. La mesa acompaña al postre y al banquete, no los sustituye.",
          "Una guía del sector recuerda que la cantidad depende de los invitados, la duración, el lugar y el catering, así que conviene afinar la cifra con tu wedding planner o con el salón.",
        ],
      },
      {
        heading: "Cuántos dulceros o tarros necesitas en la mesa",
        body: [
          "Una guía del sector orienta con tarros medianos: de 4 a 6 para 50 invitados, de 10 a 12 para entre 50 y 150, y unos 15 o 16 para 200. Es una referencia para saber cuántos recipientes llenar, no una regla. Ajústala según cuántos tipos de dulce quieras mostrar y el tamaño de tu mesa.",
          "Conviene empezar por los tipos de dulce que quieres ofrecer y después definir el número de recipientes. Nuestro pedido mínimo de [dulceros personalizados](/productos/dulceros-personalizados) es de 10 piezas, y en su página ves el precio vigente. Para más detalle por número de invitados, revisa [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Qué dulces poner en cada dulcero de la mesa",
        body: [
          "Elige variedad y etiqueta cada dulcero. Una guía del sector sugiere al menos 6 variedades de dulces como referencia, y otra recomienda combinar clásicos como gominolas, nubes y bombones con minis, cake pops, brownies o galletas decoradas. El dulcero de Yume llega armado y vacío, así que tú decides qué lleva cada uno.",
          "Para más ideas de relleno, revisa nuestra guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y la de [qué dulces poner en un dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda).",
        ],
      },
      {
        heading: "Cómo armar la mesa de dulces para boda paso a paso",
        body: [
          "Define un concepto y una paleta, elige un punto de atención y acomoda por alturas: lo bajo al frente y lo alto al fondo. Una guía del sector recomienda recipientes transparentes, bandejas a distintas alturas o cajas de madera para que se vea el contenido, y mantener una línea de estilo coherente.",
          "Una guía del sector propone 10 pasos que van de la inspiración al diseño gráfico, con cartelitos y banderines, e incluyen un croquis de la mesa. Otra guía añade pinzas para servirse y, como alternativa higiénica y sin filas, las presentaciones individuales.",
          "Los dulceros dan color y un diseño propio a la mesa y, si los personalizas, repiten el diseño de tu boda. Si además buscas detalles para entregar, mira los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados) y los [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados).",
        ],
      },
      {
        heading: "Etiquetas para la mesa: sabores, alérgenos y detalles",
        body: [
          "Una etiqueta útil dice qué hay en cada dulcero. Una guía del sector aconseja etiquetar los sabores, indicar los alérgenos y señalar las opciones sin gluten, sin azúcar o veganas. Así tus invitados eligen con seguridad y la mesa se ve ordenada, además de bonita. También puedes sumar cartelitos con los nombres de la pareja.",
          "Como detalle personalizado, una guía del sector propone bolsitas cerradas con una etiqueta con la fecha de la boda y los nombres o las iniciales de la pareja. Otra opción es dejar bolsas o tarros al final de la mesa para que cada invitado se sirva.",
        ],
      },
      {
        heading: "Cómo personalizar los dulceros para boda",
        body: [
          "Un dulcero de Yume se personaliza con el nombre y la temática que elijas, por ejemplo los nombres de la pareja y los tonos de tu boda. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas. Así la mesa y el recuerdo se ven como un solo diseño.",
          "Nuestro dulcero es tipo lunch box, con asa, y llega armado y vacío. El pedido mínimo es de 10 piezas. Puedes ver los [dulceros personalizados](/productos/dulceros-personalizados) y cotizarlos por WhatsApp.",
          "Mándanos una foto de tu invitación o de la decoración y adaptamos el diseño a esos colores. Si quieres incluir otro dato, como la fecha, escríbenos por WhatsApp y lo confirmamos antes de cotizar. Si estás en la zona, conoce también los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cuándo pedir los dulceros de tu mesa de dulces",
        body: [
          "Pide los dulceros cuando tengas definidos la paleta y el número de invitados, para dar tiempo a la prueba digital y a tu aprobación. Si trabajas con wedding planner, comparte con ella el diseño aprobado y el croquis de la mesa. Escríbenos por WhatsApp con la fecha de tu boda.",
          "Al cotizar, dinos cuántos invitados tienes y cuántos dulceros quieres. Si también planeas souvenirs, mira [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
      {
        heading: "Mesa de dulces con wedding planner: qué compartir con nosotros",
        body: [
          "Si eres wedding planner o trabajas con una, lo útil es tener definidos el número de invitados, la paleta y el croquis de la mesa. Con eso cotizamos los dulceros, enviamos una prueba digital para que el diseño se apruebe y coordinamos todo por WhatsApp, con trato directo contigo.",
          "Cada evento se cotiza por separado, así que puedes escribirnos con los datos de cada boda que organices.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "souvenirs-de-boda-personalizados", "cuantos-dulceros-pedir-para-una-boda"],
    serviceLink: { href: "/productos/dulceros-personalizados", label: "Ver dulceros personalizados" },
    quoteMessage: "Hola, me interesa cotizar dulceros personalizados para mi mesa de dulces de boda.",
    faq: [
      {
        q: "¿Cuántos dulces calcular por invitado en una boda?",
        a: "Una guía de España orienta con unos 150 g por invitado en bodas pequeñas, unos 100 g en medianas y unos 80 g en grandes. Son cifras orientativas, no una norma.",
      },
      {
        q: "¿Cuántos tarros o dulceros se necesitan en la mesa?",
        a: "Una guía del sector orienta con tarros medianos: de 4 a 6 para 50 invitados, de 10 a 12 para entre 50 y 150, y unos 15 o 16 para 200. Es una referencia, no una regla.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces que tú elijas.",
      },
      {
        q: "¿Qué conviene indicar en las etiquetas de la mesa?",
        a: "Una guía del sector aconseja etiquetar los sabores, indicar los alérgenos y señalar las opciones sin gluten, sin azúcar o veganas.",
      },
      {
        q: "¿Qué incluye la personalización del dulcero?",
        a: "El nombre y la temática que elijas. Te mandamos una prueba digital antes de producir y nada se produce hasta que la apruebas. Si quieres incluir otro dato, como la fecha, escríbenos por WhatsApp para confirmarlo.",
      },
      {
        q: "¿La mesa de dulces sustituye al postre?",
        a: "No. Según una guía del sector, la mesa de dulces acompaña al postre y al banquete, no los sustituye.",
      },
      {
        q: "¿Cuándo conviene pedir los dulceros?",
        a: "Cuando ya tengas definidos la paleta y el número de invitados, para dar tiempo a la prueba digital y a tu aprobación. Escríbenos por WhatsApp con la fecha de tu boda.",
      },
      {
        q: "¿Cuál es el pedido mínimo de dulceros?",
        a: "El pedido mínimo es de 10 piezas.",
      },
    ],
  },
  {
    slug: "cuando-enviar-invitaciones-de-boda",
    title: "Cuándo enviar invitaciones de boda y qué datos incluir",
    description:
      "Cuándo enviar invitaciones de boda: plazos para el save the date, la invitación y el RSVP según guías del sector, con tabla y qué datos incluir.",
    category: "Guías",
    publishedAt: "2026-11-02",
    modifiedAt: "2026-11-18",
    intro:
      "Las guías no coinciden en una sola cifra para saber cuándo enviar invitaciones de boda: los plazos cambian si la boda es local o de destino y si hay invitados que viajan. Aquí tienes rangos de referencia, una tabla para ordenar tu calendario de atrás hacia adelante y lo que debe llevar la invitación para que tus invitados respondan a tiempo.",
    sections: [
      {
        heading: "Cuándo enviar invitaciones de boda: el plazo según cada fuente",
        body: [
          "Para una boda local, una guía del sector sitúa el envío de las invitaciones formales entre 6 y 8 semanas antes, aunque también menciona de 3 a 4 meses. Para una boda de destino, una síntesis de guías propone de 10 a 12 semanas antes. Adelanta el envío si hay invitados que viajan.",
          "Si no hubo save the date, la síntesis de guías de destino sube el plazo a 3 a 4 meses antes. Otra guía recomienda sumar unas semanas cuando hay invitados que vienen del extranjero. Toma estos plazos como referencia, no como regla fija.",
        ],
      },
      {
        heading: "Cuándo enviar el save the date",
        body: [
          "Una guía del sector recomienda enviar el save the date de 7 a 10 meses antes de la boda, y de 10 a 12 meses si cae en fin de semana largo o es de destino. Otra guía sugiere como mínimo 6 meses, con fecha y lugar ya confirmados.",
          "En bodas de destino, la síntesis de guías antes citada sube el rango a 8 a 12 meses antes, y algunas guías llegan hasta 14. El motivo es que tus invitados necesitan tiempo para planear sus vuelos. Una guía del sector sugiere omitir el save the date cuando faltan menos de unas 8 semanas y enviar directamente la invitación formal.",
        ],
      },
      {
        heading: "Qué fecha límite de confirmación poner",
        body: [
          "Una guía del sector ubica la fecha límite de confirmación aproximadamente un mes antes de la boda, y suma unas semanas si hay invitados que viajan del extranjero. Otra guía recomienda dejar al menos 3 semanas entre esa fecha y el evento, para poder cerrar con tus proveedores.",
          "Una guía del sector propone de 4 a 6 semanas antes en bodas locales y 6 a 8 en bodas de destino. La síntesis de guías de destino sugiere de 5 a 8 semanas, porque vuelos, bloqueo de hotel y lista final necesitan más margen. Otra guía habla de 3 a 4 semanas para bodas locales.",
        ],
      },
      {
        heading: "Un cronograma hacia atrás para planear el envío",
        body: [
          "Parte de la fecha de la boda y retrocede: primero la fecha límite de confirmación, luego el envío de la invitación y, antes, el save the date. Como referencia, una boda local con envío 8 semanas antes pide confirmar 3 o 4 semanas antes.",
          "Esta tabla junta los rangos de cada fuente. No coinciden entre sí, así que elige un punto dentro de ellos según tu lista de invitados.",
        ],
        table: {
          headers: ["Pieza", "Boda local", "Boda de destino"],
          rows: [
            ["Save the date", "7 a 10 meses antes; mínimo 6 meses según otra guía", "8 a 12 meses antes, algunas guías hasta 14 (síntesis de guías de destino)"],
            ["Invitación", "6 a 8 semanas antes según una guía del sector", "10 a 12 semanas antes, o 3 a 4 meses si no hubo save the date (síntesis de guías de destino)"],
            ["Confirmación", "3 a 4 semanas antes; 4 a 6 semanas según otra guía", "5 a 8 semanas antes (síntesis de guías de destino); 6 a 8 semanas antes según otra guía"],
          ],
        },
      },
      {
        heading: "Qué debe llevar la invitación para recibir respuestas",
        body: [
          "Según una guía del sector, la invitación debe incluir una forma de responder, ya sea el sitio web de la boda o una tarjeta RSVP con sobre prepagado o con dirección, y una fecha límite de confirmación explícita. Sin esos dos elementos, tus invitados no sabrán cómo ni cuándo contestar.",
          "Si solo unos pocos invitados vienen de otro país, una guía del sector sugiere avisarles antes por mensaje o correo, aunque la invitación formal salga en el calendario normal. El save the date, según otra guía, se manda solo cuando la fecha y el lugar ya están confirmados.",
          "Cuando tengas el calendario, define el diseño de tus invitaciones. En Yume te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas. Para saber cómo preparar el pedido, revisa la guía de [cómo pedir invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos).",
        ],
      },
      {
        heading: "Qué más ordenar en el calendario de tu boda",
        body: [
          "Las invitaciones son solo una parte del calendario de tu boda. Cuando ya tengas definidas las fechas de envío y de confirmación, puedes planear con calma los otros detalles: recuerdos para invitados, detalles de mesa y menú. Cada uno tiene su propia guía en nuestro blog.",
          "Para los recuerdos, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda) y las ideas de [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados). Para la mesa, mira nuestros [dulceros personalizados](/productos/dulceros-personalizados), la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) y la del [menú de boda personalizado](/blog/menu-de-boda-personalizado).",
        ],
      },
      {
        heading: "Un cronograma para wedding planners",
        body: [
          "Si eres wedding planner, arma por cliente una línea de tiempo con tres fechas: save the date, envío de la invitación y límite de confirmación. Marca aparte las bodas con invitados que viajan, porque las guías dan plazos más amplios para ellas.",
          "En Yume trabajamos con wedding planners: diseño con prueba digital y trato directo por WhatsApp. Para los detalles de mesa de tu cliente, revisa la [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara) y la de [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Escríbenos por WhatsApp para cotizar las invitaciones de tu boda o las de tu cliente.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["como-pedir-invitaciones-personalizadas-para-eventos", "cuando-pedir-souvenirs-de-boda", "mesa-de-dulces-para-boda", "dulceros-personalizados-guadalajara", "guia-wedding-planners-detalles-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Con cuánto tiempo se envían las invitaciones de boda?",
        a: "Depende de la fuente. Una guía del sector da de 6 a 8 semanas para una boda local, pero también habla de 3 a 4 meses. Para bodas de destino, una síntesis de guías propone de 10 a 12 semanas.",
      },
      {
        q: "¿Se puede omitir el save the date?",
        a: "Sí. Una guía del sector sugiere omitirlo cuando faltan menos de unas 8 semanas para la boda y enviar directamente la invitación formal.",
      },
      {
        q: "¿Cuándo debe vencer la confirmación de asistencia?",
        a: "Una guía del sector la ubica aproximadamente un mes antes de la boda. Otra guía recomienda dejar al menos 3 semanas entre esa fecha y la boda para cerrar con los proveedores.",
      },
      {
        q: "¿Qué necesita la invitación para que respondan?",
        a: "Según una guía del sector, una forma de responder (sitio web de la boda o tarjeta RSVP con sobre prepagado o con dirección) y una fecha límite de confirmación explícita.",
      },
      {
        q: "¿Cuándo se manda el save the date?",
        a: "Una guía del sector lo recomienda de 7 a 10 meses antes de una boda local. Otra guía sugiere mínimo 6 meses, siempre con fecha y lugar ya confirmados.",
      },
      {
        q: "¿Cómo aviso a los invitados que vienen de otro país?",
        a: "Una guía del sector sugiere avisarles antes por mensaje o correo, aunque la invitación formal salga en el calendario normal.",
      },
      {
        q: "¿Cómo cotizo mis invitaciones de boda con Yume?",
        a: "Escríbenos por WhatsApp con tiempo y te cotizamos. Te mandamos una prueba digital antes de producir, y nada se produce hasta que la apruebas.",
      },
    ],
  },
  {
    slug: "dulceros-para-xv-anos-elegantes",
    title: "Dulceros para 15 años mujer: ideas con nombre y tema",
    description:
      "Dulceros para 15 años mujer: ideas por tema y paleta, cómo integrar el nombre, qué personalizar, cuántos pedir y cómo aprobar la prueba digital.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-19",
    intro:
      "Si buscas dulceros para 15 años mujer, la pregunta no es solo qué poner dentro, sino cómo lograr que combinen con el nombre y el tema de la quinceañera. Aquí tienes ideas de tema por paleta, cómo integrar el nombre, qué personalizar, cómo presentar y etiquetar los dulces, cuántos dulceros pedir y cómo hacerlo con prueba digital. Está escrito para mamás, papás y planners que cuidan el detalle.",
    sections: [
      {
        heading: "Dulceros para 15 años mujer: qué ofrecer y cómo elegirlos",
        body: [
          "Un dulcero para 15 años funciona mejor cuando el invitado se lo lleva cerrado, con el nombre de la quinceañera y un contenido que combine con la fiesta. Nuestro dulcero llega armado y vacío, tipo lunch box con asa, así que tú eliges si lleva golosinas, galletas o bombones.",
          "Si quieres más ideas de relleno, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero), y mira los [dulceros personalizados](/productos/dulceros-personalizados) que preparamos con el nombre de la quinceañera.",
        ],
      },
      {
        heading: "Ideas de tema para dulceros de 15 años con nombre",
        body: [
          "Un tema se define con una paleta de color y un motivo, no con adornos sueltos. Elige dos o tres colores de la fiesta y un motivo, como flores o un monograma, y platícalo con nosotros por WhatsApp para llevarlo al dulcero junto con el nombre de la quinceañera.",
          "Estas ideas son puntos de partida de paleta y motivo, no tendencias medidas. Mándanos los colores de tu invitación y adaptamos el diseño a ellos. Para ver ideas parecidas en otras fiestas, revisa los [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
        ],
        table: {
          headers: ["Idea de tema", "Paleta", "Cómo se integra el nombre"],
          rows: [
            ["Jardín de flores", "Rosa palo, blanco y verde salvia", "Nombre centrado, con un motivo floral discreto"],
            ["Noche de gala", "Negro, blanco y champaña", "Iniciales como monograma y nombre en una sola línea"],
            ["Cuento de hadas", "Lila, azul cielo y blanco", "Nombre y fecha, con un motivo de estrellas"],
            ["Clásico de un solo color", "El color de la fiesta en dos tonos", "Solo el nombre, con mucho espacio libre"],
          ],
        },
      },
      {
        heading: "¿Qué se puede personalizar en un dulcero de XV años?",
        body: [
          "En nuestro dulcero la personalización incluye el nombre de la quinceañera y la temática, que puede ser tan sencilla como los colores de su fiesta. Si quieres sumar otro detalle, como la fecha o las iniciales, escríbenos por WhatsApp y lo confirmamos antes de diseñar.",
          "Una guía de candy bar para bodas sugiere cerrar los dulces con una etiqueta personalizada con fecha y nombres o iniciales, y adaptar todo al tema del evento. Es una idea que se traslada bien a un XV.",
        ],
      },
      {
        heading: "Qué hace elegante a un dulcero de XV años",
        body: [
          "Un dulcero de XV años se ve elegante cuando usa pocos colores, un nombre legible y una tipografía discreta, y cuando combina con la invitación y la decoración de la mesa. La elegancia viene de la coordinación, no de sumar adornos. Si nos mandas una foto de la invitación, adaptamos el diseño a esos colores.",
          "Para que el nombre no se vea genérico, decide si va solo el de pila o completo, y si lo acompañas de la fecha o las iniciales; lo confirmamos por WhatsApp antes de diseñar.",
          "Antes de producir recibes una prueba digital y nada se produce hasta que la apruebas. Si coordinas el evento como planner, mándanos la paleta y la invitación de tu cliente y revisa la prueba directo por WhatsApp. Aquí explicamos [cómo funciona la prueba digital](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Dulcero de lujo o mesa de postres: cómo combinarlos",
        body: [
          "Si habrá mesa de postres, el dulcero funciona mejor como detalle de despedida que como el postre principal. Una nota de Diario de Yucatán sobre mesas de postres temáticas propone calcular de 3.5 a 4 piezas individuales por invitado. Así el dulcero no carga todo el volumen y se luce como recuerdo.",
          "Esa nota describe la mesa como una selección de bocados individuales de alta repostería, en lugar de un pastel gigante. No es una guía de XV, así que tómala como referencia para adaptar.",
          "También recomienda mantener la mesa lejos del sol directo, aire acondicionado a 21 °C para cremas y coberturas y una planta de luz de respaldo. Aplica a los postres con cremas que lleve tu mesa.",
        ],
      },
      {
        heading: "Cómo presentar los dulces para que se vean premium",
        body: [
          "Una guía de candy bar para bodas recomienda envases transparentes, bandejas a distintas alturas, cajas de madera y soportes que dejen ver el contenido. También señala que las presentaciones individuales son más higiénicas y evitan colas. La guía habla de candy bars de bodas, así que tómalo como referencia para adaptar a un XV.",
          "La nota de Diario de Yucatán propone pedestales de mármol blanco o negro a distintas alturas, repisas con marcos de latón dorado mate, caminos de mesa de lino en gris taupe, arena o verde salvia, y minicards de papel de algodón que describen cada postre.",
          "Para montar la mesa completa, revisa la guía de la [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda), que se puede adaptar a un XV.",
        ],
      },
      {
        heading: "Cómo etiquetar sabores y alérgenos en la mesa",
        body: [
          "La guía de Bodas.net sugiere etiquetar los sabores y los alérgenos, e indicar qué opciones son sin gluten, sin azúcar o veganas. Así cada invitado sabe qué toma y nadie tiene que preguntar. Es una guía de candy bar para bodas, así que sirve como referencia para adaptar a un XV.",
          "La nota de Diario de Yucatán recomienda al menos dos opciones sin gluten y una vegana, bien etiquetadas.",
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cuántos dulces calcular",
        body: [
          "Pide un dulcero por cada persona que quieras que se lleve el detalle: toda la lista, solo la familia cercana o la mesa principal. El pedido mínimo es de 10 piezas y puedes escribir la cantidad exacta. Para calcular el relleno, usa como orientación una guía de bodas, no una regla de XV.",
          "Esa guía de candy bar calcula unos 150 g por invitado en eventos pequeños, 100 g en medianos y 80 g en grandes, y unos 10 kg para 100 personas si solo hay golosinas. Con brownies, galletas o bombones se puede reducir. Es una referencia española para bodas, no una cifra de XV.",
          "Para ver cómo se calcula en otro evento, revisa [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Cómo pedir tus dulceros para 15 años con prueba digital",
        body: [
          "Cuéntanos por WhatsApp el nombre de la quinceañera, los colores de la fiesta y cuántos dulceros necesitas. Te enviamos una prueba digital del diseño antes de producir, y nada se produce hasta que la apruebas. Puedes mandarnos una foto de la invitación como referencia.",
          "Trabajamos por pedido desde Guadalajara, Jalisco, con envío a todo México. Ve la ficha de los [dulceros personalizados](/productos/dulceros-personalizados) o, si estás cerca, mira los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "cuantos-dulceros-pedir-para-una-boda", "mesa-de-dulces-para-boda", "dulceros-para-eventos-sociales-boda-xv-baby-shower"],
    faq: [
      {
        q: "¿Los dulceros para 15 años incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces que tú elijas.",
      },
      {
        q: "¿Cómo es el dulcero que ofrecen?",
        a: "Es tipo lunch box, con asa, y llega armado y vacío para que tú elijas qué lleva dentro.",
      },
      {
        q: "¿Qué incluye la personalización de un dulcero?",
        a: "El nombre y la temática que elijas. Si quieres añadir la fecha o las iniciales, escríbenos por WhatsApp y lo confirmamos.",
      },
      {
        q: "¿Cómo elijo el tema y los colores del dulcero?",
        a: "Parte de la invitación y la decoración: escoge dos o tres colores y un motivo, y mándanos una foto de la invitación. Con eso preparamos una prueba digital para que ajustes lo que haga falta.",
      },
      {
        q: "¿Cuál es el pedido mínimo de dulceros?",
        a: "El pedido mínimo es de 10 piezas, y puedes escribir la cantidad exacta que necesitas a partir de ahí.",
      },
      {
        q: "¿Cuántos gramos de dulce calculo por invitado?",
        a: "Una guía española de candy bar para bodas habla de 80 a 150 g por invitado según el tamaño del evento. Es una referencia de bodas, úsala solo como orientación en un XV.",
      },
      {
        q: "¿Cuántas piezas de postre calculo por invitado en una mesa?",
        a: "Una nota de Diario de Yucatán sobre mesas de postres temáticas propone calcular de 3.5 a 4 piezas individuales por invitado. No es una guía de XV, úsala como orientación.",
      },
      {
        q: "¿Conviene etiquetar los dulces?",
        a: "Sí. La misma guía sugiere etiquetar sabores y alérgenos, e indicar las opciones sin gluten, sin azúcar o veganas.",
      },
      {
        q: "¿Recibo una prueba antes de producir?",
        a: "Sí. Te mandamos una prueba digital del diseño y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Con cuánto tiempo debo pedirlos?",
        a: "Escríbenos por WhatsApp con la fecha de tu evento y lo platicamos antes de diseñar.",
      },
      {
        q: "¿Hacen envíos a todo México?",
        a: "Sí. Producimos por pedido desde Guadalajara, Jalisco, y enviamos a todo México.",
      },
    ],
    sources: [
      {
        label: "Todo lo que debéis saber antes de montar una candy bar (Bodas.net)",
        url: "https://www.bodas.net/articulos/todo-lo-que-debeis-saber-antes-de-montar-una-candy-bar--c2448",
      },
      {
        label: "Mesa de postres temática: alta repostería y diseño escultórico (Diario de Yucatán)",
        url: "https://www.yucatan.com.mx/sociales/2026/10/26/mesa-de-postres-tematica-alta-reposteria-y-diseno-escultorico.html",
      },
    ],
  },
  {
    slug: "detalles-cumpleanos-adultos-personalizados",
    title: "Recuerdos personalizados para cumpleaños de adultos",
    description:
      "Recuerdos personalizados para cumpleaños de adultos: qué elegir para los 30, 40, 50 y 60, qué personalizar, cuándo pedir y cómo evitar errores.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-19",
    intro:
      "Cumplir 30, 40, 50 o 60 años merece un detalle que se sienta pensado, no una broma de cotillón. Si preparas una sorpresa para tu mamá, tu papá o tu pareja, o el festejo de un cliente, aquí tienes ideas de recuerdos personalizados para cumpleaños de adultos: una línea visual por década, qué personalizar, cómo combinar piezas y cómo evitar errores con la prueba digital.",
    sections: [
      {
        heading: "Qué recuerdos personalizados para cumpleaños de adultos elegir por hito",
        body: [
          "Para un cumpleaños de adulto conviene elegir un recuerdo sobrio que lleve el nombre y el año del festejado, y repetir el mismo diseño en todas las piezas. En Yume puedes combinar dulceros, stickers de vinil y tatuajes temporales para eventos, todos con prueba digital antes de producir.",
          "Si organizas una sorpresa para tu mamá, tu papá o tu pareja, conviene pensar el conjunto completo antes de elegir piezas sueltas. Un conjunto con el mismo nombre, año y paleta se ve planeado; piezas de distintas tiendas se ven improvisadas.",
          "Si buscas más ideas, revisa estas propuestas de [regalo sorpresa con dulceros](/blog/regalo-sorpresa-personalizado-ideas-con-dulceros).",
        ],
      },
      {
        heading: "Una línea visual elegante para cada década",
        body: [
          "Una forma sencilla de acertar es darle una personalidad a cada década. Para los 40 conviene un diseño moderno y limpio, para los 50 uno sofisticado con pocos elementos, y para los 60 uno cálido que cuente una historia con fotos o recuerdos. Es una guía de diseño, no una regla.",
          "La tabla resume una idea de estilo para cada edad. Úsala como punto de partida y ajústala a los gustos de quien cumple años. Si el hito es de 30 años, puedes partir de la línea de los 40 y darle más color.",
        ],
        table: {
          headers: ["Década", "Línea visual", "Qué personalizar"],
          rows: [
            ["40 años", "Moderna y limpia", "Nombre y año en una tipografía sencilla, con dos colores"],
            ["50 años", "Sofisticada", "Nombre y año con pocos elementos y colores sobrios"],
            ["60 años", "Cálida y con historia", "Una foto o un detalle familiar, con una paleta cálida"],
          ],
        },
      },
      {
        heading: "Qué personalizar: nombre, año, foto o paleta",
        body: [
          "Cada pieza puede llevar uno o varios de estos elementos: el nombre del festejado, el año que cumple, una foto o los colores de la fiesta. Lo importante es repetir los mismos elementos en todas las piezas para que se vea como un solo conjunto y no como detalles de distintas tiendas.",
          "Si ya tienes la invitación, úsala como referencia para que todo se vea de la misma fiesta: mándanos una foto y adaptamos el diseño a esos colores.",
          "En Yume puedes pedir [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara) con nombre y temática, [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con tu diseño o foto, y tatuajes temporales para eventos por cotización. Todo con prueba digital antes de producir.",
        ],
      },
      {
        heading: "Cómo combinar dulceros, stickers y tatuajes temporales",
        body: [
          "Piensa en tres piezas con el mismo diseño: el dulcero como detalle principal, un sticker como recuerdo adicional y un tatuaje temporal para animar la fiesta. Si repiten nombre, año y paleta, los tres se leen como un conjunto cuidado y no como cotillón.",
          "El dulcero llega armado y vacío, así que tú eliges qué lleva dentro. Si necesitas ideas, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). Ten en cuenta los mínimos: el dulcero se pide desde 10 piezas y los stickers de vinil desde 40.",
          "Para ver cómo se usan los tatuajes en una fiesta, lee sobre [tatuajes temporales para eventos](/blog/tatuajes-temporales-personalizados-para-eventos).",
        ],
      },
      {
        heading: "Cuándo pedir y cómo evitar errores con la prueba digital",
        body: [
          "Pide con calma y no a última hora, para que haya tiempo de revisar la prueba digital con quien cumple años o con quien te ayuda a organizar. Para tus tiempos exactos, escríbenos por WhatsApp y te los confirmamos según las piezas que elijas.",
          "Antes de aprobar, revisa en la prueba digital el nombre, el año y los colores. Yume te la envía antes de producir. Para ver cómo funciona, lee sobre la [prueba digital en pedidos de evento](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Cumpleaños de adultos para planners y empresas: piezas por evento",
        body: [
          "Si organizas el festejo de un cliente o de tu empresa, piensa en piezas por evento: un mismo diseño con nombre, año y paleta para todos los invitados. Yume trabaja con prueba digital y trato directo por WhatsApp, así que puedes ajustar el diseño antes de producir.",
          "Para planners, el cumpleaños de un adulto se resuelve como cualquier evento: defines nombre, año y paleta con tu cliente, nos mandas esa referencia y te enviamos la prueba digital para que la apruebe. Para una empresa, aplica lo mismo con el nombre del grupo o tu logo.",
          "Si trabajas con proveedores, revisa la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) y [cuántos recuerdos pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento). Si la cantidad es grande, escríbenos por WhatsApp y te cotizamos.",
        ],
      },
      {
        heading: "Cómo pedirlo: diseño, prueba digital y WhatsApp",
        body: [
          "El proceso es directo: nos escribes por WhatsApp, nos cuentas para quién es y qué estilo imaginas, y preparamos el diseño. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas. Así llegas a la fiesta con un detalle que ya viste y aprobaste.",
          "Para elegir piezas y cantidades, conoce los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) o escríbenos por WhatsApp.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-personalizados-guadalajara", "que-poner-en-un-dulcero", "regalo-sorpresa-personalizado-ideas-con-dulceros", "tatuajes-temporales-personalizados-para-eventos", "prueba-digital-pedido-evento-planners"],
    faq: [
      {
        q: "¿Qué piezas puedo combinar para un cumpleaños de adulto?",
        a: "Puedes combinar dulceros con nombre y temática, stickers de vinil con tu diseño o foto y tatuajes temporales para eventos, todos con el mismo diseño.",
      },
      {
        q: "¿Veré el diseño antes de que se produzca?",
        a: "Sí. Te enviamos una prueba digital antes de producir y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Puedo usar una foto del festejado?",
        a: "Sí. Los stickers de vinil se pueden hacer con tu diseño, personaje o foto.",
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "El dulcero se pide desde 10 piezas y los stickers de vinil personalizados desde 40 piezas.",
      },
      {
        q: "¿Qué puedo personalizar en cada pieza?",
        a: "El nombre del festejado, el año que cumple, una foto o los colores de la fiesta. Conviene repetir los mismos elementos en todas las piezas.",
      },
      {
        q: "¿Puedo pedir para el cumpleaños de un cliente o de mi empresa?",
        a: "Sí. Defines nombre, año y paleta, nos mandas la referencia y te enviamos la prueba digital. Con cantidades grandes, escríbenos por WhatsApp y te cotizamos.",
      },
    ],
    sources: [],
  },
  {
    slug: "dulceros-para-ninos-invitados-boda",
    title: "Dulceros para niños en una boda: ideas y cómo entregarlos",
    description:
      "Ideas de dulceros para niños en una boda: qué poner según la edad, cómo combinarlos con la boda y cuándo entregarlos a cada niño.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-19",
    intro:
      "Los niños también son invitados, y un detalle con su nombre los hace sentir parte del día. Un dulcero individual, pensado con los colores de la boda, se ve planeado y le da a cada niño algo propio. Aquí tienes qué elegir, qué poner dentro según la edad, cómo cuidar las alergias, cómo personalizarlo, cuándo y quién lo entrega, y cuántos pedir.",
    sections: [
      {
        heading: "Dulceros para niños en una boda: qué conviene elegir",
        body: [
          "Para los niños de una boda conviene un dulcero individual con su nombre y los colores de la boda. Así cada niño recibe algo propio, que se ve como parte del diseño y no como un detalle suelto. Llega armado y vacío, y tú eliges qué lleva dentro.",
          "Nuestro dulcero es tipo lunch box, con asa, y la personalización incluye nombre y temática. Aquí hablamos de una pieza por niño, distinta de una [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) compartida por todos los invitados.",
          "Una guía del sector (de 2012, así que puede estar algo desactualizada) recomienda dejar un detalle sobre el plato de cada niño, como una bolsa de caramelos, un juguete o un cuento, para que lo encuentren al sentarse. Un dulcero con nombre cumple esa misma función y se ve como parte de la decoración.",
        ],
      },
      {
        heading: "Qué poner dentro según la edad de cada niño",
        body: [
          "Una guía de bolsas de actividades para bodas en Italia propone ajustar el contenido por edad: de 2 a 5 años, libro para colorear, crayones, marionetas de dedo y plastilina; de 6 a 10, lápices, origami, coches de madera y un rompecabezas; de 11 a 13, rompecabezas 3D y origami.",
          "Esas ideas son un punto de partida para llenar un dulcero que llega vacío. La misma guía aconseja evitar lo que manche, como lápices en lugar de rotuladores. Un resultado de búsqueda en español advierte evitar objetos pequeños que los niños puedan tragar. Para más ideas de relleno, lee [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Alergias e intolerancias: pregunta antes de llenar el dulcero",
        body: [
          "Antes de elegir el relleno, pregunta a los padres por intolerancias o alergias de cada niño. Una guía del sector hace esa recomendación para la comida infantil, y aplica igual a los dulces: puedes incluir la pregunta al confirmar asistencia o dejársela a tu planner, y avisar del contenido en una etiqueta.",
          "Como el dulcero llega vacío, tú decides qué lleva dentro y puedes ajustar el relleno de cada niño.",
        ],
      },
      {
        heading: "Cómo personalizar el dulcero para que combine con la boda",
        body: [
          "Cada dulcero lleva el nombre del niño y una temática. Para que combine con la boda, mándanos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
          "La guía de Italia también sugiere un libro de actividades imprimible con los nombres de los novios en la portada y baberos bordados con la fecha de la boda para los más pequeños. Son ideas de esa guía, no de nuestro catálogo: nuestro dulcero se personaliza con nombre y temática. Si también buscas un detalle para los adultos, revisa los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Cuándo y cómo entregar los dulceros a los niños",
        body: [
          "Una guía de bodas en Italia prepara con antelación las bolsas de los niños, las monta en el lugar de la boda, las etiqueta con el nombre de cada niño y las reparte. También recomienda una mesa solo para niños. Sirve como referencia de logística.",
          "Con un dulcero con nombre ese orden se simplifica: cada niño encuentra el suyo.",
          "Hay tres momentos posibles: sobre el plato para que lo encuentren al sentarse, en mano durante la fiesta o al final para llevar a casa. Elige el que mejor encaje con el programa de tu boda.",
        ],
      },
      {
        heading: "Quién reparte los dulceros: monitora, planner o salón",
        body: [
          "Alguien debe encargarse de entregar cada dulcero a su niño. Una guía del sector propone una monitora por cada cuatro niños para acompañarlos, ayudarlos a comer y entretenerlos; es una guía española de 2012. Esa persona, tu wedding planner o el personal del salón pueden repartirlos, según lo que acuerdes con ellos.",
          "Si trabajas con una planner, compártele la lista de nombres y la hora en que quieres que se entreguen. Como cada dulcero lleva un nombre, quien los reparta no tiene que adivinar para quién es cada uno. Si buscas planner en la ciudad, revisa la [guía de wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cómo cotizarlos",
        body: [
          "El pedido mínimo es de 10 piezas. Cuenta los niños confirmados en tu lista de invitados, escríbenos por WhatsApp con sus nombres y una foto de la invitación, y te cotizamos. Si tu boda es en Guadalajara, Zapopan o en cualquier parte de México, te los enviamos.",
          "Conoce los [dulceros personalizados](/productos/dulceros-personalizados) para ver el producto. Si la boda es cerca de casa, revisa la guía de [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara); para calcular cantidades por evento, lee [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "cuantos-dulceros-pedir-para-una-boda", "mesa-de-dulces-para-boda", "souvenirs-de-boda-personalizados", "guia-wedding-planners-detalles-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Qué incluye la personalización?",
        a: "El nombre y la temática que elijas. Te mandamos una prueba digital antes de producir y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Cuántos dulceros pido para una boda?",
        a: "Uno por cada niño confirmado en tu lista, con un pedido mínimo de 10 piezas.",
      },
      {
        q: "¿En qué momento se entrega el dulcero a cada niño?",
        a: "Puede ser sobre el plato al sentarse, en mano durante la fiesta o al final para llevar a casa. Una guía del sector sugiere dejar un detalle sobre el plato de cada niño; define el momento con tu planner o con el salón.",
      },
      {
        q: "¿Cómo cuido las alergias de los niños invitados?",
        a: "Pregunta a los padres por intolerancias o alergias antes de elegir el relleno, como sugiere una guía del sector para la comida infantil. El dulcero llega vacío, así que tú decides qué lleva dentro.",
      },
      {
        q: "¿Quién puede repartir los dulceros en la boda?",
        a: "Quien acompañe a los niños, tu wedding planner o el personal del salón. Una guía del sector propone una monitora por cada cuatro niños en su guía de 2012.",
      },
    ],
    sources: [],
  },
  {
    slug: "aniversario-empresa-detalles-personalizados",
    title: "Detalles personalizados de aniversario para tu empresa",
    metaTitle: "Detalles personalizados de aniversario para empresa",
    description:
      "Cómo elegir detalles personalizados de aniversario para tu empresa: según el hito, el destinatario, con logo y prueba digital. Para empresas y planners.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-11-19",
    intro:
      "Un aniversario de empresa se recuerda por detalles pequeños que llevan el nombre correcto: la cifra de los años, el logo y un mensaje breve. Aquí verás cómo elegir el detalle según el hito (5, 10, 20, 30, 40 o 50 años) y según quién lo recibe, cuándo conviene un dulcero con logo o un sticker, qué consultar con tu contador y cómo planear un pedido pequeño por evento, con prueba digital antes de producir. Está pensado para la empresa que organiza y para la planner que coordina.",
    sections: [
      {
        heading: "Detalles personalizados de aniversario para empresa: cómo elegir",
        body: [
          "Elige el detalle según el hito del aniversario y quién lo recibe. Los hitos habituales son 5, 10, 20, 30, 40 y 50 años o más, y los destinatarios suelen ser el equipo, los clientes y los aliados. Un detalle con el nombre de la empresa y la cifra del aniversario se siente hecho para la ocasión.",
          "Por eso conviene diseñar el detalle para un evento concreto y no escoger uno de catálogo. Con el nombre, la cifra y un mensaje breve, un dulcero o un sticker con logo deja de ser un objeto genérico y queda ligado a esa fecha. Abajo verás cada opción.",
        ],
      },
      {
        heading: "Qué personalizar según el hito del aniversario",
        body: [
          "En cada hito cambia la cifra y el mensaje, mientras el logo y los colores de marca se mantienen. Los hitos más habituales son 5, 10, 20, 30, 40 y 50 años. Para tu pedido define tres datos: la cifra o fecha del aniversario, un mensaje breve y el nombre del evento.",
          "Con esos tres datos y tu logo, el diseño queda listo para la prueba digital que recibes antes de producir. Si el aniversario es de 5 o de 50 años, solo cambias la cifra y el texto; la identidad de marca es la misma en todas las piezas.",
        ],
      },
      {
        heading: "Qué detalle dar al equipo, a los clientes y a los aliados",
        body: [
          "Piensa primero en quién lo recibe. Al equipo le habla un detalle con la cifra del aniversario y el nombre de la empresa. A los clientes, uno con su nombre o el del evento. A los aliados, uno con tu logo y un mensaje breve de agradecimiento. Cambia el mensaje, no la identidad de marca.",
          "Si el aniversario se celebra con tus clientes, mira ideas para [eventos con clientes](/blog/detalles-evento-con-clientes-personalizados). Y si cae cerca del cierre de año, revisa los [detalles de fin de año](/blog/detalles-fin-de-ano-clientes-colaboradores-personalizados) para clientes y colaboradores.",
        ],
      },
      {
        heading: "Qué pieza elegir: dulcero, sticker con logo o sticker de vinil",
        body: [
          "Para un aniversario de empresa tienes tres piezas: dulcero personalizado desde 10 piezas, stickers con tu logo desde 50 y stickers de vinil desde 40. El dulcero se entrega con tu relleno; los stickers lo acompañan o decoran otras piezas. Esta tabla resume el mínimo y la personalización de cada una.",
        ],
        table: {
          headers: ["Pieza", "Mínimo", "Para qué sirve", "Qué se personaliza"],
          rows: [
            ["Dulcero personalizado", "10 piezas", "Llega armado y vacío, tú eliges el relleno", "Nombre, temática y logo de tu empresa"],
            ["Stickers con tu logo", "50 piezas", "Acompañar el dulcero o decorar una botella de bienvenida", "Logo, corte troquelado o semitroquelado, acabado mate, brillante u holográfico"],
            ["Stickers de vinil", "40 piezas", "Llevar una ilustración del evento en lugar del logo", "Cualquier diseño, personaje o foto"],
          ],
        },
      },
      {
        heading: "Dulcero personalizado con logo para el aniversario de tu empresa",
        body: [
          "El dulcero personalizado es una opción concreta para un evento de empresa. Es tipo lunch box, con asa, llega armado y vacío para que tú elijas qué lleva dentro, y la personalización incluye el nombre y la temática, además del logo de tu empresa. El pedido mínimo es de 10 piezas.",
          "Como llega vacío, el relleno lo decides tú. Pon en el diseño el nombre del evento, la cifra del aniversario y los colores de tu marca, y tendrás una pieza que se ve planeada para esa ocasión. Conoce los [dulceros personalizados](/productos/dulceros-personalizados) y lee [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) para ideas de relleno. Para otros eventos de empresa, mira los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales). Si tu evento es en Guadalajara, revisa [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Stickers con logo para acompañar el detalle de aniversario",
        body: [
          "Los stickers con logo sirven para acompañar el dulcero o decorar una botella de bienvenida. Puedes pedirlos con el logo de tu empresa o con un diseño del aniversario. Los [stickers con tu logo](/productos/stickers-logo-personalizado) piden mínimo de 50 piezas, se cortan troquelados o semitroquelados y se imprimen en mate, brillante u holográfico.",
          "Si prefieres una ilustración del evento en lugar del logo, existen los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), con mínimo de 40 piezas. Todos nuestros stickers llevan laminado BOPP de alta calidad. Los de vinil pasan por prueba digital antes de imprimir.",
        ],
      },
      {
        heading: "¿Es deducible un detalle de aniversario? Qué consultar con tu contador",
        body: [
          "La deducibilidad depende de a quién entregas el detalle y de cómo lo documentas, y puede cambiar según el caso. Antes de comprar, pregunta a tu contador si el detalle es para clientes, empleados o aliados, y qué comprobantes necesitas. En Yume no damos asesoría fiscal.",
          "Lleva a tu contador el tipo de detalle, la cantidad de piezas y quiénes lo recibirán. Con esos datos puede orientarte sobre cómo documentarlo. Esto es orientación general, no asesoría fiscal.",
        ],
      },
      {
        heading: "Cómo planear el pedido del aniversario con tu planner",
        body: [
          "Planea el pedido desde la lista de invitados y el mínimo de cada pieza: 10 dulceros, 50 stickers con logo o 40 stickers de vinil. Define el nombre del evento, la cifra o fecha del aniversario y un mensaje breve. Antes de producir recibes una prueba digital, y nada se produce sin tu aprobación.",
          "Si coordinas el evento como planner, mándanos por WhatsApp una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Para confirmar fechas de producción y envío, [contáctanos](/contacto) antes de fijar el día del evento. Si tu aniversario cae en temporada de posadas, revisa los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "dulceros-navidenos-personalizados", "dulceros-para-eventos-empresariales", "detalles-evento-con-clientes-personalizados"],
    faq: [
      {
        q: "¿Puedo poner el logo de mi empresa en el dulcero?",
        a: "Sí. La personalización incluye el nombre y la temática que elijas, incluido el logo de tu marca, y te mandamos una prueba digital antes de producir.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Cuál es el pedido mínimo de cada pieza?",
        a: "El dulcero personalizado pide mínimo 10 piezas, los stickers con tu logo 50 piezas y los stickers de vinil 40 piezas.",
      },
      {
        q: "¿En qué se diferencian los stickers con logo y los de vinil?",
        a: "Los stickers con tu logo están pensados para el logo de tu negocio. Los de vinil sirven para cualquier diseño, personaje o foto.",
      },
    ],
    sources: [],
  },
  {
    slug: "guia-wedding-planners-detalles-personalizados-guadalajara",
    title: "Proveedor de detalles personalizados para wedding planners en Guadalajara",
    metaTitle: "Proveedor de detalles personalizados para wedding planners",
    description:
      "Guía para wedding planners en Guadalajara: cómo cotizar detalles personalizados por evento, aprobar pruebas digitales y coordinar piezas para bodas.",
    category: "Guías",
    publishedAt: "2026-11-05",
    modifiedAt: "2026-11-23",
    intro:
      "Coordinas varias bodas y necesitas un proveedor que entregue la misma calidad en cada una. Esta guía te explica cómo pedir cotización, aprobar pruebas digitales, fijar fechas y reunir dulceros, stickers y tatuajes temporales en una misma línea visual para tus clientes en Guadalajara, Zapopan y todo México. También vemos qué piezas encajan con la tendencia de 2026 y qué conviene dejar por escrito.",
    sections: [
      {
        heading: "Qué debe ofrecer un proveedor de detalles personalizados para wedding planners",
        body: [
          "Un proveedor de detalles personalizados para wedding planners debe darte un proceso claro: cotización por evento, diseño con prueba digital antes de producir, comunicación directa y piezas coherentes entre sí. Tu volumen es por boda, no industrial, así que lo importante es que cada evento se vea planeado y que sepas qué esperar en cada paso.",
          "Esta guía es para ti, que coordinas varias bodas en Guadalajara, Zapopan o fuera de la ciudad. Si quieres ver primero una de las piezas, revisa nuestros [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
          "Si buscas una visión más amplia de cómo trabajar con un proveedor, tenemos [la guía para planners](/blog/guia-planners-proveedor-detalles-personalizados). Y para armar el pedido paso a paso, un [checklist para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
      },
      {
        heading: "Cómo pedir una cotización por evento",
        body: [
          "Para cotizar una boda escríbenos por WhatsApp con los datos básicos del evento: fecha, ciudad, número de invitados, paleta de colores, las piezas que te interesan y los textos o nombres que llevarán. Con eso podemos orientarte sobre cantidades y mínimos, y avisarte si algo necesita confirmarse antes de producir.",
          "Los mínimos publicados son de 10 piezas para dulceros, de 40 piezas para [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) y de 50 piezas para etiquetas con logo. Todos nuestros stickers llevan laminado BOPP de alta calidad. Cuéntanos tu evento completo y cotizamos las piezas juntas.",
          "Para calcular cuánto necesitas por boda, revisa [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
        table: {
          headers: ["Dato del brief", "Qué nos permite definir"],
          rows: [
            ["Fecha y ciudad", "Cómo coordinar la entrega"],
            ["Número de invitados", "Cantidades y mínimos"],
            ["Paleta de colores", "Un diseño coherente con la decoración"],
            ["Piezas de interés", "Qué se cotiza junto"],
            ["Textos y nombres", "Una prueba digital correcta desde el inicio"],
          ],
        },
      },
      {
        heading: "Cómo se maneja un pedido por boda",
        body: [
          "Cada boda se cotiza como un pedido aparte: tú nos mandas el brief por WhatsApp con fecha, ciudad, invitados, paleta, piezas y textos, y cotizamos las piezas del evento juntas. Así cada boda tiene su propia cotización y puedes mantener una línea visual constante entre las bodas que coordinas.",
          "Como el pedido es por evento y no por producción en serie, cada boda lleva sus propios nombres, fecha y paleta. Puedes mantener tu criterio de calidad y aun así entregar a cada pareja algo distinto.",
          "Para hablar de presupuesto con la pareja, revisa el [presupuesto de recuerdos por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado).",
        ],
      },
      {
        heading: "Pruebas digitales y aprobación de textos",
        body: [
          "Para los stickers de vinil te enviamos una prueba digital antes de imprimir, y no se imprime nada sin tu aprobación. Revisa en ella nombres, fechas, ortografía y colores con la pareja, porque ese es el punto de control del pedido. Conviene que una sola persona, tú o la pareja, tenga la última palabra.",
          "En los stickers de vinil, la prueba llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. En los dulceros también te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas.",
          "Si quieres ver cómo funciona el proceso completo, lee sobre la [prueba digital para pedidos de eventos](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Fechas límite: cuándo cerrar textos y cambios",
        body: [
          "Cierra textos y aprobación con margen, no la semana de la boda. Los plazos de producción y envío de cada pieza se confirman por WhatsApp al cotizar, cuando ya conocemos la fecha de tu evento. Con esa fecha en mano puedes fijar con la pareja un día límite para cambios, antes de producir.",
          "Para ubicar cuándo conviene hacer el pedido respecto a tu fecha, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
      {
        heading: "Un paquete coherente: dulceros, stickers y tatuajes temporales",
        body: [
          "Cuando los dulceros, los stickers y los tatuajes temporales comparten paleta, tipografía y textos, la boda se ve planeada de principio a fin. Diseñarlos juntos para un mismo evento te da una identidad visual consistente, y tú coordinas un solo proveedor en lugar de varios.",
          "El [dulcero personalizado](/productos/dulceros-personalizados) llega armado y vacío, con nombre y temática; tú o la pareja deciden qué lleva dentro. Para ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). Los [tatuajes temporales para eventos](/productos/tatuajes-temporales-personalizados) se cotizan por WhatsApp.",
          "Los stickers de vinil se pueden pedir con corte troquelado o semitroquelado, y con acabado mate, brillante u holográfico. Si además quieres marcar tus propios entregables, tenemos [etiquetas con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Piezas útiles y con diseño propio: la tendencia de 2026",
        body: [
          "Las notas de tendencias de 2026 coinciden en que los recuerdos de boda se alejan de los objetos genéricos: se buscan piezas que el invitado use o conserve, con diseño propio de la pareja. Para ti, eso significa proponer detalles con nombre, fecha y paleta del evento, no un souvenir igual para todas.",
          "Una nota de Crónica habla de hiperpersonalización y de objetos que los invitados puedan usar o exhibir mucho después de la boda. Publimetro, en octubre de 2026, señala que pesa más la experiencia del invitado que los detalles pensados solo para la foto. Son notas de tendencias, no estudios con estadísticas.",
          "El wedding planner Elliott Trejo, en una nota de Milenio, menciona talavera, objetos de palma y color como tendencia, adaptados a la personalidad de cada pareja, y comenta que Guadalajara es un referente con muchos wedding planners.",
          "Si quieres apoyar tu propuesta con ejemplos, revisa [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Qué pedir por escrito a tu proveedor",
        body: [
          "Pide por escrito lo que acordaron: piezas y cantidades, textos finales, número de pruebas digitales incluidas, fecha límite de cambios, forma de pago, plazo de producción y forma de entrega. Un resumen por WhatsApp o correo evita malentendidos y te sirve de respaldo cuando la pareja cambia de opinión.",
          "Si quieres una lista más completa para armar el pedido, usa el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
        table: {
          headers: ["Qué confirmar", "Para qué sirve"],
          rows: [
            ["Piezas y cantidades", "Que el pedido cubra a todos los invitados"],
            ["Textos finales", "Evitar errores en nombres y fechas"],
            ["Pruebas digitales y ajustes", "Saber cuántas revisiones hay"],
            ["Fecha límite de cambios", "Proteger la entrega"],
            ["Pago, plazo y entrega", "Coordinar tu calendario del evento"],
          ],
        },
      },
      {
        heading: "Cómo empezar con tu próxima boda",
        body: [
          "Cuéntanos la fecha, el número de invitados y la paleta de tu próxima boda, y armamos una cotización de las piezas que necesites. Si trabajas varias bodas al año, podemos mantener un criterio de diseño y comunicación constante contigo. Escríbenos por WhatsApp desde el botón de cotización al final de esta página.",
          "Si quieres conocer más sobre cómo trabajamos con organizadoras de eventos, visita la [página para planners](/planners).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "tatuajes-temporales-personalizados"],
    relatedBlogSlugs: ["dulceros-personalizados-guadalajara", "que-poner-en-un-dulcero", "checklist-planners-pedido-detalles-evento", "prueba-digital-pedido-evento-planners", "cuando-pedir-souvenirs-de-boda", "cuantos-souvenirs-pedir-por-evento"],
    quoteMessage:
      "Hola, soy wedding planner y quiero cotizar detalles personalizados para una boda: dulceros, stickers y tatuajes temporales.",
    sources: [
      {
        label: "Crónica: recuerdos de boda que sí se quedan tus invitados en 2026",
        url: "https://www.cronica.com.mx/tendencias/2026/09/04/dile-adios-a-los-recuerdos-de-boda-que-terminan-en-la-basura-esto-es-lo-que-si-se-quedan-tus-invitados-en-2026/",
      },
      {
        label: "Publimetro: souvenirs para bodas 2026, las tendencias que ganan terreno",
        url: "https://www.publimetro.com.mx/virales/2026/10/02/souvenirs-para-bodas-2026-las-tendencias-que-ganan-terreno/",
      },
      {
        label: "Milenio: el wedding planner Elliott Trejo revela tendencias de bodas",
        url: "https://www.milenio.com/estilo/wedding-planner-elliott-trejo-revela-tendencias-bodas",
      },
    ],
    faq: [
      {
        q: "¿Envían las piezas fuera de Guadalajara?",
        a: "Sí, enviamos a todo México. Cuéntanos la ciudad de tu evento por WhatsApp y te confirmamos la entrega.",
      },
      {
        q: "¿Se pueden cotizar tatuajes temporales para una boda?",
        a: "Sí. Los tatuajes temporales para eventos se cotizan por WhatsApp junto con las demás piezas de tu evento.",
      },
      {
        q: "¿Puedo combinar dulceros y stickers en un mismo pedido?",
        a: "Sí. Cuéntanos tu evento completo por WhatsApp y cotizamos las piezas juntas.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, con nombre y temática, para que tú o la pareja decidan qué lleva dentro.",
      },
      {
        q: "¿Cuáles son los mínimos de pedido?",
        a: "Los mínimos publicados son de 10 piezas para dulceros, de 40 piezas para stickers de vinil personalizados y de 50 piezas para etiquetas con logo.",
      },
      {
        q: "¿Cuánto tarda la prueba digital de los stickers?",
        a: "En los stickers de vinil, la prueba llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes.",
      },
      {
        q: "¿Los stickers llevan laminado?",
        a: "Sí. Todos nuestros stickers llevan laminado BOPP de alta calidad, y tú eliges el acabado: mate, brillante u holográfico.",
      },
    ],
  },
  {
    slug: "regalo-sorpresa-personalizado-ideas-con-dulceros",
    title: "Regalo sorpresa personalizado: ideas con dulceros",
    description:
      "Ideas de regalo sorpresa personalizado con dulceros para mamá, pareja o boda: qué poner dentro, qué personalizar y cómo planear la entrega.",
    category: "Guías",
    publishedAt: "2026-11-05",
    modifiedAt: "2026-11-23",
    intro:
      "Regalar dulces es fácil; lograr que se sientan como un regalo sorpresa personalizado es lo difícil. Un dulcero con nombre y temática convierte los dulces favoritos de mamá, de tu pareja o de tus invitados en un detalle que se ve pensado. Aquí van ideas por ocasión y por persona, qué personalizar, qué poner dentro y cómo pedirlo con tiempo.",
    sections: [
      {
        heading: "¿Qué es un regalo sorpresa personalizado con dulcero?",
        body: [
          "Un regalo sorpresa personalizado con dulcero es un contenedor tipo lunch box, con asa, que lleva el nombre y la temática que elijas. Llega armado y vacío, así que tú lo llenas con los dulces de esa persona. Sirve para cumpleaños, aniversarios, bodas y como detalle de mesa en un evento.",
          "Funciona cuando lleva algo que solo tiene sentido para esa persona: su nombre, una temática o un detalle que le encante. Un dulcero junta las dos cosas: son dulces que disfruta y un diseño hecho solo para ella o para él.",
        ],
      },
      {
        heading: "Ideas de regalo sorpresa con dulces para mamá",
        body: [
          "Para mamá funciona un dulcero con su nombre y una temática que ella reconozca, como flores o sus colores favoritos. Tú eliges qué lleva dentro: sus dulces de siempre, chocolates o galletas. Así el regalo se ve cuidado y sabe a lo que a ella le gusta.",
          "Si la sorpresa es de parte de varios hijos, puedes pedir un dulcero para cada hermana, tía o abuela, cada uno con su nombre. El pedido mínimo es de 10 piezas, así que esta idea encaja mejor cuando el regalo se reparte entre varias personas. Si no sabes qué llevar dentro, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Ideas para tu pareja: aniversario, cumpleaños y San Valentín",
        body: [
          "Para tu pareja, el dulcero puede llevar sus nombres juntos y una temática que recuerde algo de ustedes, como un viaje o un color. Funciona para un aniversario, un cumpleaños o San Valentín. Adentro van sus dulces favoritos, y el diseño es lo que lo vuelve un regalo y no solo una caja de dulces.",
          "Para un aniversario, un dulcero con los dos nombres y los colores que los representan se ve como un detalle planeado.",
        ],
      },
      {
        heading: "Ideas rápidas por ocasión: una tabla para decidir",
        body: [
          "Si buscas una idea rápida, piensa en tres cosas: a quién va dirigida la sorpresa, qué ocasión celebra y qué dulces le gustan. Con esas tres respuestas ya puedes definir el nombre, la temática y el relleno del dulcero, y pedir la prueba digital.",
          "La tabla resume ideas de diseño y relleno. Son sugerencias: la temática final la defines tú y la adaptamos a tus referencias.",
        ],
        table: {
          headers: ["Ocasión", "Nombre y temática", "Relleno"],
          rows: [
            ["Cumpleaños de mamá", "Su nombre y flores o sus colores favoritos", "Sus dulces de siempre"],
            ["Aniversario", "Los dos nombres y los colores que los representan", "Los dulces favoritos de ambos"],
            ["San Valentín", "Sus nombres y un detalle de ustedes, como un viaje", "Chocolates o galletas"],
            ["Sorpresa de varios hijos", "Un nombre por cada hermana, tía o abuela", "Dulces tradicionales mexicanos"],
            ["Boda o evento", "El nombre del evento y su temática", "Dulces tradicionales mexicanos"],
          ],
        },
      },
      {
        heading: "Qué poner dentro del dulcero de regalo",
        body: [
          "El dulcero llega armado y vacío, así que tú decides el relleno y ahí está la sorpresa. Elige los dulces favoritos de quien lo recibe: chocolates, galletas, gomitas o dulces tradicionales mexicanos. Lo importante es que el relleno se parezca a esa persona y que el diseño del dulcero haga el resto.",
          "Si la persona homenajeada es de otro estado, puedes rellenar con dulces tradicionales de ahí para que el regalo le recuerde su casa. Para más opciones, revisa [qué dulces le puedo poner a un dulcero](/blog/que-dulces-le-puedo-poner-a-un-dulcero).",
        ],
      },
      {
        heading: "Qué personalizar: nombre, temática y detalles",
        body: [
          "La personalización de nuestro dulcero incluye el nombre y la temática que elijas. Con eso puedes armar un regalo para una persona concreta, con un tema que le guste. Cualquier otro detalle, como una fecha o una frase, se consulta por WhatsApp al cotizar, porque depende del diseño.",
          "Mándanos una referencia de los colores o del estilo que le gusta a esa persona y adaptamos el diseño. Puedes ver la ficha de los [dulceros personalizados](/productos/dulceros-personalizados). Si quieres sumar un detalle pequeño con el mismo diseño, también puedes pedir [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "Para bodas, planners y eventos de empresa",
        body: [
          "Un dulcero también funciona como detalle de mesa o recuerdo para una boda, un cumpleaños o un evento de empresa. Si eres planner o organizas un evento, puedes pedir varios con el nombre y la temática del evento, siempre con prueba digital antes de producir.",
          "La cantidad exacta y los tiempos de tu evento se confirman por WhatsApp al cotizar. Para bodas, mira la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) o las ideas de [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower). Si tu fecha cae en temporada, revisa los [dulceros para Día de Muertos](/blog/dulceros-dia-de-muertos-noviembre) o los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
        ],
      },
      {
        heading: "Cómo coordinar la sorpresa y pedirlo con anticipación",
        body: [
          "Para coordinar la sorpresa, primero cotizas por WhatsApp, te enviamos una prueba digital del diseño y nada se produce hasta que la apruebas. Para fechas concretas, como un aniversario o San Valentín, pregunta por los tiempos de producción y envío antes de decidir.",
          "Un orden sencillo: define a quién va dirigida la sorpresa y la ocasión, elige el nombre y la temática, manda una referencia de colores, cotiza por WhatsApp, aprueba la prueba digital y, cuando llegue, rellena el dulcero con los dulces que elegiste.",
          "Atendemos Guadalajara, Zapopan y enviamos a todo México. Si estás en la zona, revisa los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Escríbenos por WhatsApp con la ocasión, el nombre y la fecha en que lo necesitas, y te decimos qué se puede hacer.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "mesa-de-dulces-para-boda", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "dulceros-dia-de-muertos-noviembre", "dulceros-navidenos-personalizados"],
    sources: [],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para que lo llenes con los dulces que elijas.",
      },
      {
        q: "¿Qué se puede personalizar en el dulcero?",
        a: "El nombre y la temática que elijas. Si quieres sumar una fecha o una frase, escríbenos por WhatsApp al cotizar y te confirmamos.",
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "El pedido mínimo es de 10 piezas.",
      },
      {
        q: "¿Veo el diseño antes de que se produzca?",
        a: "Sí. Te enviamos una prueba digital del diseño y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Con cuánto tiempo debo pedirlo para una fecha especial?",
        a: "Depende de la fecha. Escríbenos por WhatsApp con el día en que lo necesitas y te confirmamos los tiempos de producción y envío.",
      },
    ],
  },
  {
    slug: "cuantos-dulceros-pedir-para-una-boda",
    title: "Cuántos dulceros pedir para una boda",
    description:
      "Cuántos dulceros pedir para una boda: cómo pasar de invitados confirmados a piezas, cuánto reservar y cuándo cerrar el número con tu planner.",
    category: "Guías",
    publishedAt: "2026-11-07",
    modifiedAt: "2026-11-24",
    intro:
      "Antes de pedir los dulceros de tu boda conviene tener claro cuántos necesitas: uno por invitado alcanza para entregar, pero no cubre a los novios, la mesa de dulces ni los cambios de última hora. Esta guía te muestra cómo pasar de la lista de invitados al número final de piezas, con ejemplos por tamaño de boda, pensada para novias y para wedding planners.",
    sections: [
      {
        heading: "Cuántos dulceros pedir para una boda: la regla simple",
        body: [
          "Pide un dulcero por cada invitado confirmado, o uno por pareja o familia si los entregas así, y suma una reserva para los novios, la mesa de dulces y cualquier cambio de último momento. La cuenta se cierra después de recibir las confirmaciones, no antes, porque el número de invitados puede cambiar hasta el final.",
          "Una candy bar se sirve a granel; un dulcero es una pieza individual, así que se cuenta por persona o por grupo.",
        ],
      },
      {
        heading: "Por persona o por pareja: cómo contar los dulceros",
        body: [
          "Cuenta por persona si cada invitado se lleva su propio dulcero con su nombre o con el diseño de la boda. Cuenta por pareja o por familia si dejas uno por cada grupo que llega junto. Decide esto primero, porque cambia el total y también cómo tu planner organiza la entrega.",
          "Los niños también cuentan si les corresponde su propio detalle. Anótalos antes de sumar, y si quieres algo pensado para ellos, mira los [dulceros para niños en la boda](/blog/dulceros-para-ninos-invitados-boda). Decide con la pareja o con la familia si un invitado que va acompañado recibe uno o dos.",
        ],
      },
      {
        heading: "De invitados a piezas: un ejemplo paso a paso",
        body: [
          "Suma tus invitados confirmados, agrega las piezas para los novios y la mesa, y termina con una reserva. Con 120 invitados confirmados, un dulcero por persona, 2 para los novios, 4 para la mesa de dulces y una reserva de 6, el pedido sería de 132 piezas. Es un ejemplo ilustrativo, no una cifra de un tercero.",
          "Los números del cuadro solo muestran la suma; cambia cada línea según tu lista.",
        ],
        table: {
          headers: ["Concepto", "Piezas", "Cómo se cuenta"],
          rows: [
            ["Invitados confirmados", "120", "Uno por persona"],
            ["Novios", "2", "Uno para cada uno"],
            ["Mesa de dulces", "4", "Para exhibir en la mesa"],
            ["Reserva", "6", "Cambios de último momento y piezas dañadas"],
            ["Total del pedido", "132", "Suma de todo"],
          ],
        },
      },
      {
        heading: "Ejemplos de cuántos dulceros pedir según el tamaño de la boda",
        body: [
          "Entregar por persona sigue la lista de invitados; entregar por pareja o familia sigue el número de grupos. Por eso la misma boda de 120 invitados puede pedir 132 piezas por persona u 80 por grupo, según el ejemplo de abajo. Elige cómo entregarás antes de contar y pide a tu planner la lista en ese formato.",
          "Los extras de cada fila son supuestos de ejemplo, no una recomendación: cambia novios, mesa y reserva según tu boda.",
        ],
        table: {
          headers: ["Boda de ejemplo", "Cómo se entrega", "Cuenta", "Total"],
          rows: [
            ["50 invitados", "Por persona", "50 + 2 novios + 2 mesa + 2 reserva", "56"],
            ["120 invitados", "Por persona", "120 + 2 novios + 4 mesa + 6 reserva", "132"],
            ["120 invitados en 70 grupos", "Por pareja o familia", "70 + 2 novios + 4 mesa + 4 reserva", "80"],
            ["200 invitados", "Por persona", "200 + 2 novios + 6 mesa + 10 reserva", "218"],
          ],
        },
      },
      {
        heading: "Cuántos dulceros extra reservar",
        body: [
          "No hay una cantidad fija de extras que sirva para todas las bodas: la reserva la decides tú según cuánto margen quieras tener. Lo que sí está claro es el piso del pedido, que es de 10 piezas, y desde ahí puedes pedir cualquier cantidad exacta.",
          "Si además estás armando el presupuesto, revisa el [presupuesto de recuerdos de boda](/blog/presupuesto-recuerdos-de-boda-por-invitado) por invitado.",
        ],
      },
      {
        heading: "Candy bar o dulcero: por qué no se cuentan igual",
        body: [
          "Una candy bar se sirve a granel, así que se planea por cantidad de golosinas. Un dulcero es una pieza individual que tú llenas con la porción de cada invitado, así que se cuenta por persona o por grupo. Por eso las cuentas de una candy bar no te dicen cuántas piezas pedir.",
          "Con dulceros, lo que importa es la lista de invitados y la forma de entrega, no el peso de los dulces.",
        ],
      },
      {
        heading: "Dulceros para la mesa de dulces y para cada lugar",
        body: [
          "Separa tres usos antes de contar: el dulcero que se entrega a cada invitado, los que se exhiben llenos en la mesa de dulces y la reserva. Así no mezclas piezas de entrega con piezas de decoración, y puedes cerrar cada cifra por separado cuando tengas la lista final.",
          "Para el diseño y el armado de esa mesa, revisa nuestra guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda).",
          "El dulcero llega armado y vacío, así que lo que va dentro lo eliges tú. Si necesitas ideas, mira [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Cuándo cerrar el número y cómo coordinarlo con tu planner",
        body: [
          "Cierra la cantidad cuando ya tengas las confirmaciones de asistencia, y avisa a tu proveedor con la fecha de tu boda. Si trabajas con una wedding planner, pídele la lista final por persona o por pareja, así el pedido, la prueba digital y la entrega salen con el mismo número.",
          "Antes de producir te enviamos una prueba digital del diseño, y nada se produce hasta que la apruebas. Los tiempos de producción y envío dependen de tu fecha: escríbenos por WhatsApp con el día de tu boda y te los confirmamos. Para planear las fechas de todos los recuerdos, mira [cuándo pedir souvenirs](/blog/cuando-pedir-souvenirs-de-boda).",
          "Si quieres ver cómo trabajamos, conoce nuestros [dulceros personalizados](/productos/dulceros-personalizados) o la guía de [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara), con envío a todo México.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados"],
    relatedBlogSlugs: ["mesa-de-dulces-para-boda", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "dulceros-para-ninos-invitados-boda", "cuando-pedir-souvenirs-de-boda", "presupuesto-recuerdos-de-boda-por-invitado"],
    quoteMessage: "Hola, quiero cotizar dulceros personalizados para mi boda.",
    faq: [
      {
        q: "¿Cuántos dulceros pedir para una boda de 100 invitados?",
        a: "Parte de un dulcero por invitado confirmado, es decir 100 piezas, y suma las de los novios, la mesa de dulces y la reserva que decidas.",
      },
      {
        q: "¿Cuántos dulceros pedir para una boda de 50 invitados?",
        a: "Como ejemplo ilustrativo: 50 por persona, 2 para los novios, 2 para la mesa y 2 de reserva suman 56 piezas. Cambia cada línea según tu lista.",
      },
      {
        q: "¿Cuántos dulceros pedir si entrego uno por pareja o familia?",
        a: "Cuenta los grupos que llegan juntos en lugar de los invitados, y suma después los de los novios, la mesa de dulces y tu reserva.",
      },
      {
        q: "¿Cuál es la diferencia entre una candy bar y un dulcero?",
        a: "La candy bar se sirve a granel. El dulcero es una pieza individual y se cuenta por persona o por grupo.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Cuál es el pedido mínimo de dulceros?",
        a: "El pedido mínimo es de 10 piezas, y desde ahí puedes pedir la cantidad exacta que necesitas.",
      },
      {
        q: "¿Cuándo debo cerrar el número de dulceros?",
        a: "Cuando ya tengas las confirmaciones de asistencia. Si trabajas con una planner, pídele la lista final por persona o por pareja.",
      },
      {
        q: "¿Me muestran el diseño antes de producir?",
        a: "Sí. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Hacen envíos a todo México?",
        a: "Sí, enviamos desde Guadalajara a todo México. Escríbenos por WhatsApp con la fecha de tu boda y te confirmamos los tiempos.",
      },
    ],
  },
  {
    slug: "que-dulces-poner-en-dulcero-de-boda",
    title: "Ideas de dulces para dulceros: boda, XV años y baby shower",
    metaTitle: "Dulces para dulcero de boda: qué poner y cuántos",
    description:
      "Qué dulces poner en un dulcero de boda: tipos, cuántos gramos por invitado, cómo presentarlos y cómo pedirlos personalizados con prueba digital.",
    category: "Guías",
    publishedAt: "2026-11-09",
    modifiedAt: "2026-11-18",
    intro:
      "Las ideas de dulces para dulceros cambian según el evento: una boda pide elegancia, unos XV años piden color y un baby shower pide ternura. Esta guía es para ti, para tu pareja y para la wedding planner: qué dulces poner según la ocasión, cuántos tipos elegir, cuántos gramos calcular por invitado y cómo presentarlos.",
    sections: [
      {
        heading: "Ideas de dulces para dulceros según el evento",
        body: [
          "Las mejores ideas de dulces para dulceros cambian con el evento. En una boda conviene algo elegante y discreto que combine con la paleta; en unos XV años, más color, tema y variedad; en un baby shower, dulces suaves con un detalle de bebé. Elige primero el estilo y luego las piezas.",
          "Bodas.net propone macarons, trufas y pastelitos mini para un estilo más elegante, y gomitas, nubes, mini donuts, bombones, galletas decoradas y cake pops para uno más lúdico. También insiste en elegir dulces que, además de ricos, sean visuales y combinen con la temática del evento.",
          "Para ver cada ocasión con más detalle, revisa nuestras ideas de [dulceros para XV años](/blog/dulceros-para-xv-anos-elegantes), los [recuerdos de baby shower](/blog/recuerdos-baby-shower-personalizados) y la guía de [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
        ],
        table: {
          headers: ["Evento", "Estilo", "Ideas de dulces"],
          rows: [
            ["Boda", "Elegante y discreto", "Macarons, trufas y pastelitos mini"],
            ["XV años", "Más color y variedad", "Gomitas, nubes, galletas decoradas y cake pops en los colores del tema"],
            ["Baby shower", "Suave, con detalle de bebé", "Nubes, bombones y galletas decoradas en tonos suaves"],
          ],
        },
      },
      {
        heading: "Dulcero individual o mesa de dulces: cuál elegir",
        body: [
          "Un dulcero individual es un envase por invitado, con su nombre; una mesa de dulces es una mesa central donde cada quien se sirve. Pueden convivir, pero resuelven cosas distintas: el dulcero es un recuerdo personal y la mesa es parte de la decoración.",
          "Bodas.net recomienda recipientes transparentes y pinzas para servirse en una mesa de dulces. En un dulcero individual cada invitado recibe su envase listo, con el nombre y la temática del evento. Si te inclinas por la mesa, revisa la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de boda para adultos",
        body: [
          "Para invitados adultos conviene una selección corta y con carácter: chocolate amargo, frutos secos, cítricos, algún toque con licor y un dulce clásico para quien prefiere lo sencillo. Elige piezas que se coman en un bocado y que combinen con el menú, en lugar de llenar la mesa de golosinas infantiles.",
          "Un dulcero es más pequeño que una mesa de dulces completa. Si quieres más ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Ideas por perfil: clásico, chocolate, frutal y salado-dulce",
        body: [
          "Arma el dulcero por perfiles de sabor y toma una o dos piezas de cada uno: clásico, chocolate, frutal, salado-dulce y una opción sin azúcar o vegana. Así cada invitado adulto encuentra algo a su gusto, la selección se ve variada y no se llena de opciones que nadie termina.",
        ],
        table: {
          headers: ["Perfil", "Ideas para adultos"],
          rows: [
            ["Clásico", "Nubes, caramelos blandos, regaliz y gominolas"],
            ["Chocolate", "Trufas, chocolate amargo y mini brownies"],
            ["Frutal", "Gominolas, fruta deshidratada y cítricos confitados"],
            ["Salado-dulce", "Nueces o almendras junto a un dulce"],
            ["Con licor", "Bombones rellenos de licor, solo para adultos"],
            ["Sin azúcar o vegano", "Una opción bien rotulada"],
          ],
        },
      },
      {
        heading: "Cuántos tipos de dulce elegir y cuántos gramos por invitado",
        body: [
          "Elige de 4 a 7 tipos de dulce: variedad, no cantidad. Como punto de partida, calcula de 150 a 200 g por invitado si hay otros postres. Son referencias aproximadas de calculadoras y guías, no una norma oficial, y se ajustan según el horario, el menú y si los dulces se llevan a casa.",
          "Una calculadora argentina baja a 80 a 100 g si la mesa es solo decorativa y sube a unos 300 g si sustituye a la mesa de postres. En inglés, otra calculadora propone de 2 a 4 oz (unos 50 a 113 g) por invitado si hay otros postres, y de 4 a 6 oz (113 a 170 g) si el dulce es lo principal. Una guía de un minorista habla de un tercio a media libra por invitado y recomienda pasarse un poco antes que quedarse corto.",
          "Son guías de vendedores y calculadoras, no datos medidos. Como cuenta sobre esas referencias: para 100 invitados con otros postres, de 150 a 200 g por invitado suman de 15 a 20 kg en total.",
        ],
        table: {
          headers: ["Papel del dulcero", "Referencia aproximada"],
          rows: [
            ["Solo decorativo", "80 a 100 g por invitado"],
            ["Con otros postres", "150 a 200 g por invitado"],
            ["Sustituye la mesa de postres", "Unos 300 g por invitado"],
            ["Referencia en inglés, con otros postres", "2 a 4 oz (unos 50 a 113 g) por invitado"],
          ],
        },
      },
      {
        heading: "Cómo ajustar el dulcero al menú y al horario de la boda",
        body: [
          "Piensa en el dulcero como parte del banquete, no como un añadido. Si ya hay postre, el dulce pasa a ser un detalle y bastan cantidades menores; si sustituye al postre, necesitas más. Según una guía del sector, a mediodía se consume menos dulce que en una cena nupcial más ligera.",
          "La misma guía señala que en un banquete clásico se sirve una ración de postre por invitado y que conviene reservar algo extra. Con ese dato, define primero el papel del dulcero y después elige la cantidad de la tabla anterior.",
          "Pregunta a tu catering o a tu planner si ya hay postre y a qué hora se abrirá el dulcero.",
        ],
      },
      {
        heading: "Cómo presentar el dulcero: rótulos y personalización",
        body: [
          "Presenta pocas opciones bien cuidadas: una selección corta se ve ordenada y no saturada. Agrúpalos por perfil, rotula cada dulce con su nombre y deja que el dulcero lleve el nombre de los novios y la temática de tu boda, para que la mesa se vea coordinada con el resto del evento.",
          "Nuestros [dulceros personalizados](/productos/dulceros-personalizados) llegan armados y vacíos, así que tú eliges lo que lleva dentro. La personalización incluye el nombre y la temática que elijas, y te enviamos una prueba digital antes de producir. Para calcular cuántos necesitas, revisa [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda) y escríbenos por WhatsApp para cotizar.",
        ],
      },
      {
        heading: "Dulces para llevar a casa: cuántas bolsitas por invitado",
        body: [
          "Si los invitados se llevan dulces a casa, calcula de una a una y media bolsitas por invitado, según una calculadora argentina. El tamaño del envase condiciona cuánto dulce cabe por persona, y si la boda es sobre todo de adultos, las bolsitas más pequeñas ahorran dinero.",
          "Si quieres que el detalle se vea igual de cuidado en casa, puedes sumar [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con tu diseño. Te enviamos una prueba digital antes de imprimir.",
        ],
      },
      {
        heading: "Cómo decidir tu dulcero en cuatro preguntas",
        body: [
          "Antes de comprar, responde cuatro preguntas: ¿el dulcero sustituye al postre o lo acompaña?, ¿los invitados comerán los dulces en la boda o se los llevarán?, ¿a qué hora se abre la mesa? y ¿cuántos adultos asisten? Con esas respuestas, el rango de gramos y la variedad se definen casi solos.",
          "Como ejemplo aritmético con esas referencias: para 100 invitados con una mesa solo decorativa, de 80 a 100 g suman de 8 a 10 kg. Son cuentas sobre referencias aproximadas, no una cantidad garantizada.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "mesa-de-dulces-para-boda", "cuantos-dulceros-pedir-para-una-boda", "dulceros-para-xv-anos-elegantes", "recuerdos-baby-shower-personalizados", "dulceros-para-eventos-sociales-boda-xv-baby-shower"],
    faq: [
      {
        q: "¿Cuántos gramos de dulce calculo por invitado?",
        a: "Como punto de partida, de 150 a 200 g por invitado si hay otros postres, según una calculadora argentina. Es una referencia aproximada, no una norma oficial.",
      },
      {
        q: "¿Cuántos tipos de dulce conviene poner?",
        a: "Un diario español recomienda de cuatro a siete opciones distintas: variedad y no cantidad.",
      },
      {
        q: "¿Cuántas bolsitas para llevar calculo por invitado?",
        a: "Una calculadora argentina recomienda de 1 a 1.5 bolsitas por invitado.",
      },
      {
        q: "¿Qué dulces poner en un dulcero de XV años o baby shower?",
        a: "Para un estilo más lúdico, Bodas.net propone gomitas, nubes, mini donuts, bombones, galletas decoradas y cake pops. Elige los colores según la temática del evento.",
      },
      {
        q: "¿Debo señalar los alérgenos de los dulces?",
        a: "Bodas.net aconseja etiquetar los sabores, señalar los alérgenos y ofrecer opciones sin gluten, sin azúcar o veganas.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, así que tú eliges lo que lleva dentro.",
      },
      {
        q: "¿Qué incluye la personalización del dulcero?",
        a: "El nombre y la temática que elijas. Te mandamos una prueba digital antes de producir.",
      },
    ],
    sources: [
      { label: "Bodas.net: todo lo que debéis saber antes de montar una candy bar", url: "https://www.bodas.net/articulos/todo-lo-que-debeis-saber-antes-de-montar-una-candy-bar--c2448" },
      { label: "Bodas.net: cómo decorar la mesa de dulces de la boda", url: "https://www.bodas.net/articulos/como-decorar-la-mesa-de-dulces-de-la-boda--c960" },
    ],
  },
  {
    slug: "prueba-digital-pedido-evento-planners",
    title: "Prueba digital en pedidos de evento para planners",
    description:
      "Cómo aprobar la prueba digital de un pedido de evento sin retrasos: qué entregar, rondas de cambios, color en pantalla y calendario para planners.",
    category: "Guías",
    publishedAt: "2026-11-09",
    modifiedAt: "2026-11-28",
    intro:
      "Para una planner, la prueba digital es el último filtro antes de producir. Si llega con datos completos y comentarios ordenados, hay menos vueltas; si no, puede mover toda la fecha del evento. Aquí tienes qué entregar, cuántas rondas de cambios conviene cuidar, qué revisar en stickers de vinil y dulceros, qué esperar del color en pantalla y cómo calcular tu calendario hacia atrás desde la fecha del evento.",
    sections: [
      {
        heading: "Prueba digital para planners: qué es y por qué marca el calendario",
        body: [
          "La prueba digital es una imagen de tu diseño personalizado que revisas antes de producir. Para una planner es el punto de arranque de la producción: las imprentas suelen empezar a producir solo cuando el cliente aprueba, y algunas no corrigen errores que ya estaban en la prueba aprobada. Trátala como una entrega formal.",
          "En Yume trabajamos con prueba digital antes de imprimir. En los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) la prueba llega normalmente en un máximo de 24 horas después de tu pago, incluye hasta 2 rondas de ajustes y no se imprime nada sin tu aprobación. Para otras piezas del evento, pregunta por WhatsApp qué incluye tu pedido.",
          "Si coordinas varios proveedores, la fecha de la prueba es la primera que debes ligar al calendario del evento, porque de ella depende todo lo que viene después. Más abajo te explicamos cómo calcularla.",
        ],
      },
      {
        heading: "Qué datos entregar antes de que llegue la prueba",
        body: [
          "Entrega todo en un solo mensaje: textos finales ya corregidos, nombres completos, fecha y hora del evento, cantidades, paleta de colores y la referencia de la invitación o la decoración. Con datos incompletos la prueba se repite y puedes gastar las rondas de ajustes incluidas, así que espera a tener la versión final.",
          "Como referencia, un proveedor de papelería empieza a contar el plazo de su prueba cuando recibe el texto final, y otro diseñador de papelería cuenta su plazo desde que recibe contrato, pago y texto final. Son políticas de esas tiendas, no un estándar del sector ni un plazo de Yume.",
          "Para tener a la mano todo lo que debes juntar por evento, revisa el [checklist de pedido para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
      },
      {
        heading: "Cómo reunir los comentarios de todos sin gastar rondas",
        body: [
          "Nombra a una sola persona que reciba los comentarios de la planner, el cliente, la familia o la empresa, y manda al proveedor un único mensaje con todos los cambios juntos. Así una sola ronda de ajustes cubre todas las opiniones.",
          "Muchos proveedores limitan las rondas. Un estudio de papelería de boda incluye dos rondas de revisión, y otro permite dos rondas más una prueba final, con cargo por cada prueba extra. Son ejemplos de proveedores individuales, no una regla del mercado. Otro proveedor pide comentarios concisos justamente para no gastar rondas.",
          "Si trabajas por WhatsApp con Yume, reenvía la prueba al grupo de decisores, junta las respuestas y contesta una sola vez con una lista numerada, por ejemplo para unos [stickers con tu logo](/productos/stickers-logo-personalizado) del evento. Cuando todos estén de acuerdo, escribe un 'aprobado' claro.",
        ],
      },
      {
        heading: "Qué revisar en la prueba antes de aprobarla",
        body: [
          "Revisa primero lo que no se puede corregir después: ortografía de los nombres, fechas, horarios, cantidades, medidas y ubicación del diseño en la pieza. Compara cada dato con la información final del cliente y marca cualquier diferencia antes de escribir que apruebas. La tabla de abajo ordena esa revisión.",
          "Una tienda de letreros para bodas pide revisar también el formato de las fechas. Otro proveedor explica que después de la aprobación final no vuelve a revisar ortografía, puntuación ni contenido, porque la prueba aprobada se usa directamente para fabricar. Una imprenta indica que una vez en producción ya no se pueden hacer cambios. Son políticas individuales, pero muestran por qué conviene revisar con calma antes de firmar.",
        ],
        table: {
          headers: ["Qué revisar", "Pregunta para confirmar"],
          rows: [
            ["Nombres", "¿Están escritos como los quiere el cliente?"],
            ["Fecha y horario", "¿Coinciden con la invitación final?"],
            ["Direcciones", "¿La dirección y el lugar son los correctos?"],
            ["Cantidades", "¿Es el número de piezas que pediste?"],
            ["Medidas y ubicación", "¿El diseño está donde debe y con el tamaño acordado?"],
            ["Colores", "¿Siguen la paleta del evento?"],
          ],
        },
      },
      {
        heading: "Qué confirmar en la prueba digital de stickers de vinil",
        body: [
          "En los stickers de vinil de Yume confirma cuatro cosas junto con el diseño: tamaño, tipo de corte, acabado y cantidad. El corte puede ser troquelado o semitroquelado, el acabado mate, brillante u holográfico, y el pedido parte de 40 piezas. Así la planner aprueba sabiendo qué va a recibir.",
          "Puedes pedir la cantidad exacta que necesitas a partir del mínimo. Una medida mayor de 8 cm o algo más específico se cotiza por WhatsApp. Si dudas entre los dos cortes, revisa las diferencias entre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          headers: ["Decisión", "Opciones"],
          rows: [
            ["Tamaño", "Chico (hasta 4 cm), mediano (de 5 a 6 cm) o grande (de 7 a 8 cm)"],
            ["Corte", "Troquelado o semitroquelado"],
            ["Acabado", "Mate, brillante u holográfico (el holográfico tiene costo extra por pieza)"],
            ["Cantidad", "Desde 40 piezas"],
          ],
        },
      },
      {
        heading: "Prueba digital en dulceros personalizados para el evento",
        body: [
          "Los [dulceros personalizados](/productos/dulceros-personalizados) de Yume también pasan por prueba digital: te la enviamos antes de producir y nada se produce hasta que la apruebas. La personalización incluye nombre y temática, así que revisa ambos en la imagen. El pedido mínimo es de 10 piezas.",
          "El dulcero es tipo lunch box, con asa, y llega armado y vacío, así que el relleno lo eliges tú. Mándanos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Si es un evento de empresa, la personalización también puede incluir el logo de la marca.",
        ],
      },
      {
        heading: "Por qué el color en pantalla puede variar del impreso",
        body: [
          "La pantalla emite luz (RGB) y el papel refleja luz sobre la tinta (CMYK), por eso los tonos muy brillantes o saturados suelen verse más apagados al imprimir. La prueba digital es una simulación y depende de un monitor calibrado: no garantiza el color exacto que ves en la pantalla de tu teléfono.",
          "Una guía de impresión recomienda pedir una copia impresa para probar el color antes de un pedido grande. Otro proveedor añade que el papel y el método de impresión, offset o digital, también afectan el color, y que para que varias piezas combinen conviene usar el mismo papel y pedir e imprimir todo al mismo tiempo.",
          "Si el color de la boda o de tu cliente es crítico, dilo antes de aprobar y pregunta por WhatsApp qué opciones hay para tu pedido.",
        ],
      },
      {
        heading: "Cómo calcular tu calendario hacia atrás desde la fecha del evento",
        body: [
          "Parte de la fecha del evento y resta, en este orden: el tiempo de envío, el de producción, el de la aprobación y el de diseño. El resultado es tu fecha límite para entregar los datos finales. Pregunta por WhatsApp los plazos de tu pedido y de tu ciudad antes de fijar fechas con el cliente.",
          "Como referencia de otras tiendas: una tienda de letreros pide enviar los detalles finales unas 4 semanas antes de la boda, un proveedor de papelería suma de 4 a 6 semanas de diseño si hay artwork personalizado, y un proveedor semipersonalizado envía la prueba de la papelería completa unas 2 a 3 semanas después de recibir el texto final. Son sus plazos, no los de Yume, y varían mucho de un estudio a otro.",
          "Para ver cómo se cuentan los tiempos de un pedido de stickers, lee [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados). Si trabajas con Yume de forma recurrente, conoce la [página para planners](/planners) y la [guía para trabajar con un proveedor](/blog/guia-planners-proveedor-detalles-personalizados). Cuando tengas tu fecha límite, cotiza tus [stickers personalizados para eventos](/productos/stickers-vinil-impermeable) por WhatsApp.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["checklist-planners-pedido-detalles-evento", "guia-planners-proveedor-detalles-personalizados", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers"],
    faq: [
      {
        q: "¿Qué envío para recibir la prueba de mis stickers de vinil?",
        a: "Envíanos la imagen o el diseño que quieres convertir en sticker. Con eso preparamos la vista que vas a revisar.",
      },
      {
        q: "¿Puedo usar la foto de una mascota en los stickers del evento?",
        a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Los stickers de vinil llevan laminado?",
        a: "Sí. Todos llevan laminado BOPP de alta calidad, incluido sin costo extra.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí, son de vinil premium resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Cuándo conviene elegir stickers con logo en lugar de stickers de vinil personalizados?",
        a: "Los stickers y etiquetas con tu logo están pensados para el logo de un negocio y parten de 50 piezas. Los de vinil personalizados sirven para cualquier diseño, personaje, mascota o foto.",
      },
    ],
  },
  {
    slug: "cuando-pedir-souvenirs-de-boda",
    title: "Cuándo pedir souvenirs de boda: calendario por etapas",
    description:
      "Cuándo pedir souvenirs de boda: calendario por etapas desde la fecha del evento, qué decidir primero y qué hacer si tu boda es en menos de un mes.",
    category: "Guías",
    publishedAt: "2026-11-09",
    modifiedAt: "2026-11-28",
    intro:
      "Los souvenirs de boda se piden antes de lo que parece, pero no hay una fecha única: depende del proveedor y de cuánto personalices la pieza. Esta guía ordena el proceso por etapas: qué decidir, cuándo reservar con una cantidad estimada, cuándo cerrar el número final y qué fecha de entrega marcar. Está pensada para novias y wedding planners que quieren que cada detalle llegue sin prisas.",
    sections: [
      {
        heading: "Cuándo pedir souvenirs de boda: plazos de referencia",
        body: [
          "No hay un plazo único. En respuestas de proveedores australianos, lo más habitual es pedir entre 3 y 6 semanas antes de la boda, pero uno pide mínimo 12 semanas y otro prefiere 3 meses. Son referencias de otro país, no los plazos de Yume: el plazo real depende de tu proveedor y de cuánto personalices.",
          "Otro proveedor sugiere entre 1 y 3 meses según sea personalizado o de catálogo. Estas respuestas son de 2021, así que úsalas para ubicarte y confirma el plazo con quien vaya a hacer tu pieza.",
        ],
        table: {
          headers: ["Etapa", "Cuándo", "Qué haces"],
          rows: [
            ["Elegir la pieza", "Lo primero", "Definir idea, diseño y nivel de personalización"],
            ["Reservar", "Con cantidad estimada", "Apartar el pedido sin esperar todas las confirmaciones"],
            ["Cerrar el número final", "Al tener las confirmaciones", "Confirmar cantidad y nombres con tu proveedor"],
            ["Aprobar la prueba digital", "Antes de imprimir, si tu pieza la lleva", "Revisar el diseño antes de producir"],
            ["Entrega", "Antes de la boda, con margen", "Marcar la fecha límite de entrega"],
          ],
        },
      },
      {
        heading: "¿Cuándo reservar y cuándo cerrar el número de invitados?",
        body: [
          "Reserva con una cantidad estimada y cierra la cifra final cuando tengas las confirmaciones de asistencia. Un proveedor australiano lo permite: se aparta el pedido y los nombres y el número final se confirman unas 3 a 4 semanas antes de la fecha de envío. Pregunta a tu proveedor si ofrece algo parecido.",
          "Si tu detalle lleva el nombre de cada invitado, otro proveedor sugiere pedirlo con 4 a 8 semanas de antelación, para no depender de que lleguen todas las confirmaciones de asistencia. Por eso conviene fijar primero la idea y el diseño, y dejar la cifra final para después.",
          "Si todavía no defines la pieza, mira ideas de [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados). Como el número final sale de las confirmaciones, revisa también [cuándo enviar las invitaciones](/blog/cuando-enviar-invitaciones-de-boda).",
        ],
      },
      {
        heading: "Cuántas piezas pedir y qué margen dejar",
        body: [
          "Parte del número de invitados confirmados y suma un pequeño margen. Un proveedor recomienda pedir algunas unidades de más para regalar a quienes trabajan en la boda, por ejemplo el celebrante, el fotógrafo o el peluquero. Cuántas extra necesitas depende de tu boda, así que defínelo con tu proveedor.",
          "Para hacer la cuenta con más detalle, tenemos una guía sobre [cuántos souvenirs pedir](/blog/cuantos-souvenirs-pedir-por-evento) y otra sobre el [presupuesto por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado).",
        ],
      },
      {
        heading: "Qué souvenirs de boda puedes pedir en Yume",
        body: [
          "En Yume puedes pedir stickers de vinil personalizados, stickers con tu logo y dulceros personalizados. Cada producto tiene un pedido mínimo distinto: 40 piezas, 50 piezas y 10 piezas, respectivamente. Compara esa cifra con tu lista de invitados antes de decidir qué detalle vas a regalar.",
          "Revisa las fichas de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), [etiquetas con tu logo](/productos/stickers-logo-personalizado) y [dulceros personalizados](/productos/dulceros-personalizados). Las etiquetas con logo están pensadas para el logo de un negocio, mientras que los stickers de vinil sirven para cualquier diseño o foto.",
        ],
      },
      {
        heading: "Qué tener listo para pedir stickers de boda",
        body: [
          "Para pedir stickers de vinil para tu boda, ten lista la imagen o el diseño, calcula cuántas piezas necesitas y elige tres cosas: tamaño, tipo de corte y acabado. Se venden por cantidad, desde el mínimo de compra, y puedes escoger una de las cantidades sugeridas o escribir la tuya.",
          "Si dudas entre los dos cortes, aquí comparamos [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Para ver más usos en celebraciones, visita la guía de [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
        table: {
          headers: ["Elección", "Opciones"],
          rows: [
            ["Tamaño", "Chico (hasta 4 cm), mediano (de 5 a 6 cm) o grande (de 7 a 8 cm)"],
            ["Corte", "Troquelado o semitroquelado"],
            ["Acabado", "Mate, brillante u holográfico (el holográfico tiene costo extra por pieza)"],
            ["Laminado", "BOPP, incluido en todos"],
          ],
        },
      },
      {
        heading: "Prueba digital y entrega: la fecha que sí debes marcar",
        body: [
          "Marca en tu calendario la fecha límite de entrega, no solo la del pedido. El envío o la recogida cuentan aparte de la producción, y el plazo depende del método de entrega y de la fecha de envío que necesites. En las piezas personalizadas, suma también la revisión del diseño.",
        ],
      },
      {
        heading: "Calendario de hitos para wedding planners",
        body: [
          "Si coordinas varias bodas, lleva un cuadro de hitos por evento con las fechas clave: reserva con cantidad estimada, cierre del número final, aprobación de la prueba digital si tu pieza la lleva y entrega con margen. Pregunta a cada proveedor su plazo antes de fijarlas.",
          "En Yume atendemos a [wedding y event planners](/planners) con trato directo por WhatsApp. Comparte con nosotros la fecha del evento y la pieza para que te digamos el plazo antes de comprometerlo con tu clienta.",
        ],
      },
      {
        heading: "¿Qué hago si mi boda es en menos de un mes?",
        body: [
          "Escríbenos por WhatsApp cuanto antes con la fecha de tu boda, la pieza que imaginas y la cantidad aproximada, y te decimos si llegamos a tiempo. Un plazo corto no siempre es imposible, pero depende de la pieza y del taller, por eso conviene confirmarlo antes de decidir.",
          "También puedes encontrarnos en la [página de contacto](/contacto).",
        ],
      },
      {
        heading: "Dónde recibirlos: en el lugar de la boda o en tu casa",
        body: [
          "Decide con tiempo si los souvenirs llegarán al lugar de la boda o a tu casa. Yume hace envíos a todo México, así que ten clara la dirección de destino. Si trabajas con una wedding planner, pídele que coordine contigo la recepción del paquete.",
          "Mira el [catálogo de productos](/productos) para elegir la pieza y resuelve otras dudas en las [preguntas frecuentes](/preguntas-frecuentes).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["souvenirs-de-boda-personalizados", "cuantos-souvenirs-pedir-por-evento", "presupuesto-recuerdos-de-boda-por-invitado", "cuando-enviar-invitaciones-de-boda"],
    faq: [
      {
        q: "¿Hacen prueba digital antes de imprimir?",
        a: "Sí, en los stickers de vinil la prueba digital llega normalmente en un máximo de 24 horas después de tu pago e incluye hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Son de vinil premium, resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Puedo pedir un sticker de boda de más de 8 cm?",
        a: "Sí, las medidas más grandes o específicas se cotizan aparte. Escríbenos por WhatsApp con la medida y la cantidad que necesitas.",
      },
      {
        q: "¿Puedo regalar stickers con la foto de mi mascota en la boda?",
        a: "Sí. Envíanos la foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
    ],
  },
  {
    slug: "presupuesto-recuerdos-de-boda-por-invitado",
    title: "Cuánto cuestan los recuerdos de boda por invitado",
    description:
      "Aprende a calcular cuánto cuestan los recuerdos de boda por invitado: fórmula, ejemplo y qué mueve el costo, sin inventar precios. Luego cotiza.",
    category: "Guías",
    publishedAt: "2026-11-09",
    modifiedAt: "2026-11-30",
    intro:
      "Los recuerdos de boda no tienen un precio fijo. Aquí tienes un método en pasos para calcular el tuyo: fijar un tope por invitado, decidir cuántas piezas necesitas, sumar lo que mueve el precio de cada una, revisar los pedidos mínimos y llevar un número claro a cotizar.",
    sections: [
      {
        heading: "¿Cuánto cuestan los recuerdos de boda por invitado en México?",
        body: [
          "No hay un precio único de recuerdos de boda por invitado, porque depende de la pieza, la personalización y el empaque. No encontramos un promedio nacional confiable de lo que se gasta en recuerdos en México, así que lo más útil es calcular tu propio tope con un método sencillo, en lugar de copiar una cifra ajena.",
        ],
      },
      {
        heading: "Paso 1: fija un tope con el gasto por invitado",
        body: [
          "Divide el costo total de tu boda entre el número de invitados para obtener tu gasto por invitado. Ese número es el techo de referencia: el recuerdo es solo una parte de ese total. Decide qué parte quieres destinarle antes de cotizar, porque sin un tope por invitado cualquier cotización parece razonable y es difícil comparar.",
          "Tu tope por invitado es ese gasto multiplicado por el porcentaje que elijas.",
        ],
      },
      {
        heading: "Paso 2: cuenta piezas, no solo invitados",
        body: [
          "Calcula el presupuesto con tus invitados y repártelo entre las piezas que vas a entregar, porque ambos números pueden ser distintos. Si das un recuerdo por pareja o por familia en lugar de uno por persona, la cantidad baja y puedes destinar más presupuesto a cada pieza. Define este criterio antes de pedir cotización.",
          "Si dudas sobre la cantidad, revisa [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento) o, para dulceros de boda, [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Paso 3: suma lo que mueve el precio de cada pieza",
        body: [
          "El precio final de un recuerdo depende de varios factores, no solo del objeto: el material, el nivel de personalización, el empaque y el envío. Súmalos en una sola cifra por pieza antes de comparar opciones, para no descubrir costos extra cuando ya elegiste el diseño.",
          "Estas son las preguntas que conviene hacer a cada proveedor para comparar en igualdad de condiciones.",
        ],
        table: {
          headers: ["Concepto", "Qué preguntar"],
          rows: [
            ["Material", "¿Qué material es y cuánto cuesta por pieza?"],
            ["Personalización", "¿El nombre, la fecha o un diseño propio cambian el precio?"],
            ["Empaque", "¿Va incluido o se cobra aparte?"],
            ["Piezas extra", "¿Cuántas piezas adicionales necesito y cuánto cuestan?"],
            ["Envío", "¿Se entrega en tu zona o se envía, y cuánto cuesta?"],
          ],
        },
      },
      {
        heading: "Cómo calcular el costo real por invitado de tus recuerdos",
        body: [
          "El costo real por invitado se obtiene dividiendo el total que pagas por los recuerdos entre el número de invitados. Incluye el costo de cada pieza, el empaque, la personalización, el envío y cualquier pieza extra que pidas. Así compruebas si tu tope por invitado se cumple con el total de la cotización.",
          "En símbolos: (costo por pieza × número de piezas + empaque, personalización y envío) ÷ número de invitados = costo real por invitado. El ejemplo con cifras hipotéticas está más abajo.",
        ],
      },
      {
        heading: "Recuerdo personalizado o detalle genérico: qué cambia en el costo",
        body: [
          "Un recuerdo personalizado lleva el nombre, la fecha o el estilo de tu boda, y por eso se siente planeado; un detalle genérico es el mismo para cualquier evento. Compáralos por lo que aportan a tu mesa y no solo por el precio, y pide en cada caso el costo total por pieza.",
          "En Yume trabajamos [dulceros personalizados](/productos/dulceros-personalizados) y [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). En los stickers recibes una prueba digital antes de imprimir. Para ver los precios actuales, entra a la página de cada producto.",
          "Si te inclinas por dulceros, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Para ideas con el nombre y la fecha de tu boda, mira los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Pedido mínimo: cómo afecta tu presupuesto por invitado",
        body: [
          "El pedido mínimo fija desde cuántas piezas empieza tu cuenta: en Yume son 10 para dulceros personalizados y 40 para stickers de vinil personalizados. Si necesitas menos piezas que el mínimo, calcula el costo por invitado con el total de las piezas que pagas, aunque entregues menos.",
          "Los stickers tienen tres tamaños: chico, hasta 4 cm; mediano, de 5 a 6 cm; y grande, de 7 a 8 cm. El precio por pieza depende del tamaño y el acabado holográfico suma un extra por pieza.",
        ],
        table: {
          headers: ["Producto", "Pedido mínimo", "Qué cambia el total"],
          rows: [
            ["Dulceros personalizados", "10 piezas", "El número de piezas"],
            ["Stickers de vinil personalizados", "40 piezas", "El número de piezas, el tamaño y el acabado holográfico"],
          ],
        },
      },
      {
        heading: "Fórmula y ejemplo con cifras hipotéticas",
        body: [
          "Para sacar tu tope por pieza, resta al presupuesto de recuerdos el empaque y el envío que se cobren aparte y divide el resultado entre el número de piezas. El ejemplo usa cifras inventadas solo para practicar, no son precios reales ni de Yume, y supone que nada se cobra aparte.",
          "Con una pieza por invitado, el mismo presupuesto da $60 MXN por pieza; con 70 piezas (parejas y familias comparten), da unos $85 MXN por pieza. Ese tope por pieza es el que llevas a cotizar. Cambia los números por los de tu boda y por las cotizaciones que recibas.",
        ],
        table: {
          headers: ["Dato (cifras hipotéticas)", "Valor"],
          rows: [
            ["Gasto total por invitado", "$2,000 MXN"],
            ["Porcentaje para recuerdos", "3%"],
            ["Tope por invitado", "$60 MXN"],
            ["Invitados", "100"],
            ["Presupuesto para recuerdos", "$6,000 MXN"],
            ["Piezas (una por pareja o familia)", "70"],
            ["Tope por pieza", "unos $85 MXN"],
          ],
        },
      },
      {
        heading: "Cómo pedir una cotización de recuerdos de boda",
        body: [
          "Para cotizar bien, lleva tres datos: número de invitados o de piezas, fecha de tu boda y estilo que buscas. Con eso podemos orientarte sobre qué opción de nuestro catálogo cabe en tu tope por pieza. Escríbenos por WhatsApp y cotizamos tu caso.",
          "Para saber con cuánta anticipación pedir, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-personalizados-guadalajara", "que-poner-en-un-dulcero", "cuantos-souvenirs-pedir-por-evento", "souvenirs-de-boda-personalizados", "cuando-pedir-souvenirs-de-boda"],
    faq: [
      {
        q: "¿Qué porcentaje del presupuesto va a los recuerdos?",
        a: "No encontramos una fuente que fije un porcentaje. Es una decisión tuya dentro del costo total de tu boda.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas. Suma ese contenido a tu costo por invitado.",
      },
      {
        q: "¿Los stickers se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿De qué material son los stickers de vinil?",
        a: "Son de vinil premium y todos llevan laminado BOPP. Resisten el agua, el sol y los rayones.",
      },
      {
        q: "¿Puedo pedir un sticker de más de 8 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Cotizan por evento para wedding planners?",
        a: "Sí, cotizamos por evento, con el número de piezas que necesite cada boda. Escríbenos por WhatsApp.",
      },
    ],
  },
  {
    slug: "checklist-planners-pedido-detalles-evento",
    title: "Checklist planner: pedido de detalles personalizados",
    description:
      "Checklist para planners: los datos que un proveedor necesita para cotizar y producir los detalles personalizados de tu evento.",
    category: "Guías",
    publishedAt: "2026-11-10",
    modifiedAt: "2026-11-28",
    intro:
      "Un pedido de detalles personalizados avanza más rápido cuando el proveedor tiene todos los datos desde el inicio. Esta checklist reúne lo que conviene tener listo como planner antes de pedir una cotización: cantidad, producto, textos, diseño, cronograma por tipo de pieza, prueba digital, fecha de cierre y entrega.",
    sections: [
      {
        heading: "Checklist de planner para pedir detalles personalizados de un evento",
        body: [
          "Un proveedor necesita nueve datos para cotizar y producir bien: fecha y lugar del evento, cantidad confirmada, cómo se contó, colchón, textos y nombres, paleta y referencias, prueba digital, fecha para cerrar la cantidad y entrega con contacto directo. Si los reúnes antes de escribirle, el pedido avanza sin idas y vueltas.",
          "Abajo desarrollamos los puntos clave. Si es tu primer pedido con un proveedor nuevo, empieza por la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
        table: {
          headers: ["Dato", "Qué necesita saber el proveedor"],
          rows: [
            ["Fecha y lugar", "Cuándo y dónde es el evento"],
            ["Cantidad", "Total confirmado y cómo se contó"],
            ["Colchón", "Si se piden extras y cuántos aguanta el presupuesto"],
            ["Textos", "Nombres, fecha y frase con ortografía exacta"],
            ["Diseño", "Paleta, referencias y logotipo"],
            ["Prueba digital", "Quién la aprueba"],
            ["Cierre", "Fecha límite para confirmar la cantidad"],
            ["Entrega", "Dónde y cuándo se recibe, y contacto por WhatsApp"],
          ],
        },
      },
      {
        heading: "Checklist por producto: mínimos y opciones que debes definir",
        body: [
          "Antes de cotizar, define qué producto lleva tu evento, porque cambian el pedido mínimo y las opciones. En Yume, los dulceros parten de 10 piezas, los stickers de vinil personalizados de 40 y los stickers con logo de 50. Anota también el diseño de cada uno y, en stickers de vinil, tamaño, corte y acabado.",
          "En los [dulceros personalizados](/productos/dulceros-personalizados), la personalización incluye el nombre y la temática que elijas, con el logo de tu marca si lo necesitas. El dulcero es tipo lunch box, con asa. Para planear el relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
          "Los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) se piden en tamaño chico (hasta 4 cm), mediano (de 5 a 6 cm) o grande (de 7 a 8 cm), con [corte troquelado o semitroquelado](/blog/troquelado-vs-semitroquelado-stickers) y acabado mate, brillante u holográfico (el holográfico tiene un costo extra por pieza). Si la pieza llevará tu marca o la de tu clienta, revisa los [stickers con tu logo](/productos/stickers-logo-personalizado).",
        ],
        table: {
          headers: ["Producto", "Pedido mínimo", "Qué debes definir"],
          rows: [
            ["Dulceros personalizados", "10 piezas", "Nombre, temática y logo si lo necesitas"],
            ["Stickers de vinil personalizados", "40 piezas", "Diseño o foto, tamaño, corte y acabado"],
            ["Stickers y etiquetas con tu logo", "50 piezas", "Logo y tamaño"],
          ],
        },
      },
      {
        heading: "Cantidad: cómo contarla y cuánto colchón dejar",
        body: [
          "Indica la cantidad confirmada y cómo la contaste: por invitado, por pareja o por mesa. Como referencia general, deja un margen pequeño cuando el detalle es barato y, si es costoso o personalizado, limita los extras a lo que aguante el presupuesto. No hay una cifra fija.",
          "Entre los motivos para pedir extras están las piezas dañadas, rotas o perdidas en el envío (más grave en bodas de destino), las piezas frágiles, los invitados añadidos a última hora y los que pasan de no a sí. Algunas parejas aceptan que unos pocos invitados se queden sin detalle.",
          "Para otros cálculos por tipo de evento, revisa [cuántos souvenirs pedir](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Cronograma: qué pedir primero y qué esperar al conteo final",
        body: [
          "Como referencia general, pide los menús de 8 a 10 semanas antes del evento, los programas de ceremonia y letreros de 6 a 8 semanas, y las tarjetas de lugar y números de mesa de 4 a 6 semanas. Usa este calendario como guía y no como regla.",
          "Todas esas piezas se usan el día del evento. La misma referencia coloca el cierre del RSVP de 4 a 6 semanas antes.",
          "Los plazos propios de Yume son los que valen para tu pedido: confírmalos con nosotros al cotizar por WhatsApp. Para menús, revisa el [menú de boda personalizado](/blog/menu-de-boda-personalizado). Para invitaciones, lee [cómo pedir invitaciones](/blog/como-pedir-invitaciones-personalizadas-para-eventos). Para recuerdos, consulta [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
        table: {
          headers: ["Pieza", "Referencia general"],
          rows: [
            ["Menús", "8 a 10 semanas antes"],
            ["Programas de ceremonia y letreros", "6 a 8 semanas antes"],
            ["Tarjetas de lugar y números de mesa", "4 a 6 semanas antes"],
            ["Cierre de RSVP", "4 a 6 semanas antes"],
          ],
        },
      },
      {
        heading: "Piezas genéricas y piezas con nombre: cómo separarlas",
        body: [
          "Separa tu pedido en dos grupos. Las piezas genéricas, como los letreros, se pueden pedir con anticipación. Las piezas con nombres, como las tarjetas de lugar, dependen del conteo final y del plano de mesas. Como referencia general, el catering suele pedir el número confirmado de invitados 2 a 4 semanas antes.",
          "Conviene cerrar el plano de mesas antes de pedir las tarjetas de lugar. Si tu evento es una boda, calcula tus [dulceros para boda](/blog/cuantos-dulceros-pedir-para-una-boda) a partir de tu conteo.",
        ],
      },
      {
        heading: "Textos, nombres y quién los aprueba",
        body: [
          "Entrega al proveedor los textos finales ya escritos: nombres, fecha, frase y cualquier dato que irá impreso, con la ortografía exacta. Designa a una sola persona que los apruebe, sea tu clienta o tú. Así la prueba digital se revisa una vez y no se corrige con versiones distintas de varias personas.",
        ],
      },
      {
        heading: "Paleta, referencias y logotipos",
        body: [
          "Comparte la paleta de colores del evento y referencias visuales: foto de la invitación, de la decoración o del montaje. Si tu cliente tiene logotipo o monograma, envíalo también. Con eso el proveedor adapta el diseño al evento, y no a un diseño genérico, antes de preparar la prueba digital.",
          "Si dudas qué enviar, cuéntanos desde la [página de contacto](/contacto) y te orientamos por WhatsApp.",
        ],
      },
      {
        heading: "Prueba digital y fecha para cerrar la cantidad",
        body: [
          "Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas. Define quién la aprueba y pregunta al proveedor hasta cuándo puedes cambiar la cantidad y qué se puede ajustar después de aprobarla. Esas reglas dependen de cada proveedor y conviene tenerlas por escrito.",
          "Para ver cómo funciona la revisión paso a paso, consulta la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Entrega y contacto directo",
        body: [
          "Dile al proveedor dónde y cuándo necesitas recibir las piezas: la fecha del evento no es la fecha de entrega. Indica ciudad y dirección, y si lo recibes en Guadalajara o en otra ciudad del país. Deja un contacto directo por WhatsApp, de quien decide, para resolver dudas en el momento.",
          "Como referencia general, puedes entregar la papelería en el lugar del evento durante la última semana.",
          "Si organizas eventos con frecuencia, visita la [página para planners](/planners) y cotiza por WhatsApp con tus datos a la mano.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["guia-planners-proveedor-detalles-personalizados", "prueba-digital-pedido-evento-planners", "cuantos-souvenirs-pedir-por-evento", "cuando-pedir-souvenirs-de-boda"],
    faq: [
      {
        q: "¿Cotizan por evento?",
        a: "Sí, cotizamos por evento, con el número de piezas que necesites. Escríbenos por WhatsApp.",
      },
      {
        q: "¿Cuánto tarda la prueba digital en los stickers de vinil?",
        a: "La prueba digital llega normalmente en un máximo de 24 horas después de tu pago e incluye hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Los stickers de vinil se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla. Puedes elegir o escribir la cantidad exacta que necesitas a partir del mínimo.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Son de vinil premium con laminado BOPP, resistentes al agua, al sol y a rayones.",
      },
      {
        q: "¿Y si necesito un sticker de más de 8 cm o una medida específica?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
    ],
  },
  {
    slug: "detalles-evento-con-clientes-personalizados",
    title: "Detalles personalizados para evento con clientes",
    description:
      "Detalles personalizados para evento con clientes: qué entregar según el tipo de evento, cuántos pedir y cómo cuadrar el calendario con prueba digital.",
    category: "Guías",
    publishedAt: "2026-11-11",
    modifiedAt: "2026-11-12",
    intro:
      "Un evento con clientes es una ocasión para agradecer, y un detalle con tu logo o el nombre de tu empresa ayuda a que el evento se vea planeado. Esta guía te ayuda a elegir el detalle según el tipo de evento, a calcular cuántos pedir, a decidir cómo entregarlo y a ordenar el calendario hacia atrás desde la fecha de tu evento.",
    sections: [
      {
        heading: "Detalles personalizados para evento con clientes: qué elegir",
        body: [
          "Para un evento con clientes conviene un detalle que funcione como gesto de agradecimiento, con tu logo o el nombre de tu empresa, y no como gancho para que asistan. Elige la pieza según el tipo de evento: lanzamiento, aniversario con clientes, cena u open house.",
          "Para un lanzamiento o una cena puedes usar [dulceros personalizados](/productos/dulceros-personalizados), que llegan armados y vacíos para que tú elijas qué llevan dentro. Si prefieres un detalle más ligero, [stickers con tu logo](/productos/stickers-logo-personalizado) también funcionan. Para ver otros casos, revisa [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales) y [detalles para aniversario de empresa](/blog/aniversario-empresa-detalles-personalizados). Si tu evento es una posada, mira los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados).",
          "Estudios del sector de 2012 a 2015 reportan que cerca de 85 a 87 % de quienes reciben un artículo promocional recuerda al anunciante. Son cifras de hace años y de otro contexto, así que tómalas como una idea general: un detalle bien elegido se recuerda.",
          "Si necesitas variantes dentro del mismo evento, escríbenos por WhatsApp y lo revisamos contigo.",
        ],
        table: {
          headers: ["Tipo de evento", "Detalle posible", "Cómo entregarlo"],
          rows: [
            ["Lanzamiento", "Dulcero personalizado con tu logo", "A la salida o en la mesa de registro"],
            ["Aniversario con clientes", "Dulcero con la temática del aniversario y tu logo", "En cada lugar, con una tarjeta"],
            ["Cena", "Dulcero con el nombre de tu empresa", "En la mesa"],
            ["Open house", "Stickers con tu logo", "A la salida"],
          ],
        },
      },
      {
        heading: "Cuántos detalles pedir para un evento con clientes",
        body: [
          "Una regla práctica: pide los confirmados más unas piezas extra para invitados sorpresa, patrocinadores y tu equipo. Es una regla propia, no una cifra de ninguna fuente. La ausencia esperada no se resta: te dice cuántas piezas probablemente sobren, porque varía mucho de un evento a otro.",
          "Un informe sobre más de 1,070 eventos presenciales con check-in da una mediana de no-show de alrededor de 20 % y una media de 29 %. En eventos gratuitos la mediana sube a cerca de 28 %, frente a cerca de 17 % en los de pago. Un evento por invitación suele ser gratuito para el invitado.",
          "Con grupos pequeños la ausencia pesa más. El informe no da cuántos eventos hay en cada rango de tamaño, así que tómalo como orientación.",
          "Ejemplo con la mediana de 32 % para 10 a 49 esperados: con 40 confirmados, llegarían alrededor de 27 personas y sobrarían unas 13 piezas si pides para los 40. Es solo un ejemplo de cálculo, no una predicción.",
          "Estos datos son de eventos presenciales generales, no de México ni de regalos corporativos. El no-show se calcula como 1 menos check-ins entre esperados, e incluye ponentes y personas no registradas. Úsalos como referencia y apóyate en el historial de tus propios eventos.",
          "En dulceros personalizados el pedido mínimo es de 10 piezas, así que puedes ajustar la cantidad al número que necesitas.",
        ],
        table: {
          headers: ["Invitados esperados", "Mediana de no-show"],
          rows: [
            ["10 a 49", "~32 %"],
            ["50 a 149", "~23 %"],
            ["150 a 499", "~19 %"],
            ["500 a 999", "~18 %"],
            ["1,000 o más", "~19 %"],
          ],
        },
      },
      {
        heading: "Cómo repartir el detalle sin desperdiciar",
        body: [
          "Hay tres formas de entregar el detalle: en la mesa de cada invitado, a la salida o junto con una tarjeta personalizada. Cada una cambia cuántas piezas se usan. En la mesa se reparten todas aunque alguien no llegue; a la salida solo se entregan a quienes asistieron, así que las piezas sobrantes se conservan.",
          "Para calcular la cantidad por tipo de evento, revisa [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Calendario hacia atrás desde la fecha del evento",
        body: [
          "Empieza por la fecha del evento y ve hacia atrás: entrega, producción, aprobación de la prueba digital, brief con tu diseño y lista de confirmados. Los plazos de producción y envío de Yume se confirman por WhatsApp con tu fecha, así que escríbenos antes de fijar la entrega con tus clientes.",
          "Cierra primero la cantidad con la lista de confirmados y después aprueba el diseño. Te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas.",
          "Si la lista cambia después de aprobar el diseño, avísanos por WhatsApp lo antes posible para revisar qué se puede ajustar.",
          "Si quieres ver cómo funciona el proceso en eventos, lee sobre la [prueba digital para eventos](/blog/prueba-digital-pedido-evento-planners). Si organizas eventos para otros, el [checklist de pedido para planners](/blog/checklist-planners-pedido-detalles-evento) te ayuda a no olvidar nada.",
        ],
        table: {
          headers: ["Etapa (de atrás hacia adelante)", "Qué pasa"],
          rows: [
            ["Fecha del evento", "Punto de partida para contar hacia atrás"],
            ["Entrega", "El pedido llega antes del evento"],
            ["Producción", "Empieza cuando apruebas la prueba digital"],
            ["Aprobación", "Revisas la prueba digital y la apruebas"],
            ["Brief y cantidad", "Cierras la lista de confirmados y nos mandas tu logo o idea"],
          ],
        },
      },
      {
        heading: "Regalos para clientes y deducibilidad: qué confirmar",
        body: [
          "La deducibilidad de un regalo corporativo en México depende de quién lo recibe, de cómo se entrega y de su tratamiento fiscal, según una guía del sector. Aquí no damos reglas ni montos: antes de fijar presupuesto, confirma tu caso con tu contador.",
          "Esto no es asesoría fiscal; solo es un recordatorio para que lo revises antes de decidir.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-logo-personalizado"],
    relatedBlogSlugs: [
      "cuantos-souvenirs-pedir-por-evento",
      "aniversario-empresa-detalles-personalizados",
      "detalles-posada-empresa-personalizados",
      "dulceros-para-eventos-empresariales",
      "prueba-digital-pedido-evento-planners",
      "checklist-planners-pedido-detalles-evento",
    ],
    sources: [],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Puedo poner el logo de mi empresa?",
        a: "Sí. La personalización incluye el nombre y la temática que elijas, incluido el logo de tu marca. Te mandamos una prueba digital antes de producir.",
      },
      {
        q: "¿Cuál es el pedido mínimo de dulceros personalizados?",
        a: "El pedido mínimo es de 10 piezas.",
      },
      {
        q: "¿Cuánto antes debo pedir para mi evento con clientes?",
        a: "Depende de tu fecha. Los tiempos de producción y envío se confirman por WhatsApp: escríbenos con la fecha de tu evento y la cantidad que necesitas.",
      },
      {
        q: "¿Trabajan con planners y empresas?",
        a: "Sí. Trabajamos con planners y empresas que organizan eventos, con diseño y prueba digital antes de producir y trato directo por WhatsApp.",
      },
      {
        q: "¿Las cifras de no-show son de México?",
        a: "No. Vienen de un informe sobre eventos presenciales generales, no de México ni de regalos corporativos. Úsalas solo como referencia.",
      },
    ],
  },
  {
    slug: "placa-nfc-funciona-iphone-android",
    title: "Placa NFC con iPhone y Android: qué debes saber",
    description:
      "¿Funciona la placa NFC con iPhone y Android? iPhone XS o posterior y Android con NFC activo leen sin app. Qué hacer si no lee y cómo probarla.",
    category: "Guías",
    publishedAt: "2026-11-13",
    modifiedAt: "2026-11-13",
    intro:
      "Antes de comprar una placa NFC, la duda más honesta es si funcionará con el teléfono de tus invitados o clientes. La respuesta corta: un iPhone XS o posterior y los Android con NFC activo la leen sin app, pero con condiciones que casi nadie explica. Aquí van, con una lista de revisión si no lee y la prueba que conviene hacer antes de ponerla a la vista.",
    sections: [
      {
        heading: "¿La placa NFC funciona con iPhone y Android sin app?",
        body: [
          "Sí. Un iPhone XS o posterior lee la placa en segundo plano sin abrir ninguna app, siempre que lleve un enlace https. En Android, la placa se lee con la pantalla encendida y el NFC activado. Ningún método cubre todos los teléfonos, por eso la placa lleva también un QR de respaldo.",
          "Esto es justo lo que muchos vendedores simplifican con la frase funciona en todos los teléfonos. La respuesta real tiene condiciones, y conocerlas te ahorra sorpresas el día que la placa ya está a la vista.",
        ],
      },
      {
        heading: "Qué pasa en un iPhone al acercar la placa",
        body: [
          "En un iPhone aparece una notificación en la pantalla y la persona debe tocarla para abrir el enlace; no se abre sola. Apple documenta esta lectura en segundo plano desde el iPhone XS, y solo procesa etiquetas NDEF con un registro de URL. Si el enlace no tiene app asociada, se abre en Safari.",
          "Apple lee únicamente el primer registro URL del mensaje y no admite esquemas de URL personalizados, así que conviene usar enlaces https normales. Si tu placa lleva un enlace a Instagram, WhatsApp, Maps o un álbum de fotos, que sea un enlace https.",
        ],
      },
      {
        heading: "Qué necesita un Android para leer la placa",
        body: [
          "Un Android con NFC lee la placa cuando la pantalla está encendida y el NFC está activado en los ajustes. Si la persona no ve respuesta, lo primero es revisar que el NFC esté activo. Para la máxima compatibilidad entre dispositivos, la documentación de Android recomienda el formato NDEF.",
          "Hay muchas marcas y modelos de Android, así que no damos medidas de alcance ni prometemos modelos exactos. Lo más útil es probar la placa con los teléfonos que usa tu público.",
        ],
      },
      {
        heading: "Por qué un iPhone no lee la placa: lista de revisión",
        body: [
          "Si un iPhone no lee la placa, revisa cinco cosas: que sea un XS o posterior, que se haya desbloqueado al menos una vez desde que se encendió, que no esté en modo avión, que la cámara no esté en uso y que no haya un pago con Apple Pay en curso.",
          "Tampoco funciona si otra app tiene una lectura NFC en curso. Con un iPhone anterior al XS no se puede dar por hecho que la placa funcione sin app, así que no prometemos compatibilidad con todos los modelos. Si quieres reintentar, acerca la parte superior del iPhone al centro de la placa. Si aun así no responde, la persona escanea el QR.",
        ],
      },
      {
        heading: "Metal y estuches: qué puede interferir con la placa",
        body: [
          "El metal cercano distorsiona el campo del NFC, y una placa común pegada sobre una superficie metálica puede dejar de leer. Las placas para metal llevan una capa de ferrita que las aísla, por eso son más gruesas. Antes de pegar la tuya, pruébala sobre la superficie real.",
          "Los estuches con anillos metálicos, placas o ranuras para tarjetas pueden interferir, y los muy gruesos pueden reducir el alcance. Es un consejo práctico, no una medida: en tu primera prueba no quites el estuche, y si no responde, quítalo y repite.",
          "Si pensabas ponerla sobre metal, [consulta por WhatsApp](/contacto) antes de pedirla y revisamos tu caso.",
        ],
      },
      {
        heading: "Por qué la placa lleva un QR de respaldo",
        body: [
          "Porque ningún método de lectura funciona en todos los teléfonos. Apple indica que no todos los dispositivos admiten la lectura en segundo plano y recomienda ofrecer una alternativa. Por eso la placa de Yume lleva el QR ya impreso: si el NFC no responde, la persona abre la cámara y escanea.",
          "La [placa de reseñas NFC](/productos/placa-resena-google-nfc) se entrega ya programada con el enlace de reseñas de tu negocio, sin app ni suscripción. Si quieres ver la comparación completa, revisa [placa NFC frente al QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas).",
        ],
      },
      {
        heading: "Prueba rápida antes de ponerla a la vista",
        body: [
          "Haz la prueba con el teléfono real y en el lugar real donde vivirá la placa: la mesa, el mostrador o el soporte. Acerca la parte trasera del teléfono con la pantalla encendida; en iPhone toca la notificación. Si en unos segundos no pasa nada, escanea el QR con la cámara.",
          "Si es para un evento, prueba con la placa ya montada en su soporte, no suelta sobre la mesa. Los proveedores recomiendan probar antes de pedir en volumen. Para decidir el lugar, revisa [cómo usar la placa](/blog/como-usar-placa-resenas-google-yume) y [dónde poner la placa](/blog/donde-poner-placa-resenas-google). Si trabajas con eventos, mira la [placa para planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos). Si prefieres algo de pie y sin pegar, mira el [stand de reseñas NFC](/productos/stand-resena-google-nfc).",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["tarjeta-nfc-resenas-google-que-elegir", "placa-nfc-personalizada-con-logo", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-usar-placa-resenas-google-yume", "donde-poner-placa-resenas-google", "placa-resenas-google-para-planners-y-eventos", "placas-resenas-google-pago-unico-vs-suscripcion", "como-conseguir-mas-resenas-de-google-nfc-qr"],
    sources: [
      { label: "Apple Developer: Adding support for background tag reading", url: "https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading.md" },
      { label: "Android Developers: Funciones básicas de NFC", url: "https://developer.android.com/develop/connectivity/nfc/nfc?hl=es" },
      { label: "GoToTags: Background tag reading en iOS", url: "https://gototags.com/help/ios/nfc/reading/background" },
      { label: "IoT For All: NFC, interferencia metálica y ferrita", url: "https://www.iotforall.com/nfc-metallic-interference-ferrite-solutions" },
    ],
    faq: [
      {
        q: "¿Mi cliente necesita instalar una app para usar la placa?",
        a: "No en los iPhone XS y posteriores, ni en los Android con NFC activo. Con un enlace web basta la lectura del teléfono, y la placa de Yume no requiere app ni suscripción.",
      },
      {
        q: "¿Desde qué iPhone se lee la placa en segundo plano?",
        a: "Apple documenta la lectura de etiquetas en segundo plano desde el iPhone XS. Solo procesa etiquetas NDEF con un registro URL.",
      },
      {
        q: "¿Qué hago si el iPhone es muy viejo?",
        a: "Con un iPhone anterior al XS no se puede dar por hecho que la placa funcione sin app. En ese caso, la persona escanea el QR que ya viene impreso.",
      },
      {
        q: "¿Qué hago si un Android no lee la placa?",
        a: "Revisa que el NFC esté activado en los ajustes y que la pantalla esté encendida. Si sigue sin responder, escanea el QR con la cámara.",
      },
      {
        q: "¿El estuche afecta la lectura?",
        a: "Los estuches con anillos metálicos, placas o ranuras para tarjetas pueden interferir, y los muy gruesos pueden reducir el alcance. Si no responde, quita el estuche y vuelve a intentar, o usa el QR.",
      },
      {
        q: "¿Funciona la placa pegada sobre metal?",
        a: "Puede fallar: el metal cercano distorsiona el campo del NFC y una placa común sobre una superficie metálica puede dejar de leer. Prueba siempre sobre la superficie real.",
      },
      {
        q: "¿Por qué el iPhone pide tocar una notificación?",
        a: "Porque así lo documenta Apple para la lectura en segundo plano: aparece una notificación y la persona la toca para abrir el contenido.",
      },
    ],
  },
  {
    slug: "donde-poner-placa-resenas-google",
    title: "Dónde poner el QR de reseñas de Google: caja, mesa o recepción",
    metaTitle: "Dónde poner el QR de reseñas de Google: caja y mesa",
    description:
      "Dónde poner el QR de reseñas de Google en tu negocio: caja, mesa o recepción, a qué altura, qué texto llevar y qué errores evitar con una sola placa.",
    category: "Guías",
    publishedAt: "2026-11-13",
    modifiedAt: "2026-11-13",
    intro:
      "Una placa de reseñas solo sirve si el cliente la ve y sabe qué hacer: un QR escondido no se usa. Esta guía te dice dónde ponerla según tu tipo de negocio (caja, mesa o recepción), cómo dejarla a la altura de los ojos, qué texto llevar y qué errores evitar. Está pensada para un negocio con una sola placa.",
    sections: [
      {
        heading: "Dónde poner el QR de reseñas de Google si solo tienes una placa",
        body: [
          "Pon la placa donde el cliente ya está parado o sentado, a la altura de los ojos: junto a la terminal de pago, en la mesa o en la recepción después del servicio. Elige un solo lugar principal y complétalo con uno más solo si hace falta.",
          "La tabla resume la regla: el lugar depende de cuándo termina la atención en tu negocio.",
          "Si aún no tienes placa, mira la [placa de reseñas NFC](/productos/placa-resena-google-nfc) de Yume.",
        ],
        table: {
          headers: ["Tipo de negocio", "Mejor lugar", "Cuándo la ve el cliente"],
          rows: [
            ["Tienda o local con caja", "Junto a la terminal de pago", "Al pagar"],
            ["Restaurante o cafetería", "Mesa, y caja como segunda opción", "Durante la visita y al pagar"],
            ["Consultorio, salón o barbería", "Recepción o mostrador", "Al terminar la atención"],
          ],
        },
      },
      {
        heading: "Caja: junto a la terminal de pago",
        body: [
          "La caja es una de las ubicaciones que las guías de proveedores de QR señalan como de mejor rendimiento. Colócala junto a la terminal de pago, a la altura de los ojos, de frente y sin nada que la tape. Una de esas guías sugiere un soporte un poco por encima del lector de tarjetas.",
          "Como referencia general, una guía cita una cifra de 15 a 20% para la zona de pago. Tómala como orientativa: viene de un proveedor de QR, no de un estudio independiente, y tu resultado depende de tu flujo de clientes. Un QR escondido detrás de la caja o bajo el nivel del mostrador no se escanea.",
        ],
      },
      {
        heading: "Mesa: a la vista durante la visita",
        body: [
          "En restaurantes y cafeterías, la placa de mesa funciona cuando queda en la línea de visión de quien está sentado, sin estorbar la conversación ni la comida. Si el cliente tiene que mover platos o vasos para verla, ya quedó en mal lugar. Para mesas, un stand de pie evita pegar nada.",
          "Como referencia general, la misma guía atribuye 12% a los porta-carteles de mesa en restaurantes, una cifra orientativa. Si tu negocio es un restaurante, revisa la guía de [placa de reseñas para restaurantes](/blog/placa-resenas-google-para-restaurantes).",
        ],
      },
      {
        heading: "Recepción: después del servicio, nunca antes",
        body: [
          "En consultorios, salones y otros negocios con recepción, la placa va en el mostrador o en la zona de espera posterior al servicio, cuando el cliente ya vivió la atención. Pedir la reseña antes del servicio es prematuro, según la guía de proveedor consultada, y además no tiene sentido: aún no hay experiencia que opinar.",
          "Si atiendes en consultorio, tienes una guía específica para [placa de reseñas para consultorios](/blog/placa-resenas-google-para-consultorios), y si tienes salón o barbería, la de [salones, estéticas y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias). En ambos casos la placa va a la vista de todos, no solo de quien parece conforme.",
        ],
      },
      {
        heading: "Qué texto poner junto a la placa",
        body: [
          "Pon una frase corta y clara que diga qué hacer: sin un texto explicativo, una guía de proveedor reporta que el escaneo baja de 73% a 39%. Tus clientes necesitan saber que es para dejar una reseña y que basta con acercar el celular o escanear.",
          "Dos ejemplos de textos cortos que sugiere esa guía: en el mostrador, «¿Qué tal tu visita? Escanea para dejar una reseña rápida», y a la salida, «Gracias por venir. Escanea y cuéntanos cómo nos fue». Si además mencionas la placa en voz alta, la guía estima hasta 40% más de escaneos, otra cifra de proveedor.",
        ],
      },
      {
        heading: "Errores que hacen que nadie la use",
        body: [
          "Los errores más comunes son esconder la placa detrás de la caja o bajo el nivel del mostrador, dejarla sin texto, llenar el local de códigos distintos y pedir la reseña antes de atender. Cualquiera de ellos basta para que el cliente ni la vea ni sepa qué hacer con ella.",
          "Más placas no es mejor: varios códigos en el mismo local confunden, y bastan dos o tres ubicaciones. Para decidir entre NFC y QR impreso, mira la comparación de [placa NFC o QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas).",
        ],
      },
      {
        heading: "Cómo pedirla sin incentivos y a todos los clientes",
        body: [
          "Google prohíbe ofrecer pagos, descuentos o bienes y servicios gratis a cambio de reseñas, y también pedir reseñas positivas solo a ciertos clientes. Por eso la placa debe estar a la vista de todos, con un texto neutral, y sin promoción atada a la reseña. Pedir reseñas auténticas sin incentivo sí está permitido.",
          "Una placa fija en un lugar visible ayuda a que las reseñas lleguen de forma constante, en lugar de en un solo día. Si quieres ver cómo se prepara el perfil, revisa [cómo pedir reseñas de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas).",
        ],
      },
      {
        heading: "Placa o stand: cuál va en cada lugar",
        body: [
          "Si el lugar es una caja o un mostrador donde puedes pegar, la placa con adhesivo es la opción natural. Si es una mesa donde no quieres pegar nada, el stand se para solo. Ambos se entregan programados con el enlace de reseñas de tu negocio, así que eliges según la superficie y no según la función.",
          "Mira la [placa de reseñas NFC](/productos/placa-resena-google-nfc) para caja o recepción y el [stand de reseñas NFC](/productos/stand-resena-google-nfc) para mesas.",
        ],
      },
      {
        heading: "Elegido el lugar: qué incluye la placa de Yume",
        body: [
          "La placa de Yume llega ya programada con el enlace de reseñas de tu negocio y con el QR de respaldo impreso, así que el cliente puede acercar el celular o escanear el QR desde el mismo lugar. Es pago único, sin suscripción ni app.",
          "Para comparar el costo con otras opciones, revisa [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion). Si dudas de si el celular de tus clientes la lee, mira [si la placa NFC funciona en iPhone y Android](/blog/placa-nfc-funciona-iphone-android). Cuando recibas la tuya, sigue [cómo usar tu placa de Yume](/blog/como-usar-placa-resenas-google-yume).",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["como-usar-placa-resenas-google-yume", "placa-resenas-google-para-restaurantes", "placa-resenas-google-para-consultorios", "placa-nfc-vs-codigo-qr-impreso-resenas", "placas-resenas-google-pago-unico-vs-suscripcion", "placa-nfc-funciona-iphone-android"],
    sources: [
      { label: "Google: política de contenido de contribuciones (reseñas)", url: "https://support.google.com/contributionpolicy/answer/7400114?hl=es" },
    ],
    faq: [
      {
        q: "¿Dónde pongo la placa si solo tengo una?",
        a: "Donde el cliente ya está parado o sentado, a la altura de los ojos: junto a la terminal de pago en una tienda, en la mesa en un restaurante o en la recepción en un consultorio, salón o barbería.",
      },
      {
        q: "¿Puedo pedir la reseña antes del servicio?",
        a: "No conviene: aún no hay experiencia que opinar. Lo mejor es que el cliente vea la placa al terminar la atención.",
      },
      {
        q: "¿Placa o stand para una mesa?",
        a: "Para mesas conviene el stand, que se para solo y no se pega. La placa lleva adhesivo y va mejor en una caja o un mostrador.",
      },
      {
        q: "¿Puedo dar un descuento a quien deje una reseña?",
        a: "No. Según la política de Google, está prohibido ofrecer pagos, descuentos o bienes y servicios gratis a cambio de reseñas. Tampoco puedes pedirla solo a clientes selectos.",
      },
      {
        q: "¿Las cifras de rendimiento por ubicación son seguras?",
        a: "No. Vienen de una guía de un proveedor de QR, no de un estudio independiente. Úsalas solo como referencia.",
      },
      {
        q: "¿La placa de Yume necesita suscripción?",
        a: "No. Es pago único, sin suscripción ni app, y se entrega programada con el enlace de reseñas de tu negocio.",
      },
    ],
  },
  {
    slug: "que-si-y-que-no-pedir-resenas-google-politicas",
    title: "Reglas de Google para pedir reseñas: qué sí y qué no",
    description:
      "Reglas de Google para pedir reseñas: qué sí puedes hacer, qué está prohibido, qué pasa si te sancionan y cómo pedirlas a todos tus clientes por igual.",
    category: "Guías",
    publishedAt: "2026-11-13",
    modifiedAt: "2026-11-24",
    intro:
      "Las reglas de Google para pedir reseñas son claras en lo esencial: puedes pedirlas, pero no ofrecer nada a cambio, no filtrar solo a los clientes contentos y no presionar ni dictar qué escribir. Esta guía separa lo permitido de lo prohibido con base en el texto oficial, explica qué pasa si te sancionan y cierra con un ejemplo para pedir la reseña a todos por igual.",
    sections: [
      {
        heading: "Reglas de Google para reseñas en resumen",
        body: [
          "Google permite pedir reseñas de experiencias genuinas, siempre que no haya incentivos ni intentos de influir en la calificación o en el contenido. Lo prohibido incluye pagos, descuentos o productos gratis, pedir reseñas solo a ciertos clientes, desalentar las negativas y presionar. Todo lo demás de esta guía sale de esa política oficial.",
          "Las reglas pueden cambiar, así que antes de armar tu proceso de pedido revisa la página oficial que aparece en Fuentes al final.",
        ],
      },
      {
        heading: "Qué sí puedes hacer al pedir reseñas en Google",
        body: [
          "Puedes pedir reseñas a tus clientes y animarlos a contar su experiencia real. La política lo acepta mientras no ofrezcas nada a cambio ni intentes influir en la calificación o en lo que escriben. Pedirlo a todos por igual, con un enlace o un código QR a tu perfil, es una forma sencilla de hacerlo.",
          "En la práctica, eso incluye pedir la reseña a todos tus clientes reales, compartir el enlace a tu perfil, mostrar un código QR y dejar que cada persona escriba con sus palabras y elija su propia calificación. Si aún no tienes el perfil listo, empieza con la guía para [configurar tu perfil de Google y pedir reseñas](/blog/como-configurar-perfil-de-google-y-pedir-resenas).",
        ],
      },
      {
        heading: "Qué está prohibido al pedir reseñas en Google",
        body: [
          "Está prohibido ofrecer pagos, descuentos o bienes y servicios gratis a cambio de reseñas, y también ofrecer algo por cambiar o retirar una reseña negativa. Tampoco puedes desalentar las reseñas negativas ni pedir reseñas positivas solo a ciertos clientes. Estas prácticas van contra la política de contenido de Google Maps.",
          "La tabla resume lo que dice el texto oficial aplicado a situaciones comunes de un negocio.",
        ],
        table: {
          headers: ["Práctica", "¿Se puede?", "Por qué"],
          rows: [
            ["Pedir la reseña a todos tus clientes", "Sí", "La política acepta solicitar contenido que represente una experiencia auténtica"],
            ["Compartir un enlace o un QR a tu perfil", "Sí, sin ofrecer nada a cambio", "Solo cambia cómo llega la petición"],
            ["Descuento, regalo o pago por reseñar", "No", "Es un incentivo"],
            ["Ofrecer algo por cambiar o quitar una reseña negativa", "No", "También entra en la prohibición de incentivos"],
            ["Pedir reseña solo a quienes están contentos", "No", "Es solicitar reseñas positivas de forma selectiva"],
            ["Pedir cinco estrellas o dictar qué escribir", "No", "Busca influir en la valoración o en el contenido"],
            ["Pedir que mencionen a un empleado", "No", "Es pedir contenido específico"],
            ["Exigir que la reseña se deje en el local o presionar al cliente", "No", "Es pedir reseñas de forma que presiona"],
            ["Ponerle al personal una meta de reseñas", "No", "Fijar metas de cantidad para el personal está prohibido"],
          ],
        },
      },
      {
        heading: "Filtrar solo a los clientes contentos: por qué no",
        body: [
          "Filtrar significa preguntar primero si el cliente está contento y enviar a Google solo a quienes dicen que sí. Es pedir reseñas positivas de forma selectiva, y la política de Google Maps lo prohíbe. Aunque parezca cuidar tu reputación, deja fuera la experiencia real de tus demás clientes.",
          "Pedir a todos por igual evita el problema de raíz: no hay una primera pregunta que decida quién recibe el enlace. Si un cliente se queja en persona, puedes atenderlo, pero la invitación a reseñar no debe depender de lo que responda.",
        ],
      },
      {
        heading: "Presionar, dictar contenido y poner metas al personal",
        body: [
          "Google también prohíbe pedir reseñas de forma que presione al cliente, exigir que la deje en el local, pedir contenido específico, como mencionar a un empleado, y fijar metas de cantidad de reseñas para el personal. La invitación debe ser libre y la reseña, con las palabras de cada cliente.",
          "Por eso conviene que quien atiende al cliente solo lo invite y no lo acompañe a escribir. Tampoco pidas que incluyan tu teléfono, tu correo, tus redes o un enlace: las reseñas no deben llevar publicidad, teléfonos, correos, redes sociales ni enlaces.",
        ],
      },
      {
        heading: "Reseñas de familiares, empleados y varias cuentas",
        body: [
          "Las reseñas con conflicto de interés, como las de empleados, contratistas, competidores y familiares, se eliminan, igual que las pagadas y las publicadas desde varias cuentas por una misma persona. También se eliminan los patrones inusuales de volumen. Lo más seguro es que reseñen clientes reales que vivieron la experiencia.",
          "Si alguien de tu equipo o de tu familia quiere opinar, lo prudente es que no lo haga en tu perfil. Pagar a alguien por reseñar entra, además, en la prohibición de pagos a cambio de reseñas.",
        ],
      },
      {
        heading: "Qué pasa si Google detecta un incumplimiento",
        body: [
          "Las sanciones van desde eliminar el contenido hasta suspender los privilegios de la cuenta o cancelarla. Google considera el contenido, la cuenta, las acciones del usuario y si hay un patrón. Por eso conviene evitar las prácticas de esta guía desde el inicio.",
          "La política que revisamos no da cifras ni plazos para marcar un patrón inusual, así que no los inventamos. Si dudas de una práctica, la opción más segura es no hacerla.",
        ],
      },
      {
        heading: "Lista rápida para revisar tu proceso de reseñas",
        body: [
          "Antes de poner un QR o una placa, revisa que tu proceso cumpla cuatro cosas: pides a todos tus clientes reales, no ofreces nada a cambio, no preguntas primero si estuvieron contentos y no sugieres calificación ni texto. Si las cuatro se cumplen, tu forma de pedir va alineada con lo que dice la política.",
          "Cuando lo tengas claro, decide el lugar con la guía de [dónde poner tu placa](/blog/donde-poner-placa-resenas-google). Si tu negocio es de comida o de salud, mira cómo se aplica en [restaurantes](/blog/placa-resenas-google-para-restaurantes) y en [consultorios](/blog/placa-resenas-google-para-consultorios). Y si prefieres una pieza de mostrador, conoce el [stand de reseñas NFC](/productos/stand-resena-google-nfc).",
        ],
      },
      {
        heading: "Cómo pedir la reseña a todos por igual con placa NFC o QR",
        body: [
          "Pide la reseña a todos tus clientes por igual y deja que cada quien escriba lo que piensa. La placa NFC o el código QR solo son el camino al enlace oficial de tu perfil: no cambian las reglas. Lo que cuenta es que no ofrezcas nada a cambio ni elijas a quién se lo pides.",
          "Un mensaje neutral que sirve para todos: “Si quieres, una reseña de tu experiencia nos ayuda mucho. Acerca tu celular a la placa o escanea el QR.” No menciona descuentos, no pregunta si estuvo contento y no pide una calificación concreta.",
          "Si vendes detalles personalizados para eventos, como Yume, el momento natural es después de entregar el pedido: un mensaje por WhatsApp, igual para clientes y para planners, sin descuento a cambio y sin pedir que mencionen algo concreto.",
          "Nuestra [placa de reseñas NFC](/productos/placa-resena-google-nfc) se entrega ya programada con el enlace de reseñas de tu negocio y con el QR de respaldo impreso. Se paga una sola vez, sin suscripción ni app. No promete más reseñas: facilita el paso, y las reglas de esta guía siguen siendo las mismas.",
          "Para elegir entre ambos medios, revisa [placa NFC o QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas), y para colocarla y usarla, [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume).",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["como-configurar-perfil-de-google-y-pedir-resenas", "como-conseguir-mas-resenas-de-google-nfc-qr", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-usar-placa-resenas-google-yume", "donde-poner-placa-resenas-google"],
    sources: [
      { label: "Google: política de contenido de Maps (contenido enviado por usuarios)", url: "https://support.google.com/contributionpolicy/answer/7400114?hl=es" },
    ],
    faq: [
      {
        q: "¿Puedo pedir reseñas a mis clientes en Google?",
        a: "Sí, mientras la reseña refleje una experiencia auténtica y no ofrezcas nada a cambio.",
      },
      {
        q: "¿Puedo dar un descuento o un regalo por una reseña?",
        a: "No. Los pagos, descuentos y bienes o servicios gratuitos a cambio de reseñas son incentivos que la política prohíbe.",
      },
      {
        q: "¿Puedo pedir la reseña solo a los clientes contentos?",
        a: "No. Solicitar reseñas positivas de forma selectiva, o desalentar las negativas, va contra la política de Google Maps.",
      },
      {
        q: "¿Puedo pedir reseñas a familiares o empleados?",
        a: "No es lo recomendable. La política elimina las reseñas con conflicto de interés, como las de empleados, contratistas, competidores y familiares.",
      },
      {
        q: "¿Puedo ponerle metas de reseñas a mi equipo?",
        a: "No. Fijar metas de cantidad de reseñas para el personal está prohibido.",
      },
      {
        q: "¿Puedo pedir que mencionen a un empleado en la reseña?",
        a: "No. Pedir contenido específico, como mencionar a un empleado, está prohibido.",
      },
      {
        q: "¿Puedo pedir que pongan mi teléfono o mi enlace en la reseña?",
        a: "No. Las reseñas no deben incluir publicidad, teléfonos, correos, redes sociales ni enlaces.",
      },
      {
        q: "¿Qué pasa si me sancionan por incumplir las reglas?",
        a: "Las sanciones van desde eliminar el contenido hasta suspender los privilegios de la cuenta o cancelarla. Google considera el contenido, la cuenta, las acciones del usuario y si hay un patrón.",
      },
      {
        q: "¿Una placa NFC o un QR rompe las reglas?",
        a: "No por sí solos. La política que revisamos no menciona NFC ni QR: regula lo que ofreces y a quién se lo pides. La placa solo lleva al enlace de reseñas de tu perfil.",
      },
      {
        q: "¿La placa garantiza más reseñas?",
        a: "No. Facilita el paso a quien ya quiere dejar su opinión, pero no garantiza una cantidad de reseñas.",
      },
      {
        q: "¿Qué hago si un cliente se queja en persona?",
        a: "Puedes atenderlo, pero la invitación a reseñar no debe depender de lo que responda.",
      },
      {
        q: "¿Las reglas de Google pueden cambiar?",
        a: "Sí. Antes de armar tu proceso de pedido revisa la página oficial que aparece en Fuentes al final.",
      },
    ],
  },
  {
    slug: "resenas-google-dentistas-consultorios",
    title: "Reseñas de Google para dentistas: cómo pedirlas bien",
    description:
      "Reseñas de Google para dentistas: cómo pedirlas sin incentivos ni presión en tu consultorio, con ejemplos de invitación y cómo responderlas.",
    category: "Guías",
    publishedAt: "2026-11-13",
    modifiedAt: "2026-11-28",
    intro:
      "Pedir reseñas de Google en un consultorio dental no se parece a pedirlas en una cafetería: aquí la confianza y la privacidad del paciente van primero. Esta guía te explica qué sí puedes hacer, qué no, cómo redactar una invitación neutral, cuándo ofrecer la placa en recepción y cómo responder sin revelar datos de nadie.",
    sections: [
      {
        heading: "Cómo pedir reseñas de Google para dentistas sin romper las reglas",
        body: [
          "Pide reseñas de Google a tus pacientes con una invitación neutral, igual para todos, que no condicione nada ni indique qué calificación poner. Google pide que cada contribución refleje una experiencia genuina, así que tu papel es abrir la puerta y dejar que cada persona decida si opina y qué cuenta.",
          "No filtres a tus pacientes según su satisfacción: preguntar primero cómo les fue y compartir el enlace solo con quien contesta bien es pedir opiniones positivas de forma selectiva, algo que Google no permite. Quien tiene una queja recibe la misma invitación que quien salió contento.",
          "Antes de pedir nada, revisa que tu perfil esté completo. Aquí tienes cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) y dejarlo listo para recibir opiniones.",
        ],
      },
      {
        heading: "Qué nunca debes ofrecer ni pedir a un paciente",
        body: [
          "No ofrezcas pagos, descuentos, artículos ni servicios gratuitos a cambio de una opinión: la política de Google Maps prohíbe esos incentivos a los comercios. En un consultorio, eso significa no condicionar una limpieza, un descuento ni un regalo a una reseña.",
          "Para revisar casos que van más allá del consultorio, aquí tienes explicadas las [políticas para pedir reseñas](/blog/que-si-y-que-no-pedir-resenas-google-politicas).",
        ],
      },
      {
        heading: "Ejemplos de invitación neutral para tus pacientes",
        body: [
          "Una invitación neutral pide la opinión sin sugerir calificación, contenido ni recompensa. Puede ser una frase en recepción, un texto impreso que el paciente se lleva o un mensaje que le envías, siempre sin exigir que conteste en ese momento. Usa el mismo texto con todos y adapta solo el saludo.",
          "Para decir en recepción: «Si quieres, puedes dejar tu opinión sobre la atención; acerca tu celular a la placa».",
          "Para entregar impreso: «Tu opinión sobre tu experiencia en el consultorio es bienvenida. Si quieres, puedes dejarla en Google cuando te acomode, desde este código».",
          "Para enviar por mensaje: «Hola, te compartimos el enlace por si quieres contar en Google cómo fue tu experiencia con nosotros. Tú decides si lo haces y cuándo».",
        ],
      },
      {
        heading: "Cuándo y cómo ofrecer la placa NFC en recepción",
        body: [
          "Puedes ofrecer la placa al despedirte, como una invitación sin insistencia, y dejarla a la vista en recepción para quien quiera acercar su celular. La política de Google veta exigir o presionar a los clientes para que opinen o califiquen mientras están en las instalaciones, así que si alguien no la usa, no pasa nada.",
          "La [placa NFC para reseñas](/productos/placa-resena-google-nfc) de Yume se entrega ya programada con el enlace de reseñas de tu consultorio y con el QR de respaldo impreso. Se compra desde 1 pieza, con pago único, sin suscripción ni app.",
          "Si prefieres no pegar nada, también hay un [stand de reseñas](/productos/stand-resena-google-nfc) que se coloca de pie. Para ver cómo encaja en tu giro, revisa la [placa de reseñas para consultorios](/blog/placa-resenas-google-para-consultorios), y si tienes dudas sobre los celulares, consulta cómo funciona el [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
        ],
      },
      {
        heading: "Qué pedir en la reseña: experiencia, no datos clínicos",
        body: [
          "Invita al paciente a contar su experiencia con sus palabras, sin dictarle texto ni temas obligatorios. La política de Google tampoco admite que los comercios requieran a su personal pedir opiniones con contenido específico, así que tu invitación puede quedarse en una pregunta abierta y dejar lo demás en manos de quien escribe.",
          "Una pregunta como «¿Cómo fue tu experiencia en el consultorio?» no lleva a hablar de diagnósticos ni de tratamientos. Por prudencia, no sugieras datos clínicos: si un paciente decide escribir sobre su caso, es decisión suya, pero tu invitación no debe llevarlo ahí.",
        ],
      },
      {
        heading: "Cómo responder una reseña sin revelar que es tu paciente",
        body: [
          "Responde con agradecimiento, sin confirmar que la persona fue paciente y sin mencionar tratamientos, motivo de consulta ni fecha de cita. Es un criterio de prudencia, no una cita legal: tu respuesta es pública y la privacidad va primero. Para atender el caso, invita a continuar por un canal privado.",
          "Ante una opinión positiva puedes escribir: «Gracias por tomarte el tiempo de compartir tu comentario. Lo leemos con mucho gusto».",
          "Ante una crítica: «Gracias por tu comentario, nos importa tu opinión. Escríbenos al consultorio para atenderte personalmente». Ninguno de los dos mensajes confirma nada sobre nadie.",
          "Tampoco repitas nombres ni otros detalles personales que aparezcan en la reseña, aunque los haya escrito la propia persona.",
        ],
      },
      {
        heading: "Qué pasa después de responder una reseña",
        body: [
          "Google revisa cada respuesta del negocio antes de publicarla. La revisión suele tardar unos 10 minutos, aunque puede extenderse hasta 30 días, y si el texto no se aprueba, Google pide editarlo. Así que enviar una respuesta no significa que ya esté visible para tus pacientes ni para quien consulta tu perfil.",
          "Una vez publicada, el cliente recibe una notificación y puede cambiar su opinión. Cuando lo hace, la fecha de la reseña se actualiza. Escribe cada respuesta pensando en que esa persona la va a leer y en que cualquiera que visite tu perfil también puede verla.",
        ],
      },
      {
        heading: "Por qué la confianza del paciente pesa más que las estrellas",
        body: [
          "En un consultorio, una reseña ayuda a otra persona a decidir si confiar en ti, y eso depende de que sea honesta. Google no permite desalentar ni prohibir las opiniones negativas, así que acepta las críticas como parte del perfil y contéstalas con la misma cortesía que los elogios.",
          "Si quieres convertir la invitación en hábito, compara la [placa NFC y el QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) y revisa cómo [conseguir más reseñas con NFC](/blog/como-conseguir-mas-resenas-de-google-nfc-qr).",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["placa-resenas-google-para-consultorios", "que-si-y-que-no-pedir-resenas-google-politicas", "como-conseguir-mas-resenas-de-google-nfc-qr", "como-configurar-perfil-de-google-y-pedir-resenas", "placa-nfc-vs-codigo-qr-impreso-resenas"],
    sources: [
      { label: "Google: políticas de contenido de las contribuciones (reseñas)", url: "https://support.google.com/contributionpolicy/answer/7400114?hl=es-419" },
      { label: "Ayuda de Perfil de Negocio de Google: respuestas a las opiniones", url: "https://support.google.com/business/answer/3474050?hl=es-419" },
    ],
    faq: [
      {
        q: "¿Puedo pagar por reseñas para mi consultorio?",
        a: "No. Google prohíbe las opiniones pagadas, tanto en dinero como en especie.",
      },
      {
        q: "¿Puedo ponerle a mi equipo una meta de reseñas?",
        a: "No. La política de Google menciona entre las prácticas no permitidas exigir al personal que consiga cierta cantidad de opiniones, así que nadie en recepción ni en consulta debe tener una cuota.",
      },
      {
        q: "¿Puedo pedir que mencionen a la doctora o al doctor por su nombre?",
        a: "No lo pidas. Sugerir un nombre es dictar parte del contenido. Deja que cada paciente elija a quién menciona, si es que quiere mencionar a alguien.",
      },
      {
        q: "¿La placa NFC garantiza más reseñas?",
        a: "No. Facilita el paso al enlace de reseñas, pero dejar una reseña es decisión de cada paciente.",
      },
    ],
  },
  {
    slug: "como-conseguir-resenas-google-restaurante-cafeteria",
    title: "Cómo conseguir reseñas Google en restaurante y cafetería",
    description:
      "Cómo conseguir reseñas Google en tu restaurante o cafetería: dónde pedirlas en mesa y caja, guion para tu equipo, qué prohíbe Google y cómo responder.",
    category: "Guías",
    publishedAt: "2026-11-13",
    modifiedAt: "2026-11-28",
    intro:
      "Si tienes un restaurante o una cafetería, tus clientes ya opinan de ti: la pregunta es si esa opinión llega a Google. Aquí tienes cómo pedir reseñas en la mesa y en la caja, con un guion corto para tu equipo, qué cosas te prohíbe Google para que no pongas en riesgo tu perfil y cómo responder cuando llega una reseña negativa.",
    sections: [
      {
        heading: "Cómo conseguir reseñas de Google en tu restaurante o cafetería",
        body: [
          "Para conseguir reseñas de Google en un restaurante o cafetería, recuerda a tus clientes que pueden opinar, hazlo en el momento justo y facilita el paso con un enlace o código QR. Google recomienda ese recordatorio y permite crear ambos desde tu Perfil de Empresa.",
          "Para ampliar el tema, revisa [reseñas con NFC y QR](/blog/como-conseguir-mas-resenas-de-google-nfc-qr).",
        ],
      },
      {
        heading: "Por qué importan las reseñas antes de que alguien reserve",
        body: [
          "Las reseñas pesan antes de que alguien elija tu mesa. En una encuesta de TheFork a más de 6,000 usuarios, el 62% de los comensales en España descarta un restaurante si encuentra malas reseñas antes de reservar. Es un dato de España, no de México.",
          "La cifra viene de una plataforma de reservas, así que tómala como referencia y no como promesa de resultados. Lo que sí depende de ti es que quien te visite tenga una forma sencilla de contar su experiencia.",
        ],
      },
      {
        heading: "Dónde pedir reseñas en mesa y en caja",
        body: [
          "Los dos puntos naturales para pedir reseñas son la caja y la mesa. En la caja, la placa va a la altura de los ojos, junto a la terminal de pago. En la mesa, sirve cuando el cliente ya terminó de comer.",
          "Un código escondido bajo el mostrador no se usa, así que ponlo donde el cliente mira. Otros lugares que sugerimos son la salida y el ticket o el empaque para llevar. Para ver errores comunes, revisa [dónde poner la placa](/blog/donde-poner-placa-resenas-google).",
        ],
      },
      {
        heading: "Qué decir: guion corto para meseros y cajeros",
        body: [
          "Un buen guion para meseros y cajeros es corto, neutral y sin presión. Lo importante es agradecer la visita, invitar al cliente a contar en Google cómo le fue y señalar la placa, sin insistir ni pedir una calificación en particular.",
          "Por ejemplo: «Gracias por venir. Si quieres contarnos cómo te fue, nos ayuda una reseña en Google; acerca tu celular a la placa».",
        ],
      },
      {
        heading: "Enlace directo, placa NFC o QR: cuál usar",
        body: [
          "Usa lo que le ahorre pasos a tu cliente. Pedir la reseña de palabra funciona, pero depende de que recuerde el nombre de tu negocio y lo busque. Un enlace directo, un código QR o una placa NFC abren tu formulario de reseña con un toque o un escaneo.",
          "Para comparar el toque con el escaneo, revisa [NFC contra QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas). Si te preguntas por los equipos de tus clientes, consulta la [compatibilidad con iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
        ],
      },
      {
        heading: "Placa o stand NFC para restaurante y cafetería",
        body: [
          "Para tu restaurante o cafetería hay dos formatos. La [placa NFC para reseñas](/productos/placa-resena-google-nfc) de Yume va con adhesivo y llega ya programada con el enlace de reseñas de tu negocio. Si prefieres algo de pie, el [stand NFC para reseñas](/productos/stand-resena-google-nfc) no se pega.",
          "Antes de decidir, puedes revisar [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir), comparar [pago único y suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion) y ver [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume).",
        ],
      },
      {
        heading: "Qué prohíbe Google al pedir reseñas de tu restaurante",
        body: [
          "Google prohíbe ofrecer productos o servicios gratis o con descuento a cambio de reseñas, de cambiarlas o de eliminar las negativas. En un restaurante, eso incluye regalar un postre, un café o un descuento por reseñar. Google lo considera interacción falsa y está estrictamente prohibido.",
          "Las reseñas deben reflejar una experiencia auténtica. Según medios especializados que dan seguimiento a la política, Google pide reportar carteles, volantes o códigos QR que ofrezcan incentivos, así que tu QR puede invitar a reseñar, pero no debe prometer nada a cambio.",
          "Para un repaso más amplio de lo permitido, revisa [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas).",
        ],
      },
      {
        heading: "Cómo responder reseñas, también las negativas",
        body: [
          "A una reseña buena, agradece con una frase. Antes de contestar una negativa, léela con calma, agradece que el cliente se tomó el tiempo, reconoce lo que vivió sin discutir los detalles en público e invítalo a seguir la conversación por un canal directo.",
          "Para configurar tu perfil y el enlace paso a paso, revisa [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas).",
        ],
      },
      {
        heading: "Pide a todos tus clientes, no solo a los contentos",
        body: [
          "Conviene pedir la reseña a todos los clientes y no solo a los que salen contentos. Según blogs de terceros que citan la política de Google, pedir reseñas solo a clientes satisfechos o desalentar las negativas también está prohibido. Elegir a quién pedir sería una selección interesada.",
          "Eso es una lectura de fuentes secundarias, no texto literal de Google. Para ver cómo aplica esto a tu giro, revisa [placa de reseñas para restaurantes](/blog/placa-resenas-google-para-restaurantes).",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["placa-resenas-google-para-restaurantes", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-configurar-perfil-de-google-y-pedir-resenas", "que-si-y-que-no-pedir-resenas-google-politicas", "donde-poner-placa-resenas-google"],
    sources: [
      { label: "Ayuda de Perfil de Empresa de Google: política de reseñas", url: "https://support.google.com/business/answer/3474122?hl=es" },
      { label: "Vinetur: encuesta de TheFork sobre reseñas y reservas en España", url: "https://www.vinetur.com/20260715104301/el-62-de-los-espanoles-descarta-un-restaurante-por-sus-malas-resenas-antes-de-reservar.html" },
      { label: "PinMeto: reseñas incentivadas y Google (fuente secundaria)", url: "https://www.pinmeto.com/news/google-incentivized-reviews-penalty-2026/" },
      { label: "PinMeto: restricciones acumulables por infracciones repetidas (fuente secundaria)", url: "https://www.pinmeto.com/news/google-review-restrictions-stack-repeat-violations-2026/" },
      { label: "Search Engine Roundtable: restricciones del Perfil de Empresa por reseñas", url: "https://seroundtable.com/google-reviews-restrictions-business-profile-violations-38068.html" },
    ],
    faq: [
      {
        q: "¿Una placa garantiza más reseñas?",
        a: "No. La placa facilita el paso al cliente, pero no garantiza reseñas. Que alguien reseñe depende de su experiencia y de que decida hacerlo.",
      },
      {
        q: "¿Mi cliente necesita Gmail para dejar una reseña?",
        a: "Necesita iniciar sesión en una cuenta de Google, que puede crear con un correo que no sea de Gmail. Si no la tiene a la mano, no lo presiones; puede dejar su reseña después.",
      },
      {
        q: "¿Qué pasa si un celular no lee la placa NFC?",
        a: "No todos los celulares leen NFC igual. Por eso la placa NFC de Yume lleva un código QR de respaldo impreso, que el cliente puede escanear.",
      },
      {
        q: "¿La placa de Yume cobra suscripción o necesita app?",
        a: "No. La placa NFC para reseñas de Yume es de pago único, sin suscripción ni app.",
      },
      {
        q: "¿Qué puede pasar si incumplo la política de reseñas?",
        a: "Las infracciones pueden llevar a restricciones en tu Perfil de Empresa. Según medios especializados que dan seguimiento a la política, Google también puede quitar las reseñas incentivadas y las restricciones pueden acumularse si las faltas se repiten.",
      },
    ],
  },
  {
    slug: "impresion-de-stickers-para-eventos",
    title: "Impresión de stickers para eventos y bodas",
    description:
      "Guía de impresión de stickers para eventos y bodas: usos, vinil o papel, tamaños legibles, cantidades y cómo pedir con prueba digital.",
    category: "Guías",
    publishedAt: "2026-11-13",
    modifiedAt: "2026-11-13",
    intro:
      "La impresión de stickers para eventos y bodas no se decide como un pedido de catálogo: importa dónde va cada sticker, con qué material, qué tamaño se lee bien y cuántos necesitas. Esta guía te ayuda a decidir con calma y a pedir con la prueba digital en la mano.",
    sections: [
      {
        heading: "Impresión de stickers para eventos: en qué piezas van",
        body: [
          "La impresión de stickers para eventos sirve para cerrar y personalizar piezas que ya tienes: sobres de invitación, bolsitas de detalles, cajas, botellas, vasos, tarjetas de agradecimiento y kits de bienvenida. Un mismo diseño en todas ellas hace que la boda o el evento se vea planeado, sin tener que mandar a hacer cada pieza por separado.",
          "Si buscas ideas por ocasión, revisa la guía de [stickers para bodas, eventos y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas). Si el sticker acompañará un recuerdo para tus invitados, combínalo con los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados). Aquí nos enfocamos en cómo decidir y pedir.",
        ],
      },
      {
        heading: "Stickers con intención: de souvenir suelto a detalle útil",
        body: [
          "Los recuerdos de boda que ganan terreno en 2026 son los personalizados con una razón de existir después de la fiesta. Por eso conviene pensar el sticker como etiqueta de un detalle útil, por ejemplo en welcome kits, botellas o empaques, y no como una calcomanía suelta con iniciales.",
          "Según Publimetro México, pierden terreno los objetos genéricos, los de un solo uso y los que solo llevan nombres y fecha. Un sticker que cierra un empaque o identifica una botella dentro de un welcome kit cumple una función, y eso tiene más sentido como recuerdo. Si tu detalle es un dulce, mira los [dulceros personalizados](/productos/dulceros-personalizados).",
        ],
      },
      {
        heading: "¿Vinil o papel? Cómo elegir el material según el uso",
        body: [
          "Elige según dónde va a vivir el sticker. Si va en botellas con hielo o en un lugar con humedad, conviene vinil. Si es una pieza seca, como un sobre, una caja o una tarjeta, el material pesa menos. Aquí trabajamos vinil premium con laminado BOPP, resistente al agua, al sol y a rayones.",
          "El acabado puede ser mate, brillante u holográfico, y el corte troquelado o semitroquelado: los eliges al pedir. Para comparar a fondo, lee [vinil vs papel en stickers](/blog/stickers-vinil-vs-papel-diferencias) y revisa [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers) para elegir el corte.",
        ],
      },
      {
        heading: "Qué tamaño de sticker mantiene legibles nombres y fechas",
        body: [
          "Nuestros stickers de vinil se hacen en tres tamaños: chico hasta 4 cm, mediano de 5 a 6 cm y grande de 7 a 8 cm. Si el diseño lleva nombres, fecha o una frase, elige mediano o grande para que el texto se lea con comodidad. Para medidas mayores, cotizamos por WhatsApp.",
          "El tamaño se elige en la ficha del producto junto con el corte y el acabado, y define el precio por pieza. Si dudas qué tamaño cabe en tu pieza, mándanos una foto por WhatsApp.",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "De 5 a 6 cm"],
            ["Grande", "De 7 a 8 cm"],
            ["Más grande", "Se cotiza por WhatsApp"],
          ],
        },
      },
      {
        heading: "Cómo coordinar los stickers con tu papelería y tu paleta",
        body: [
          "Parte de los colores y la tipografía de la invitación o del menú, y repítelos en el sticker. Así el sello del sobre, la etiqueta de la bolsita y la tarjeta de agradecimiento parecen una sola familia. Si ya tienes la papelería, mándanos una foto por WhatsApp para trabajar el diseño con esa paleta.",
          "Si aún no tienes la papelería, empieza por [cómo pedir papelería personalizada en línea](/blog/como-pedir-papeleria-personalizada-en-linea) o por las [invitaciones personalizadas para eventos](/blog/como-pedir-invitaciones-personalizadas-para-eventos), y después pide los stickers con los mismos colores. Para la mesa, mira los [detalles de mesa de boda personalizados](/blog/detalles-de-mesa-boda-personalizados) y el [menú de boda personalizado](/blog/menu-de-boda-personalizado). Si quieres un nombre distinto en cada sticker, pregunta por WhatsApp si es posible en tu pedido.",
        ],
      },
      {
        heading: "Qué revisar en la prueba digital antes de imprimir",
        body: [
          "Antes de imprimir, te mandamos una prueba digital para que revises nombres, fechas y colores. Es el momento de confirmar que cada palabra esté bien escrita, que los colores combinen con tu papelería y que el corte y el acabado elegidos sean los que quieres. Puedes enviarnos tu diseño, un personaje o una foto.",
          "Si tienes dudas sobre tu archivo, confírmalo con nosotros por WhatsApp antes de enviarlo.",
        ],
      },
      {
        heading: "Cuántos stickers pedir para tu evento",
        body: [
          "Cuenta primero cuántas piezas vas a decorar: invitados, mesas y regalos. Nuestro pedido mínimo de stickers de vinil es de 40 piezas y puedes escribir la cantidad exacta que necesitas, no solo las opciones del menú. Eso te permite pedir justo el número de piezas que tu evento necesita.",
          "El precio por pieza depende del tamaño y lo ves en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Si el sticker lleva el logo de tu marca o empresa, mira los [stickers con tu logo](/productos/stickers-logo-personalizado). Para calcular las piezas de otros detalles del evento, usa la guía de [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Cómo trabajar con planners y familiares que organizan el pedido",
        body: [
          "Si organizas el evento para otra persona, define quién aprueba el diseño y quién recibe el pedido, y usa la prueba digital como punto de acuerdo. Así la novia, la planner o el familiar ven los nombres, la fecha y los colores antes de imprimir, y el trato sigue directo por WhatsApp.",
          "Si trabajas con clientes, revisa la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners), el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) y la página para [planners](/planners).",
        ],
      },
      {
        heading: "Cómo pedir: prueba digital y trato directo por WhatsApp",
        body: [
          "Envías tu diseño, foto o idea y te mandamos una prueba digital antes de imprimir. Eliges tipo de corte, acabado y tamaño, y resolvemos dudas directo por WhatsApp. Es un proceso pensado para novias, familiares, planners y empresas que organizan un evento concreto.",
          "Los tiempos de producción y envío los explicamos en [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados). Para comparar opciones de impresión, mira [dónde imprimir stickers personalizados en México](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: [
      "stickers-para-bodas-eventos-y-fiestas",
      "stickers-vinil-vs-papel-diferencias",
      "souvenirs-de-boda-personalizados",
      "cuanto-tarda-un-pedido-de-stickers-personalizados",
      "prueba-digital-pedido-evento-planners",
    ],
    sources: [
      {
        label: "Publimetro México: souvenirs para bodas 2026, las tendencias que ganan terreno",
        url: "https://www.publimetro.com.mx/virales/2026/10/02/souvenirs-para-bodas-2026-las-tendencias-que-ganan-terreno/",
      },
    ],
    faq: [
      {
        q: "¿Los stickers aguantan en botellas con agua?",
        a: "Sí. Son de vinil premium resistente al agua, al sol y a rayones, y aguantan bien en botellas o superficies que se mojan.",
      },
      {
        q: "¿Puedo pedir una medida mayor a 8 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Puedo usar mi propio diseño o una foto?",
        a: "Sí. Puedes enviarnos tu diseño, un personaje o una foto, y te preparamos una prueba digital antes de imprimir.",
      },
      {
        q: "¿Qué acabados y tipos de corte hay?",
        a: "El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Los eliges al hacer tu pedido.",
      },
      {
        q: "¿Y si el sticker es para el logo de mi negocio?",
        a: "Para el logo de tu negocio o marca hay stickers con tu logo desde 50 piezas. Para cualquier diseño, personaje o foto, los stickers de vinil personalizados parten de 40 piezas.",
      },
    ],
  },
  {
    slug: "que-dulces-le-puedo-poner-a-un-dulcero",
    title: "Qué dulces ponerle a un dulcero: guía por ocasión y edad",
    metaTitle: "Qué dulces ponerle a un dulcero: guía por ocasión y edad",
    description:
      "Qué dulces ponerle a un dulcero según la ocasión y la edad: ideas para niños, adultos, boda, XV años y bautizo, cantidades y aviso de alérgenos.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-24",
    intro:
      "Un dulcero se ve bien cuando el relleno combina con la edad de quien lo recibe, con la ocasión y con los colores del evento. Aquí tienes qué dulces ponerle a un dulcero para niños pequeños, niños mayores, adolescentes y adultos, y para boda, XV años, baby shower, bautizo, posada, cumpleaños y graduación. Incluye una referencia de cantidad por invitado, una nota para avisar de alérgenos y cómo coordinar colores y empaque.",
    sections: [
      {
        heading: "Qué dulces ponerle a un dulcero: la regla general",
        body: [
          "Lo que le pongas a un dulcero depende de tres cosas: quién lo recibe, la ocasión y los colores del evento. Piensa primero en la edad de tus invitados y después en el estilo de la fiesta. El dulcero de Yume llega armado y vacío, así que tú decides el relleno.",
          "Piensa en el relleno como parte del regalo: que se vea cuidado, que combine con el diseño y que cada dulce se distinga bien al abrir el dulcero. Para más ideas, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Qué dulces ponerles a los niños según la edad",
        body: [
          "Para niños pequeños conviene elegir piezas pequeñas de sabor suave y porciones seguras, y revisar que no haya piezas sueltas que sean un riesgo. Es un criterio práctico que sugiere una tienda en línea, no una norma. Con niños mayores puedes subir la variedad y seguir la temática de la fiesta.",
          "Si el dulcero es para una fiesta infantil, mira las [ideas de dulceros para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil) y los [dulceros para el Día del Niño](/blog/dulceros-para-dia-del-nino). Para adolescentes, una mezcla de texturas y chocolate suele funcionar; es una sugerencia de la misma tienda, no una regla.",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero para adultos",
        body: [
          "Una guía de manualidades señala que los dulceros se reparten tanto a niños como a adultos, y que para los adultos se incluyen dulces que pican. Más allá de eso, funcionan el chocolate, las texturas variadas y un toque salado o picante para tus invitados, como sugerencia editorial de Yume.",
          "Si es un cumpleaños, revisa los [detalles de cumpleaños para adultos](/blog/detalles-cumpleanos-adultos-personalizados).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de boda",
        body: [
          "Para boda conviene una paleta sobria y una mezcla de dulces clásicos con algunos más especiales y visuales, como macarons o trufas. Si hay invitados que no pueden comer azúcar, suma opciones sin azúcar. Es una sugerencia editorial de Yume: lo importante es que el relleno siga la línea de estilo de la boda.",
          "Mantén una sola línea, romántica, vintage o minimalista, y que el diseño del dulcero la siga. Si quieres más ideas, revisa el [dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda), [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda) y los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de XV años",
        body: [
          "Para XV años conviene que el relleno siga el color de la fiesta: galletas decoradas, bombones o trufas en la paleta elegida se ven como parte del mismo evento. Es una sugerencia editorial de Yume, no una norma. Lo importante es que el dulcero y los dulces cuenten una sola historia visual.",
          "Encuentra más ideas en [dulceros para XV años](/blog/dulceros-para-xv-anos-elegantes).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de baby shower",
        body: [
          "En un baby shower funcionan los dulces suaves y coloridos, como gomitas, nubes o galletas decoradas, en los tonos de la temática. Es una recomendación editorial de Yume. Conviene que cada dulce se distinga fácil y que el diseño del dulcero lleve el nombre del festejado o la temática.",
          "Si buscas más opciones, mira los [recuerdos de baby shower](/blog/recuerdos-baby-shower-personalizados).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de bautizo",
        body: [
          "Para un bautizo conviene una paleta sobria, por ejemplo blanco y dorado, con pocas variedades y colores coordinados, porque suele ser un evento íntimo. Unas galletas sencillas con la inicial del bebé son una idea editorial de Yume. Si el dulcero lleva el nombre del bautizado, se vuelve un recuerdo.",
          "Para más ideas, revisa los [dulceros para bautizo](/blog/dulceros-para-bautizo-y-primera-comunion).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero para posada o fiesta mexicana",
        body: [
          "Para una fiesta mexicana o una posada puedes apostar por dulces tradicionales, como mazapanes, dulces de tamarindo y mango deshidratado. Combinarlos con el diseño del dulcero y los colores de tu evento es una sugerencia editorial de Yume, no una norma. Así el relleno también se siente de la ocasión.",
          "Si organizas una posada o un evento con clientes, revisa los [detalles de posada para empresa](/blog/detalles-posada-empresa-personalizados) y los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de cumpleaños o graduación",
        body: [
          "Para cumpleaños y graduaciones no hay una regla fija: elige dulces que le gusten a quien celebra y que combinen con los colores del evento. Es una recomendación editorial de Yume. Si los invitados son niños o adultos cambia el relleno, no la idea: una paleta coordinada y el nombre en el dulcero.",
          "Para cierres de ciclo, revisa los [dulceros para graduación](/blog/dulceros-para-graduacion) y los [dulceros de fin de año escolar](/blog/dulceros-detalles-fin-de-ano-escolar).",
        ],
      },
      {
        heading: "Qué llevan y qué ponen en un dulcero: cómo armar la mezcla",
        body: [
          "Un dulcero bien armado combina pocas variedades que se distingan bien: algo de chocolate, algo suave, un dulce tradicional y, para adultos, un toque salado o picante. Esta mezcla es una propuesta editorial de Yume, no un estándar. Ajusta cada parte a la edad de quienes lo reciben.",
          "Guiainfantil advierte que las peceras de cristal se usan más en eventos de adultos por el riesgo de que se rompan. Para comparar envases, revisa [cajas, bolsas o vasos dulceros](/blog/cajas-bolsas-o-vasos-dulceros-cual-elegir).",
        ],
      },
      {
        heading: "Cómo avisar de alérgenos en el dulcero",
        body: [
          "Una tienda en línea sugiere separar los dulces que llevan frutos secos u otros alérgenos del resto. Es un criterio práctico, no una norma. Si tu evento tiene invitados con alergias, avisa a las familias qué lleva el dulcero antes de la fiesta, para que cada quien decida con tranquilidad.",
          "Como el dulcero de Yume llega vacío, tú decides cada ingrediente que entra y puedes dejar fuera los que preocupen a tus invitados.",
        ],
      },
      {
        heading: "Cuánto dulce calcular por invitado",
        body: [
          "No hay una cifra única. Bodas.net, un sitio de España, menciona unos 100 gramos de dulces por persona como orientación para una candy bar. Úsala solo como referencia aproximada y ajústala según si el dulcero es un recuerdo pequeño o parte de una mesa de postres.",
          "El pedido mínimo es de 10 piezas. Para bodas, revisa [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Cómo coordinar colores y empaque con tu evento",
        body: [
          "Para que el dulcero y el relleno se vean como un solo detalle, elige una paleta del evento y repítela en el diseño del dulcero y en los dulces. Si hay tema, como bautizo en blanco y dorado, mantén la misma línea en todo. Es un criterio editorial de Yume, pensado para que el evento se vea planeado.",
          "Si además armarás una mesa, revisa la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda). Si organizas eventos para otras personas, la página de [planners](/planners) y el [checklist de pedido para planners](/blog/checklist-planners-pedido-detalles-evento) te ayudan a coordinar el pedido.",
        ],
      },
      {
        heading: "Cómo pedir tu dulcero personalizado",
        body: [
          "El dulcero de Yume llega armado y vacío, con el nombre de quien lo recibe y la temática que elijas, para que tú decidas el relleno. El pedido mínimo es de 10 piezas. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
          "Conoce nuestros [dulceros personalizados](/productos/dulceros-personalizados) o escríbenos desde [contacto](/contacto) para cotizar tu evento.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "que-dulces-poner-en-dulcero-de-boda", "ideas-de-dulceros-para-fiesta-infantil", "dulceros-para-xv-anos-elegantes", "recuerdos-baby-shower-personalizados", "dulceros-para-bautizo-y-primera-comunion", "mesa-de-dulces-para-boda", "dulceros-para-graduacion", "detalles-posada-empresa-personalizados"],
    sources: [
      {
        label: "Bodas.net: todo lo que debéis saber antes de montar una candy bar",
        url: "https://www.bodas.net/articulos/todo-lo-que-debeis-saber-antes-de-montar-una-candy-bar--c2448",
      },
      {
        label: "Guiainfantil: cómo decorar de forma original tu dulcero",
        url: "https://www.guiainfantil.com/ocio/manualidades/como-decorar-de-forma-original-tu-dulcero-6-ideas-para-hacer-en-casa/",
      },
      {
        label: "Líder: dulces para cumpleaños",
        url: "https://super.lider.cl/v/dulces-para-cumpleanos",
      },
    ],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces que tú elijas.",
      },
      {
        q: "¿Cuál es el pedido mínimo de dulceros?",
        a: "El pedido mínimo es de 10 piezas. Te enviamos una prueba digital antes de producir.",
      },
      {
        q: "¿Qué dulces ponerle a un dulcero para niños pequeños?",
        a: "Piezas pequeñas, de sabor suave y en porciones seguras, sin piezas sueltas que sean un riesgo. Es un criterio práctico que sugiere una tienda en línea, no una norma.",
      },
      {
        q: "¿Qué dulces ponerle a un dulcero para adultos?",
        a: "Chocolate, texturas variadas y, según una guía de manualidades, dulces que pican. El toque salado es una sugerencia editorial de Yume.",
      },
      {
        q: "¿Qué llevan los dulceros de boda?",
        a: "Una mezcla de dulces clásicos con algunos más especiales, como macarons o trufas, dentro de una sola línea de estilo, y opciones sin azúcar si hay invitados que no pueden comerla. Es una sugerencia editorial de Yume.",
      },
      {
        q: "¿Cuántos gramos de dulce pongo por invitado?",
        a: "No hay una norma. Bodas.net, de España, menciona unos 100 gramos por persona como referencia aproximada.",
      },
      {
        q: "¿Qué dulces mexicanos ponen en un dulcero de posada?",
        a: "Mazapanes, dulces de tamarindo y mango deshidratado son opciones tradicionales que sugerimos para una posada o fiesta mexicana.",
      },
      {
        q: "¿Cómo aviso a las familias de los alérgenos?",
        a: "Una tienda en línea sugiere separar los dulces con frutos secos u otros alérgenos. Avisa qué lleva el dulcero antes de la fiesta para que cada familia decida.",
      },
    ],
  },
  {
    slug: "detalles-personalizados-intercambio-navideno",
    title: "Detalles personalizados para intercambio navideño: ideas",
    description:
      "Ideas de detalles personalizados para tu intercambio navideño: qué personalizar en amigo secreto, regalo robado y posada, y cuándo pedirlos.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Un intercambio navideño sale mejor cuando el detalle encaja con la dinámica. Aquí tienes ideas de regalos personalizados para amigo secreto, regalo robado y posada, cuánto gastar como referencia, cómo evitar errores de nombre o de tiempo y cuándo pedirlos.",
    sections: [
      {
        heading: "Qué conviene personalizar en un intercambio navideño",
        body: [
          "En un intercambio navideño conviene personalizar según la dinámica. En el amigo secreto, donde sabes quién recibe, puedes usar su nombre. En el regalo robado y el elefante blanco, el regalo debe gustarle a cualquiera, así que funciona mejor un diseño con tema o estilo y sin nombre propio.",
          "Muchas listas de ideas se quedan en objetos genéricos y mencionan la personalización de pasada. Aquí la idea es otra: decidir primero la dinámica y después qué detalle personalizar.",
        ],
      },
      {
        heading: "Amigo secreto: un detalle con nombre",
        body: [
          "En el amigo secreto cada persona recibe un destinatario concreto, así que ahí sí tiene sentido poner el nombre. Un dulcero personalizado con su nombre y una temática navideña se ve pensado para esa persona. Tú eliges qué lleva dentro, porque el dulcero llega armado y vacío.",
          "Si conoces sus gustos, el relleno puede reflejarlos. Un buen criterio es elegir algo que la persona use y no quede olvidado. Puedes ver cómo es el producto en nuestros [dulceros personalizados](/productos/dulceros-personalizados).",
        ],
      },
      {
        heading: "Regalo robado: diseño temático sin nombre",
        body: [
          "En el regalo robado se acuerda un tipo de regalo y un tope de precio, y cada participante puede robar un regalo ya abierto. Como cualquiera puede quedárselo, conviene un diseño temático navideño sin nombre propio, con colores y motivos de la temporada que guste a cualquiera.",
          "Según Publimetro, es una variante del Santa Secreto que se difundió en redes en 2025. En la versión de mini regalos, cada persona compra tantos obsequios como jugadores haya.",
          "Otra alternativa común es el elefante blanco, donde cada quien lleva un regalo envuelto, sin etiqueta y dentro del presupuesto. Como no va dirigido a nadie en particular, el detalle con nombre encaja mejor en el amigo secreto.",
        ],
      },
      {
        heading: "Cuánto gastar en un intercambio navideño en México",
        body: [
          "Como referencia de 2024, una encuesta de casino.mx citada por Expansión ubicó el gasto promedio en 773 pesos por persona. Es una cifra de hace dos años, no un tope para tu grupo. Fija el presupuesto antes del sorteo y avisa a todos para que los regalos sean parejos.",
          "En la misma nota, las mujeres gastan en promedio 970 pesos por regalo y los hombres 590. Además, el 73% de los consumidores planeaba pagar los regalos con el aguinaldo.",
          "Las guías de Secret Santa coinciden en cuatro reglas: fijar el presupuesto antes del sorteo, sortear los nombres al azar y en secreto, compartir listas de deseos o límites de temática, y fijar pronto la fecha. Sus rangos en dólares son de EE. UU. y no sirven de referencia para México.",
        ],
      },
      {
        heading: "Posada familiar o de empresa: un mismo diseño para el grupo",
        body: [
          "Si en tu posada familiar o de empresa todos los invitados reciben lo mismo, conviene un solo diseño navideño para el grupo, con el nombre de la empresa, el logo o la familia, y una prueba digital para aprobarlo antes de producir.",
          "Para ideas pensadas para equipos de trabajo, revisa los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados). Si prefieres algo de temporada para repartir, mira los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
        ],
      },
      {
        heading: "Para planners y organizadoras: presentación cuidada",
        body: [
          "Si organizas el intercambio o eres planner, un detalle de bajo volumen con presentación cuidada hace que el evento se vea planeado. Lo práctico es definir la dinámica, el diseño y la cantidad antes de pedir, y aprobar una prueba digital antes de que se produzca.",
          "Si trabajas con eventos de clientes, la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) explica cómo coordinar pedidos con un proveedor de detalles personalizados, y el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) te ayuda a tener todo listo antes de pedir.",
        ],
      },
      {
        heading: "Cómo evitar errores de nombre y de tiempo",
        body: [
          "Dos errores se pueden evitar con tiempo: un nombre mal escrito y un pedido hecho tarde. Para lograrlo, confirma la ortografía de cada nombre cuando salga el sorteo, revisa la prueba digital con calma antes de aprobarla y escríbenos con la fecha de tu intercambio para saber qué alcanza a llegar a tiempo.",
          "Si el sorteo se hace tarde y el nombre se conoce a última hora, una opción es elegir un diseño temático sin nombre, como el del regalo robado, para no depender de ese dato. En un grupo de oficina, conviene que una sola persona reúna la lista y la cantidad y nos escriba por WhatsApp.",
          "Para entender cómo se revisa una prueba antes de producir, lee sobre la [prueba digital para eventos](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Cuándo pedir tu detalle personalizado",
        body: [
          "Para saber precio y tiempos de tu pedido, revisa la ficha del producto o escríbenos por WhatsApp con la cantidad de personas y la fecha de tu intercambio, y te decimos qué alcanza a llegar a tiempo. Conviene pedir antes de diciembre, para dejar margen a la prueba digital, la producción y el envío.",
          "Si quieres sumar un detalle pequeño con el mismo diseño, mira los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), que también llevan prueba digital antes de imprimir.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-navidenos-personalizados", "detalles-posada-empresa-personalizados", "guia-planners-proveedor-detalles-personalizados", "etiquetas-navidenas-personalizadas", "detalles-fin-de-ano-clientes-colaboradores-personalizados", "checklist-planners-pedido-detalles-evento", "prueba-digital-pedido-evento-planners"],
    sources: [
      { label: "Publimetro: la nueva tendencia para intercambio navideño entre grupos de amigas y amigos", url: "https://www.publimetro.co/entretenimiento/2025/12/04/la-nueva-tendencia-para-intercambio-navideno-entre-grupos-de-amigas-y-amigos/" },
      { label: "PatPat: ideas divertidas de intercambio de regalos navideños", url: "https://www.patpat.com/es/blogs/holidays/fun-christmas-gift-exchange-ideas" },
      { label: "BBVA México: regalos para intercambio", url: "https://www.bbva.mx/educacion-financiera/blog/regalos-para-intercambio.html" },
      { label: "Expansión: hombres vs. mujeres, quiénes son los Santa Claus más codos (diciembre de 2024)", url: "https://expansion.mx/finanzas-personales/2024/12/06/hombres-vs-mujeres-quienes-son-los-santa-claus-mas-codos" },
      { label: "GiftList: 10 reglas de Secret Santa (en inglés)", url: "https://giftlist.com/blog/10-secret-santa-gift-exchange-rules-everyone-should-know" },
    ],
    faq: [
      {
        q: "¿Debo poner nombre en el regalo de un intercambio?",
        a: "Depende de la dinámica: en el amigo secreto sí, porque sabes quién lo recibe. En el regalo robado y el elefante blanco es mejor un diseño con tema o estilo y sin nombre propio.",
      },
      {
        q: "¿Cuánto se gasta en promedio en un intercambio en México?",
        a: "Una encuesta de casino.mx citada por Expansión en diciembre de 2024 ubicó el promedio en 773 pesos por persona. Es una referencia de 2024, no una cifra actual.",
      },
      {
        q: "¿Qué reglas básicas tiene un amigo secreto?",
        a: "Las guías coinciden en fijar el presupuesto antes del sorteo, sortear los nombres al azar y en secreto, compartir listas de deseos o límites de temática y fijar pronto la fecha del intercambio.",
      },
      {
        q: "¿El dulcero incluye dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Puedo ver el diseño antes de que se produzca?",
        a: "Sí. Te enviamos una prueba digital y nada se produce hasta que la apruebas.",
      },
    ],
  },
  {
    slug: "detalles-souvenirs-fiesta-ano-nuevo",
    title: "Ideas de souvenirs de fin de año personalizados",
    description:
      "Ideas de souvenirs de fin de año para Año Nuevo: uvas, velas, lentejas y brindis convertidos en detalles personalizados para tus invitados.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Las fiestas de fin de año ya traen sus propios rituales: las 12 uvas, las velas de colores y las lentejas. Esta guía te muestra cómo convertirlos en detalles personalizados para tus invitados, qué tendencias de 2026 puedes adaptar, qué puede hacer Yume en cada uno y cómo pedirlos.",
    sections: [
      {
        heading: "Ideas de souvenirs de fin de año con rituales de la noche",
        body: [
          "Los mejores souvenirs de fin de año son los que convierten un ritual de la noche en un detalle con nombre: una bolsita para las 12 uvas, una vela con un deseo, lentejas en bolsita o una caja de brindis. Así el invitado se lleva algo útil esa misma noche.",
          "Los rituales que más se repiten en México son las 12 uvas, las velas de colores, las lentejas y otras semillas, las maletas para atraer viajes, los borregos de la abundancia con listón rojo y la ropa interior de colores. Son creencias populares, no reglas: úsalas como tema del detalle, no como promesa.",
        ],
      },
      {
        heading: "Bolsita de 12 uvas: el detalle más fácil de personalizar",
        body: [
          "Las 12 uvas, una por campanada, son el ritual más fácil de convertir en detalle: cada uva representa un mes y un deseo. Tú compras las uvas y las repartes, 12 por invitado, dentro de un dulcero con su nombre, o en una bolsita con un sticker del diseño de tu fiesta.",
          "Un diseño puede llevar los doce meses o una frase corta por mes, en los colores de tu fiesta. Si lo conviertes en sticker, los [stickers de vinil](/productos/stickers-vinil-impermeable) sirven para cualquier diseño, no solo para logos.",
          "Según El Libro Clásico de la Navidad en México, citado por Gastrolab, la cena de Año Nuevo se parece a la de Navidad y suma un frutero de uvas, y también es costumbre estrenar una prenda. Puedes llevar eso al diseño: una etiqueta del año nuevo o un sticker con los doce deseos.",
        ],
      },
      {
        heading: "Velas, lentejas y propósitos: más detalles para invitados",
        body: [
          "Además de las uvas, puedes armar tres detalles más: una vela con un deseo, lentejas en una bolsita y una frase de propósito en un sticker. Las velas y las lentejas las compras tú; con Yume personalizas el diseño de los stickers de vinil con tu tema, un nombre o el año nuevo. Escríbenos por WhatsApp para cotizar.",
          "Las velas de colores tienen significados populares: según Grupo Animal, la amarilla se asocia con la abundancia económica, la roja con el amor, la azul con la armonía, la naranja con el éxito y la blanca con la paz. Úsalos como paleta del diseño. Algunas familias también regalan bolsitas de lentejas crudas, así que un sticker con tu tema encaja bien.",
        ],
      },
      {
        heading: "Caja de brindis: un solo detalle por invitado",
        body: [
          "La caja de brindis junta todo en un solo detalle: un dulcero personalizado con el nombre del invitado y el tema de Año Nuevo. Llega armado y vacío, así que tú eliges qué lleva dentro, como dulces o un detalle pequeño. Es tipo lunch box, con asa.",
          "Si no sabes qué poner, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). El precio por pieza y el mínimo de pedido están en la ficha de [dulceros personalizados](/productos/dulceros-personalizados). Si quieres que el logo de tu marca aparezca en el diseño, también se puede incluir.",
        ],
      },
      {
        heading: "Qué tendencias de 2026 puedes adaptar a fin de año",
        body: [
          "Las tendencias de souvenirs de boda 2026 apuntan a menos piezas pero más intencionales: algo que el invitado quiera conservar. Es una adaptación, no una regla de fin de año, pero sirve de guía: elige un detalle útil, duradero y con significado, no un objeto de un solo uso.",
          "Publimetro, que cita a Vogue México, señala la personalización, el propósito y la durabilidad como ejes de la tendencia, y menciona diseños neutros y funcionales que sirvan a cualquier invitado. Un especialista, Diego Castro, llama «anclas sensoriales» a los objetos que ligan un aroma, una textura o un diseño con un momento. Para Año Nuevo, esa ancla puede ser la paleta y el mensaje de la noche.",
        ],
      },
      {
        heading: "Para quién es: fiesta en casa, planners y empresas",
        body: [
          "Este tipo de souvenir funciona en tres casos: una fiesta en casa, un evento que organiza una planner y un cierre de año de empresa. En los tres, el detalle personalizado se decide con anticipación, porque primero se diseña y después se produce.",
          "Si organizas eventos para otras personas, mira la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) y cómo calcular [cuántos souvenirs pedir](/blog/cuantos-souvenirs-pedir-por-evento). Si es el cierre de año de tu empresa, la guía de [detalles de posada de empresa](/blog/detalles-posada-empresa-personalizados) aplica igual, y también hay ideas de [detalles para clientes](/blog/detalles-fin-de-ano-clientes-colaboradores-personalizados). Para una fiesta en casa, bastan el nombre, el tema y los colores.",
        ],
        table: {
          headers: ["Evento", "Qué conviene", "Qué personalizas"],
          rows: [
            ["Cena familiar", "Dulcero con las 12 uvas", "Nombre del invitado y tema"],
            ["Boda o evento de planner", "Un solo diseño en dulcero o sticker", "Paleta, nombres y mensaje del evento"],
            ["Posada o cierre de año de empresa", "Dulcero con el logo", "Logo, nombre y tema"],
          ],
        },
      },
      {
        heading: "Cómo pedir tus souvenirs de fin de año",
        body: [
          "Para pedir tus souvenirs de fin de año, escríbenos por WhatsApp con la cantidad de invitados, el tema y los colores. Te mandamos una prueba digital antes de producir, y nada se produce hasta que la apruebas. Los precios y tiempos vigentes están en la ficha de cada producto.",
          "Puedes mandarnos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Aquí explicamos cómo funciona la [prueba digital del pedido](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["detalles-posada-empresa-personalizados", "cuantos-souvenirs-pedir-por-evento", "que-poner-en-un-dulcero", "guia-planners-proveedor-detalles-personalizados"],
    sources: [
      { label: "Grupo Animal: rituales para Año Nuevo y su significado", url: "https://grupoanimal.mx/estilo-de-vida/rituales-para-ano-nuevo-2022-significado" },
      { label: "Gastrolab: deseos del año y la tradición de comer 12 uvas", url: "https://www.gastrolabweb.com/especiales/2023/12/29/deseos-del-ano-enterate-como-surge-la-tradicion-de-comer-12-uvas-para-recibir-el-ano-nuevo-43879.html" },
      { label: "Publimetro: souvenirs para bodas 2026, las tendencias que ganan terreno", url: "https://www.publimetro.com.mx/virales/2026/10/02/souvenirs-para-bodas-2026-las-tendencias-que-ganan-terreno/" },
    ],
    faq: [
      {
        q: "¿Los dulceros incluyen uvas, velas o lentejas?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Los rituales de Año Nuevo funcionan?",
        a: "Son creencias populares y las fuentes no coinciden en todos los detalles. Yume no promete resultados: los usamos como tema para diseñar el detalle.",
      },
      {
        q: "¿Las 12 uvas son una tradición mexicana de origen?",
        a: "No hay una sola versión del origen. Gastrolab recoge dos: unos madrileños que comieron doce uvas en la Puerta del Sol con las campanadas, y la más aceptada según Turismo Madrid, en 1909, cuando viticultores levantinos repartieron gratis su excedente. Se dice que la costumbre llegó a América con los españoles.",
      },
      {
        q: "¿Puedo poner mi logo en el dulcero?",
        a: "Sí. La personalización incluye el nombre, la temática que elijas y el logo de tu marca.",
      },
      {
        q: "¿Pueden ir los doce deseos en un sticker?",
        a: "Sí. Los stickers de vinil sirven para cualquier diseño, no solo para logos, y te mandamos una prueba digital antes de imprimir.",
      },
      {
        q: "¿De dónde salen las tendencias de souvenirs de 2026?",
        a: "De una nota de Publimetro del 2 de octubre de 2026 sobre souvenirs de boda. Es un análisis cualitativo, sin cifras, y aquí lo usamos como adaptación para fin de año.",
      },
    ],
  },
  {
    slug: "etiquetas-stickers-regalos-reyes-magos-rosca",
    title: "Etiquetas Reyes Magos para regalos y rosca",
    description:
      "Etiquetas Reyes Magos para regalos, rosca y Candelaria: qué texto poner, qué tamaño elegir y cuándo pedirlas con prueba digital antes de imprimir.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Enero llega con los regalos de Reyes, la rosca y, semanas después, la Candelaria. Una etiqueta o un sticker con nombre y mensaje convierte un regalo cualquiera en un detalle que se ve planeado. Aquí tienes qué poner en las etiquetas Reyes Magos para regalos, rosca y tamales, cómo elegir tamaño y acabado, y cuándo pedirlas para llegar a tiempo.",
    sections: [
      {
        heading: "Etiquetas Reyes Magos para regalos: qué poner en ellas",
        body: [
          "Una etiqueta de Reyes Magos funciona mejor cuando lleva el nombre de quien recibe el regalo y un mensaje corto, como «De parte de los Reyes» o una frase de la familia. Con esos dos datos el regalo se ve pensado, sin saturar el diseño ni competir con el papel.",
          "Puedes usar frases como «Para Sofía, de los Reyes Magos» o «Con cariño, tu familia». Si el regalo sale de tu negocio, suma tu logo: para eso existen los [stickers con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Calendario de la rosca: 6 de enero y Candelaria el 2 de febrero",
        body: [
          "La rosca se parte el 6 de enero, Día de Reyes. Quien encuentra la figura del Niño Dios invita los tamales el 2 de febrero, Día de la Candelaria. Esas son dos fechas con una sola temática, así que puedes pensar un juego de etiquetas para regalos, la rosca y los tamales.",
          "El 2 de febrero cae 40 días después de Navidad, por la presentación del Niño Jesús en el templo, y en México marca el cierre del ciclo navideño. Muchas familias llevan al Niño Dios vestido a bendecir a la iglesia y luego comen tamales y atole.",
          "Como es una tradición familiar y con carga religiosa para muchas personas, conviene un diseño sobrio y respetuoso, con el nombre bien visible.",
        ],
      },
      {
        heading: "Qué texto poner en cada etiqueta: regalo, rosca y tamales",
        body: [
          "Piensa en tres piezas: la etiqueta del regalo con el nombre y «De parte de los Reyes», la de la caja o bolsa de la rosca con un mensaje de enero, y la de los tamales de la Candelaria. Cada una lleva el nombre o un mensaje corto para que el conjunto se vea parejo.",
          "Para la etiqueta de los tamales, el nombre de quien invita y una frase como «Hoy toca tamales» bastan. La tabla resume las tres piezas.",
        ],
        table: {
          headers: ["Pieza", "Cuándo se usa", "Qué texto llevar"],
          rows: [
            ["Etiqueta del regalo", "6 de enero", "Nombre de quien recibe y «De parte de los Reyes»"],
            ["Etiqueta de la rosca", "6 de enero", "Mensaje de enero y nombre de quien la regala"],
            ["Etiqueta de los tamales", "2 de febrero", "Nombre de quien invita y «Hoy toca tamales»"],
          ],
        },
      },
      {
        heading: "Etiquetas Reyes Magos para familias, planners y empresas",
        body: [
          "Las etiquetas de Reyes sirven a familias que quieren regalos bien presentados, a planners que preparan un evento de enero y a empresas que mandan rosca o regalos a clientes y equipo. Cada caso pide un mensaje distinto, pero comparten la lógica: nombre, mensaje y un diseño sencillo.",
          "Si trabajas con clientes, revisa los [detalles para eventos con clientes](/blog/detalles-evento-con-clientes-personalizados) y la página de [planners](/planners). Para equipos de trabajo, la guía de [posadas de empresa](/blog/detalles-posada-empresa-personalizados) también aplica en enero, y los [detalles de fin de año para clientes y colaboradores](/blog/detalles-fin-de-ano-clientes-colaboradores-personalizados) te dan más ideas.",
        ],
      },
      {
        heading: "Tamaño, corte y acabado: cómo elegir tu sticker",
        body: [
          "En los stickers de vinil eliges tamaño, corte y acabado. Hay tres tamaños: chico hasta 4 cm, mediano de 5 a 6 cm y grande de 7 a 8 cm. El corte es troquelado o semitroquelado, y el acabado es mate, brillante u holográfico.",
          "Los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) son resistentes al agua, al sol y a rayones, llevan laminado BOPP y el pedido mínimo es de 40 piezas. Si necesitas una medida más grande o algo específico, se cotiza por WhatsApp.",
          "Para decidir el corte, lee [troquelado o semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Qué te da un pedido personalizado frente a un pack genérico",
        body: [
          "Los sets que se venden en línea suelen ser stickers genéricos con coronas de Reyes, iguales para todos. En Yume el diseño lleva tu nombre y tu mensaje, recibes una prueba digital antes de imprimir y nada se produce hasta que la apruebas. Es la diferencia entre un adorno y un detalle tuyo.",
          "Si tu idea es para un evento o un regalo de empresa, escríbenos por WhatsApp y te cotizamos. Los precios y las cantidades los ves en la ficha de cada producto.",
        ],
      },
      {
        heading: "Cuándo pedir tus etiquetas Reyes Magos para llegar a enero",
        body: [
          "Pide con tiempo, porque el Día de Reyes es el 6 de enero y antes de producir debes aprobar una prueba digital. Nada se imprime hasta que la apruebas. Los días exactos de producción y envío están en la [guía de tiempos de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados), con la que puedes contar hacia atrás desde tu fecha.",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["etiquetas-navidenas-personalizadas", "detalles-posada-empresa-personalizados", "troquelado-vs-semitroquelado-stickers", "cuanto-tarda-un-pedido-de-stickers-personalizados", "detalles-evento-con-clientes-personalizados"],
    sources: [
      {
        label: "UnoTV: Día de la Candelaria, por qué se comen tamales el 2 de febrero",
        url: "https://www.unotv.com/nacional/dia-de-la-candelaria-por-que-se-comen-tamales-2-febrero/",
      },
      {
        label: "Pepa Paper: set de stickers de Reyes Magos (ejemplo de pack genérico)",
        url: "https://pepapaper.com/en/products/set-de-8-stickers-reyes-magos",
      },
    ],
    faq: [
      {
        q: "¿Qué quiere decir la palabra tamal?",
        a: "Según UnoTV, viene del náhuatl «tamalli», que significa «envuelto», y los tamales tienen origen prehispánico.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí, el vinil de nuestros stickers es resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Cuál es el pedido mínimo de stickers de vinil?",
        a: "El mínimo es de 40 piezas.",
      },
      {
        q: "¿Puedo pedir una medida especial?",
        a: "Sí. Si necesitas algo más grande o específico, escríbenos por WhatsApp y lo cotizamos.",
      },
      {
        q: "¿Veo mi etiqueta antes de que se imprima?",
        a: "Sí. Te enviamos una prueba digital y nada se produce hasta que la apruebas.",
      },
    ],
  },
  {
    slug: "dulceros-detalles-fin-de-ano-escolar",
    title: "Dulceros fin de año escolar: detalles y cuándo pedir",
    description:
      "Dulceros fin de año escolar: qué detalle va con cada nivel, cómo personalizarlo y cuándo pedir según el calendario SEP 2026-2027.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Cuando el ciclo escolar se acerca a su cierre, llegan las preguntas: qué darle a tu hijo o a su grupo, a las maestras y a los invitados de la ceremonia. Un dulcero con nombre, generación o tema convierte los dulces de siempre en un detalle que se ve pensado. Aquí encuentras la línea de tiempo según el calendario SEP, qué va con cada nivel y qué confirmar con la escuela.",
    sections: [
      {
        heading: "Cuándo pedir dulceros para el cierre del ciclo escolar 2026-2027",
        body: [
          "Según el calendario de la SEP 2026-2027, el último día de clases de educación básica es el viernes 9 de julio de 2027, con 185 días efectivos de clase. Para pedir con calma, cuenta hacia atrás desde esa fecha y confirma con tu escuela, porque cada estado o plantel puede ajustarla.",
          "El 9 de julio de 2027 es la fecha de la SEP para educación básica. Si el grupo es de preparatoria, confirma el calendario con su plantel. Las ceremonias y convivios de despedida suelen caer en las últimas semanas, que suelen tener menos carga académica, aunque esa es una inferencia y no una fecha oficial.",
          "Para los tiempos de producción y envío de tu pedido, escríbenos por WhatsApp desde la [página de contacto](/contacto) con la fecha de la ceremonia y te confirmamos. Si aún comparas opciones, mira los [dulceros personalizados](/productos/dulceros-personalizados).",
        ],
      },
      {
        heading: "Línea de tiempo para pedir sin prisa antes de las vacaciones",
        body: [
          "Una línea de tiempo simple: define ahora el grupo y el diseño, aprueba la prueba digital antes de las vacaciones de invierno (21 de diciembre de 2026 al 5 de enero de 2027) o de Semana Santa (22 de marzo al 2 de abril de 2027), y deja la entrega lista antes del 9 de julio de 2027.",
          "Pedir antes de esos cortes evita que el diseño y la aprobación se retrasen. Los tiempos de producción y envío de tu pedido te los confirmamos por WhatsApp según la fecha de tu ceremonia.",
        ],
        table: {
          headers: ["Fecha del calendario SEP 2026-2027", "Qué marca"],
          rows: [
            ["21 de diciembre de 2026 al 5 de enero de 2027", "Vacaciones de invierno"],
            ["22 de marzo al 2 de abril de 2027", "Semana Santa"],
            ["5 de abril de 2027", "Regreso a clases"],
            ["9 de julio de 2027", "Último día de clases de educación básica"],
          ],
        },
      },
      {
        heading: "Dulceros fin de año escolar: qué detalle va con cada nivel",
        body: [
          "Se gradúan cuatro niveles: preescolar, primaria, secundaria y preparatoria. En todos funciona la misma lógica: un dulcero con el nombre de cada persona y la generación o el tema del grupo. Lo que cambia es quién lo recibe: alumnos, maestras o invitados a la ceremonia.",
          "En el dulcero de las maestras puedes usar el nombre de cada una, y en el de los invitados el nombre de la generación o del grupo. La fecha de la ceremonia de cada nivel la confirma la escuela.",
        ],
      },
      {
        heading: "Cómo personalizar el dulcero: nombre, generación o tema",
        body: [
          "El dulcero se personaliza con nombre, temática y logo. Llega armado y vacío, así que tú eliges qué lleva dentro. Con eso el detalle se ve hecho para el grupo que lo recibe. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
          "Un kínder de Monterrey entregó a cada alumno un obsequio con foto, dulces, botella personalizada y rompecabezas, según una nota que resume un video viral. Es un ejemplo anecdótico, no una cifra. Si quieres algo parecido, puedes sumar [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con el mismo diseño del dulcero.",
          "Si prefieres un detalle sin nombre individual, un diseño con la generación o el tema del grupo sirve para todos por igual.",
        ],
      },
      {
        heading: "Qué confirmar con la escuela antes de pedir",
        body: [
          "Confirma con la escuela tres cosas: la fecha real de cierre y de la ceremonia, cuántos alumnos y maestras reciben detalle, y qué se permite entregar. La fecha del 9 de julio es la de la SEP para educación básica y puede cambiar por estado o escuela.",
          "Pregunta también si la escuela tiene reglas sobre lo que se puede entregar en el plantel, porque no las verificamos y pueden variar. Para ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero), y para calcular cantidades, [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Pedidos para planners, escuelas y empresas",
        body: [
          "Yume trabaja pedidos por evento, no producción industrial: piezas para una ceremonia, una fiesta de graduación o un grupo concreto. Si organizas como planner, escuela o empresa, manda la fecha, la cantidad y una referencia del diseño por WhatsApp, y te respondemos con una prueba digital antes de producir.",
          "Si buscas una guía por ocasión, revisa los [dulceros para graduación](/blog/dulceros-para-graduacion). Si coordinas varios pedidos, el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) te ayuda a ordenar la información, y la [página de planners](/planners) explica cómo trabajamos. Para el precio vigente, consulta la ficha de los [dulceros personalizados](/productos/dulceros-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-para-graduacion", "que-poner-en-un-dulcero", "checklist-planners-pedido-detalles-evento", "dulceros-personalizados-guadalajara"],
    sources: [
      { label: "N+: cuándo será el último día de clases según el calendario SEP 2026-2027", url: "https://www.nmas.com.mx/sociedad/educacion/cuando-sera-ultimo-dia-clases-segun-nuevo-calendario-sep-2026-2027-fecha-exacta-fin-ciclo/" },
      { label: "N+: graduación 2026, niveles y fechas de cierre", url: "https://www.nmas.com.mx/sociedad/educacion/frases-graduacion-2026-discurso-despedida-palabras-preescolar-primaria-secundaria-preparatoria/" },
      { label: "El Tiempo: fiesta de graduación de kínder en Monterrey", url: "https://www.eltiempo.com/cultura/gente/mama-es-viral-por-compartir-la-lujosa-fiesta-de-graduacion-de-kinder-de-su-hijo-desde-robots-gigantes-hasta-camaras-instantaneas-3361485" },
    ],
    faq: [
      {
        q: "¿Cuántos días de clases tiene el ciclo escolar 2026-2027?",
        a: "Según el calendario de la SEP para educación básica, el ciclo tiene 185 días efectivos de clase.",
      },
      {
        q: "¿La fecha de cierre es igual en todas las escuelas?",
        a: "Cada estado o escuela puede ajustar las fechas del calendario SEP. Confirma con la tuya la fecha de cierre y la de la ceremonia antes de fijar tu pedido.",
      },
      {
        q: "¿Cuándo son las vacaciones de invierno del ciclo 2026-2027?",
        a: "Según el calendario de la SEP, van del 21 de diciembre de 2026 al 5 de enero de 2027.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, para que tú elijas qué lleva dentro.",
      },
      {
        q: "¿Cuánto tarda mi pedido si la ceremonia es en julio?",
        a: "Escríbenos por WhatsApp con la fecha de la ceremonia y la cantidad, y te confirmamos los tiempos de producción y envío para tu caso.",
      },
    ],
  },
  {
    slug: "detalles-fin-de-ano-clientes-colaboradores-personalizados",
    title: "Detalles fin de año para colaboradores y clientes",
    description:
      "Detalles fin de año para colaboradores y clientes: presupuesto por nivel, personalización sobria y qué validar con contabilidad.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Fin de año trae posadas, cierres y agradecimientos para tu equipo y para tus clientes. Para acertar con los detalles de fin de año para colaboradores y clientes conviene definir el presupuesto por nivel, personalizar sin que parezca publicidad, entender la regla fiscal básica y pedir con tiempo. Esta guía es para empresas y planners que organizan posadas, kits de bienvenida o entregas a clientes.",
    sections: [
      {
        heading: "Detalles fin de año para colaboradores: cuánto invertir por nivel",
        body: [
          "Como referencia, Pluxee, un proveedor de beneficios, sugiere de $300 a $700 MXN por persona para equipos operativos o masivos, de $700 a $1,500 MXN para mandos medios y más de $1,500 MXN para clientes clave y directivos. Es una guía de segmentación, no una norma.",
          "Con tres grupos definidos, decides el presupuesto de cada uno antes de elegir la pieza y evitas improvisar al final. Si ya tienes tu monto por persona, cuéntanos por WhatsApp cuántas personas son y revisamos qué detalle encaja, por ejemplo un [dulcero con nombre](/productos/dulceros-personalizados).",
        ],
        table: {
          headers: ["Nivel", "Referencia por persona (Pluxee)"],
          rows: [
            ["Equipo operativo o masivo", "$300 a $700 MXN"],
            ["Mandos medios", "$700 a $1,500 MXN"],
            ["Clientes clave y directivos", "Más de $1,500 MXN"],
          ],
        },
      },
      {
        heading: "Cómo personalizar un detalle sin que parezca publicidad",
        body: [
          "Personaliza con el nombre de cada persona, un mensaje breve y un diseño sobrio. Pluxee recomienda un logo discreto para que el regalo no parezca promocional. Así quien lo recibe siente que alguien pensó en él y no que recibió propaganda. Con Yume se envía prueba digital antes de producir.",
          "Con Yume puedes personalizar un [dulcero personalizado](/productos/dulceros-personalizados) con el nombre y el logo de tu marca, o usar [stickers con logo](/productos/stickers-logo-personalizado) para cerrar un empaque. En la prueba digital revisas el nombre, el mensaje y el logo antes de que se produzca.",
        ],
      },
      {
        heading: "Detalle personalizado frente a regalo de catálogo",
        body: [
          "Un regalo de catálogo se parece al de cualquier otra empresa. Un detalle personalizado lleva el nombre de quien lo recibe, un mensaje y un diseño pensado para tu evento o tu marca, con prueba digital antes de producir. Esa diferencia hace que se vea planeado, sobre todo en posadas y entregas a clientes.",
          "Las guías de proveedores de regalos corporativos suelen hablar de deducibilidad, presupuesto por nivel y logística, y tratan el regalo como un artículo más de catálogo. Si organizas una posada, revisa los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados). Para clientes, mira los [detalles para eventos con clientes](/blog/detalles-evento-con-clientes-personalizados).",
          "Para un intercambio entre compañeros, la guía de [detalles para intercambio navideño](/blog/detalles-personalizados-intercambio-navideno) te da más ideas. Y si tu empresa celebra un hito, mira los [detalles para aniversario de empresa](/blog/aniversario-empresa-detalles-personalizados).",
        ],
      },
      {
        heading: "Colaboradores y clientes no se manejan igual en lo fiscal",
        body: [
          "En general, los obsequios a clientes no son deducibles, salvo que se relacionen directamente con la venta de bienes o servicios y se ofrezcan a los clientes de forma general (LISR art. 28, fracc. III). Un regalo aislado para un cliente específico no es deducible automáticamente. Valídalo con tu contador.",
          "Para colaboradores, Pluxee indica que el regalo puede ser deducible al 100% si no representa ingreso exento para el trabajador y se cumplen los requisitos fiscales, como CFDI y registro contable. Es el blog de un proveedor, no un criterio del SAT, así que confirma el tratamiento con contabilidad.",
          "La misma guía señala que los pagos de más de $2,000 MXN deben hacerse por transferencia, cheque nominativo o tarjeta (LISR art. 27). Revisa con tu contador lo que aplique a tu empresa antes de comprar.",
        ],
      },
      {
        heading: "El detalle de fin de año no sustituye al aguinaldo",
        body: [
          "No. El aguinaldo es una prestación laboral que la Ley Federal del Trabajo (art. 87) manda pagar antes del 20 de diciembre, es decir, hasta el 19 de diciembre de 2026, con un mínimo de 15 días de salario. El detalle de fin de año se entrega aparte y no lo sustituye.",
          "Ten esa fecha presente al armar el calendario: si entregas el detalle junto con la posada, es un gesto adicional y no parte del pago del aguinaldo.",
        ],
      },
      {
        heading: "Cuándo pedir los detalles personalizados de fin de año",
        body: [
          "Pide con varias semanas de anticipación, sobre todo si hay personalización, volumen o envíos a varias ubicaciones. Comprar a última hora reduce disponibilidad y personalización. Pluxee no da un número exacto de semanas, así que para tu fecha concreta escríbenos por WhatsApp y te decimos los tiempos de producción.",
          "Cuenta hacia atrás desde la fecha de tu posada o entrega, y deja espacio para aprobar la prueba digital, producir y, si aplica, enviar. Si coordinas varios pedidos, apóyate en el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) y en la guía de [prueba digital](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Cómo pedir si organizas la posada o la entrega de tu empresa",
        body: [
          "Si coordinas la posada o la entrega, define primero la lista de personas, el presupuesto por nivel y la fecha. Con eso, Yume prepara el diseño, te envía una prueba digital y trabajas directo por WhatsApp hasta aprobar. Nada se produce hasta que apruebas la prueba.",
          "Puedes usar un diseño sobrio para todo el equipo y sumar el nombre de cada persona, o una versión para clientes clave con tu logo. Si eres planner o agencia, la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) explica cómo trabajar con un proveedor de detalles personalizados.",
          "El dulcero llega armado y vacío, así que tú eliges qué lleva dentro.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["detalles-posada-empresa-personalizados", "detalles-evento-con-clientes-personalizados", "dulceros-navidenos-personalizados", "aniversario-empresa-detalles-personalizados", "detalles-personalizados-intercambio-navideno"],
    sources: [
      { label: "Pluxee: guía de regalo corporativo ideal", url: "https://www.pluxee.mx/blog/guia-regalo-corporativo-ideal/" },
      { label: "Uno TV: cuándo cae el aguinaldo 2026, fecha límite y cálculo del pago", url: "https://www.unotv.com/negocios/cuando-cae-el-aguinaldo-2026-fecha-limite-y-calculo-del-pago/" },
    ],
    faq: [
      {
        q: "¿Los presupuestos por nivel son una norma?",
        a: "No. Son una guía orientativa de Pluxee, un proveedor de beneficios, para ordenar cuánto invertir por persona: de $300 a $700 MXN en equipos operativos, de $700 a $1,500 MXN en mandos medios y más de $1,500 MXN en clientes clave.",
      },
      {
        q: "¿Puedo deducir los obsequios a clientes?",
        a: "En general no. La excepción es que se relacionen directamente con la venta de bienes o servicios y se ofrezcan a los clientes de forma general. Un regalo aislado para un cliente específico no es deducible automáticamente. Valídalo con tu contador.",
      },
      {
        q: "¿Los regalos a colaboradores son deducibles?",
        a: "Según Pluxee pueden serlo al 100% si no representan ingreso exento para el trabajador y se cumplen los requisitos fiscales. Es un blog de proveedor, no un criterio del SAT: confirma con contabilidad.",
      },
      {
        q: "¿Qué conviene guardar al comprar detalles para el equipo?",
        a: "Según Pluxee, el CFDI, el registro contable y, como buena práctica, evidencia de quién recibió el regalo. Valídalo con tu contador.",
      },
      {
        q: "¿El detalle de fin de año sustituye al aguinaldo?",
        a: "No. El aguinaldo se paga antes del 20 de diciembre, hasta el 19 de diciembre de 2026, y el mínimo es de 15 días de salario. El detalle se entrega aparte.",
      },
      {
        q: "¿Con cuánta anticipación conviene pedir?",
        a: "Con varias semanas de anticipación si hay personalización, volumen o envíos a varias ubicaciones. Pluxee no da un número exacto de semanas, así que escríbenos por WhatsApp con tu fecha y te decimos los tiempos de producción.",
      },
      {
        q: "¿Se puede poner el logo de mi empresa?",
        a: "Sí. El dulcero personalizado lleva el nombre y el logo de tu marca, y antes de producir revisas una prueba digital. Pluxee recomienda que el logo sea discreto para que el detalle no parezca promocional.",
      },
    ],
  },
  {
    slug: "cuanto-cuesta-imprimir-stickers",
    title: "Cuánto cuesta imprimir stickers personalizados",
    metaTitle: "Cuánto cuesta imprimir stickers: precios desde $3",
    description: "Cuánto cuesta imprimir stickers personalizados: desde $3 por pieza según tamaño, mínimo 40 piezas, qué cambia el precio y cuánto cuesta el envío.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Cuánto cuesta imprimir stickers depende del tamaño, el acabado y la cantidad de piezas. Aquí tienes los precios reales de Yume, con tabla por cantidad, ejemplos de pedidos y lo que suma o no suma al total, para que sepas cuánto gastarás antes de pedir.",
    sections: [
      {
        heading: "¿Cuánto cuesta imprimir stickers personalizados?",
        body: [
          `Los stickers de vinil cuestan desde $3.50 por pieza y las etiquetas con tu logo desde $3, según el tamaño: chico hasta 4 cm, mediano de 5 a 6 cm y grande de 7 a 8 cm. El mínimo es de 40 piezas en vinil y de 50 en etiquetas con tu logo.`,
          "Se vende por pieza, no por planilla. En vinil, el chico cuesta $3.50, el mediano $5 y el grande $6.50 por pieza. En etiquetas con tu logo, el chico cuesta $3, el mediano $4.50 y el grande $6. El precio por pieza es el mismo a cualquier cantidad, así que el total crece en línea recta.",
          "Precio total por cantidad en cada tamaño:",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "De qué depende el precio de los stickers",
        body: [
          "En Yume el precio depende del tamaño y de la cantidad de piezas. El corte, troquelado o semitroquelado, y los acabados mate y brillante cuestan lo mismo. Solo el acabado holográfico suma $0.50 por pieza, y los tamaños mediano y grande suman un monto fijo por pieza sobre el precio del chico.",
          "Todos llevan laminado BOPP de alta calidad y vinil premium resistente al agua, al sol y a los rayones, así que no pagas extra por eso. El troquelado corta el vinil y el papel de respaldo; el semitroquelado corta solo el vinil. Para entender qué corte te conviene, lee [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "En otros proveedores también pesan la forma, el material y la urgencia del pedido. En una guía de precios de un proveedor de EE. UU., los círculos, cuadrados y rectángulos no llevan recargo de corte y los contornos personalizados cuestan más. Por eso conviene confirmar siempre la cotización. Si dudas entre materiales, revisa [stickers de vinil vs papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Ejemplos de cuánto cuesta un pedido",
        body: [
          "Con el precio por pieza el cálculo es directo: 100 stickers de vinil chicos son $350, 100 medianos son $500 y 100 grandes son $650, antes del envío. Si eliges el acabado holográfico, suma $0.50 por cada pieza, es decir, $50 más por cada 100.",
          "Si lo que necesitas es el logo de tu negocio en etiquetas, mira las [etiquetas personalizadas con logo](/productos/stickers-logo-personalizado), desde 50 piezas. Para un diseño, personaje o la foto de tu mascota, los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) arrancan en 40 piezas.",
          "Si los quieres para una boda, un bautizo o un cumpleaños, revisa las ideas de [stickers para bodas, eventos y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas) y la guía de [impresión de stickers para eventos](/blog/impresion-de-stickers-para-eventos).",
        ],
      },
      {
        heading: "¿Pedir más stickers baja el precio por pieza?",
        body: [
          "En Yume, no: el precio por pieza es el mismo a cualquier cantidad, y solo cambia con el tamaño y el acabado. Por eso 40 o 100 piezas se calculan igual, multiplicando. En otros lugares sí suele bajar con el volumen, así que compara el total final y no solo el precio por pieza.",
          `Lo que sí te conviene es juntar todo en un solo pedido: sumas piezas y llegas al envío gratis desde $${FREE_SHIPPING_THRESHOLD} MXN de compra. Así pagas un solo envío en lugar de varios.`,
        ],
      },
      {
        heading: "Cuánto cuesta el envío",
        body: [
          `El envío a domicilio a todo México cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis desde $${FREE_SHIPPING_THRESHOLD} MXN de compra. Si estás en la zona metropolitana de Guadalajara, Jalisco, puedes recoger tu pedido por $${CASABLANCA_PRICE} en una de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
          "Cuando compares precios, suma el envío al costo de las piezas: así comparas el total real y no solo el precio por sticker.",
        ],
      },
      {
        heading: "Cómo saber cuánto costará tu pedido",
        body: [
          "Para saber cuánto costará tu pedido, elige el tamaño, el corte, el acabado y la cantidad en la ficha del producto: el precio se calcula al momento. Si necesitas una medida mayor a 8 cm o algo específico, escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
          "Antes de imprimir recibes una prueba digital, normalmente en un máximo de 24 horas después de tu pago, con hasta 2 rondas de ajustes. No se produce nada hasta que la apruebas. Para planear tu fecha, revisa [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
          "Si todavía comparas opciones, revisa [dónde imprimir stickers personalizados en México](/blog/donde-imprimir-stickers-personalizados-mexico) y la guía de [stickers y etiquetas en Guadalajara](/blog/stickers-personalizados-para-negocios-guadalajara).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["donde-imprimir-stickers-personalizados-mexico", "troquelado-vs-semitroquelado-stickers", "stickers-personalizados-para-negocios-guadalajara", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados"],
    sources: [
      { label: "Guía de precios de stickers personalizados (4over4)", url: "https://www.4over4.com/guide/how-much-do-custom-stickers-cost-pricing-guide" },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta imprimir 100 stickers?",
        a: "100 stickers de vinil chicos (hasta 4 cm) cuestan $350, 100 medianos (de 5 a 6 cm) cuestan $500 y 100 grandes (de 7 a 8 cm) cuestan $650, antes del envío. El acabado holográfico suma $0.50 por pieza.",
      },
      {
        q: "¿Cuál es el mínimo para pedir stickers?",
        a: "El mínimo es de 40 piezas en stickers de vinil y de 50 en etiquetas con tu logo.",
      },
      {
        q: "¿El corte o el acabado cambian el precio?",
        a: "No, troquelado y semitroquelado cuestan lo mismo, y también los acabados mate y brillante. Solo el holográfico suma $0.50 por pieza.",
      },
      {
        q: "¿Se venden por planilla o por pieza?",
        a: "Se venden por pieza, no por planilla. Tú eliges la cantidad exacta que necesitas, desde el mínimo de cada producto.",
      },
      {
        q: "¿Cuánto cuesta el envío de los stickers?",
        a: `El envío a todo México cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis desde $${FREE_SHIPPING_THRESHOLD} MXN de compra. En la zona metropolitana de Guadalajara puedes recoger por $${CASABLANCA_PRICE} en sucursales Casa Blanca.`,
      },
      {
        q: "¿Y si necesito una medida mayor a 8 cm?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Veo mi diseño antes de que se imprima?",
        a: "Sí. Recibes una prueba digital, normalmente en un máximo de 24 horas después de tu pago, con hasta 2 rondas de ajustes. No se produce nada hasta que la apruebas.",
      },
    ],
  },
  {
    slug: "etiquetas-stickers-personalizados-cerca-de-mi-guadalajara",
    title: "Etiquetas personalizadas cerca de mí en Guadalajara",
    description:
      "Etiquetas y stickers personalizados cerca de mí en Guadalajara: sin tienda física, con prueba digital, recolección en Casa Blanca o envío nacional.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Si buscaste etiquetas personalizadas cerca de mí en Guadalajara, la respuesta honesta es esta: Yume no tiene tienda física, pero produce aquí, ofrece recolección en Casa Blanca y envía a todo el país. Esta guía explica cómo pedir paso a paso, qué material elegir y qué revisar antes de decidir, para que tus etiquetas y stickers lleguen listos para tu boda, baby shower, cumpleaños o evento de empresa.",
    sections: [
      {
        heading: "¿Hay etiquetas personalizadas cerca de mí sin tienda física?",
        body: [
          "Sí. Yume no tiene tienda física, pero produce en Guadalajara, ofrece recolección en paquetería Casa Blanca y envía a todo México. Para etiquetas y stickers personalizados, estar cerca importa menos que ver una prueba digital antes de imprimir, conocer los tiempos y confirmar el acabado.",
          "La página de etiquetas troqueladas de Sticker Mule, una tienda en línea, no indica dirección, taller ni recolección en Guadalajara. Aquí el pedido se arma para tu evento y lo hablas directo por WhatsApp.",
          "Por eso, en lugar de buscar el punto de venta más cercano, conviene saber cómo funciona el pedido de principio a fin. Aquí lo explicamos paso a paso, pensado para bodas, baby showers, cumpleaños y eventos de empresa.",
        ],
      },
      {
        heading: "Cómo pedir etiquetas o stickers por WhatsApp paso a paso",
        body: [
          "Escribes por WhatsApp con tu idea o tu diseño, eliges tipo de producto, corte y acabado, recibes una prueba digital y, cuando la apruebas, se produce en Guadalajara. Después eliges recoger en Casa Blanca o recibirlo por envío nacional. Nada se imprime hasta que tú aceptas la prueba.",
          "Paso 1: nos mandas tu diseño, personaje, foto o logo, o nos cuentas la idea. Paso 2: eliges el corte y el acabado. Paso 3: recibes la prueba digital. Paso 4: la apruebas y se produce en Guadalajara. Paso 5: eliges recolección en Casa Blanca o envío nacional.",
          "El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Si dudas entre los dos cortes, revisa la guía de [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Qué puedes pedir: stickers de vinil, etiquetas con logo y más",
        body: [
          "Para un evento, lo más práctico son los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con tu diseño, personaje o foto, que llevan laminado BOPP y resisten agua, sol y rayones. Si necesitas el logo de una marca, existen los [stickers con tu logo](/productos/stickers-logo-personalizado). Tamaños y mínimos están en cada ficha de producto.",
          "Los stickers de vinil se venden por pieza, no por planilla, con mínimo de 40 piezas; los stickers con tu logo, con mínimo de 50. En vinil hay tres tamaños: chico (hasta 4 cm), mediano (de 5 a 6 cm) y grande (de 7 a 8 cm). Si necesitas algo más grande o una medida específica, se cotiza por WhatsApp.",
          "Si buscas ideas para una ocasión concreta, mira la guía de [stickers para bodas y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas). Y si lo tuyo son los útiles escolares, hay una guía de [etiquetas escolares en Guadalajara](/blog/etiquetas-escolares-personalizadas-guadalajara).",
        ],
      },
      {
        heading: "Vinil o papel: qué material conviene según el uso",
        body: [
          "Elegir el material depende del uso: si la etiqueta va a mojarse, a tocarse o a salir al exterior, conviene vinil. El vinil de Yume resiste agua, sol y rayones según la ficha del producto. Para uso seco, el papel es otra opción, pero las fuentes no coinciden en qué tanto aguanta la humedad un papel laminado.",
          "Un proveedor en línea describe sus adhesivos de vinil como resistentes al agua, a la intemperie y a los arañazos, y su papel mate sin laminar como resistente a ambientes húmedos, aunque no lo presenta como impermeable. Un fabricante de vinil, en cambio, sostiene que el papel couché no resiste el agua aunque esté laminado. Tómalo como una orientación y no como una regla.",
          "Si no sabes cuál te conviene, cuéntanos por WhatsApp para qué lo usarás. Para profundizar en la diferencia, lee [vinil o papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Para qué eventos sirven las etiquetas y stickers a la medida",
        body: [
          "Sirven para bodas, baby showers, cumpleaños, bautizos, XV años y eventos de empresa, siempre como un detalle pensado para esa ocasión. Como cada evento tiene sus colores y su fecha, lo mejor es escribirnos por WhatsApp con tu idea, y te enviamos una prueba digital antes de producir. Nada se imprime sin tu aprobación.",
          "Si eres planner y coordinas varios eventos, la guía de [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners) explica cómo revisar y aprobar cada pieza antes de producir.",
        ],
      },
      {
        heading: "Recolección en Casa Blanca o envío: cómo recibes tu pedido",
        body: [
          "Si estás en Guadalajara o su zona, puedes elegir recolección en una sucursal de paquetería Casa Blanca. Si estás en otra ciudad, el pedido sale por envío nacional a todo México. Los costos y plazos vigentes están en la ficha del producto y en la guía de tiempos.",
          "La sucursal es de la paquetería, no una tienda de Yume. Para calcular fechas con un evento en mente, lee [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados) de stickers personalizados.",
        ],
      },
      {
        heading: "Qué conviene revisar antes de elegir proveedor, más que la cercanía",
        body: [
          "Antes de la distancia, revisa cuatro cosas: si te dan prueba digital antes de producir, quién produce y dónde, qué acabado tendrá la etiqueta y qué plazo te dan frente a la fecha de tu evento. Con eso claro, pedir a distancia es una decisión informada.",
          "La página de vinil de MOO, una tienda en línea, vende por hojas y sin tamaños personalizados, y no menciona prueba digital ni tiempos de entrega. En Yume, la prueba digital va antes de imprimir, la producción es en Guadalajara y el acabado lo eliges tú.",
          "Si comparas opciones, revisa [Yume frente a imprentas online](/blog/yume-vs-imprentas-online-stickers), [dónde imprimir stickers en México](/blog/donde-imprimir-stickers-personalizados-mexico) y [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["donde-imprimir-stickers-personalizados-mexico", "cuanto-tarda-un-pedido-de-stickers-personalizados", "stickers-para-bodas-eventos-y-fiestas", "prueba-digital-pedido-evento-planners", "stickers-personalizados-para-negocios-guadalajara", "cuanto-cuesta-imprimir-stickers"],
    sources: [
      { label: "MOO: adhesivos de vinilo", url: "https://www.moo.com/es-us/stickers/vinyl-stickers" },
      { label: "Ferax: vinil adhesivo o papel couché, cuál elegir", url: "https://ferax.com.br/blog/vinil-adesivo-jato-tinta/vinil-adesivo-ferax-para-impressora-jato-de-tinta-ou-papel-couche-autoadesivo-qual-escolher/" },
      { label: "Sticker Mule: etiquetas troqueladas", url: "https://stickermule.com/mx/products/die-cut-labels" },
    ],
    faq: [
      {
        q: "¿Tienen tienda física en Guadalajara?",
        a: "No. Producimos en Guadalajara, ofrecemos recolección en paquetería Casa Blanca y enviamos a todo México.",
      },
      {
        q: "¿Puedo ver mi diseño antes de que se imprima?",
        a: "Sí. Te enviamos una prueba digital antes de imprimir y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Qué acabados y cortes puedo elegir?",
        a: "El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico.",
      },
      {
        q: "¿Pueden enviarme el pedido si vivo fuera de Guadalajara?",
        a: "Sí, el envío nacional llega a todo México. Los costos y plazos vigentes están en la ficha del producto.",
      },
      {
        q: "¿Los stickers se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla. En stickers de vinil el mínimo es de 40 piezas.",
      },
      {
        q: "¿El vinil resiste el agua y el sol?",
        a: "Sí. Según la ficha del producto, el vinil premium resiste el agua, el sol y los rayones.",
      },
      {
        q: "¿Qué pasa si necesito una medida más grande de 8 cm?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad, y te cotizamos aparte.",
      },
    ],
  },
  {
    slug: "etiquetas-personalizadas-velas-jabones-productos-artesanales",
    title: "Etiquetas para velas personalizadas, jabones y más",
    description:
      "Etiquetas para velas personalizadas, jabones y piezas artesanales para eventos: tamaños, acabados, corte, mínimo de 40 piezas y prueba digital.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Una vela o un jabón con una etiqueta que lleva un nombre y una fecha deja de ser un producto y se vuelve un recuerdo. Si buscas etiquetas para velas personalizadas para una boda, un baby shower, un kit de bienvenida o un regalo corporativo, aquí ves qué etiqueta de Yume conviene, qué tamaños hay, cuál es el mínimo, cómo se pide con prueba digital y qué conviene confirmar si además vendes tu producto.",
    sections: [
      {
        heading: "Etiquetas para velas personalizadas: qué pedir para un evento",
        body: [
          "Para un detalle de evento, pide etiquetas con el nombre de los festejados, la fecha o tu logo, en vinil con laminado BOPP y el tamaño que mejor acomode a tu vela, jabón o pieza artesanal. Las pides por pieza, en tirajes pensados para un evento concreto, y ves una prueba digital antes de imprimir.",
          "Yume imprime las etiquetas. La vela, el jabón o la pieza artesanal los consigues tú, porque no fabricamos ni vendemos esos productos.",
          "Funciona para bodas, baby showers, kits de bienvenida y regalos corporativos. Si eres planner, puedes coordinar el pedido de tu cliente directo por WhatsApp, con prueba digital antes de producir. El proceso completo está en la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
      },
      {
        heading: "Ideas de etiqueta por ocasión",
        body: [
          "Para una boda, la etiqueta puede llevar los nombres y la fecha; para un baby shower, el nombre del bebé; para una posada o un evento de empresa, tu logo. La misma vela o el mismo jabón cambia de significado según lo que diga la etiqueta.",
          "Para cada ocasión hay una guía con más ideas: [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados), [recuerdos para baby shower](/blog/recuerdos-baby-shower-personalizados) y [detalles de posada para empresa](/blog/detalles-posada-empresa-personalizados).",
          "Para empresas, el mismo formato sirve en [aniversarios de empresa](/blog/aniversario-empresa-detalles-personalizados) y en [detalles para eventos con clientes](/blog/detalles-evento-con-clientes-personalizados), con tu logo en lugar de nombres.",
        ],
      },
      {
        heading: "Vinil o BOPP: qué material y acabado eliges",
        body: [
          "No tienes que escoger entre vinil y BOPP: las etiquetas de Yume son de vinil premium y todas llevan laminado BOPP de alta calidad, sin costo extra. Lo que sí eliges es el acabado, mate, brillante u holográfico, y el tipo de corte, troquelado o semitroquelado.",
          "El acabado holográfico tiene un costo extra por pieza, que ves en la ficha del producto. Si dudas entre los dos cortes, revisa [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers); si comparas con papel, está la guía de [vinil frente a papel](/blog/stickers-vinil-vs-papel-diferencias).",
          "Según la ficha del producto, el vinil es resistente al agua, al sol y a rayones. Puedes ver ejemplos reales de trabajos anteriores en la [galería de Yume](/galeria).",
        ],
      },
      {
        heading: "Qué tamaño de etiqueta elegir para velas y jabones",
        body: [
          "Hay tres tamaños: chico, hasta 4 cm; mediano, de 5 a 6 cm; y grande, de 7 a 8 cm. El precio por pieza sube con el tamaño. Si necesitas una medida mayor o algo específico, se cotiza por WhatsApp con la medida y la cantidad.",
          "El tamaño se elige en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), junto con el corte y el acabado.",
        ],
        table: {
          headers: ["Tamaño", "Medida", "Cómo se pide"],
          rows: [
            ["Chico", "Hasta 4 cm", "Se elige en la ficha del producto"],
            ["Mediano", "De 5 a 6 cm", "Suma un costo por pieza sobre el chico"],
            ["Grande", "De 7 a 8 cm", "Suma un costo por pieza sobre el chico"],
            ["Más grande o específico", "Según tu pedido", "Se cotiza por WhatsApp"],
          ],
        },
      },
      {
        heading: "Etiqueta de regalo o de producto a la venta: qué confirmar",
        body: [
          "Una etiqueta de detalle de evento y la etiqueta de un producto que vendes no son lo mismo. Si vendes velas o jabones, pueden aplicar normas de etiquetado que dependen del país y del producto. Esta guía no las sustituye: confírmalas con la autoridad competente antes de imprimir tu pedido.",
          "En México, si vas a vender velas o jabones, confirma con COFEPRIS o con la Secretaría de Economía qué norma de etiquetado aplica a tu producto. Aquí no afirmamos cuál corresponde, porque depende del producto y de cómo lo vendas.",
          "En Estados Unidos, la CPSC indica que el único requisito obligatorio para velas es el límite de plomo en mechas con alma metálica: 0,06 % en peso. Los envíos a granel a minoristas deben llevar la leyenda «Conforms to 16 CFR 1500.17(a)(13)», que no hace falta en el empaque de venta al consumidor. Esto solo importa si vendes o envías a ese país.",
          "Cuando sepas qué texto lleva tu etiqueta, mándalo por WhatsApp y revísalo en la prueba digital antes de imprimir.",
        ],
      },
      {
        heading: "Mínimo de piezas y precio por etiqueta",
        body: [
          "El mínimo es de 40 piezas en los stickers de vinil personalizados, que sirven para cualquier diseño. Pasando el mínimo puedes escribir la cantidad exacta que necesitas, por ejemplo una por cada detalle de tu evento. Se venden por pieza, no por planilla.",
          "El precio por pieza depende del tamaño y se muestra en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), donde también eliges el corte y el acabado.",
          "Si lo que quieres es repetir el logo de tu negocio en una etiqueta, la ficha de [etiquetas con tu logo](/productos/stickers-logo-personalizado) parte de 50 piezas.",
        ],
      },
      {
        heading: "Cómo pedir con prueba digital por WhatsApp",
        body: [
          "Eliges producto, tamaño, corte y acabado en la ficha, y nos mandas tu logo, imagen o diseño por WhatsApp. Antes de imprimir recibes una prueba digital para revisar nombres, fechas y colores. Para un evento con varias piezas, esa prueba es el momento de corregir todo.",
          "Si organizas eventos para clientes, revisa la guía de [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners) y el [checklist de pedido para planners](/blog/checklist-planners-pedido-detalles-evento). Para saber los tiempos, consulta [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["troquelado-vs-semitroquelado-stickers", "stickers-para-bodas-eventos-y-fiestas", "prueba-digital-pedido-evento-planners", "souvenirs-de-boda-personalizados", "guia-planners-proveedor-detalles-personalizados"],
    sources: [
      {
        label: "CPSC: Candles (guía para negocios, EE. UU.)",
        url: "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Candles",
      },
    ],
    faq: [
      {
        q: "¿Yume vende las velas o los jabones?",
        a: "No. Yume imprime las etiquetas; la vela, el jabón o la pieza artesanal los consigues tú.",
      },
      {
        q: "¿Puedo usar mi propio diseño o una foto?",
        a: "Sí. Puedes mandarnos tu logo, tu diseño o una foto por WhatsApp y te enviamos una prueba digital antes de imprimir.",
      },
      {
        q: "¿El acabado holográfico cuesta más?",
        a: "Sí, suma un costo extra por pieza. El mate y el brillante no tienen ese cargo, y puedes ver el total en la ficha del producto.",
      },
      {
        q: "¿Qué tamaños de etiqueta hay?",
        a: "Chico, hasta 4 cm; mediano, de 5 a 6 cm; y grande, de 7 a 8 cm. Si necesitas una medida mayor, escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Cuál es el mínimo de piezas?",
        a: "El mínimo es de 40 piezas en stickers de vinil personalizados. Se venden por pieza, no por planilla.",
      },
      {
        q: "¿Yume me dice qué norma aplica a mi vela o jabón?",
        a: "No. Si vas a vender tu producto, confirma con COFEPRIS o con la Secretaría de Economía qué norma de etiquetado aplica. Yume imprime el texto que apruebas en la prueba digital.",
      },
      {
        q: "¿Las normas ASTM de velas son obligatorias en EE. UU.?",
        a: "Según la CPSC, las normas ASTM F2058, F2179 y F2417 son voluntarias: son consensos de la industria y no son obligatorias por ley.",
      },
      {
        q: "Soy planner: ¿puedo coordinar el pedido de mi cliente?",
        a: "Sí. Puedes coordinarlo por WhatsApp y revisar la prueba digital antes de producir.",
      },
    ],
  },
  {
    slug: "etiquetas-personalizadas-bazares-emprendedores-guadalajara",
    title: "Etiquetas personalizadas para bazares y emprendedores",
    description:
      "Etiquetas personalizadas para bazares en Guadalajara: qué material, tamaño y cantidad pedir, y cuándo una etiqueta de marca no basta.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-11-18",
    intro:
      "Si vendes en bazares de Guadalajara, tu etiqueta es parte de tu marca: es lo primero que el cliente ve y lo que se lleva a casa. Aquí tienes una guía para decidir qué material, tamaño y cantidad de etiquetas pedir, cuándo una etiqueta de marca no basta y cómo usar las mismas piezas como detalle de evento, pensada para tirajes chicos y con los datos reales de nuestros productos.",
    sections: [
      {
        heading: "Etiquetas personalizadas para bazares: qué pedir primero",
        body: [
          "Para un puesto de bazar, pide una etiqueta de vinil con laminado BOPP y tu logo. Elige el tamaño según tu empaque, el corte según la forma de tu marca y el acabado según el estilo de tu mesa. El laminado BOPP va incluido en todos los stickers de Yume.",
          "Hay dos productos pensados para esto. [Stickers y Etiquetas con tu Logo](/productos/stickers-logo-personalizado) es para el logo de tu negocio, desde 50 piezas. [Stickers de Vinil Personalizados](/productos/stickers-vinil-impermeable) sirve para cualquier diseño, personaje o foto, desde 40 piezas.",
          "Emprendedor.com recomienda tratar la etiqueta y el empaque como una herramienta de marca: llama la atención en el anaquel, comunica la personalidad del producto y genera confianza. Para un puesto de bazar, esa idea aplica directo a tu etiqueta.",
        ],
      },
      {
        heading: "Qué material elegir según tu producto de bazar",
        body: [
          "Elige el material según dónde vivirá la etiqueta. Según COSMOS, el papel sirve para uso temporal o en interiores y es económico, y el vinil es el indicado cuando hace falta resistencia al agua y a la abrasión. Yume trabaja con vinil premium, resistente al agua, al sol y a rayones, con laminado BOPP incluido.",
          "Como regla práctica derivada de esa guía: papel para un empaque seco, y vinil cuando hay humedad, refrigeración o roce. En Yume las etiquetas son de vinil. Para ver la diferencia con más detalle, lee [vinil vs papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Qué tamaño de etiqueta pedir para tu producto",
        body: [
          "Los stickers de Yume se piden en tres tamaños: chico, hasta 4 cm; mediano, de 5 a 6 cm; y grande, de 7 a 8 cm. El precio por pieza cambia con el tamaño, y puedes ver el monto exacto en la página de cada producto. Si necesitas una medida mayor, se cotiza por WhatsApp.",
          "Antes de imprimir te mandamos una prueba digital, así ves el tamaño y el diseño antes de que se produzca. Si necesitas una medida distinta, escríbenos la medida y la cantidad y te cotizamos aparte.",
        ],
      },
      {
        heading: "Troquelado, semitroquelado y acabado: cómo decidir",
        body: [
          "Al hacer tu pedido eliges dos cosas: el corte y el acabado. El corte puede ser troquelado o semitroquelado, y el acabado puede ser mate, brillante u holográfico. El holográfico tiene un costo extra por pieza que ves en la página del producto. El laminado BOPP va siempre incluido, sin costo extra.",
          "Si quieres entender la diferencia entre los dos cortes, revisa la guía de [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Cuántas piezas pedir para un bazar",
        body: [
          "Los mínimos son claros: 50 piezas para Stickers y Etiquetas con tu Logo y 40 piezas para Stickers de Vinil Personalizados. Después del mínimo puedes elegir la cantidad exacta que necesitas, en cualquier número entero. Para un tiraje chico de bazar, eso te permite pedir lo que de verdad vas a usar.",
          "Emprendedor.com señala que la impresión digital sirve para tiradas cortas, como pruebas de mercado, productos de temporada y ediciones limitadas. Si quieres probar un diseño nuevo en un bazar, puedes pedir el mínimo.",
          "Para ver el precio por pieza de cada tamaño, entra a la página de [etiquetas con tu logo](/productos/stickers-logo-personalizado) o a la de [stickers de vinil](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "¿Se venden por planilla o por pieza?",
        body: [
          "En Yume las etiquetas se venden por cantidad de piezas, no por planilla. Eso encaja con un tiraje chico de bazar, porque pides el número de etiquetas que necesitas y no una hoja completa con más piezas de las que vas a usar, y el mínimo depende del producto que elijas.",
          "Para comparar formatos, revisa la guía de [etiquetas en rollo, hoja o por pieza](/blog/impresion-de-etiquetas-rollo-hoja-o-por-pieza).",
        ],
      },
      {
        heading: "Etiqueta de marca o etiquetado legal: cuándo no basta",
        body: [
          "Una etiqueta decorativa de marca no sustituye el etiquetado legal del producto. En México, la NOM-050-SCFI-2004 regula la información comercial y el etiquetado general de productos, y los alimentos y bebidas no alcohólicas preenvasados tienen además la NOM-051-SCFI/SSA1-2010. Revisa la norma que aplica a lo que vendes antes de imprimir.",
          "Los requisitos exactos están en el texto oficial: consúltalo en la ficha de PLATIICA de la Secretaría de Economía. La etiqueta de marca puede acompañar ese etiquetado, pero no lo reemplaza. Si vendes [velas, jabones u otros productos artesanales](/blog/etiquetas-personalizadas-velas-jabones-productos-artesanales), revisa también esa guía.",
        ],
      },
      {
        heading: "Qué mandarnos para empezar tu pedido",
        body: [
          "Para empezar solo necesitas tu logo o tu diseño. En la página del producto puedes elegir cantidad, tamaño, corte y acabado, y después adjuntas tu archivo en el chat de WhatsApp. Con tu diseño te mandamos una prueba digital antes de imprimir, para que lo revises con calma.",
          "Si tu marca aún no tiene un logo definido, los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) aceptan cualquier diseño, personaje o foto. Para ver cómo se usan en el empaque de un negocio, lee [stickers para empaques de negocio](/blog/stickers-para-empaques-de-negocio).",
        ],
      },
      {
        heading: "Etiquetas como detalle de evento: planners y empresas",
        body: [
          "Las mismas etiquetas pueden ser un detalle de evento: para una boda, una posada o un lanzamiento. Se piden por evento, con la cantidad exacta que necesitas y prueba digital antes de producir, en tirajes chicos. Planners y empresas pueden pedirlas con el nombre del evento o el logo.",
          "Para ideas por ocasión, revisa [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas) e [impresión de stickers para eventos](/blog/impresion-de-stickers-para-eventos). Si trabajas como organizadora, visita la [página para planners](/planners).",
        ],
      },
      {
        heading: "Etiquetas para bazares en Guadalajara: pedido y entrega",
        body: [
          "Si estás en Guadalajara o Zapopan, puedes pedir en línea o por WhatsApp y recibir una prueba digital antes de imprimir. Si tu bazar es fuera de la ciudad, enviamos a todo México. Revisa los plazos de producción y envío antes de la fecha de tu evento.",
          "Los plazos los ves en la guía de [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados). Para más ideas de uso, revisa [stickers personalizados para negocios en Guadalajara](/blog/stickers-personalizados-para-negocios-guadalajara) o [escríbenos por contacto](/contacto).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-personalizados-para-negocios-guadalajara", "stickers-para-empaques-de-negocio", "troquelado-vs-semitroquelado-stickers", "impresion-de-etiquetas-rollo-hoja-o-por-pieza", "stickers-vinil-vs-papel-diferencias", "impresion-de-stickers-para-eventos"],
    sources: [
      {
        label: "Emprendedor.com: Packaging, mejora tus ventas desde el empaque y sin romper el presupuesto",
        url: "https://emprendedor.com/packaging-mejorar-tus-ventas-desde-el-empaque-y-sin-romper-el-presupuesto/",
      },
      {
        label: "COSMOS: Etiquetas personalizadas",
        url: "https://www.cosmos.com.mx/wiki/etiquetas-personalizadas-cjl1.html",
      },
      {
        label: "Secretaría de Economía (PLATIICA): NOM-050-SCFI-2004",
        url: "https://platiica.economia.gob.mx/normalizacion/?p=35427",
      },
      {
        label: "NOM-051-SCFI/SSA1-2010: etiquetado de alimentos y bebidas no alcohólicas preenvasados",
        url: "https://www.globalstd.com/pdf/cursos/etiquetado/nom-051-SCFISSA1-2010_rq_16_rv6.pdf",
      },
    ],
    faq: [
      {
        q: "¿Puedo ver el diseño antes de que se imprima?",
        a: "Sí, te mandamos una prueba digital antes de imprimir.",
      },
      {
        q: "¿Qué hago si necesito una etiqueta de más de 8 cm?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Las etiquetas con logo y los stickers de vinil son el mismo material?",
        a: "Es el mismo tipo de vinil, con distinto mínimo: desde 50 piezas para el logo de tu negocio y desde 40 piezas para cualquier otro diseño.",
      },
      {
        q: "¿Una etiqueta personalizada cumple con la NOM de etiquetado?",
        a: "No por sí sola. La NOM-050-SCFI-2004 regula el etiquetado general de productos, y los alimentos y bebidas no alcohólicas preenvasados tienen además la NOM-051-SCFI/SSA1-2010. Revisa en el texto oficial qué aplica a tu producto.",
      },
      {
        q: "¿Qué material conviene si mi producto se moja o roza?",
        a: "Según COSMOS, el vinil es el indicado cuando se necesita resistencia al agua y a la abrasión. Los stickers de Yume son de vinil premium, resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Puedo pedir estas etiquetas para un evento y no para un bazar?",
        a: "Sí. Se piden por cantidad de piezas, con la cantidad exacta que necesites, y recibes una prueba digital antes de imprimir.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
