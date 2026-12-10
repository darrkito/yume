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
    "metaTitle": "Tarjeta NFC para reseñas de Google: ¿placa o stand?",
    "description": "Tarjeta NFC para reseñas de Google: compara placa y stand de Yume por tamaño, ubicación, NFC y QR, y cuál conviene en un mostrador o evento.",
    "category": "Guías",
    "publishedAt": "2026-11-18",
    "modifiedAt": "2026-12-04",
    "intro": "Si buscas una tarjeta NFC para reseñas de Google, antes de elegir revisa qué formato necesitas en tu mostrador, en tu mesa de registro o en un evento. Algunas personas hablan de tarjeta, otras de placa o soporte. Aquí comparamos las dos piezas de Yume, dónde conviene cada una y qué ocurre cuando un cliente acerca su celular o escanea el código.",
    "sections": [
      {
        "heading": "Tarjeta NFC para reseñas de Google: ¿es lo mismo que una placa o un stand?",
        "body": [
          "Tarjeta, placa y soporte son nombres que se usan para piezas que llevan al cliente al enlace de reseñas. En Yume puedes elegir entre una placa adhesiva y un stand con base; no ofrecemos aquí una tarjeta del tamaño de una tarjeta bancaria. Ambas opciones incluyen NFC y código QR.",
          "La diferencia importa si imaginabas una pieza pequeña para llevar en la cartera. No necesitas elegir por el nombre que viste en una búsqueda: piensa primero en el espacio que tienes y en si quieres dejar la pieza fija o cambiarla de lugar."
        ]
      },
      {
        "heading": "Placa o stand NFC para reseñas: comparación rápida",
        "body": [
          "La diferencia principal está en la forma de colocarlos: la placa se fija con el adhesivo incluido y el stand se apoya de pie sobre su base. La tabla reúne medidas, colocación, colores y forma de lectura para que compares ambas piezas antes de pedir."
        ],
        "table": {
          "headers": ["Característica", "Placa", "Stand"],
          "rows": [
            ["Medidas", "12 × 12 cm, 0.2 cm de grosor", "12.75 cm de alto, 7.6 cm de ancho, base de 5 cm de profundidad"],
            ["Colocación", "Con adhesivo incluido", "De pie sobre su base, sin pegamento"],
            ["Colores", "Blanco o negro", "Blanco o negro"],
            ["Lectura", "NFC y código QR", "NFC y código QR"]
          ]
        }
      },
      {
        "heading": "¿Cuándo conviene elegir la placa?",
        "body": [
          "Elige la placa si tienes un punto fijo donde quieres dejar a la vista el enlace de reseñas, como la caja, el mostrador o una mesa donde tus clientes puedan acercar el celular. Reúne NFC y código QR en una sola pieza que se queda en su lugar.",
          "Antes de pegarla, revisa el lugar y prueba la lectura allí. Así compruebas que el enlace abre como esperas y que el QR queda a la vista.",
          "Conoce la [placa NFC para reseñas](/productos/placa-resena-google-nfc). Primeras 100 piezas: $140 MXN por pieza sin logo y $155 MXN con tu logo. Arriba de 100 piezas es precio mayoreo. Consulta su página para ver las variantes antes de decidir."
        ]
      },
      {
        "heading": "¿Cuándo conviene elegir el stand o soporte NFC?",
        "body": [
          "El stand conviene si prefieres una pieza de pie que puedas mover sin despegarla, por ejemplo entre una mesa y el mostrador. Su base independiente se apoya sobre una superficie plana sin pegamento, así que no tienes que fijarlo en cada lugar donde lo uses.",
          "Considera tanto el espacio de la base como la altura al elegir el sitio.",
          "Revisa el [stand NFC para reseñas](/productos/stand-resena-google-nfc). Primeras 100 piezas: $200 MXN sin logo y $215 MXN con tu logo. Arriba de 100 piezas es precio mayoreo."
        ]
      },
      {
        "heading": "¿Placa o stand para una boda, unos XV años o un evento?",
        "body": [
          "Para una boda, unos XV años u otro evento, decide según el lugar: una mesa de registro que no cambia apunta a la placa, y un punto que se mueve durante la celebración apunta al stand. Si organizas eventos, la pieza sirve para pedir opinión sobre tu servicio.",
          "Si trabajas como planner o tienes un salón de eventos, hay más contexto en la guía de [placa de reseñas para planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos) y en la página de [planners](/planners)."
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
          "El cliente acerca su celular para leer el NFC o escanea el código QR con la cámara; ambos caminos llevan al enlace de reseñas de tu negocio, sin instalar una app de Yume. La lectura NFC depende del teléfono y sus ajustes, así que el QR ofrece otra vía.",
          "La guía sobre [cómo funciona la placa NFC con iPhone y Android](/blog/placa-nfc-funciona-iphone-android) explica las condiciones de lectura y qué revisar si un teléfono no responde. No hace falta prometer que todos los equipos funcionarán igual."
        ]
      },
      {
        "heading": "¿Qué guía de placa de reseñas revisar según tu negocio?",
        "body": [
          "Si ya tienes clara la pieza, el siguiente paso depende de tu giro y de tu duda. Hay guías de reseñas para restaurantes, consultorios, salones y barberías, además de textos sobre dónde colocar la placa, cómo usarla y la diferencia entre pago único y suscripción.",
          "Por giro: [reseñas para restaurantes](/blog/placa-resenas-google-para-restaurantes), [placa para consultorios](/blog/placa-resenas-google-para-consultorios) y [placa para salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias).",
          "Por duda: [dónde poner la placa](/blog/donde-poner-placa-resenas-google), [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume) y [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      },
      {
        "heading": "¿Qué debes revisar antes de pedir?",
        "body": [
          "Decide dónde irá la pieza, mide el espacio y elige entre adhesivo y base. Después selecciona blanco o negro y, si quieres, la variante con logo. Como ambas se hacen sobre pedido y sujetas a disponibilidad, pregunta por WhatsApp antes de pagar.",
          "Por la alta demanda, la producción puede tardar de 2 a 3 semanas. Ten presente ese plazo al decidir cuándo pedir.",
          "Al recibirla, prueba el enlace con un iPhone y un Android, con y sin funda, y también escaneando el QR.",
          "Para ampliar el contexto, revisa la [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo), [cómo conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr) y la [comparación con QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas)."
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
      "placa-nfc-personalizada-con-logo",
      "donde-poner-placa-resenas-google",
      "placas-resenas-google-pago-unico-vs-suscripcion"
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
        "q": "¿Puedo pedir una sola pieza?",
        "a": "Sí. La placa y el stand se pueden pedir desde 1 pieza."
      },
      {
        "q": "¿La placa y el stand requieren suscripción?",
        "a": "No. Son de pago único, sin mensualidades."
      },
      {
        "q": "¿Tengo que programar el NFC o generar el QR?",
        "a": "No. La pieza se entrega programada con el enlace de reseñas de tu negocio y con el QR de respaldo ya impreso."
      },
      {
        "q": "¿De dónde sale el enlace de reseñas?",
        "a": "Google permite crear un enlace directo o un código QR para pedir reseñas desde el Perfil de Empresa."
      },
      {
        "q": "¿La placa o el stand garantizan más reseñas?",
        "a": "No. Facilitan compartir el enlace, pero tu cliente decide si quiere escribir y qué opinión dejar."
      }
    ]
  },
  {
    "slug": "placa-nfc-personalizada-con-logo",
    "title": "Placa NFC personalizada con logo para reseñas de Google",
    "metaTitle": "Placa NFC personalizada con tu logo para reseñas",
    "description": "Placa NFC personalizada con logo para reseñas de Google: cómo enviar tu logo, compatibilidad con iPhone y dónde colocarla.",
    "category": "Guías",
    "publishedAt": "2026-11-18",
    "modifiedAt": "2026-12-04",
    "intro": "Una placa NFC personalizada puede llevar el logo de tu negocio y el enlace de reseñas de Google. En Yume puedes elegir una placa adhesiva o un stand de pie. Esta guía reúne las opciones del catálogo, la compatibilidad con iPhone y Android, dónde colocarla y cómo pedir reseñas dentro de las reglas de Google.",
    "sections": [
      {
        "heading": "¿Qué incluye una placa NFC personalizada con logo?",
        "body": [
          "La placa con logo incluye NFC y código QR configurados con el enlace de reseñas de tu negocio. Mide 12 × 12 cm, trae adhesivo y está disponible en blanco o negro. Tu cliente acerca el celular o escanea el QR para abrir el enlace, sin instalar una app de Yume.",
          "La pieza se entrega ya configurada. El logo es una opción de personalización; el destino del NFC y del QR sigue siendo el enlace de reseñas de tu negocio. Puedes revisar las variantes en la página de la [placa NFC para reseñas](/productos/placa-resena-google-nfc)."
        ]
      },
      {
        "heading": "¿También hay un stand personalizado con logo?",
        "body": [
          "Sí. El stand con logo incluye NFC y código QR configurados con tu enlace de reseñas y está disponible en blanco o negro. Su base lo mantiene de pie sobre una mesa o mostrador sin pegarlo, así que puedes moverlo. También se entrega listo para usar.",
          "En la ficha del [stand NFC para reseñas](/productos/stand-resena-google-nfc) eliges color y variante.",
          "Si también estás considerando otro formato, revisa la guía sobre [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir)."
        ],
        "table": {
          "headers": ["Característica", "Placa", "Stand"],
          "rows": [
            ["Cómo se coloca", "Con adhesivo incluido", "De pie sobre su base, sin pegar"],
            ["Acceso al enlace", "NFC y QR", "NFC y QR"],
            ["Colores", "Blanco o negro", "Blanco o negro"],
            ["Opción con logo", "Sí", "Sí"]
          ]
        }
      },
      {
        "heading": "¿Cómo envío mi logo para personalizar la pieza?",
        "body": [
          "Elige una variante con logo y sube tu archivo durante la compra, si quieres, o envíalo después por WhatsApp. Subirlo en ese momento es opcional: si todavía no lo tienes a la mano al hacer tu pedido, puedes usar la opción de enviarlo más tarde por ese medio.",
          "En la ficha seleccionas el formato, el color y la opción con logo. El logo identifica visualmente tu negocio, mientras que el enlace de reseñas es el destino que se configura en el NFC y en el QR."
        ]
      },
      {
        "heading": "¿Cómo se configura el enlace de reseñas?",
        "body": [
          "Yume programa el NFC y genera el QR con el enlace de reseñas de tu negocio antes del envío. Después de la compra, te pide por WhatsApp el enlace de tu reseña o el nombre exacto de tu negocio en Google. La configuración aplica igual a la placa y al stand.",
          "Al recibir la pieza puedes acercar un teléfono o escanear el QR y comprobar que abre el enlace esperado. Para comparar modelos de cobro, mira [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion).",
          "También puedes revisar [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume) y la guía para [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas)."
        ]
      },
      {
        "heading": "¿Funciona la placa NFC con iPhone y con Android?",
        "body": [
          "Depende del modelo. Según Wakdev, en iPhone la lectura en segundo plano funciona desde el XS y el XR, y los iPhone desde el 7 pueden leer con una app, iniciando el escaneo a mano. Android lee de forma nativa en prácticamente todos los teléfonos con NFC.",
          "Por eso la pieza trae QR de respaldo: si el celular de tu cliente no lee NFC, puede abrir el enlace escaneándolo. Hay más detalle sobre la [placa NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android) y sobre la diferencia entre [NFC y QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas)."
        ]
      },
      {
        "heading": "¿Dónde conviene colocar la placa con logo?",
        "body": [
          "Evita colocarla sobre metal. Según ShopNFC, las etiquetas NFC estándar no funcionan sobre superficies metálicas y para esos casos existen etiquetas on-metal con capa antimetal. Antes de pegar la placa en una caja registradora, un mostrador metálico o un soporte de acero, pruébala en ese lugar con tu celular.",
          "Algunos puntos a considerar son la caja, junto a la terminal de pago, la mesa o la salida. Para ideas según el tipo de negocio, consulta [dónde poner la placa de reseñas](/blog/donde-poner-placa-resenas-google)."
        ]
      },
      {
        "heading": "¿Qué negocios pueden usar una placa NFC con logo?",
        "body": [
          "La placa con tu logo está pensada para negocios locales que quieren facilitar el paso a la reseña en Google, como restaurantes, cafeterías, consultorios, salones, barberías o proveedores de bodas y eventos. La placa acerca a tu cliente al enlace, pero no garantiza que deje una reseña.",
          "Hay guías por giro: [placa para restaurantes](/blog/placa-resenas-google-para-restaurantes), [placa para consultorios](/blog/placa-resenas-google-para-consultorios), [placa para salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias) y [placa para planners](/blog/placa-resenas-google-para-planners-y-eventos)."
        ]
      },
      {
        "heading": "¿El chip NFC necesita más memoria para un enlace de reseñas?",
        "body": [
          "Una URL corta cabe en el NTAG213. Según Wakdev, la memoria de usuario de los chips NXP es de 144 bytes en el NTAG213, 504 en el NTAG215 y 888 en el NTAG216. Esta guía no indica qué chip lleva cada pieza, así que confirma ese dato por WhatsApp antes de comprar."
        ]
      },
      {
        "heading": "¿Cómo pedir reseñas con la placa sin romper las reglas de Google?",
        "body": [
          "Google prohíbe ofrecer incentivos, como pagos, descuentos o productos y servicios gratis, a cambio de publicar, cambiar o retirar una reseña. Tampoco permite desalentar reseñas negativas ni pedirlas solo a ciertos clientes. La placa debe invitar a todos por igual, sin intentar influir en la calificación.",
          "Un guion corto y neutral puede ser: «Si quieres compartir tu opinión, acerca tu celular a la placa». Para el detalle, consulta las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas) y la guía para [conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr)."
        ]
      },
      {
        "heading": "¿La placa y el stand con logo se hacen sobre pedido?",
        "body": [
          "Sí. La placa y el stand se hacen sobre pedido y están sujetos a disponibilidad. Es mejor preguntar disponibilidad antes de pagar, especialmente si necesitas la pieza para una fecha concreta. Puedes escribirnos desde la [página de contacto](/contacto) para preguntar por tu placa o tu stand."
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
        "q": "¿Puedo pedir una sola placa o un solo stand?",
        "a": "Sí. Puedes pedir desde 1 pieza."
      },
      {
        "q": "¿La versión con logo necesita una suscripción?",
        "a": "No. Es un pago único, sin suscripción."
      },
      {
        "q": "¿Cómo se paga el pedido?",
        "a": "La compra en línea cobra el total. En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%."
      },
      {
        "q": "¿Qué pasa si mi pieza tiene un defecto de fábrica?",
        "a": "Se hace solo cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú."
      }
    ]
  },

  {
    "slug": "placa-resenas-google-para-consultorios",
    "title": "Placa de reseñas de Google para consultorios",
    "metaTitle": "Placa de reseñas de Google para consultorios",
    "description": "Placa de reseñas de Google para consultorios: formatos, dónde ponerla, cómo sacar el QR, qué no ofrecer a pacientes y cómo responder.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-12-04",
    "intro": "Una placa de reseñas de Google para consultorios facilita que cada paciente encuentre el enlace de la ficha, sin obligarlo a escribir. Esta guía explica cómo obtener el enlace y el QR, dónde colocar la placa, cómo invitar sin ofrecer incentivos, cómo responder sin exponer datos de salud y qué formato pedir.",
    "sections": [
      {
        "heading": "¿Qué es una placa de reseñas de Google para consultorios?",
        "body": [
          "Es una pieza física, con NFC y código QR, que lleva al paciente directo al cuadro de reseña de la ficha de tu consultorio en Google. No escribe ni califica por nadie: solo quita pasos para quien decide opinar. Se coloca en recepción o en la sala de espera.",
          "La pieza deja el enlace a la vista dentro del consultorio, para que quien quiera compartir su experiencia no tenga que buscar tu ficha ni recordar el nombre exacto."
        ]
      },
      {
        "heading": "¿NFC o código QR: cómo abre el paciente la reseña?",
        "body": [
          "La pieza de Yume ofrece dos caminos hacia el mismo enlace de reseñas: el paciente puede acercar su teléfono para usar el NFC o escanear con la cámara el código QR, que ya va impreso como respaldo. Se entrega programada con el enlace de tu consultorio.",
          "Puedes revisar las diferencias entre [placa NFC y QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) y la [compatibilidad con iPhone y Android](/blog/placa-nfc-funciona-iphone-android)."
        ]
      },
      {
        "heading": "¿Cómo obtener el enlace y el QR de reseñas de Google?",
        "body": [
          "Entra a tu Perfil de Empresa desde una computadora, abre «Leer reseñas» y elige «Consigue más reseñas». Ahí puedes copiar el enlace o descargar el QR con «Guardar imagen como». Según Google, el QR solo se genera desde un navegador de computadora, no desde el móvil.",
          "Si aún no configuras tu ficha, revisa cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) antes de pedir reseñas."
        ]
      },
      {
        "heading": "¿Dónde colocar la placa en un consultorio?",
        "body": [
          "Recepción y sala de espera son lugares prácticos si la pieza queda visible sin obstaculizar el paso. Elige una superficie accesible para los pacientes y comprueba el enlace con un teléfono antes de empezar a invitarlos a compartir su experiencia en Google.",
          "Google sugiere compartir el enlace o el QR en recibos, correos de agradecimiento, chat o en un QR impreso en el local, y también por correo, WhatsApp o Facebook. En un consultorio, eso puede significar la placa en recepción y, si lo prefieres, el mismo enlace enviado por WhatsApp después de la consulta.",
          "Para más ideas de ubicación, consulta [dónde poner la placa](/blog/donde-poner-placa-resenas-google)."
        ]
      },
      {
        "heading": "¿Cuándo pedir una opinión a los pacientes?",
        "body": [
          "Al terminar la visita o al salir de recepción puedes ofrecer el enlace con discreción, siempre dejando que la persona decida. Evita interrumpir una conversación privada o insistir cuando alguien no quiera participar; también puede responder más tarde desde su teléfono.",
          "Pide la opinión a todos los pacientes, no solo a quienes parezcan satisfechos, para que las reseñas reflejen la atención real del consultorio."
        ]
      },
      {
        "heading": "¿Cómo invitar sin presionar ni ofrecer incentivos?",
        "body": [
          "Invita con una frase neutral, sin sugerir una calificación ni ofrecer descuentos o regalos. Por ejemplo: «Si lo desea, puede compartir su experiencia en Google». Según Google, los incentivos a cambio de reseñas, como productos o servicios gratuitos o con descuento, están prohibidos y cuentan como interacción falsa.",
          "Si Google detecta interacción falsa, puede restringir el perfil: bloquear nuevas reseñas o calificaciones por un tiempo, despublicar reseñas existentes de forma temporal o mostrar un aviso público. Antes avisa por correo y la restricción se puede apelar.",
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
          "Yume ofrece dos formatos para tu consultorio: la placa, pensada para quedar fija con su adhesivo, y el stand, que se mantiene de pie sin pegarse. Los dos tienen NFC y código QR y están disponibles en blanco o negro, así que eliges según tu recepción.",
          "Conoce la [placa NFC para reseñas](/productos/placa-resena-google-nfc) o el [stand NFC para reseñas](/productos/stand-resena-google-nfc)."
        ]
      },
      {
        "heading": "¿La placa de reseñas se paga una vez o con suscripción?",
        "body": [
          "La placa y el stand de Yume son de pago único, sin suscripción mensual. Compras la pieza física con NFC y QR ya preparada para tu enlace de reseñas. El precio vigente de cada formato se consulta en su página de producto antes de hacer el pedido.",
          "La diferencia entre ambos modelos de cobro se explica en [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      },
      {
        "heading": "¿Qué revisar antes de pedir la placa?",
        "body": [
          "Antes de producir, confirma que la ficha pertenece a tu consultorio, que el enlace abre el cuadro de reseña y no solo el perfil, y que lo probaste en iPhone y Android. Después envía el enlace a Yume para configurar el NFC y el QR antes del envío.",
          "Haz la prueba con el teléfono de otra persona, sin tu sesión iniciada, para ver lo mismo que verá un paciente. Si algo no abre como esperabas, corrige el enlace antes de pedir la pieza."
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
        "q": "¿La pieza garantiza más reseñas?",
        "a": "No. Facilita el acceso al enlace; cada persona decide si deja una opinión y qué escribe."
      },
      {
        "q": "¿Puedo pedir una sola pieza?",
        "a": "Sí. La placa y el stand se pueden pedir desde 1 pieza."
      },
      {
        "q": "¿Se necesita una app para usar la placa?",
        "a": "No. La placa y el stand de Yume funcionan sin app propia."
      },
      {
        "q": "¿Puedo pedirla con el logo de mi consultorio?",
        "a": "Sí. Tanto la placa como el stand tienen una opción con tu logo."
      },
      {
        "q": "¿Incluye panel de analíticas o alertas de reseñas?",
        "a": "No. La pieza sirve para llevar al paciente a tu enlace de reseñas; no incluye panel de analíticas ni alertas de reseñas negativas."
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
      "placa-nfc-funciona-iphone-android",
      "placa-nfc-vs-codigo-qr-impreso-resenas",
      "placas-resenas-google-pago-unico-vs-suscripcion",
      "placa-nfc-personalizada-con-logo"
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
    "modifiedAt": "2026-12-04",
    "intro": "Una placa de reseñas de Google para restaurantes acerca el enlace de tu ficha a quienes visitan tu local, justo cuando terminan de comer o de recoger su pedido. Esta guía te dice dónde ponerla, cómo generar y probar el QR, qué texto sí puede llevar, qué decir en el equipo, qué elegir entre placa y stand, si puede llevar tu logo y cómo responder lo que llegue.",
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
          "Ofrece el enlace a todos tus clientes reales, no solo a quienes parecen satisfechos. Para ver los límites con más detalle, consulta [qué sí y qué no pedir en reseñas](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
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
          "Si dudas entre NFC y un QR impreso, revisa la [comparación entre NFC y QR](/blog/placa-nfc-vs-codigo-qr-impreso-resenas). También puedes ver cómo elegir entre [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir). Y si te preocupa el costo, aquí está la guía de [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      },
      {
        "heading": "¿Puede la placa de reseñas llevar el logo de tu restaurante?",
        "body": [
          "Sí. Tanto la placa como el stand de reseñas de Google se pueden pedir con tu logo o sin él, en blanco o negro. Así eliges la versión que va con tu restaurante. Revisa las dos fichas de producto para ver cada versión antes de decidir cuál pedir para tu local.",
          "Para profundizar en esta opción, lee sobre la [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo)."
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
          "Comparte el enlace de reseñas de tu ficha al hacer el pedido. Yume configura el NFC y el QR con ese enlace antes del envío. La pieza funciona sin app ni suscripción, así que no pagas mensualidad por ella y la recibes lista para probarla.",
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
      "placa-nfc-funciona-iphone-android",
      "placa-nfc-personalizada-con-logo",
      "tarjeta-nfc-resenas-google-que-elegir"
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
    "modifiedAt": "2026-12-04",
    "intro": "Una placa de reseñas de Google para salones, estéticas y barberías facilita el acceso a la ficha de un negocio. Puede colocarse cerca de la recepción o caja para ofrecer a cada cliente una forma sencilla de compartir su experiencia. Antes de encargar una pieza conviene saber tres cosas: cómo se obtiene el enlace oficial, qué puede decir la placa según las reglas de Google y dónde ponerla para que se use sin presionar a nadie. Esta guía las resume paso a paso.",
    "sections": [
      {
        "heading": "¿Cómo obtener el enlace o QR oficial de tu placa de reseñas de Google?",
        "body": [
          "Según Google, el enlace y el código QR para pedir reseñas se generan solo desde un navegador de computadora, no desde el móvil. Entras al perfil del negocio, abres Leer reseñas, eliges Obtener más reseñas y tocas el icono de compartir. Ahí copias el enlace o guardas el QR.",
          "Para guardar el QR, haz clic derecho sobre la imagen y elige guardar imagen. Antes de usar el enlace, ábrelo desde tu propio teléfono para confirmar que lleva a la ficha correcta de tu negocio.",
          "Si todavía no tienes tu perfil listo, la guía para [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) te lleva paso a paso."
        ]
      },
      {
        "heading": "¿Qué puede decir la placa y qué debe dejar fuera?",
        "body": [
          "La placa debe invitar a todos los clientes por igual a compartir una opinión honesta, sin incentivos. Google permite pedir reseñas genuinas, pero prohíbe ofrecer bienes o servicios gratis o con descuento a cambio de ellas, desalentar reseñas negativas o solicitar selectivamente reseñas positivas. Por eso el texto debe ser neutro y abierto a cualquier calificación.",
          "Evita textos como «Escanea y recibe 10% de descuento», que ofrece un incentivo, «Solo 5 estrellas», que busca influir en la calificación, o «Menciona a tu barbero», que dicta el contenido de la reseña.",
          "Google trata el ofrecimiento de bienes o servicios a cambio de reseñas como interacción falsa, y la regla también cubre publicar, modificar o quitar reseñas.",
          "Para repasar más casos, revisa qué sí y qué no pedir según las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
        ]
      },
      {
        "heading": "¿Qué texto corto puedes poner en la placa?",
        "body": [
          "Un texto corto y neutro basta: una invitación a compartir la experiencia en Google, sin promesas ni condiciones. Debe ser igual para todos, no mencionar descuentos, calificaciones ni nombres de personal, y dejar claro que opinar es una decisión libre de cada cliente, que puede escribir lo que quiera sobre su visita.",
          "Ejemplos que respetan las reglas: «Cuéntanos tu experiencia en Google», «Tu opinión honesta nos ayuda» o «Si deseas, comparte tu experiencia en Google».",
          "Si quieres sumar la identidad de tu negocio, revisa la guía de la [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo)."
        ]
      },
      {
        "heading": "¿Qué puede pedir tu equipo en un salón o barbería?",
        "body": [
          "Tu equipo puede invitar a cada cliente a compartir una opinión, sin dictar lo que debe escribir. La política de contenido de Google prohíbe que el comercio pida a su personal solicitar un número determinado de reseñas, o reseñas con contenido específico, como el nombre de un empleado.",
          "En salones y barberías es común querer que mencionen a su estilista o barbero, así que conviene dejar fuera los nombres y las cuotas, tanto en la placa como en las indicaciones al equipo."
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
          "Si el cliente prefiere no escribir, no pasa nada. La placa solo le facilita llegar al enlace."
        ]
      },
      {
        "heading": "¿Cuándo usar la placa y cuándo un mensaje de WhatsApp?",
        "body": [
          "La placa sirve para quien todavía está en el local y el mensaje de WhatsApp para quien ya se fue. Ambos usan el mismo enlace de reseñas de tu negocio, así que puedes combinarlos sin duplicar trabajo. Cada canal cumple una función distinta y ninguno requiere ofrecer nada a cambio.",
          "Un mensaje breve puede bastar: agradece la visita y comparte el enlace.",
          "Si estás comparando la pieza con un código en papel, lee [placa NFC o QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas)."
        ]
      },
      {
        "heading": "¿Qué formato de placa de reseñas de Google elegir?",
        "body": [
          "La placa de Yume cuesta $140 MXN, o $155 con tu logo, e incluye adhesivo. El stand cuesta $200 MXN, o $215 con tu logo, y se coloca de pie sin pegar. Ambos llevan NFC y QR, vienen en blanco o negro, son de pago único y puedes pedir una sola pieza.",
          "Si prefieres una pieza de pie, revisa el [stand NFC para reseñas](/productos/stand-resena-google-nfc).",
          "Si también estás valorando una tarjeta, revisa [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir).",
          "Para comparar con las placas de suscripción mensual, lee [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
        ]
      },
      {
        "heading": "¿Cómo funcionan el NFC y el QR de la placa?",
        "body": [
          "Yume configura el NFC y el QR con el enlace de reseñas del negocio antes del envío. El cliente puede acercar su teléfono o escanear el código para abrir ese enlace en su propio dispositivo. La pieza no necesita app ni suscripción y no incluye un dashboard para administrar reseñas.",
          "El QR respaldo ya va impreso en la pieza. Puedes ver los detalles en la ficha de la [placa NFC para reseñas](/productos/placa-resena-google-nfc).",
          "Si dudas de la compatibilidad con tu celular, revisa [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
          "Cuando tengas tu pieza, consulta [cómo usar la placa](/blog/como-usar-placa-resenas-google-yume)."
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
      "que-si-y-que-no-pedir-resenas-google-politicas",
      "placa-nfc-funciona-iphone-android",
      "placa-nfc-personalizada-con-logo",
      "tarjeta-nfc-resenas-google-que-elegir"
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
    "description": "Placa de reseñas de Google para planners y eventos: enlace oficial, dónde mostrarla, cuándo pedir la reseña y qué no ofrecer a cambio.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-12-04",
    "intro": "Una placa de reseñas de Google para planners y eventos acerca el enlace de tu ficha a tus clientes. Las opiniones honestas sirven como prueba social para quienes buscan un planner, recinto o proveedor para su celebración. Aquí verás cómo obtener el enlace oficial, dónde mostrar la placa, cuándo pedir la reseña y qué no ofrecer a cambio, para que la invitación sea cuidada y honesta.",
    "sections": [
      {
        "heading": "¿Para qué sirve una placa de reseñas en tu negocio de eventos?",
        "body": [
          "Sirve para acercar el enlace de tu ficha de Google a tus clientes: lo abren con NFC o con código QR. Las opiniones honestas funcionan como prueba social para quienes buscan un planner, recinto o proveedor. La placa no garantiza reseñas: cada persona decide si opina.",
          "Si quieres ver el flujo completo antes de decidir, revisa [cómo usar la placa](/blog/como-usar-placa-resenas-google-yume) y las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."
        ]
      },
      {
        "heading": "Placa de reseñas de Google: ¿qué perfil debe recibirlas?",
        "body": [
          "Debe recibirlas el perfil del negocio que prestó el servicio: el planner, el recinto o el proveedor, siempre que cumpla los requisitos de Google para tener ficha. Si una planner coordina y otro proveedor ejecuta, cada quien usa su propio enlace para que la opinión llegue al negocio correcto.",
          "Antes de producir cualquier pieza, confirma que el enlace sea el de tu propio negocio y que abra la ficha correcta. Si todavía estás preparando tu ficha, revisa [cómo configurar tu perfil](/blog/como-configurar-perfil-de-google-y-pedir-resenas)."
        ]
      },
      {
        "heading": "¿Cómo obtener el enlace y el QR oficial de reseñas?",
        "body": [
          "Entra a tu Perfil de Negocio de Google, abre «Leer reseñas» y elige «Obtener más reseñas». Ahí puedes copiar el enlace de reseñas o descargar el código QR con clic derecho y guardar imagen. Para tu pieza, comparte con Yume el enlace de tu propio negocio.",
          "Copia el enlace tal como lo entrega Google, sin escribirlo a mano."
        ]
      },
      {
        "heading": "¿Dónde mostrar la placa durante un evento?",
        "body": [
          "Colócala donde las personas la vean sin interrumpir la celebración: en recepción si eres recinto, o en tu mesa de atención si eres proveedor. Fuera del evento, Google sugiere mostrar el QR o el enlace en recibos, correos de agradecimiento, al final de un chat o impreso en el local.",
          "Si trabajas con clientes por WhatsApp, también puedes enviar la solicitud por ese medio, por correo o por Facebook, según Google. La placa en el evento y el mensaje posterior se complementan.",
          "Para más ideas sobre ubicación, revisa [dónde poner la placa](/blog/donde-poner-placa-resenas-google)."
        ]
      },
      {
        "heading": "¿Cuándo pedir la reseña sin saturar el evento?",
        "body": [
          "Pídela después del servicio o al cerrar la coordinación, no en medio de los momentos importantes. La participación es voluntaria y cada persona decide qué escribir. Un reporte sobre las políticas de Google señala que no se debe presionar a calificar en el local ni dictar el contenido.",
          "Ese mismo reporte indica que Google vigila volúmenes o patrones inusuales de reseñas. Si muchos invitados reseñan el mismo día, puede verse atípico, así que conviene espaciar las solicitudes en lugar de concentrarlas en una sola noche."
        ]
      },
      {
        "heading": "¿Cómo pedir reseñas honestas, sin incentivos?",
        "body": [
          "Invita a todos tus clientes reales, no solo a quienes creas satisfechos, y no sugieras una calificación. Google prohíbe ofrecer bienes o servicios gratis o con descuento a cambio de una reseña, y las opiniones deben venir de experiencias reales. Acepta las positivas y las negativas.",
          "Esto aplica también si eres planner y regalas o descuentas parte del evento a cambio de reseñas: no lo hagas."
        ]
      },
      {
        "heading": "¿Qué mensaje acompaña a la placa?",
        "body": [
          "Acompáñala con una invitación breve y neutra, como «Cuéntanos tu experiencia», sin pedir cinco estrellas, sin guion y sin indicar qué escribir. Basta una frase que invite a compartir con honestidad. Evita textos largos o promesas, para que cada cliente decida libremente si opina y qué cuenta."
        ]
      },
      {
        "heading": "¿Cómo abre tu cliente el enlace: NFC o QR?",
        "body": [
          "Tu cliente elige: acerca el celular para usar el NFC o escanea el código QR, y ambos llevan al mismo enlace de reseñas. El QR de respaldo ya viene impreso en la pieza, así que queda como alternativa cuando alguien prefiere usar la cámara o el NFC no responde.",
          "Prueba la pieza al recibirla y no la cubras con metal, porque el metal interfiere con el NFC. Si tienes dudas sobre teléfonos, revisa la guía de [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android)."
        ]
      },
      {
        "heading": "Placa o stand: ¿qué pieza se adapta a tu forma de trabajo?",
        "body": [
          "La placa de 12 × 12 cm incluye adhesivo y cuesta $140 MXN; el stand se coloca de pie y cuesta $200 MXN. Ambos tienen NFC y QR, están disponibles en blanco o negro y se pueden pedir desde una pieza con pago único.",
          "Si buscas un lugar fijo, como una recepción, revisa la [placa de reseñas NFC](/productos/placa-resena-google-nfc). Si prefieres algo que se apoye sobre una mesa, el [stand de reseñas NFC](/productos/stand-resena-google-nfc) se coloca de pie.",
          "La placa y el stand también tienen versión con tu logo. Conoce las opciones de la [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo)."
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
          "Yume configura el NFC y el QR con el enlace de reseñas de tu negocio antes de enviar la pieza, así que la recibes lista para usar. Si quieres cotizar o resolver dudas, escríbenos por WhatsApp con tu enlace y te ayudamos a definir si te conviene placa o stand.",
          "Para comparar modelos de cobro, lee [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion).",
          "Si además preparas detalles para tus invitados, mira nuestros [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara) y la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) para complementar a tu proveedor de detalles."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Necesito app o suscripción para usar la placa?",
        "a": "No. La placa y el stand funcionan sin app y sin suscripción: haces un solo pago."
      },
      {
        "q": "¿Puedo generar el QR de reseñas desde mi celular?",
        "a": "Según Google, los QR de reseñas solo se pueden generar desde un navegador de computadora. Desde el celular puedes copiar el enlace, pero no descargar el QR."
      },
      {
        "q": "¿Cómo se paga el pedido?",
        "a": "Si pides por WhatsApp, la producción empieza con un anticipo del 50%. La compra en línea cobra el total."
      },
      {
        "q": "¿Qué pasa si mi pieza llega con un defecto de fábrica?",
        "a": "Aplica solo cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; el envío de regreso lo pagas tú."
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
    "metaTitle": "Encuesta de satisfacción del cliente: preguntas",
    "description": "Aprende a crear una encuesta de satisfacción del cliente, elegir preguntas y compartirla por QR, ticket o WhatsApp.",
    "category": "Guías",
    "publishedAt": "2026-11-03",
    "modifiedAt": "2026-12-07",
    "intro": "Una encuesta de satisfacción del cliente te ayuda a escuchar cómo fue la experiencia y a decidir qué mejorar. En esta guía eliges la métrica (CSAT, NPS o CES), ves un ejemplo de cálculo, armas preguntas claras, copias una plantilla para WhatsApp, decides cuándo compartirla y conviertes las respuestas en acciones.",
    "sections": [
      {
        "heading": "¿Qué es una encuesta de satisfacción del cliente y para qué sirve?",
        "body": [
          "Una encuesta de satisfacción del cliente es un conjunto breve de preguntas que mide cómo vivió alguien una compra, una entrega o un servicio. Sirve para detectar qué funcionó y qué falló, y para decidir una mejora concreta. Antes de escribirla, define qué decisión tomarás con las respuestas.",
          "Si vendes piezas personalizadas por encargo, conviene separar dos momentos: una encuesta de entrega, para saber cómo llegó el pedido, y otra de recomendación, para saber si hablarían bien del negocio. Mezclarlas en un solo formulario confunde a quien responde. Y evita pedir datos que no vas a usar."
        ]
      },
      {
        "heading": "¿Qué métrica elegir: CSAT, NPS o CES?",
        "body": [
          "CSAT pregunta qué tan satisfecho quedó la persona con una interacción concreta, en una escala de 1 a 5. NPS pregunta qué tan probable es que te recomiende, de 0 a 10. CES mide el esfuerzo que le costó resolver algo. Elige según lo que quieras saber.",
          "Las referencias de la tabla vienen de la guía de un solo proveedor, así que úsalas como orientación y no como estándar del sector."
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
        "heading": "Ejemplo: cómo calcular CSAT, NPS y CES",
        "body": [
          "Para calcular el CSAT divide las respuestas 4 y 5 entre el total y multiplica por 100. Para el NPS resta el porcentaje de detractores al de promotores. Para el CES saca el promedio. Los números de la tabla son hipotéticos y solo muestran la operación.",
          "En el NPS, quien responde 9 o 10 es promotor y quien responde de 0 a 6 es detractor. Las respuestas 7 y 8 cuentan en el total, pero no son de promotores ni de detractores."
        ],
        "table": {
          "headers": ["Métrica", "Respuestas de ejemplo", "Operación", "Resultado"],
          "rows": [
            ["CSAT", "16 de 20 son 4 o 5", "16 ÷ 20 × 100", "80%"],
            ["NPS", "De 20: 10 promotores, 6 con 7 u 8 y 4 detractores", "50% menos 20%", "+30"],
            ["CES", "5, 4, 4, 3 y 5", "21 ÷ 5", "4.2"]
          ]
        }
      },
      {
        "heading": "¿Cuántas preguntas y de qué tipo conviene usar?",
        "body": [
          "No hay una longitud ideal que sirva para todos los negocios. Lo que sí ayuda es que cada pregunta tenga un propósito: una escala para medir, otra para comparar y una abierta para entender el porqué. Si una pregunta no cambia ninguna decisión, quítala. Usa la misma escala en preguntas parecidas."
        ]
      },
      {
        "heading": "¿Qué preguntas para encuesta de satisfacción puedes usar?",
        "body": [
          "Usa preguntas sencillas sobre la atención, el producto y el tiempo de espera, además de una escala de recomendación y un espacio abierto para que expliquen su respuesta. Ajusta cada pregunta a lo que ofreces y explica los extremos de las escalas antes de compartir el formulario con tus clientes.",
          "Si la encuesta es para la entrega de un pedido personalizado, puedes cambiar algunas de las siete preguntas de la tabla por estas: ¿La pieza se parece al diseño que aprobaste? ¿Llegó en el tiempo acordado? ¿El empaque llegó en buen estado? ¿Cómo fue el trato por WhatsApp?"
        ],
        "table": {
          "headers": ["Tema", "Pregunta"],
          "rows": [
            ["Atención", "¿Qué tan satisfecho quedaste con la atención, de 1 a 5?"],
            ["Producto o servicio", "¿Qué tan satisfecho quedaste con el producto o servicio, de 1 a 5?"],
            ["Tiempo de espera", "¿Qué tan satisfecho quedaste con el tiempo de espera, de 1 a 5?"],
            ["Claridad", "¿Fue clara la información?"],
            ["Necesidad", "¿Encontraste lo que necesitabas?"],
            ["Recomendación", "¿Qué tan probable es que nos recomiendes, de 0 a 10?"],
            ["Mejora", "¿Qué podríamos mejorar?"]
          ]
        }
      },
      {
        "heading": "Plantilla de encuesta de satisfacción del cliente por WhatsApp",
        "body": [
          "Una plantilla de encuesta de satisfacción del cliente por WhatsApp puede empezar con una invitación que aclare que responder es voluntario, seguir con una calificación de 1 a 5 y cerrar con una pregunta abierta. Envía una pregunta por mensaje y deja la recomendación de 0 a 10 para otro momento.",
          "Pedir que respondan solo con el número ayuda a que las calificaciones sean fáciles de comparar."
        ],
        "table": {
          "headers": ["Momento", "Mensaje que puedes adaptar"],
          "rows": [
            ["Invitación", "Hola, ¿nos ayudas con dos preguntas sobre tu pedido? Responder es voluntario."],
            ["Calificación", "Del 1 al 5, ¿qué tan satisfecho quedaste con tu pedido? 1 es muy insatisfecho y 5 es muy satisfecho. Responde solo con el número."],
            ["Comentario", "¿Qué podríamos mejorar?"],
            ["Recomendación, por separado", "Del 0 al 10, ¿qué tan probable es que nos recomiendes? Responde solo con el número."]
          ]
        }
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
          "Yume vende la [placa NFC para reseñas](/productos/placa-resena-google-nfc) y el [stand NFC para reseñas](/productos/stand-resena-google-nfc), no una herramienta de encuestas. El precio vigente aparece en cada ficha.",
          "Para dar el siguiente paso, revisa las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas), cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas) y cómo conseguir [reseñas con NFC y QR](/blog/como-conseguir-mas-resenas-de-google-nfc-qr). Si comparas costos, mira [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion)."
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
        "q": "¿La placa o el stand necesitan suscripción o app?",
        "a": "No. Se compran con un pago único, sin suscripción ni app."
      },
      {
        "q": "¿En qué se diferencian la placa y el stand?",
        "a": "La placa lleva adhesivo para fijarse y el stand se mantiene de pie, sin pegar. Los dos están disponibles en blanco o negro."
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
      "que-si-y-que-no-pedir-resenas-google-politicas",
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
    title: "Placas de reseñas de Google: pago único o suscripción",
    description: "Placas de reseñas de Google sin suscripción: compara el costo a 12 y 24 meses, el riesgo del enlace y qué texto usar. Placa Yume desde $140 MXN.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-12-07",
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
      { heading: "Qué revisar antes de comprar una placa de reseñas de Google", body: ["Revisa que el NFC y el QR abran el enlace directo para dejar una reseña y no solo el perfil del negocio. En placas genéricas, el comprador a veces programa las etiquetas y puede grabar el enlace equivocado. Prueba la pieza con tu celular antes de colocarla.", "La calidad y el soporte posventa varían mucho entre vendedores, así que pregunta quién programa la pieza y quién te atiende si algo falla. Si dudas del celular de tus clientes, revisa si la [placa NFC funciona en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).", "Piensa también dónde va a vivir. La guía sobre [dónde poner la placa](/blog/donde-poner-placa-resenas-google) te ayuda a elegir el lugar, y la de [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume) explica el uso diario."] },
      { heading: "Qué texto poner en la placa sin romper las reglas de Google", body: ["Usa un texto que invite a opinar sin ofrecer nada a cambio. Google no permite incentivos, como descuentos o regalos, por publicar reseñas, ni por cambiar o retirar las negativas. Sí permite pedir reseñas que reflejen una experiencia auténtica, siempre sin buscar influir en la valoración.", "Un texto sencillo como “¿Cómo te fue hoy? Escanea y cuéntanos tu experiencia” invita sin prometer premios ni pedir una calificación en particular.", "La misma política prohíbe presionar a los clientes mientras están en el local, y tampoco permite pedir al personal un número determinado de reseñas ni contenido específico, como mencionar a un empleado. Por eso conviene que la placa invite y el trato del equipo siga siendo cordial y sin insistencia. Para más detalle, consulta las [reglas para pedir reseñas](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."] },
      { heading: "¿Qué recibes con una placa o stand de Yume?", body: ["Yume produce la pieza sobre pedido, programa el NFC y genera el QR con tu enlace de reseñas antes del envío, así que no tienes que configurarlo. El QR ya va impreso como respaldo. Funciona sin app ni suscripción, y puedes pedir desde una sola pieza.", "Puedes ver la [placa de reseñas Google NFC](/productos/placa-resena-google-nfc) o el [stand de reseñas Google](/productos/stand-resena-google-nfc) con sus opciones.", "Para sacarle más provecho, aprende a [conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr), compara la [placa NFC con QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) y revisa cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas)."] },
      { heading: "¿Placa o stand? Cuál elegir para tu negocio", body: ["Elige la placa si quieres dejarla fija, porque incluye adhesivo. Elige el stand si prefieres una pieza que se coloca de pie, sin pegar, y que puedas cambiar de sitio. Ambos están disponibles en blanco o negro, así que decide según el lugar donde tus clientes la verán.", "Cada giro tiene sus propios momentos para pedir una opinión. Hay guías de [placas para restaurantes](/blog/placa-resenas-google-para-restaurantes), [placas para consultorios](/blog/placa-resenas-google-para-consultorios), [placas para salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias) y [placas para planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos).", "Si dudas entre formatos, revisa la comparación de [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir). Si quieres tu marca en la pieza, mira la [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo)."] },
    ],
    faq: [
      { q: "¿Puedo pedirla con mi logo?", a: "Sí. La placa con tu logo cuesta $155 MXN y el stand con tu logo $215 MXN, también con pago único." },
      { q: "¿Una placa garantiza más reseñas?", a: "No. Facilita el acceso al enlace, pero cada cliente decide si deja una reseña y qué escribe. El objeto por sí solo no la pide: ayuda que alguien del equipo la mencione." },
      { q: "¿Funciona con todos los celulares?", a: "El NFC lo leen casi todos los Android e iPhone recientes. Algunos iPhone antiguos y ciertos estuches pueden fallar; en ese caso, el cliente puede escanear el código QR." },
      { q: "¿Necesito un dashboard?", a: "No para usar la placa de Yume. La pieza no incluye dashboard; administras las reseñas en tu propio perfil de empresa de Google." },
      { q: "¿Cómo se paga si pido por WhatsApp?", a: "En pedidos por WhatsApp, la producción empieza con un anticipo del 50%. La compra en línea cobra el total." },
      { q: "¿Qué pasa si llega con un defecto de fábrica?", a: "Se hace cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú." },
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
    modifiedAt: "2026-12-07",
    intro: "Un perfil de empresa de Google ayuda a presentar tu negocio a personas que lo buscan. Esta guía reúne los pasos para configurarlo, verificarlo con un video si trabajas desde casa o por cita, y pedir reseñas a tus clientes de forma respetuosa, desde un restaurante o consultorio hasta un servicio para eventos en México.",
    sections: [
      { heading: "¿Qué es el perfil de empresa de Google y por qué importa?", body: ["El perfil de empresa de Google es la ficha con la que un negocio elegible puede presentar información en Google, incluido Maps y la búsqueda. Permite mostrar datos útiles y recibir opiniones de clientes, para que quienes te encuentran puedan conocer tu actividad y decidir cómo contactarte.", "También se conoce por su nombre anterior, Google My Business. Mantener la información correcta ayuda a que las personas sepan qué ofreces y cómo localizarte; no garantiza una posición en los resultados."] },
      { heading: "¿Cómo reclamar o dar de alta tu negocio?", body: ["Busca primero el nombre y la ubicación de tu negocio en Google Maps o en Google Business Profile. Si ya existe una ficha, solicita su administración; si no existe y tu negocio cumple los requisitos de Google, inicia el alta y proporciona los datos que se soliciten.", "Sigue el proceso de verificación indicado por Google para confirmar que puedes administrar el negocio. Las opciones disponibles varían según el perfil y pueden cambiar; revisa las indicaciones que aparezcan en tu caso. Evita crear una ficha duplicada y mantén el acceso a la cuenta que uses para gestionarla."] },
      { heading: "¿Cómo verificar tu perfil de Google con un video?", body: ["Google puede pedir un video de verificación grabado en vivo desde el móvil, sin editar, continuo y de al menos 30 segundos. Se graba y se sube a través del perfil, no se admiten videos pregrabados y debe ayudar a confirmar que realmente gestionas el negocio.", "Si tu negocio atiende desde casa y llevas el servicio al cliente, muestra señales de la calle, tus herramientas o productos y una prueba de gestión, sin enseñar datos sensibles ni rostros de otras personas. Conviene hacer ese recorrido de una sola vez.", "Según Google, una prueba de gestión puede ser un servicio en curso, un activo con marca o un documento a nombre del negocio, como un recibo de servicio. Si tu negocio no recibe clientes en su domicilio, Google indica no agregar esa dirección al perfil.", "Si rechazan el video, el perfil muestra los motivos y puedes grabar otro que incluya todo lo del primero más lo que faltaba."] },
      { heading: "¿Cómo configurar tu perfil de Google para que te encuentren?", body: ["Elige una categoría que describa tu actividad principal y completa el horario, teléfono, fotos y descripción con información fiel y vigente. Revisa los datos como lo haría un cliente: debe poder entender qué haces, cuándo atiendes y cómo comunicarse contigo sin encontrar información contradictoria.", "Actualiza horarios especiales cuando corresponda y usa fotos representativas del local, los servicios o el trabajo realizado. Un proveedor de eventos puede describir su servicio con claridad; un consultorio puede revisar que su teléfono y horario de atención sean correctos."], table: { headers: ["Dato del perfil", "Qué revisar"], rows: [["Categoría", "Que describa tu actividad principal"], ["Horario", "Que esté vigente, con los horarios especiales al día"], ["Teléfono", "Que sea correcto y esté vigente"], ["Fotos", "Representativas del local, los servicios o el trabajo realizado"], ["Descripción", "Fiel a lo que ofreces, sin información contradictoria"]] } },
      { heading: "¿Cómo pedir reseñas sin romper las reglas de Google?", body: ["Pide una opinión honesta a tus clientes reales y comparte el enlace directo sin presionar ni sugerir una calificación. No ofrezcas descuentos ni productos gratis a cambio de una reseña: según la ayuda de Google Business Profile, ofrecer algo así está estrictamente prohibido y cuenta como interacción falsa.", "Las reseñas deben reflejar una experiencia auténtica. Pide a todos tus clientes reales, no solo a quienes crees que estarán contentos, y acepta lo que escriban. No publiques ni encargues reseñas falsas.", "Si quieres un resumen de lo permitido y lo prohibido, lee nuestra guía sobre las [políticas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas)."] },
      { heading: "¿Cómo generar el enlace o el QR de reseñas?", body: ["El enlace y el código QR de reseñas se generan desde el perfil de empresa en un navegador de escritorio; no se pueden generar desde el móvil. Abre el perfil, elige «Leer reseñas», luego «Consigue más reseñas», y copia el enlace o descarga el QR con clic derecho y «Guardar imagen como…».", "Después de copiar el enlace, ábrelo desde tu teléfono para comprobar que lleva a tu ficha. Si descargas el QR, guarda la imagen para imprimirla en una tarjeta o usarla en un mensaje."] },
      { heading: "¿Cuándo y cómo pedir la reseña después de una entrega?", body: ["Google permite compartir la solicitud por correo, WhatsApp o Facebook, y sugiere poner el enlace o QR en recibos, correos de agradecimiento, al final de un chat o como código impreso en la tienda. Elige el canal que ya usas con tu cliente.", "Si das un servicio para eventos, un mensaje de WhatsApp tras la entrega o una tarjeta con QR dentro del empaque son dos formas naturales de hacerlo. Por ejemplo: «Gracias por confiar en nosotros para tu evento. Si quieres contarnos cómo te fue, aquí tienes el enlace para una reseña honesta».", "La persona puede responder después o no hacerlo. Pedir con amabilidad y sin condiciones es lo que mantiene la reseña auténtica."] },
      { heading: "¿Cómo facilitar la reseña con un enlace, QR o placa NFC?", body: ["Comparte el enlace directo de reseñas de tu ficha por mensaje o usa un código QR para que el cliente lo escanee. También puedes colocar una placa con NFC y QR en recepción, caja o una mesa: el cliente elige cómo abrir el enlace desde su teléfono.", `Primeras 100 piezas: la [placa de reseñas NFC](/productos/placa-resena-google-nfc) de Yume cuesta $${getProduct("placa-resena-google-nfc")!.price} MXN e incluye adhesivo, y el [stand de reseñas NFC](/productos/stand-resena-google-nfc) cuesta $${getProduct("stand-resena-google-nfc")!.price} MXN y se coloca de pie. Ambos tienen NFC y QR. Un QR impreso o una placa solo reduce pasos: no sustituye pedir la reseña.`, "Si dudas entre formatos, lee la comparación de [placa NFC contra QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) o revisa el [pago único contra suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion). También puedes consultar la [compatibilidad con iPhone y Android](/blog/placa-nfc-funciona-iphone-android), ver [dónde poner la placa](/blog/donde-poner-placa-resenas-google) y, al recibirla, [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume).", "Y si buscas ideas para [conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr), empieza por una invitación amable y constante, sin prometer resultados. Para elegir un formato, escríbenos por WhatsApp."] },
      { heading: "¿Cuándo y cómo responder reseñas?", body: ["Revisa las reseñas con regularidad y responde tanto las positivas como las negativas, procurando hacerlo pronto. Agradece la opinión con un mensaje breve y profesional; si hubo un problema, escucha, discúlpate cuando corresponda y ofrece un canal adecuado para darle seguimiento sin discutir en público.", "No compartas datos privados de la persona ni detalles de su atención, especialmente en un consultorio. Una respuesta respetuosa también ayuda a quienes leen la ficha a entender cómo atiendes los comentarios.", "Si una reseña infringe las políticas de Google, puedes denunciarla desde tu ficha eligiendo el motivo. Una reseña negativa honesta no se denuncia: se responde."] },
      { heading: "¿Qué guía de reseñas seguir según tu tipo de negocio?", body: ["Si quieres aterrizar estos pasos en tu negocio, Yume tiene guías separadas sobre la placa de reseñas para restaurantes, para consultorios, para salones, estéticas y barberías, y para planners y eventos. Abre la que corresponda a tu actividad y úsala como complemento de lo que ya configuraste en tu perfil de Google.", "Entra a la guía para [restaurantes](/blog/placa-resenas-google-para-restaurantes), [consultorios](/blog/placa-resenas-google-para-consultorios), [salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias) o [planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos). También puedes ver cómo hacer una [encuesta de satisfacción](/blog/como-hacer-una-encuesta-de-satisfaccion-del-cliente)."] },
    ],
    faq: [
      { q: "¿El perfil de empresa de Google es gratis?", a: "Google permite crear y administrar un perfil de empresa sin costo para negocios elegibles." },
      { q: "¿Cuánto tarda la revisión del video de verificación?", a: "Según Google, la revisión puede tardar hasta 5 días hábiles." },
      { q: "¿Puedo verificar un negocio que solo vende en línea?", a: "Según Google, los negocios solo en línea, sin servicio presencial, no son elegibles para la verificación." },
      { q: "¿Puedo pagar para quitar una reseña negativa?", a: "No. Google prohíbe pagar por publicar, cambiar o quitar reseñas, también las negativas." },
      { q: "¿La placa de reseñas de Yume necesita app o mensualidad?", a: "No. Es un pago único, sin suscripción ni app." },
      { q: "¿La placa llega lista para usarse?", a: "Sí. Se entrega programada con el enlace de reseñas de tu negocio y con el código QR de respaldo impreso." },
      { q: "¿Puedo pedir una sola placa o stand?", a: "Sí. Se venden desde 1 pieza, en blanco o negro." },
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
    metaTitle: "Recuerdos baby shower personalizados: ideas",
    description: "Recuerdos baby shower personalizados: dulceros, stickers y tatuajes temporales para tus invitados, cómo combinarlos, cuántos pedir y cuándo.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-12-10",
    intro: "Si buscas recuerdos de baby shower personalizados además de dulces, tienes tres opciones que Yume produce con el diseño de tu fiesta: dulcero, sticker y tatuaje temporal. Aquí las comparas, ves cuál conviene según el invitado, cuántos pedir con un ejemplo de cálculo y con qué tiempo hacerlo, tanto si organizas tú como si trabajas con una planner.",
    sections: [
      {
        heading: "Recuerdos baby shower personalizados: qué elegir",
        body: [
          "Para un baby shower, elige un recuerdo pequeño, igual para cada invitado y con el diseño de tu fiesta. Yume produce tres opciones personalizadas: dulcero, sticker de vinil y tatuaje temporal. Todas pueden compartir nombre, paleta e ilustración, así que combinan con la invitación y la decoración desde el primer momento.",
          "Un [dulcero personalizado](/productos/dulceros-personalizados) tiene asa y su diseño puede ir más allá del nombre del bebé, con la temática de tu fiesta. Para decidir el relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Qué regalar a los invitados de un baby shower además de dulces",
        body: [
          "Además de dulces, puedes regalar un sticker con el diseño de la fiesta o un tatuaje temporal con el nombre del bebé, solos o dentro de un dulcero. Las tres piezas se diseñan con la misma paleta, así que se ven como una sola propuesta y no como regalos sueltos de distintos lugares.",
          "Un [sticker de vinil](/productos/stickers-vinil-impermeable) se hace con tu diseño, personaje o foto, y un [tatuaje temporal personalizado](/productos/tatuajes-temporales-personalizados) puede llevar el tema de la fiesta.",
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
          "La mesa se disfruta durante la fiesta y el dulcero acompaña a cada invitado de regreso. Para ver la mesa en otros eventos, consulta [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda).",
        ],
      },
      {
        heading: "Recuerdos para baby shower de niña, de niño o neutros",
        body: [
          "Para niña, para niño o con paleta neutra, la regla es la misma: usa los colores de la fiesta y repite el diseño en cada pieza. El nombre del bebé o de la mamá va visible. Así dulcero, sticker y tatuaje se ven como parte de la misma celebración.",
          "Para niña puedes usar rosa o crema; para niño, azul o verde; y para una propuesta neutral, beige, blanco o verde suave. Elige una temática propia y deja espacio para el nombre.",
        ],
      },
      {
        heading: "Qué recuerdo conviene según el tipo de invitado",
        body: [
          "Para adultos y abuelas funciona un dulcero con un sticker del mismo diseño, porque combina algo que se come con algo que se queda. Para niños invitados, el dulcero con un tatuaje temporal suma algo para jugar. Si hay de todo, repite el mismo diseño en todas las piezas.",
          "Para más ideas, revisa [tatuajes temporales para fiestas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas) y [cuánto duran los tatuajes temporales](/blog/cuanto-duran-los-tatuajes-temporales-y-como-quitarlos).",
        ],
      },
      {
        heading: "Cómo personalizar un recuerdo de baby shower",
        body: [
          "Personalizar bien es más que escribir un nombre. Define qué nombre va, el del bebé o el de la mamá, la paleta del evento y una ilustración sencilla. Antes de producir recibes una prueba digital para revisar el diseño, y nada se produce hasta que la apruebas.",
          "Si ya tienes la invitación o fotos de la decoración, mándalas por WhatsApp y adaptamos el diseño a esos colores. Puedes repetir la ilustración del dulcero en tus [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "Stickers para baby shower: tamaños, corte y acabado",
        body: [
          "Los stickers de vinil para tu baby shower se piden en tres tamaños: chico de hasta 4 cm, mediano hasta 5.5 cm o grande hasta 7 cm. También eliges el corte, troquelado o semitroquelado, y el acabado: mate, brillante u holográfico.",
          "El precio cambia según el tamaño y el acabado holográfico tiene un costo extra por pieza. Se venden por cantidad de piezas, con un mínimo de 40. Para decidir el corte, compara [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Cuántos dulceros pedir para un baby shower y cuánto cuestan",
        body: [
          "Pide un dulcero por invitado confirmado, así cada persona se lleva uno. El pedido mínimo es de 10 dulceros y puedes pedir la cantidad exacta a partir de ahí. Con la lista de confirmados cerrada, la cuenta es directa, y arriba de 100 piezas es precio mayoreo, que se cotiza por WhatsApp.",
          "Primeras 100 piezas: la tabla muestra el total de dulceros según tu número de invitados confirmados.",
          `En tamaño chico, 40 stickers de vinil cuestan $${priceOf("stickers-vinil-impermeable", 40)} MXN y 60 cuestan $${priceOf("stickers-vinil-impermeable", 60)} MXN.`,
          "Para planear otras cantidades, consulta [cuántos souvenirs pedir](/blog/cuantos-souvenirs-pedir-por-evento) y [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
        ],
        table: {
          headers: ["Invitados confirmados", "Total en dulceros (primeras 100 piezas)"],
          rows: [
            ["10", `$${priceOf("dulceros-personalizados", 10)} MXN`],
            ["20", `$${priceOf("dulceros-personalizados", 20)} MXN`],
            ["40", `$${priceOf("dulceros-personalizados", 40)} MXN`],
            ["60", `$${priceOf("dulceros-personalizados", 60)} MXN`],
          ],
        },
      },
      {
        heading: "Cuándo pedir los recuerdos de baby shower",
        body: [
          "Pide tus recuerdos en cuanto tengas la fecha del baby shower. El tiempo total suma tres momentos: la aprobación de tu prueba digital, la producción y la entrega, ya sea por envío nacional o recolección en Guadalajara. La producción empieza a contarse desde que apruebas el diseño.",
          `En dulceros, la producción toma ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles de envío nacional o ${PICKUP_EXTRA_DAYS} día hábil para recoger en Guadalajara. ${EVENT_LEAD.es}`,
          "Para stickers y tatuajes temporales, comparte la fecha del baby shower y la cantidad por WhatsApp y confirmamos la planificación antes de pedir.",
        ],
      },
      {
        heading: "Cómo se paga el pedido y qué pasa con un defecto de fábrica",
        body: [
          "Si pides por WhatsApp, la producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total. Ante un defecto de fábrica aplica solo cambio, sin reembolso: avisa dentro de las 48 horas posteriores a la entrega, con fotos o video del artículo.",
          "Para el cambio, envías el artículo de regreso y el costo de ese envío corre por tu cuenta. Puedes consultar la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "Baby shower con planner: tiempos y trato directo",
        body: [
          "Si organizas el baby shower con una planner, o eres planner, el flujo es simple: compartes fecha, cantidad, nombre y paleta por WhatsApp, recibes una prueba digital y apruebas antes de producir. Así los tiempos quedan claros desde el inicio y el recuerdo combina con el resto del evento.",
          "Si el evento es en la zona metropolitana de Guadalajara, puedes recoger en una sucursal. Para pedidos en la ciudad, revisa [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara). Si eres planner, mira la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) y cómo funciona la [prueba digital para eventos](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "tatuajes-temporales-personalizados"],
    relatedBlogSlugs: ["dulceros-para-eventos-sociales-boda-xv-baby-shower", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "tatuajes-temporales-para-boda-eventos-y-fiestas", "guia-planners-proveedor-detalles-personalizados", "cuantos-souvenirs-pedir-por-evento"],
    faq: [
      {
        q: "¿Puedo combinar un dulcero con un sticker?",
        a: "Sí. Puedes repetir el mismo diseño en ambos. El dulcero se pide desde 10 piezas y el sticker de vinil desde 40.",
      },
      {
        q: "¿Puedo hacer los stickers del baby shower con una foto o un personaje?",
        a: "Sí. Envíanos tu imagen, personaje o diseño y te mandamos una prueba digital antes de imprimir.",
      },
      {
        q: "¿El laminado de los stickers de vinil se cobra aparte?",
        a: "No. Todos los stickers de vinil llevan laminado BOPP incluido, sin costo extra.",
      },
      {
        q: "¿Puedo pedir un sticker de más de 7 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te lo cotizamos aparte.",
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
    modifiedAt: "2026-12-03",
    intro:
      "Si tienes un consultorio en Guadalajara, Zapopan o cualquier ciudad de Jalisco, el recetario que usas todos los días también es parte de la imagen de tu consultorio. Uno genérico, comprado en una papelería cualquiera, no comunica lo mismo que uno con tu membrete, tu cédula profesional y el diseño de tu consultorio. Esta guía cubre lo que necesitas saber antes de pedir un [recetario médico personalizado](/productos/recetario-medico-personalizado).",
    sections: [
      {
        heading: "Qué datos lleva tu membrete",
        body: [
          "Tu membrete debe incluir tu nombre completo, especialidad, número de cédula profesional (y de especialidad, si aplica) y los datos de contacto del consultorio: dirección, teléfono y, si quieres, horario. Son datos fijos que se imprimen en el recetario para que no los escribas a mano en cada receta.",
          "Si compartes consultorio con otros especialistas o trabajas en más de una dirección, puedes usar un membrete distinto por ubicación en vez de intentar meter toda la información en uno solo: se ve más limpio y evita confusiones para el paciente.",
          "Antes de cotizar, junta tus datos tal como aparecen en tus documentos oficiales: copia el número de cédula sin reescribirlo de memoria y confirma que el teléfono y la dirección sean los que quieres que use el paciente. Si ya tienes un logo, mándalo; si no, puedes pedir la opción con diseño y lo armamos contigo.",
          "Para saber qué datos se llenan después, ya con cada paciente, y cuáles conviene dejar preimpresos, revisa la guía sobre los [datos de la receta médica en México](/blog/datos-obligatorios-receta-medica-mexico).",
        ],
      },
      {
        heading: "Tamaño y papel del recetario médico",
        body: [
          "El recetario médico personalizado de Yume es tamaño Media Carta (14 × 21.5 cm), tiene 100 hojas y se imprime en papel Bond de 90 gr color blanco. Ese es el formato que producimos, tanto si mandas tu diseño ya listo como si pides que armemos el membrete contigo.",
          "Si tu consultorio maneja recetas para trámites específicos (por ejemplo, con folio o código de barras para alguna institución), coméntalo al cotizar: es información que hay que confirmar antes de mandar a imprimir, no algo que se pueda improvisar después.",
        ],
      },
      {
        heading: "Recetarios médicos personalizados: precio por opción",
        body: [
          `Un recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} si ya tienes tu diseño listo y $${recetarioPrice("con-diseno")} si lo diseñamos contigo. Los precios son en pesos mexicanos y por recetario completo. En ambos casos recibes una prueba digital del membrete y solo producimos cuando la apruebas.`,
          "La diferencia entre las dos opciones es el trabajo de diseño: la opción sin diseño es para cuando ya tienes un archivo editable con tu membrete, y la opción con diseño incluye que armemos el membrete contigo a partir de tus datos profesionales, con los ajustes que necesites antes de imprimir.",
          "Si necesitas más de un recetario, por ejemplo uno por consultorio, escríbenos por WhatsApp y lo cotizamos juntos.",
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
        heading: "Cómo pedir recetarios médicos personalizados en Guadalajara",
        body: [
          "Para pedirlo, cotizas por WhatsApp o en la tienda en línea, mandas tus datos o tu logo, revisas la prueba digital y, cuando la apruebas, se manda a producción. El proceso es igual en Guadalajara que en cualquier ciudad de México, porque el diseño se aprueba a distancia.",
          "Cuando te llegue la prueba digital, revisa con calma cuatro cosas: que tu nombre esté bien escrito, que el número de cédula coincida con tu documento, que el teléfono marque al consultorio correcto y que la dirección esté completa. Si algo no cuadra, pide el ajuste en ese momento, antes de que se imprima.",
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
        heading: "Pago del pedido y defectos de fábrica",
        body: [
          "Si pides por WhatsApp, la producción empieza con un anticipo del 50%; si compras en línea, se cobra el total. Ante un defecto de fábrica hacemos cambio, sin reembolso, y debes avisar dentro de las 48 horas posteriores a la entrega, con fotos o video del problema.",
          "Para el cambio, envías el artículo de regreso y el costo de ese envío corre por tu cuenta. Antes de pagar puedes consultar la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "Errores comunes al pedir tu primer recetario",
        body: [
          "Hay tres errores que conviene evitar: aprobar la prueba sin revisar la cédula contra tu documento, imprimir datos que cambian seguido y meter demasiada información en un espacio pequeño. Una revisión tranquila de la prueba digital, antes de mandar a producción, es el momento para detectarlos y pedir ajustes.",
          "Si tu teléfono, tu horario o tu dirección cambian seguido, piensa dos veces antes de imprimirlos en las 100 hojas. Un dato estable, como el correo del consultorio, dura más que uno que vas a tener que corregir en unos meses.",
          "También conviene no saturar el membrete: pocos datos y bien legibles se leen mejor que muchos en letra pequeña, y dejan espacio para escribir a mano. Si trabajas bajo un colegio o una institución con requisitos propios, confírmalos con ellos antes de imprimir.",
        ],
      },
      {
        heading: "Un recetario y una tarjeta con el mismo diseño",
        body: [
          "Sí puedes cotizar un recetario y una tarjeta de presentación con el mismo membrete: misma tipografía, mismos colores y mismos datos. Así no coordinas dos diseños distintos, tu consultorio se ve más consistente y el paciente reconoce tu imagen desde la receta hasta la tarjeta que se lleva de la consulta.",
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
    metaTitle: "Stickers personalizados en Guadalajara",
    description:
      "Stickers personalizados en Guadalajara para bodas, eventos y marcas pequeñas: cómo elegir, de qué depende el precio y cómo pedir con prueba digital.",
    category: "Guías",
    publishedAt: "2026-08-28",
    modifiedAt: "2026-12-10",
    intro:
      "Si buscas stickers personalizados en Guadalajara, aquí encuentras qué opción elegir para una boda, un evento, un regalo o una marca pequeña, de qué depende el precio, qué tamaños y acabados hay, cómo recibir tu pedido y cómo pedirlo paso a paso.",
    sections: [
      {
        heading: "Stickers personalizados en Guadalajara: dónde pedirlos",
        body: [
          "En Guadalajara puedes pedir stickers personalizados a un estudio con trato directo, a una imprenta industrial o en una plataforma en línea. Yume es un estudio que produce sobre pedido en Guadalajara, atiende por WhatsApp y te envía una prueba digital para que revises tu diseño antes de imprimir cualquier pieza.",
          "Trabajamos sobre todo piezas para un evento concreto o una marca pequeña. Si buscas opciones por cercanía, revisa la guía de [stickers cerca de ti en Guadalajara](/blog/etiquetas-stickers-personalizados-cerca-de-mi-guadalajara).",
        ],
      },
      {
        heading: "Etiqueta o sticker para bodas y eventos: cuál elegir",
        body: [
          "La diferencia está en el diseño que quieres imprimir. Las etiquetas con logo piden mínimo 50 piezas y van bien con tu logo o un diseño propio. Los stickers de vinil piden mínimo 40 piezas y sirven para cualquier diseño, personaje o foto. En ambos eliges corte y acabado.",
          "Con las [etiquetas personalizadas con logo](/productos/stickers-logo-personalizado) y los [stickers de vinil](/productos/stickers-vinil-impermeable) puedes cubrir una boda, un bautizo, un baby shower o un cumpleaños. Cuéntanos la ocasión y los colores por WhatsApp y te decimos cuál opción encaja mejor. Si trabajas como planner, puedes pedir por evento.",
          "Para ver ideas por ocasión, revisa los [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Stickers personalizados con foto, mascota o personaje",
        body: [
          "Puedes convertir en sticker la foto de tu perro o gato, un personaje o un diseño propio. Para eso están los Stickers de Vinil Personalizados: nos envías la imagen o una referencia y te mandamos una prueba digital antes de imprimir, así revisas cómo queda tu idea.",
          "La foto de tu mascota se convierte en un sticker troquelado con su silueta. Hay más ideas en la guía de [stickers de mascotas](/blog/stickers-personalizados-para-mascotas), y puedes ver ejemplos de trabajos anteriores en [nuestra galería](/galeria).",
        ],
      },
      {
        heading: "Para qué sirven las etiquetas personalizadas",
        body: [
          "Los usos más comunes son sellar bolsas o cajas de empaque, pegarlas en productos como velas, jabones o frascos, cerrar sobres de envíos o regalarlas sueltas como detalle en un pedido. También sirven como detalle para los invitados de un evento, con tu logo o un diseño propio.",
          "Si vendes en bazares o mercados de Guadalajara, mira las ideas de [etiquetas para bazares](/blog/etiquetas-personalizadas-bazares-emprendedores-guadalajara). Para productos hechos a mano está la guía de [etiquetas para velas y jabones](/blog/etiquetas-personalizadas-velas-jabones-productos-artesanales), y para tus envíos, la de [stickers para empaques](/blog/stickers-para-empaques-de-negocio).",
        ],
      },
      {
        heading: "De qué depende el precio de los stickers personalizados",
        body: [
          "El precio depende de la opción que elijas, del tamaño, de la cantidad de piezas y del acabado. Mate y brillante cuestan igual, mientras que el holográfico tiene un costo extra por pieza. Vendemos por pieza, no por hoja, y la tabla muestra el total según la cantidad.",
          `En tamaño chico, 100 etiquetas con tu logo cuestan $${priceOf("stickers-logo-personalizado", 100)} y 100 stickers de vinil cuestan $${priceOf("stickers-vinil-impermeable", 100)}. Para más contexto, lee [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).`,
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Tamaños, cortes y acabados que puedes elegir",
        body: [
          "Eliges entre tres tamaños: chico (hasta 4 cm), mediano (hasta 5.5 cm) y grande (hasta 7 cm). El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Si necesitas una medida mayor o algo específico, lo cotizamos por WhatsApp.",
          "Si dudas entre los dos cortes, lee la comparación de [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Qué cantidad pedir",
        body: [
          "Pide la cantidad exacta que necesitas: puedes elegir una de las cantidades sugeridas en la página del producto o escribir la tuya, siempre desde el mínimo de cada opción. Así ajustas el pedido al tamaño real de tu boda, tu fiesta o tu emprendimiento sin completar planillas.",
          "Cuéntanos la forma que prefieres al cotizar. Si dudas entre formatos, revisa la guía de [rollo, hoja o por pieza](/blog/impresion-de-etiquetas-rollo-hoja-o-por-pieza).",
        ],
      },
      {
        heading: "Recoger en Guadalajara o recibir a domicilio",
        body: [
          `Puedes recoger tu pedido en una de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca de la zona metropolitana por $${CASABLANCA_PRICE}, o recibirlo a domicilio en todo México por $${NATIONAL_SHIPPING_PRICE}. Desde $${FREE_SHIPPING_THRESHOLD} de compra, ambas opciones son gratis. Eliges la sucursal al momento de pagar.`,
          `Las sucursales de recolección son: ${casablancaBranchNames}.`,
          `Desde que apruebas la prueba digital, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
          "Si tu evento tiene fecha, revisa [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados) antes de pedir.",
        ],
      },
      {
        heading: "Qué datos mandar para cotizar tu pedido",
        body: [
          "Para cotizar, mándanos por WhatsApp tu logo o diseño, la cantidad de piezas, el uso que le darás y la fecha de tu evento. Con esos datos te decimos qué opción conviene y preparamos la prueba digital. Si todavía no tienes un logo, dínoslo al cotizar y vemos tu caso.",
          "Si tu archivo necesita ajustes, te avisamos al preparar la prueba, antes de producir. Encuentra cómo escribirnos en la [página de contacto](/contacto).",
        ],
      },
      {
        heading: "Cómo pedir stickers personalizados paso a paso",
        body: [
          "Pedir stickers personalizados toma cinco pasos: eliges la opción, defines cantidad, corte y acabado, mandas tu diseño, apruebas la prueba digital y recibes tu pedido. Puedes comprar en la tienda en línea o cotizar primero por WhatsApp si tienes dudas. Nada se produce hasta que apruebas la prueba.",
          "Paso 1: elige entre etiquetas con logo o stickers de vinil. Paso 2: escribe la cantidad y elige tamaño, corte y acabado. Paso 3: sube tu diseño o mándalo por WhatsApp. Paso 4: revisa la prueba digital y apruébala. Paso 5: recoge en una sucursal Casa Blanca o recíbelo en casa.",
          "Si no sabes qué material te conviene, lee la comparación de [stickers de vinil y de papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Hacen pedidos industriales o en serie?",
        a: "No es nuestro enfoque, pero escríbenos por WhatsApp y vemos tu caso.",
      },
      {
        q: "¿Cuándo recibo la prueba digital?",
        a: "Normalmente llega en un máximo de 24 horas después del pago.",
      },
      {
        q: "¿Cuántas rondas de ajustes incluye la prueba digital?",
        a: "La prueba digital incluye hasta 2 rondas de ajustes.",
      },
      {
        q: "¿Tienen tienda física en Guadalajara?",
        a: "No, no tenemos tienda física. Tu pedido se entrega por recolección en paquetería o por envío a domicilio.",
      },
      {
        q: "¿Las etiquetas son resistentes al agua?",
        a: "Sí, todas nuestras etiquetas y stickers son resistentes al agua. Los stickers de vinil además resisten el sol y los rayones.",
      },
      {
        q: "¿Qué es el laminado BOPP y se cobra aparte?",
        a: "Es una película de alta calidad que llevan todos nuestros stickers. Va incluida sin costo extra.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Tu comprobante es el correo de confirmación del pedido. Si tu empresa necesita factura, escríbenos por WhatsApp antes de pagar.",
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "stickers-para-empaques-de-negocio", "impresion-de-etiquetas-rollo-hoja-o-por-pieza", "dulceros-personalizados-guadalajara", "etiquetas-stickers-personalizados-cerca-de-mi-guadalajara", "cuanto-cuesta-imprimir-stickers", "stickers-para-bodas-eventos-y-fiestas", "troquelado-vs-semitroquelado-stickers", "cuanto-tarda-un-pedido-de-stickers-personalizados", "stickers-personalizados-para-mascotas", "etiquetas-personalizadas-velas-jabones-productos-artesanales"],
  },
  {
    slug: "papeleria-personalizada-para-negocios-jalisco",
    title: "Papelería personalizada para negocios en Jalisco: guía",
    metaTitle: "Papelería personalizada para negocios en Jalisco",
    description:
      "Papelería personalizada para negocios en Jalisco: recetarios, etiquetas y stickers con tu marca, precios reales, prueba digital y envío a todo México.",
    category: "Negocio local",
    publishedAt: "2026-08-28",
    modifiedAt: "2026-12-10",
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
          "En Yume puedes pedir recetarios médicos, etiquetas con tu logo y stickers de vinil, todos con precio publicado en la tienda. Todos nuestros stickers llevan laminado BOPP de alta calidad. Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; otros tamaños, invitaciones y menús se cotizan por WhatsApp. Cada pedido pasa por una prueba digital antes de imprimirse.",
          "Para consultorios en Guadalajara, Zapopan o cualquier ciudad de Jalisco, el [recetario médico personalizado](/productos/recetario-medico-personalizado) se pide sin diseño, si ya traes el tuyo, o con diseño, si lo armamos contigo. Hay una guía completa de [recetarios médicos en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara) con los datos que lleva el membrete.",
          "Las [Etiquetas con tu Logo](/productos/stickers-logo-personalizado) y los [stickers de vinil](/productos/stickers-vinil-impermeable) sirven para cerrar empaques, identificar productos o dar un detalle de marca a tus clientes. Se venden por cantidad de piezas, no por hoja. Si vendes productos, también tenemos una guía de [stickers para negocios en Guadalajara](/blog/stickers-personalizados-para-negocios-guadalajara).",
        ],
      },
      {
        heading: "Stickers de vinil: tamaño, corte y acabado a elegir",
        body: [
          "En los Stickers de Vinil Personalizados eliges tamaño, tipo de corte y acabado al pedir. Los tamaños son chico (hasta 4 cm), mediano (hasta 5.5 cm) y grande (hasta 7 cm). El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Todos llevan laminado BOPP.",
          "Son de vinil premium y el precio por pieza depende del tamaño; el acabado holográfico tiene un costo extra por pieza. Si dudas entre los dos cortes, revisa la guía de [troquelado vs. semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Si necesitas una medida mayor a 7 cm o algo más específico, se cotiza por WhatsApp.",
        ],
      },
      {
        heading: "Cuánto cuesta la papelería personalizada",
        body: [
          `100 Etiquetas con tu Logo (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} MXN. El recetario médico de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo. El mínimo es de 50 piezas en las etiquetas y de 40 en los stickers de vinil.`,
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
        heading: "Cómo se paga un pedido y qué pasa si hay un defecto",
        body: [
          "Si compras en la tienda en línea, pagas el total del pedido al comprar. Si lo pides por WhatsApp, la producción empieza con un anticipo del 50%. Ante un defecto de fábrica hacemos únicamente cambio, sin reembolso, siempre que avises dentro de las 48 horas posteriores a la entrega.",
          "El aviso va con fotos o video, y el artículo se envía de regreso con el costo de ese envío por tu cuenta. Puedes revisar la [política de devoluciones](/politica-de-devoluciones) y las [preguntas frecuentes](/preguntas-frecuentes) antes de pedir.",
        ],
      },
      {
        heading: "Placa y stand NFC de reseñas para tu mostrador",
        body: [
          "Además de impresos, tu negocio puede sumar una placa o un stand NFC con código QR para pedir reseñas en Google. Se entregan ya programados con tu enlace de reseñas, en blanco o negro, desde una pieza, con pago único y sin suscripción ni aplicación.",
          "La [placa NFC de reseñas](/productos/placa-resena-google-nfc) lleva adhesivo y el [stand NFC para reseñas](/productos/stand-resena-google-nfc) se sostiene de pie, sin pegar. Ambos pueden llevar tu logo y traen el QR de respaldo impreso. Facilitan el paso para dejar una reseña, pero no garantizan que recibas más. Aquí explicamos [cómo usar la placa](/blog/como-usar-placa-resenas-google-yume).",
        ],
      },
      {
        heading: "Papelería para los eventos de tu negocio",
        body: [
          "Si tu negocio organiza una posada, un aniversario o un lanzamiento, puedes sumar piezas con el mismo diseño: stickers, invitaciones, menús o tatuajes temporales. Las invitaciones y los menús se cotizan por WhatsApp. Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; el precio por pieza baja desde las piezas 200, 1,000, 1,500 y 3,000. Otros tamaños se cotizan por WhatsApp.",
          "También puedes sumar [dulceros personalizados](/productos/dulceros-personalizados) tipo lunch box, con asa, con nombre y temática o el logo de tu empresa. Llegan armados y vacíos, con pedido mínimo de 10 piezas. Hay más ideas en la guía de [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales).",
          "La misma lógica de consistencia aplica a un evento: cuando la invitación, el menú y el detalle que se llevan los invitados comparten diseño, todo se ve planeado. Para ideas de cada pieza, revisa nuestras guías de [invitaciones personalizadas para eventos](/blog/como-pedir-invitaciones-personalizadas-para-eventos), [menú de boda personalizado](/blog/menu-de-boda-personalizado) y [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
          "Si es una posada o un aniversario de tu empresa, tenemos guías de [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados) y de [detalles para aniversario de empresa](/blog/aniversario-empresa-detalles-personalizados).",
          "Si eres planner o coordinas eventos para otras personas, cuéntanos por WhatsApp la cantidad por evento y la fecha: así te decimos cómo armar la prueba digital con tiempo suficiente. Aquí tienes una [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
      },
      {
        heading: "Por dónde empezar",
        body: [
          "Empieza por la pieza que más usas: el recetario si tienes consultorio, las etiquetas con tu logo si vendes un producto. Manda tus datos o tu logo por WhatsApp o desde la tienda, revisa la prueba digital y apruébala. No se imprime nada antes de tu aprobación.",
          "Puedes ver el [catálogo de productos](/productos) completo o ir a la [página de contacto](/contacto). Si quieres el paso a paso, lee cómo [pedir papelería personalizada en línea](/blog/como-pedir-papeleria-personalizada-en-linea).",
          "Si todavía no tienes un logo terminado, dínoslo al cotizar: se puede trabajar en conjunto antes de llegar a la prueba digital, no es necesario llegar con todo resuelto.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué papelería personalizada puedo pedir para mi negocio en Jalisco?",
        a: "Recetarios médicos, etiquetas con tu logo y stickers de vinil, con precio publicado en la tienda. Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; otros tamaños, invitaciones y menús se cotizan por WhatsApp.",
      },
      {
        q: "¿Cuánto cuestan las etiquetas con mi logo?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} MXN.`,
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
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí, son de vinil premium resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Hacen números de mesa para eventos?",
        a: "Sí hacemos números de mesa. Escríbenos por WhatsApp con la fecha y la cantidad que necesitas.",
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
    relatedProductSlugs: ["recetario-medico-personalizado", "stickers-logo-personalizado", "stickers-vinil-impermeable", "placa-resena-google-nfc", "dulceros-personalizados"],
    relatedBlogSlugs: ["como-pedir-papeleria-personalizada-en-linea", "papeleria-personalizada-vs-plantillas-genericas", "stickers-personalizados-para-negocios-guadalajara", "recetarios-medicos-personalizados-guadalajara", "como-pedir-invitaciones-personalizadas-para-eventos", "menu-de-boda-personalizado", "guia-planners-proveedor-detalles-personalizados", "como-usar-placa-resenas-google-yume", "dulceros-para-eventos-empresariales"],
  },
  {
    slug: "como-pedir-papeleria-personalizada-en-linea",
    title: "Papelería personalizada en línea: cómo hacer tu pedido",
    metaTitle: "Papelería personalizada en línea: cómo pedirla",
    description:
      "Papelería personalizada en línea en México: qué preparar, cómo funciona la prueba digital, cuánto cuesta y cuánto tarda tu pedido.",
    category: "Guías",
    publishedAt: "2026-08-31",
    modifiedAt: "2026-12-10",
    intro:
      "No necesitas visitar una imprenta física para tener papelería con tu marca: en Yume funcionamos como una imprenta online en Guadalajara, con todo el proceso a distancia y envíos a cualquier ciudad de México. Esta guía explica paso a paso cómo cotizar papelería personalizada y pedirla en línea, para que sepas qué preparar antes de escribirnos.",
    sections: [
      {
        heading: "Cómo pedir papelería personalizada en línea paso a paso",
        body: [
          "Para pedir papelería personalizada en línea sigue cinco pasos: cotiza por WhatsApp o en la tienda, envía tus datos o tu logo según el producto, revisa la prueba digital, apruébala y recibe tu pedido. Es un proceso a distancia pensado para que cotices desde cualquier ciudad de México.",
          "Puedes empezar en el [catálogo de productos](/productos) o escribirnos desde la [página de contacto](/contacto). Al cotizar, indica qué producto necesitas y la cantidad.",
        ],
      },
      {
        heading: "Qué producto de papelería conviene pedir en línea",
        body: [
          "Entre lo que puedes pedir en línea están el recetario médico personalizado, las etiquetas con tu logo y los stickers de vinil personalizados. Elige según lo que necesitas: el recetario para tu consultorio, las etiquetas para el logo de tu negocio y los stickers para cualquier diseño, personaje o foto que quieras.",
          "Puedes ver cada producto en su ficha: [recetario médico personalizado](/productos/recetario-medico-personalizado), [etiquetas con tu logo](/productos/stickers-logo-personalizado) y [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Si dudas entre un diseño propio y una plantilla, revisa la comparación de [papelería personalizada vs plantillas genéricas](/blog/papeleria-personalizada-vs-plantillas-genericas).",
        ],
      },
      {
        heading: "Qué necesitas tener listo antes de cotizar",
        body: [
          "Antes de cotizar, ten a la mano la cantidad que quieres y los datos o archivos de tu pieza. En un recetario médico son tu nombre, especialidad, cédula y datos del consultorio; en etiquetas, el archivo de tu logo o diseño. Si algo falta, dínoslo al cotizar.",
          "En el recetario puedes elegir entre la opción sin diseño, si ya traes el tuyo listo, y la opción con diseño, en la que lo diseñamos contigo. Las diferencias están en [recetario con o sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno).",
        ],
      },
      {
        heading: "Qué opciones eliges al pedir stickers de vinil",
        body: [
          "Al pedir stickers de vinil eliges la cantidad, el tamaño, el tipo de corte y el acabado. Los tamaños son chico, hasta 4 cm; mediano, hasta 5.5 cm, y grande, hasta 7 cm. El corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico.",
          "El acabado holográfico tiene un costo extra por pieza. Las diferencias entre ambos cortes están explicadas en [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Cuánto cuesta pedir papelería personalizada",
        body: [
          `El precio depende del producto. El recetario médico de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo. Las etiquetas y los stickers se venden por pieza, con mínimo de 50 y 40 piezas, y el precio cambia según el tamaño que elijas.`,
          "Todos nuestros stickers llevan laminado BOPP de alta calidad. Esta tabla muestra cuánto cuesta cada cantidad:",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cómo se paga un pedido en línea o por WhatsApp",
        body: [
          "La forma de pago de tu papelería depende del canal que uses. Si compras en la tienda en línea, se cobra el total del pedido al momento de la compra. Si haces tu pedido por WhatsApp, la producción empieza con un anticipo del 50% del pedido.",
          "Para otras dudas sobre tu compra, consulta las [preguntas frecuentes](/preguntas-frecuentes).",
        ],
      },
      {
        heading: "Cuánto tarda y cómo recibes tu pedido",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. Esos plazos cuentan solo días hábiles.`,
          `El envío a cualquier parte de México cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más. Si estás en Guadalajara o su zona metropolitana, puedes recoger en una de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca (${casablancaBranchNames}) por $${CASABLANCA_PRICE} MXN, también gratis desde $${FREE_SHIPPING_THRESHOLD} MXN. Eliges la sucursal al pagar.`,
          "Hay más detalle sobre plazos en la guía de [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
      {
        heading: "Cómo revisar la prueba digital sin errores",
        body: [
          "La prueba digital es tu momento para corregir antes de imprimir. Revisa ortografía, teléfono, número de cédula, colores y tamaño del logo con calma, porque una vez impresa la pieza ya no se puede cambiar. No mandamos nada a producción hasta que la apruebas.",
          "Si tu pedido es un recetario, puedes cotejar la prueba con la guía de [datos de la receta médica](/blog/datos-obligatorios-receta-medica-mexico).",
        ],
      },
      {
        heading: "Qué pasa si tu pedido llega con un defecto de fábrica",
        body: [
          "Si tu pedido llega con un defecto de fábrica, la solución es un cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega, con fotos o video, y envía el artículo de regreso. El costo de ese envío corre por cuenta del cliente.",
          "Puedes consultar las condiciones en la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "Por qué no hace falta una imprenta física en Guadalajara",
        body: [
          "No, no necesitas una imprenta física para pedir papelería personalizada. Yume produce en Guadalajara, pero opera en línea: cotizas, apruebas el diseño y recibes tu pedido sin ir a un mostrador ni llevar archivos en USB, desde cualquier ciudad de México.",
          "Todo el proceso, desde cotizar hasta aprobar el diseño final, pasa por WhatsApp o correo. Si tienes un negocio en el estado, está la guía de [papelería para negocios en Jalisco](/blog/papeleria-personalizada-para-negocios-jalisco), y si buscas etiquetas, la de [dónde imprimir stickers personalizados](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuestan 100 etiquetas con mi logo?",
        a: `Las 100 piezas (tamaño chico) cuestan $${priceOf("stickers-logo-personalizado", 100)} MXN.`,
      },
      {
        q: "¿Puedo pedir si todavía no tengo logo o diseño?",
        a: "Sí. Dínoslo al cotizar y se puede trabajar en conjunto antes de llegar a la prueba digital.",
      },
      {
        q: "¿Cuántas rondas de ajustes incluye la prueba de etiquetas y stickers?",
        a: "La prueba de etiquetas y stickers incluye hasta 2 rondas de ajustes.",
      },
      {
        q: "¿Los stickers se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿El vinil resiste el agua y el sol?",
        a: "Sí, los Stickers de Vinil Personalizados son de vinil premium resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí, envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Qué hago si necesito un sticker de más de 7 cm?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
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
    modifiedAt: "2026-12-03",
    intro:
      "Si estás decidiendo entre un recetario médico impreso y una receta digital, conviene ver qué resuelve cada opción y dónde falla. Aquí comparamos las dos, revisamos lo que dicen las normas oficiales del expediente clínico, vemos qué datos preimprimir en tu membrete y cómo combinar ambas sin complicarte.",
    sections: [
      {
        heading: "Recetario médico impreso vs digital: qué resuelve cada opción",
        body: [
          "La receta digital se reenvía por correo o WhatsApp, queda respaldada y es fácil de buscar en el historial. La impresa no depende de internet, batería ni sistema: el paciente sale de la consulta con el papel en la mano. Cada una resuelve un problema distinto, por eso comparar solo por modernidad no ayuda.",
          "La digital puede venir de una app, de un sistema del consultorio o de una plataforma de expediente electrónico. La tabla resume en qué cambia tu día a día con cada una.",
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
          "En la NOM-004, las firmas electrónica y digital se sujetan a las disposiciones jurídicas aplicables. La misma norma pide que las notas del expediente sean legibles, sin abreviaturas, enmendaduras ni tachaduras.",
          "La NOM-024 también pide que los sistemas permitan al profesional de la salud usar la firma electrónica avanzada. Para revisar el documento que entregas al paciente, consulta los [datos de la receta médica](/blog/datos-obligatorios-receta-medica-mexico).",
        ],
      },
      {
        heading: "¿Cuándo conviene seguir imprimiendo tu recetario?",
        body: [
          "Conviene seguir imprimiendo si no quieres depender de un sistema, si tus pacientes llevan la receta directo a una farmacia física o si necesitas un respaldo para cuando falle la señal. El papel es la opción con menos fricción: no hay plataforma que aprender ni pasos extra para el paciente.",
          "También es una razón válida preferir no depender de una pantalla frente al paciente.",
        ],
      },
      {
        heading: "¿Qué datos conviene preimprimir en el membrete del recetario?",
        body: [
          "Normalmente se preimprimen los datos fijos del médico y del consultorio: nombre completo, especialidad, cédula profesional y de especialidad si aplica, dirección, teléfono y, si quieres, horario de consulta. Así salen siempre completos y legibles, y a mano solo escribes lo que cambia con cada paciente.",
          "Si dudas entre mandar tu membrete ya hecho o que lo diseñemos contigo, revisa las diferencias del [recetario con o sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno).",
        ],
        table: {
          headers: ["Dato del membrete", "Cuándo va"],
          rows: [
            ["Nombre completo", "Dato fijo"],
            ["Especialidad", "Dato fijo"],
            ["Cédula profesional", "Dato fijo"],
            ["Cédula de especialidad", "Si aplica"],
            ["Dirección y teléfono", "Datos fijos del consultorio"],
            ["Horario de consulta", "Opcional"],
          ],
        },
      },
      {
        heading: "¿Cuándo conviene pasar a receta digital?",
        body: [
          "Conviene digital cuando necesitas historial consultable, reenviar indicaciones al paciente por correo o WhatsApp, o coordinar a varios médicos en un mismo sistema. Es la mejor opción para seguimiento y expediente. Aun así, requiere internet, energía y que el sistema cumpla lo que pida tu institución.",
          "Antes de migrar, vale la pena hacerte cuatro preguntas: ¿mis pacientes pueden recibir y mostrar la receta en su teléfono?, ¿qué hago si el sistema o el internet fallan en plena consulta?, ¿la farmacia a la que van mis pacientes acepta el formato digital?, ¿mi institución o colegio pide algo específico?",
        ],
      },
      {
        heading: "¿Tiene que ser todo digital o todo impreso?",
        body: [
          "No. Puedes usar el sistema digital para el expediente y el seguimiento, y el papel para lo que el paciente se lleva el mismo día. Un recetario con tu membrete, tu cédula y los datos del consultorio no compite con tu sistema: lo complementa y te cubre cuando falla.",
          "Si tu consultorio está en la zona metropolitana, también puedes revisar la guía de [recetarios en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).",
        ],
      },
      {
        heading: "¿Cuánto cuesta y cómo se pide un recetario impreso en Yume?",
        body: [
          `El recetario de 100 hojas cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo. Para pedirlo cotizas, mandas tus datos y apruebas una prueba digital del membrete; solo entonces pasa a producción, sea tu única opción o un respaldo de tu sistema.`,
          "Elige tu opción y haz el pedido en la página del [recetario médico personalizado](/productos/recetario-medico-personalizado).",
        ],
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-con-diseno-vs-sin-diseno", "datos-obligatorios-receta-medica-mexico", "yume-vs-imprentas-recetarios-medicos"],
    faq: [
      {
        q: "¿La receta digital sustituye por completo al recetario impreso?",
        a: "No necesariamente. Lo que debes cumplir depende de tu institución, tu colegio y tu estado, así que confírmalo con ellos antes de cambiar tu forma de recetar.",
      },
      {
        q: "¿Una firma electrónica tiene el mismo valor que la firma a mano?",
        a: "La NOM-024-SSA3-2012 define la firma electrónica avanzada como la que produce los mismos efectos jurídicos que la firma autógrafa.",
      },
      {
        q: "¿Qué tamaño y papel tiene el recetario?",
        a: "Media Carta (14 × 21.5 cm), en papel Bond 90 gr blanco, con 100 hojas por recetario.",
      },
      {
        q: "¿Cuánto tarda mi pedido?",
        a: `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en una sucursal Casa Blanca de Guadalajara toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
      },
      {
        q: "¿Cuánto cuesta el envío?",
        a: `$${NATIONAL_SHIPPING_PRICE} MXN a cualquier parte de México, o $${CASABLANCA_PRICE} MXN si recoges en una sucursal Casa Blanca de la zona metropolitana de Guadalajara. Las dos opciones son gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más.`,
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
    title: "Tatuajes temporales personalizados en Guadalajara",
    metaTitle: "Tatuajes temporales personalizados en Guadalajara",
    description:
      "Tatuajes temporales personalizados en Guadalajara para bodas, XV años y fiestas: cómo cotizar por WhatsApp y recibir prueba digital antes de producir.",
    category: "Guías",
    publishedAt: "2026-08-31",
    modifiedAt: "2026-12-10",
    intro:
      "Un tatuaje temporal con un diseño hecho para la ocasión convierte un detalle pequeño en parte de la fiesta. Aquí encuentras cómo pedir tatuajes temporales personalizados, para qué eventos sirven, ideas de diseño para bodas, XV años y empresas, qué preguntar si hay piel sensible, qué necesitamos para cotizar y cómo planear tu pedido.",
    sections: [
      {
        heading: "¿Cómo pedir tatuajes temporales personalizados para eventos?",
        body: [
          "Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; el precio por pieza baja desde las piezas 200, 1,000, 1,500 y 3,000. Otros tamaños se cotizan por WhatsApp. Antes de producir recibes una prueba digital, y no imprimimos nada hasta que la apruebas. Así revisas nombres, fechas y logo con calma.",
          "Para empezar, escríbenos con la fecha del evento y tu idea. También puedes partir de la página de [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados).",
        ],
      },
      {
        heading: "Tatuajes temporales personalizados en Guadalajara y Zapopan",
        body: [
          "Producimos tus tatuajes temporales personalizados en Guadalajara y enviamos a todo México. Si tu celebración es en Guadalajara, Zapopan u otro estado, tratas directo por WhatsApp con quien produce el pedido. Cada encargo se trabaja por evento, con un diseño propio pensado para la ocasión y las personas que festejas.",
          "Esto le sirve a quien organiza una celebración para alguien querido, a las wedding planners y event planners que buscan un detalle distinto para cada cliente, y a las empresas que preparan una posada o un evento con clientes.",
          "Si quieres ver cómo se ve el trabajo terminado, en la [galería de trabajos](/galeria) hay fotos de tatuajes temporales que hemos producido.",
        ],
      },
      {
        heading: "Para qué eventos sirven los tatuajes temporales",
        body: [
          "Los tatuajes temporales personalizados sirven para bodas, XV años, eventos de empresa, activaciones de marca y eventos deportivos o escolares. Se diseñan con iniciales, una fecha, un ícono del festejo o un logo, y cada invitado puede llevarlo puesto como un detalle que forma parte de la celebración.",
          "En eventos de empresa entran las posadas, los lanzamientos y los aniversarios. En los deportivos o escolares, el diseño puede llevar el logo del equipo o de la institución.",
          "Para ver más opciones por ocasión, visita la guía de [tatuajes para bodas y fiestas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas). Si además buscas otro detalle para el mismo evento, mira los [stickers para eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Ideas de diseño para bodas, XV años y eventos de empresa",
        body: [
          "Para una boda puedes usar las iniciales de la pareja y la fecha; para XV años o cumpleaños, el nombre con un detalle de la temática; para una empresa, el logo. Si tienes invitación o paleta de decoración, mándanos una foto y adaptamos el diseño a tu evento.",
          "En una boda también funciona un ícono sencillo que represente la historia de la pareja. Si todavía estás definiendo la imagen del festejo, puedes revisar cómo pedir [invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos).",
          "El mismo diseño puede acompañar a los [dulceros personalizados](/blog/dulceros-personalizados-guadalajara) y a los [stickers de vinil](/productos/stickers-vinil-impermeable), para que los detalles de la mesa y los recuerdos se vean como un conjunto.",
        ],
      },
      {
        heading: "¿Son seguros los tatuajes temporales para niños y piel sensible?",
        body: [
          "Depende de las tintas, por eso conviene preguntar antes de pedir. La FDA de Estados Unidos recibe reportes de reacciones alérgicas a tintas de tatuaje y señala que una erupción puede indicar alergia. Si alguien presenta enrojecimiento, bultos o erupción, consulta a un profesional de salud.",
          "La FDA también explica que el PPD (parafenilendiamina) de algunas tintas puede causar alergia a otros productos, como los tintes para el cabello. Su página trata de tatuajes permanentes, así que la usamos solo como motivo para ser prudentes, no como descripción de las tintas de un tatuaje temporal.",
          "Si en tu evento habrá niños o personas con alergias, escríbenos antes de pedir y lo revisamos contigo. También puedes leer [cuánto duran y cómo quitarlos](/blog/cuanto-duran-los-tatuajes-temporales-y-como-quitarlos).",
        ],
      },
      {
        heading: "Qué necesitamos para cotizar tus tatuajes temporales",
        body: [
          "Para cotizar necesitamos tu logo o diseño, el tamaño aproximado que buscas y la cantidad para tu evento. Si el diseño lleva un nombre, una fecha o una frase, avísanos para confirmar que se vea legible en el tamaño final antes de producir la cantidad completa.",
          "Si no tienes tu logo a la mano, mándanos lo que tengas y te decimos si se puede usar. Para dudas generales sobre pedidos, consulta las [preguntas frecuentes](/preguntas-frecuentes).",
        ],
      },
      {
        heading: "Tatuajes temporales personalizados o genéricos: qué cambia",
        body: [
          "Un tatuaje temporal genérico, como una carita o una estrella de catálogo, no habla de tu evento. Uno personalizado lleva tu logo, tus colores o el nombre del festejo, así que el resultado puede combinar con tu decoración y verse como parte de la misma celebración.",
        ],
      },
      {
        heading: "Cómo planear tu pedido con tiempo",
        body: [
          "Escríbenos en cuanto tengas la fecha del evento. Con la fecha, la ciudad de entrega, la cantidad aproximada y una referencia de tu logo o invitación podemos cotizar, preparar la prueba digital y confirmar contigo si los tiempos de producción y envío alcanzan para tu celebración.",
          "Si eres wedding planner o event planner, cada cliente lleva su propio pedido y diseño. Conoce cómo funciona la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners) y la [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
          "Antes de confirmar, también puedes leer la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["tatuajes-temporales-para-boda-eventos-y-fiestas", "cuanto-duran-los-tatuajes-temporales-y-como-quitarlos", "dulceros-personalizados-guadalajara", "prueba-digital-pedido-evento-planners", "stickers-para-bodas-eventos-y-fiestas", "guia-wedding-planners-detalles-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Cuánto tarda la prueba digital y cuántos ajustes incluye?",
        a: "Normalmente te la enviamos en 24 horas y tiene hasta 2 rondas de ajustes.",
      },
      {
        q: "¿Puedo escribirles si todavía no tengo el diseño definido?",
        a: "Sí. No necesitas tener el diseño cerrado para escribirnos por WhatsApp y contarnos qué quieres celebrar.",
      },
      {
        q: "¿Cómo empieza la producción de un pedido por WhatsApp?",
        a: "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Si tu empresa la necesita, avísanos al cotizar.",
      },
      {
        q: "¿Qué pasa si mi pedido llega con un defecto de fábrica?",
        a: "Aplica solo cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; el envío de regreso lo paga el cliente.",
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
    modifiedAt: "2026-12-03",
    intro:
      "Ya sea una boda, unos XV años, un baby shower o un evento corporativo, la invitación suele ser lo primero que tus invitados ven del evento: vale la pena que se vea a la altura de lo que estás organizando. La invitación es solo una pieza dentro de la papelería para eventos (junto con menús, tarjetas de mesa o agradecimientos), y así funciona el proceso para pedir invitaciones personalizadas en México desde Yume.",
    sections: [
      {
        heading: "Qué información necesitamos para cotizar invitaciones personalizadas",
        body: [
          "Para cotizar tus invitaciones necesitamos cinco datos: el tipo de evento y la fecha, la cantidad de invitaciones, el texto completo (nombres, lugar, horario e indicaciones), una referencia de estilo si la tienes y el formato: impresa, digital o ambas. Con eso armamos la cotización por WhatsApp, aunque todavía no tengas todo definido.",
          "La referencia de estilo puede ser una foto, una paleta de colores, la decoración del salón o una invitación que te gustó. No necesitas llegar con el diseño resuelto: justo para eso sirve la propuesta que preparamos.",
          "Si ya tienes otras piezas del evento, por ejemplo el menú o los detalles de mesa, cuéntanoslo desde el inicio. Así la invitación se diseña pensando en el conjunto y no como una pieza aislada. También puedes ver nuestra [página de contacto](/contacto).",
        ],
      },
      {
        heading: "Cómo calcular cuántas invitaciones pedir",
        body: [
          "Cuenta una invitación por hogar o por pareja, no por persona, salvo que quieras una por invitado con su nombre. Dinos la cifra aproximada de tu lista y armamos la cotización con ese número; la ajustamos cuando confirmes a tus invitados.",
          "Para invitaciones digitales la cantidad pesa menos, porque el mismo archivo se comparte con todos tus invitados. En ese caso lo importante es cuidar que el texto y el diseño queden bien en la pantalla de un celular.",
        ],
      },
      {
        heading: "Cómo redactar el texto de tus invitaciones personalizadas",
        body: [
          "Incluye quién invita, qué se celebra, fecha, hora de inicio, lugar con dirección completa y la forma de confirmar asistencia. Si hay código de vestimenta o una indicación especial, añádela en una línea corta. Revisa nombres y números dos veces: un dato equivocado se repite en cada pieza.",
          "Escribe los nombres como quieres que aparezcan, con apellidos, títulos o apodos si es el caso. Para eventos corporativos, confirma la razón social o el nombre comercial tal como lo usa la empresa.",
          "Si no sabes cómo redactar el mensaje, mándanos lo que tengas, aunque sea una idea general, y te ayudamos a ordenarlo en la propuesta.",
        ],
      },
      {
        heading: "El proceso de diseño y aprobación de la prueba digital",
        body: [
          "Con tus datos armamos una propuesta de diseño y te la enviamos como prueba digital. Puedes pedir ajustes antes de aprobarla, y solo cuando apruebas el diseño final pasa a producción. Corregir un color o un texto en esta etapa es mucho más fácil que después de imprimir.",
          "Después de tu aprobación, las invitaciones impresas se mandan a producción. Si pediste digitales o ambas, te entregamos el archivo final listo para enviar. Conoce también cómo funciona la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners).",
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
          "Los [dulceros personalizados](/productos/dulceros-personalizados) son tipo lunch box, con asa, y llevan nombre y temática. En los [stickers de vinil](/productos/stickers-vinil-impermeable) puedes usar tu diseño, personaje o foto, y para la fiesta también están los [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados).",
          "Hay más ideas en las guías de [tatuajes para bodas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas), [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower) y [papelería personalizada en línea](/blog/como-pedir-papeleria-personalizada-en-linea).",
        ],
      },
      {
        heading: "Si eres planner: invitaciones personalizadas para tus clientes",
        body: [
          "Si organizas eventos para otras personas, puedes trabajar con nosotros evento por evento: cada cliente recibe su propia propuesta con prueba digital, y tú la revisas y apruebas con ellos. La atención es directa por WhatsApp, así que dudas y ajustes se resuelven sin intermediarios.",
          "Si tu cliente ya tiene paleta o referencias de decoración, compártelas desde el primer mensaje para que la propuesta salga alineada. Para el resto de los detalles tienes el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
      },
      {
        heading: "Invitaciones personalizadas para boda en Guadalajara y todo México",
        body: [
          "Producimos en Guadalajara y enviamos a todo México, así que puedes pedir invitaciones para una boda en Jalisco o en cualquier otro estado con el mismo proceso de diseño y aprobación de principio a fin. Estar en Guadalajara no es requisito para cotizar con nosotros.",
          "El envío a otras ciudades se coordina al cotizar. Si todavía estás decidiendo las fechas, revisa [cuándo enviar invitaciones de boda](/blog/cuando-enviar-invitaciones-de-boda).",
        ],
      },
      {
        heading: "Qué revisar antes de aprobar la prueba digital",
        body: [
          "Antes de aprobar la prueba, revisa fechas, horarios, nombres y direcciones una por una. Pide a otra persona que lea la prueba completa y confirma cada dato contra tu fuente: el salón, tu lista de invitados o la información de la empresa.",
          "Revisa también cómo se ve el diseño: que el texto se lea con facilidad, que los colores se parezcan a los que tienes en mente y que no falte ninguna indicación importante. Cuando todo esté bien, nos das tu visto bueno.",
        ],
      },
      {
        heading: "Cuándo empezar a cotizar tus invitaciones",
        body: [
          "Conviene cotizar con tiempo de anticipación al evento: así hay margen para ajustar el diseño sin apurar la producción ni el envío. Si tu evento ya tiene fecha, puedes escribirnos desde ahora aunque todavía no tengas todos los detalles definidos. Los tiempos de producción y entrega se confirman al cotizar.",
        ],
      },
      {
        heading: "Anticipo y cambios en pedidos por WhatsApp",
        body: [
          "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. Si una pieza llega con un defecto de fábrica, aplica solo cambio, sin reembolso: avísanos dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso.",
          "El envío de regreso corre por cuenta del cliente. También puedes consultar nuestra [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuestan las invitaciones personalizadas?",
        a: "Se cotizan por WhatsApp según la cantidad y el formato. Escríbenos con el tipo de evento, la fecha y el número aproximado de invitaciones y te preparamos la cotización.",
      },
      {
        q: "¿Hacen números de mesa para el evento?",
        a: "Sí, hacemos números de mesa. Pídelos por WhatsApp junto con tus invitaciones y cuéntanos la fecha y cuántas mesas estimas.",
      },
      {
        q: "¿Cuál es el pedido mínimo de los dulceros y stickers que acompañan la invitación?",
        a: "Los dulceros personalizados se piden desde 10 piezas y los stickers de vinil personalizados desde 40 piezas.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, para que tú elijas lo que lleva dentro.",
      },
      {
        q: "¿Qué corte y acabado puedo elegir en los stickers del evento?",
        a: "En los stickers de vinil eliges corte troquelado o semitroquelado, y acabado mate, brillante u holográfico.",
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "tatuajes-temporales-personalizados"],
    relatedBlogSlugs: ["menu-de-boda-personalizado", "stickers-para-bodas-eventos-y-fiestas", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "tatuajes-temporales-para-boda-eventos-y-fiestas", "papeleria-personalizada-vs-plantillas-genericas", "como-pedir-papeleria-personalizada-en-linea", "prueba-digital-pedido-evento-planners", "cuando-enviar-invitaciones-de-boda", "checklist-planners-pedido-detalles-evento"],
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
    modifiedAt: "2026-12-10",
    intro:
      "Los stickers personalizados para mascotas llevan como protagonista la foto de tu perro o gato, convertida en un sticker de vinil cortado a la forma de su silueta. Esta guía te explica qué foto enviar, cómo se ve el resultado, qué tamaños hay, cuánto cuesta, cómo pedirlos, cuánto tardan y qué ideas funcionan para regalarlos o usarlos en tu negocio.",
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
          "Puedes ver ejemplos reales de mascotas ya convertidas en sticker en [nuestra galería](/galeria).",
          "Al pedir eliges el tipo de corte: troquelado o semitroquelado. Si dudas cuál te conviene para tu mascota, revisa la comparación de [troquelado vs. semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "También eliges el acabado: mate, brillante u holográfico. Todos nuestros stickers llevan laminado BOPP de alta calidad. El holográfico tiene un costo extra por pieza, que ves al elegirlo en la página del producto.",
        ],
      },
      {
        heading: "Tamaños de los stickers de mascotas",
        body: [
          "Los stickers de tu mascota se piden en tres tamaños: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. El precio por pieza depende del tamaño que elijas. Si necesitas una medida más grande o algo específico, se cotiza por WhatsApp.",
          "Para cotizar una medida especial, escríbenos la medida y la cantidad que necesitas.",
        ],
      },
      {
        heading: "Cantidad y precio de los stickers de tu mascota",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}. Los stickers de vinil se venden por cantidad de piezas, no por planilla, con un mínimo de compra de 40 piezas. Pide la cantidad exacta que necesitas: la eliges o la escribes al hacer tu pedido.`,
          `Como referencia en tamaño chico: 150 piezas quedan en $${priceOf("stickers-vinil-impermeable", 150)} y 200 en $${priceOf("stickers-vinil-impermeable", 200)}. Puedes ver todas las opciones en la página de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).`,
          "Es el mismo vinil premium resistente al agua, al sol y a rayones que usamos para cualquier otro diseño personalizado. Si quieres comparar materiales, lee [vinil vs. papel](/blog/stickers-vinil-vs-papel-diferencias), y para ampliar el tema de precios revisa [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
        table: {
          ...sizeTable(["stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cómo pedir tus stickers de mascota",
        body: [
          "Entra a la página del producto, elige cantidad, tamaño, corte y acabado, y selecciona la foto de tu perro o gato para ver una vista previa. Después adjunta esa misma imagen en el chat de WhatsApp. Antes de imprimir te enviamos una prueba digital para que la apruebes.",
          "Puedes empezar en la ficha de [stickers de vinil](/productos/stickers-vinil-impermeable). La compra en línea cobra el total. Si haces tu pedido por WhatsApp, la producción empieza con un anticipo del 50%.",
        ],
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
          "Un sticker de mascota funciona como regalo de cumpleaños, como detalle para quien acaba de adoptar, como recuerdo de una mascota que ya falleció o como parte de los detalles de una boda. También sirve a estéticas caninas, veterinarias, guarderías y tiendas de mascotas como imagen de marca.",
          "Para uso personal, la foto de tu perro o gato puede acompañarte en tu botella o tu laptop.",
          "En un negocio del ramo puedes usar tu propia mascota o las mascotas de tus clientes, siempre con su permiso.",
          "Si la mascota es parte de la familia que celebra, mira más ideas en [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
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
        q: "¿El laminado tiene costo extra?",
        a: "No. El laminado BOPP va incluido en todos los stickers. Lo que eliges es el acabado.",
      },
      {
        q: "¿Los stickers resisten el agua y el sol?",
        a: "Sí. Se imprimen en vinil premium resistente al agua, al sol y a rayones, según la ficha del producto.",
      },
      {
        q: "¿En qué se diferencian de los stickers con logo?",
        a: "Es el mismo tipo de vinil. Los [stickers con tu logo](/productos/stickers-logo-personalizado) están pensados para el logo de un negocio y parten de 50 piezas. Los de vinil personalizados sirven para la foto de tu mascota y parten de 40.",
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
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "troquelado-vs-semitroquelado-stickers", "stickers-para-bodas-eventos-y-fiestas", "cuanto-tarda-un-pedido-de-stickers-personalizados", "cuanto-cuesta-imprimir-stickers"],
  },
  {
    slug: "recetario-medico-con-diseno-vs-sin-diseno",
    title: "Recetario médico con diseño vs sin diseño: ¿cuál elegir?",
    metaTitle: "Recetario médico con diseño vs sin diseño",
    description: `Recetario médico con diseño vs sin diseño: qué incluye cada uno, cuánto cuesta ($${recetarioPrice("sin-diseno")} sin diseño, $${recetarioPrice("con-diseno")} con diseño) y cuál te conviene.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-12-03",
    intro:
      "Al cotizar el recetario médico personalizado en Yume vas a ver dos opciones con precio distinto: \"sin diseño\" y \"con diseño\". La diferencia está en el trabajo que hacemos por ti. Aquí comparamos el recetario médico con diseño vs sin diseño: qué incluye cada opción, qué necesitas tener listo, cómo se aprueba y cuánto tarda, para que elijas sin dar vueltas.",
    sections: [
      {
        heading: "Recetario médico con diseño vs sin diseño: qué incluye cada opción",
        body: [
          `La opción sin diseño ($${recetarioPrice("sin-diseno")}) imprime el membrete que tú envías en un archivo editable. La opción con diseño ($${recetarioPrice("con-diseno")}) incluye que armemos ese membrete contigo desde cero. Las dos entregan un recetario de 100 hojas Media Carta en papel Bond 90 gr, con prueba digital antes de imprimir.`,
          `Para la opción con diseño nos das tus datos (nombre, cédula profesional, especialidad y dirección del consultorio) y armamos una propuesta visual que ajustamos contigo hasta que quede como quieres.`,
          `La diferencia de precio entre una y otra es de $${recetarioPrice("con-diseno") - recetarioPrice("sin-diseno")}: es lo que cuesta que armemos y afinemos el diseño de tu membrete en lugar de que tú lo traigas resuelto.`,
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
          `Elige sin diseño si ya tienes tu membrete en un archivo editable y solo necesitas imprimirlo. Elige con diseño si es tu primer recetario personalizado, si el que tenías se ve anticuado o si no tienes el archivo a la mano. Depende de tu membrete, no del tamaño de tu consultorio.`,
          `Si ya trabajaste tu membrete con un diseñador o lo conservas editable de una imprenta anterior, la opción sin diseño es la económica: producimos lo que ya tienes resuelto. En el otro caso, la opción con diseño te ahorra contratar a alguien más antes de poder imprimir.`,
        ],
        table: {
          headers: ["Tu situación", "Opción que te conviene"],
          rows: [
            ["Tienes tu membrete en un archivo editable", "Sin diseño"],
            ["Es tu primer recetario personalizado", "Con diseño"],
            ["Tu recetario anterior se ve anticuado", "Con diseño"],
            ["No tienes el archivo editable a la mano", "Con diseño"],
          ],
        },
      },
      {
        heading: "Qué necesitas tener listo para empezar",
        body: [
          `Para la opción sin diseño necesitas tu membrete en un archivo editable, con tu logo y tus datos. Para la opción con diseño necesitas tus datos profesionales y, si lo tienes, tu logo. En ambos casos revísalos antes de cotizar, porque quedan impresos en las 100 hojas.`,
          `Los datos que normalmente van en el membrete son tu nombre completo, especialidad, número de cédula profesional (y cédula de especialidad si aplica), dirección del consultorio, teléfono y, si quieres, horario de consulta. Si tienes dudas sobre qué incluir, revisa los [datos de la receta médica](/blog/datos-obligatorios-receta-medica-mexico) en México.`,
        ],
      },
      {
        heading: "El proceso es el mismo en ambos casos",
        body: [
          `Elijas la opción que elijas, antes de mandar a producción te enviamos una prueba digital del membrete final. Nada se imprime hasta que tú la apruebas. Ese es el momento de confirmar que la cédula, el teléfono, la dirección y el resto de tus datos estén correctos.`,
          `Revisa la prueba con calma y dato por dato: después de tu aprobación el recetario pasa a producción.`,
        ],
      },
      {
        heading: "Cuánto tarda y cuánto cuesta el envío",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, el recetario llega a tu domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
          `El envío a cualquier parte de México cuesta $${NATIONAL_SHIPPING_PRICE}, y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. El diseño se aprueba a distancia, así que puedes pedirlo desde cualquier ciudad. Si estás en la zona, tenemos una página sobre [recetarios médicos en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).`,
        ],
      },
      {
        heading: "Cómo decidir en un minuto",
        body: [
          `Hazte tres preguntas: ¿tengo mi membrete en un archivo que pueda editar?, ¿me gusta cómo se ve?, ¿tengo todos mis datos a la mano? Si respondes sí a las tres, sin diseño es suficiente. Si alguna respuesta es no, con diseño resuelve ese pendiente.`,
          `Cuando estés listo, elige tu opción en el [recetario médico personalizado](/productos/recetario-medico-personalizado). Si todavía estás comparando, tenemos la comparación de [recetario impreso vs digital](/blog/recetario-medico-impreso-vs-digital) y la de [Yume frente a otras imprentas](/blog/yume-vs-imprentas-recetarios-medicos).`,
          `El mismo membrete te puede servir de base para tus [tarjetas de presentación para consultorio](/blog/tarjetas-de-presentacion-consultorio), sin empezar de cero.`,
        ],
      },
    ],
    faq: [
      {
        q: "Solo tengo mi logo, ¿qué opción elijo?",
        a: "Con diseño. Si tienes tu logo pero no el membrete completo armado, el trabajo está en acomodar tu logo y tus datos en la hoja, no solo en imprimirlos.",
      },
      {
        q: "¿Qué formato de archivo necesito para la opción sin diseño?",
        a: "Un archivo editable de tu membrete, con tu logo, tus datos y la distribución que quieres. Si no lo tienes, la opción con diseño lo resuelve.",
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
        q: "¿Los plazos cambian si pido el recetario con diseño?",
        a: "No. Los plazos de entrega, contados desde que apruebas la prueba digital, son iguales con o sin diseño.",
      },
      {
        q: "¿Me pueden decir cuál opción aplica antes de pagar?",
        a: "Sí. Escríbenos por WhatsApp con tu archivo o tu logo y te decimos cuál opción corresponde a tu caso antes de que pagues.",
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-impreso-vs-digital", "datos-obligatorios-receta-medica-mexico", "tarjetas-de-presentacion-consultorio", "yume-vs-imprentas-recetarios-medicos"],
  },
  {
    slug: "datos-obligatorios-receta-medica-mexico",
    title: "Datos obligatorios de una receta médica en México",
    metaTitle: "Datos obligatorios de una receta médica en México",
    description: "Datos obligatorios de una receta médica en México: tipos de receta del artículo 226 de la LGS, vigencia y qué preimprimir en tu recetario.",
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-12-03",
    intro:
      "Si estás por pedir tu primer recetario personalizado, es normal preguntarte cuáles son los datos obligatorios de una receta médica en México. Esta es información general basada en la Ley General de Salud, la NOM-004-SSA3-2012 del expediente clínico y lo que se acostumbra en consultorios (las fuentes están al final): no sustituye lo que tu colegio de médicos, tu estado o tu institución exijan, así que confírmalo antes de mandar a imprimir. Aquí separamos los tipos de receta, lo que va fijo en el membrete y lo que escribes con cada paciente.",
    sections: [
      {
        heading: "Cuáles son los datos obligatorios de una receta médica",
        body: [
          "Los datos obligatorios de una receta médica en México incluyen, del lado de quien prescribe, nombre, domicilio completo y cédula profesional. La receta también lleva fecha y firma autógrafa, además del tratamiento indicado: dosis, presentación, vía de administración, frecuencia y duración. Conviene confirmarlo con tu colegio o institución.",
          "En un recetario personalizado, los datos de quien prescribe pueden ir impresos en el membrete, y el resto lo escribes en cada consulta.",
        ],
      },
      {
        heading: "Tipos de receta según el artículo 226 de la LGS",
        body: [
          "El artículo 226 de la Ley General de Salud divide los medicamentos en seis fracciones según cómo se venden: con receta o permiso especial, con receta retenida, con receta surtible hasta tres veces, con receta resurtible, y dos grupos sin receta. Por eso no todas las recetas funcionan igual.",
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
          "La vigencia de 30 días que se menciona con frecuencia corresponde a la receta retenida de la fracción II del artículo 226, no a todas las recetas, y cuenta desde que el médico la elabora. Para otros tipos de receta y casos particulares, pregunta a tu médico o a la farmacia.",
          "La receta de la fracción II puede incluir hasta dos presentaciones del mismo producto. La de la fracción III se surte hasta 3 veces, se sella en cada surtido y la farmacia la retiene en el tercero.",
        ],
      },
      {
        heading: "Nombre genérico o marca: cómo se indica el medicamento",
        body: [
          "Según el artículo 226 de la Ley General de Salud, el médico prescribe los medicamentos por su denominación genérica. También puede añadir una marca de su preferencia, siempre que informe al paciente sobre las opciones terapéuticas. Si tienes dudas sobre el medicamento indicado, pregunta a tu médico o a la farmacia.",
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
          "La NOM-004-SSA3-2012 regula el expediente clínico, no la receta como formato aparte. Para las notas médicas pide fecha, hora, nombre completo y firma de quien las elabora, que los medicamentos indiquen dosis, vía de administración y periodicidad, y letra legible, sin enmendaduras ni tachaduras.",
          "Estos puntos están en los apartados 5.9, 5.10, 5.11 y 6.2.6 de la norma. En las partes que revisamos no hay una sección dedicada a la receta, así que para el formato exacto confirma con tu colegio, tu estado o tu institución.",
        ],
        table: {
          headers: ["En las notas médicas", "Qué pide la NOM-004-SSA3-2012"],
          rows: [
            ["Registro de la nota", "Fecha, hora, nombre completo y firma de quien la elabora"],
            ["Paciente", "Nombre completo, edad y sexo"],
            ["Medicamentos", "Dosis, vía de administración y periodicidad"],
            ["Escritura", "Letra legible, sin abreviaturas, enmendaduras ni tachaduras"],
          ],
        },
      },
      {
        heading: "Datos de tu membrete",
        body: [
          "El membrete es la parte fija de la receta: tu nombre completo, especialidad, número de cédula profesional, cédula de especialidad si aplica y los datos de contacto del consultorio, como dirección, teléfono y, si quieres, horario de consulta. Son datos que no cambian de un paciente a otro.",
          "Estos son los datos que van preimpresos cuando pides un recetario personalizado.",
        ],
      },
      {
        heading: "Datos que se llenan por paciente",
        body: [
          "Con cada paciente se escribe su nombre completo, la fecha de la consulta, el medicamento con dosis y duración del tratamiento, y tu firma. El diagnóstico, la edad o el peso dependen de tu forma de trabajar y de la dosis. Como cambian en cada receta, no se preimprimen.",
          "Puedes pedir que el diseño deje renglones o espacios marcados para esos datos.",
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
          "Conviene preimprimir lo fijo porque tu cédula, tu especialidad y el teléfono del consultorio se repiten en cada receta. Al venir impresos, no los escribes a mano cada vez: apruebas el diseño en una prueba digital y después solo llenas los datos que cambian con cada paciente.",
          "Además, cada dato que ya viene impreso es texto que no tienes que escribir ni corregir a mano durante la consulta.",
        ],
      },
      {
        heading: "Qué incluye el recetario de Yume y cuánto tarda",
        body: [
          "El recetario médico personalizado de Yume incluye 100 hojas tamaño Media Carta (14 × 21.5 cm), en papel Bond de 90 gr color blanco, con tu membrete preimpreso. Antes de imprimir apruebas una prueba digital, y desde esa aprobación se cuentan los días de producción y entrega que ves abajo.",
          `El [recetario médico personalizado](/productos/recetario-medico-personalizado) cuesta $${recetarioPrice("sin-diseno")} MXN si ya tienes tu diseño y $${recetarioPrice("con-diseno")} MXN si lo diseñamos contigo.`,
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, recoger en una sucursal Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles y el envío a domicilio ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, en cualquier parte de México.`,
          "Si todavía no tienes logo o membrete, la opción con diseño sirve para armarlo desde cero con tus datos profesionales. Si ya tienes tu diseño, elige la opción sin diseño.",
        ],
      },
      {
        heading: "Qué revisar antes de mandar a imprimir",
        body: [
          "Antes de aprobar revisa cuatro cosas: que tu nombre y tu cédula coincidan con tu documento, que el teléfono y la dirección estén vigentes, que tu colegio o institución no pida otro formato, y que todo se lea bien en la prueba digital. Un error preimpreso se repite en las 100 hojas.",
        ],
      },
      {
        heading: "Qué revisar en una receta antes de ir a la farmacia",
        body: [
          "Antes de salir del consultorio, revisa que la receta traiga los datos de quien prescribe, la fecha, la firma y el medicamento con dosis, vía, frecuencia y duración, todo con letra legible. Si algo falta o no se entiende, pídele a tu médico que lo aclare antes de ir a la farmacia.",
        ],
      },
      {
        heading: "Recetario médico personalizado y otros apoyos para tu consultorio",
        body: [
          "Si ya tienes claros los datos de tu receta, el siguiente paso es decidir cómo será tu recetario médico personalizado. Estas guías comparan formatos y opciones de diseño, y también hay información para quienes consultan en Guadalajara o quieren cuidar la presentación y las reseñas de su consultorio.",
          "Compara el [recetario impreso o digital](/blog/recetario-medico-impreso-vs-digital), las opciones [con diseño o sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno) y [Yume frente a imprentas](/blog/yume-vs-imprentas-recetarios-medicos). Si trabajas en Guadalajara, revisa los [recetarios médicos en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).",
          "Para la presentación de tu práctica están las [tarjetas para consultorio](/blog/tarjetas-de-presentacion-consultorio). Para pedir opiniones está la [placa de reseñas Google](/productos/placa-resena-google-nfc), con NFC y QR, de pago único, sin suscripción ni app.",
        ],
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado"],
    relatedBlogSlugs: ["recetarios-medicos-personalizados-guadalajara", "recetario-medico-impreso-vs-digital", "recetario-medico-con-diseno-vs-sin-diseno", "tarjetas-de-presentacion-consultorio", "yume-vs-imprentas-recetarios-medicos"],
    faq: [
      {
        q: "¿La NOM-004-SSA3-2012 dice qué datos lleva una receta?",
        a: "No como formato aparte: es la norma del expediente clínico, y lo que detalla se refiere a sus notas y documentos.",
      },
      {
        q: "¿Toda receta médica vale 30 días?",
        a: "No. Ese plazo es propio de la receta retenida, la de la fracción II del artículo 226 de la Ley General de Salud.",
      },
      {
        q: "¿Cuántas veces se puede surtir una receta?",
        a: "Depende de la fracción del medicamento: en la fracción III el límite es de 3 surtidos y en la fracción IV lo marca el médico.",
      },
      {
        q: "¿La receta debe ir con el nombre genérico del medicamento?",
        a: "Sí. La denominación genérica es la base de la prescripción; la marca es una indicación adicional que el médico puede hacer.",
      },
      {
        q: "¿El recetario de Yume sirve para recetar estupefacientes?",
        a: "No. Está pensado para la receta común; los estupefacientes requieren el recetario especial que se tramita ante la autoridad sanitaria.",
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
    title: "Imprentas online de stickers: Yume y qué comparar",
    metaTitle: "Imprentas online de stickers: comparativa con Yume",
    description: `Imprentas online de stickers en México comparadas con Yume. 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en vinil, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-12-10",
    intro:
      "Antes de pedir stickers para tu boda, tu evento o tu negocio vale la pena comparar bien. En septiembre de 2026 revisamos los precios públicos de varias imprentas mexicanas de stickers personalizados y los pusimos junto a los de Yume. Aquí están los números, qué más conviene revisar además del precio por pieza y cómo pedir sin comprar de más.",
    sections: [
      {
        heading: "¿En qué se diferencia Yume de otras imprentas online de stickers?",
        body: [
          "Yume vende por cantidad exacta de piezas, desde 40 en vinil y 50 en etiquetas con logo, con prueba digital antes de imprimir y envío a todo México. Frente a las imprentas mexicanas que revisamos en septiembre de 2026, su precio por pieza queda dentro del rango y su mínimo en pesos es menor.",
          "La diferencia que se nota al pedir es que no compras planillas completas: eliges o escribes el número de piezas que necesitas. Puedes verlo en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) o en la de [etiquetas con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Cómo comparamos las imprentas online de stickers",
        body: [
          "Convertimos el precio público de cada imprenta a precio por pieza y anotamos su mínimo de compra en pesos. Así se pueden comparar negocios que venden por planilla, por rollo o por cantidad. Los precios son los publicados en cada sitio en septiembre de 2026, no estimaciones.",
          "Dejamos fuera cualquier dato que no estuviera publicado a la vista. Como los precios cambian, antes de decidir conviene volver a revisar el sitio de cada imprenta: lo que ves aquí es una foto de esa fecha, no una garantía de precios actuales de otros negocios.",
        ],
      },
      {
        heading: "Los números: precio por pieza y mínimo de compra",
        body: [
          `100 piezas (tamaño chico) en Yume: $${priceOf("stickers-vinil-impermeable", 100)} en vinil y $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con logo. Las imprentas mexicanas que revisamos en septiembre de 2026 cobraban de $1.83 a $11.00 MXN por pieza y pedían mínimos de $319 a $550 MXN. En Yume el mínimo en vinil es de $${priceOf("stickers-vinil-impermeable", 40)} MXN.`,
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
        heading: "Cuánto cuesta cada tamaño de sticker en Yume",
        body: [
          "En Yume el precio se calcula por pieza y cambia según el tamaño: chico hasta 4 cm, mediano hasta 5.5 cm y grande hasta 7 cm. La tabla muestra los precios de los dos productos en cantidades comunes, para que compares la misma medida que cotices en otro lado.",
          "En Stickers de Vinil Personalizados, el acabado holográfico tiene un costo extra por pieza. Para entender mejor qué mueve el precio, revisa [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Material, corte y acabado: qué recibes con Yume",
        body: [
          "Los Stickers de Vinil Personalizados de Yume son de vinil premium con laminado BOPP de alta calidad, resistentes al agua, al sol y a rayones según su ficha. Al pedir eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. El laminado BOPP va incluido sin costo extra.",
          "Si otra imprenta te cotiza papel, no estás comparando el mismo material: revisa las [diferencias entre vinil y papel](/blog/stickers-vinil-vs-papel-diferencias). Si dudas entre los dos cortes, compara [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "Entre nuestros dos productos cambian el mínimo y el precio. Stickers y Etiquetas con tu Logo está pensado para el logo de tu negocio, y Stickers de Vinil Personalizados es para cualquier diseño, personaje, mascota o foto.",
        ],
      },
      {
        heading: "Para qué tipo de pedido conviene Yume",
        body: [
          "Yume conviene cuando quieres un detalle con nombre, fecha o tema en una cantidad cercana a tus invitados o mesas: stickers para sellar bolsitas de regalo, cerrar sobres de invitación, decorar botellas del brindis o acompañar recuerdos de bodas, XV años, baby showers y bautizos.",
          "Si organizas bodas o eventos de otras personas, puedes pedir por evento la cantidad exacta, mostrar la prueba digital a tu cliente antes de aprobar y coordinar todo por WhatsApp. Encuentra ideas en [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
          "Si ya tienes un [menú de boda personalizado](/blog/menu-de-boda-personalizado), usar el mismo diseño en los stickers hace que el evento se vea como una sola pieza. También puedes sumar [dulceros personalizados](/productos/dulceros-personalizados) o [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados).",
        ],
      },
      {
        heading: "Qué más comparar además del precio",
        body: [
          "Compara cuatro cosas: si venden por pieza o por planilla, si te muestran una prueba digital antes de imprimir, cuánto tarda el pedido y cuánto cuesta el envío. Haz las mismas preguntas a cada imprenta y anota sus respuestas junto al precio, no solo el costo por sticker.",
          "En Yume, la prueba digital llega normalmente en máximo 24 horas tras el pago e incluye hasta 2 rondas de ajustes.",
          `Desde que apruebas la prueba, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
          "Cada etapa está explicada en [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
      {
        heading: "Cómo comparar dos cotizaciones sin equivocarte",
        body: [
          "Pide a cada imprenta el mismo pedido: mismo número de piezas, mismo tamaño, mismo material y mismo acabado. Después suma el envío y revisa si la prueba digital y los ajustes están incluidos. Dos precios por pieza solo se pueden comparar cuando el pedido que cotizaste es idéntico.",
          "Confirma también cómo se cuenta la cantidad. Algunas imprentas venden por planilla y otras por pieza; en Yume, 100 stickers son 100 stickers, no 100 hojas.",
        ],
      },
      {
        heading: "Cómo pedir los tuyos",
        body: [
          "Mándanos tu logo, nombres, fecha, foto o el diseño que tengas, aunque no esté terminado, por WhatsApp o desde la tienda en línea. Armamos una prueba digital y no producimos nada hasta que la apruebas. Todo el proceso es a distancia, así que puedes pedir desde otra ciudad.",
          "Para ver más alternativas antes de decidir, consulta [dónde imprimir stickers personalizados](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Yume es una imprenta online?",
        a: "Puedes pedir en línea o por WhatsApp y recibir el pedido en casa. Producimos en Guadalajara y enviamos a todo México.",
      },
      {
        q: "¿Cuál es el mínimo de compra en Yume?",
        a: `40 piezas en Stickers de Vinil Personalizados ($${priceOf("stickers-vinil-impermeable", 40)} MXN) y 50 piezas en Stickers y Etiquetas con tu Logo ($${priceOf("stickers-logo-personalizado", 50)} MXN), en tamaño chico.`,
      },
      {
        q: "¿Puedo pedir un sticker de más de 7 cm?",
        a: "Sí, se cotiza aparte. Escríbenos por WhatsApp con la medida y la cantidad que necesitas.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Cómo se paga un pedido?",
        a: "La compra en línea cobra el total. En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%.",
      },
      {
        q: "¿Qué pasa si mi pedido llega con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avísanos dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; el envío de regreso corre por tu cuenta.",
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "donde-imprimir-stickers-personalizados-mexico", "stickers-para-bodas-eventos-y-fiestas", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers", "cuanto-cuesta-imprimir-stickers", "menu-de-boda-personalizado", "como-pedir-invitaciones-personalizadas-para-eventos"],
  },
  {
    slug: "stickers-vinil-vs-papel-diferencias",
    title: "Stickers de vinil vs papel: cuál elegir para tu evento",
    metaTitle: "Stickers de vinil vs papel: ¿cuál te conviene?",
    description: `Stickers de vinil vs papel para bodas y fiestas: qué cambia con agua y sol. 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-12-10",
    intro:
      "Si vas a regalar o a preparar un detalle para una boda, unos XV años, un bautizo o un baby shower, elegir entre stickers de vinil y de papel cambia cómo aguanta la pieza en la mesa, en la copa o en la bolsita. Aquí te explicamos la diferencia, qué pasa con el agua y el hielo, cuándo conviene el vinil, cuánto cuesta y por qué en Yume trabajamos solo ese material.",
    sections: [
      {
        heading: "Stickers de vinil vs papel: la diferencia que importa",
        body: [
          "La diferencia entre stickers de vinil vs papel empieza en el material. Según la ficha de nuestros stickers, el vinil premium resiste el agua, el sol y los rayones, por eso es lo que usamos para detalles que se manipulan en la mesa, se guardan en una bolsita o acompañan una botella.",
          "Del papel no te damos cifras de duración: Yume no lo produce y no tenemos pruebas propias. Lo que describimos en esta guía corresponde al vinil que sí entregamos.",
        ],
      },
      {
        heading: "¿Qué pasa con una copa, un vaso o un frasco con hielo?",
        body: [
          "Usar un sticker de vinil de Yume en una copa, un vaso o un frasco con hielo es razonable como detalle de mesa, porque la ficha del producto lo marca como resistente al agua. No lo prometemos para remojo prolongado ni lavado intenso. Si tu caso es especial, lo revisamos por WhatsApp antes de producir.",
          "Para más ideas en celebraciones, revisa la guía de [stickers para bodas y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas) y la de [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados).",
        ],
      },
      {
        heading: "Cuándo conviene vinil y cuándo otro material",
        body: [
          "Conviene vinil cuando quieres un sticker con resistencia al agua, al sol y a rayones, como pide una botella, un termo, una laptop o una patineta. Si buscas otro material, en Yume no lo producimos: nuestros stickers son de vinil, y la tabla resume dónde encaja según esa ficha.",
        ],
        table: {
          headers: ["Dónde va el sticker", "Qué aporta el vinil de Yume"],
          rows: [
            ["Copa, vaso o frasco de recuerdo", "Resistencia al agua"],
            ["Botella de agua o termo", "Resistencia al agua y a rayones"],
            ["Laptop o patineta", "Resistencia a rayones"],
            ["Superficie expuesta al sol", "Resistencia al sol"],
          ],
        },
      },
      {
        heading: "Por qué en Yume trabajamos solo vinil",
        body: [
          "En Yume trabajamos solo vinil porque preferimos ofrecer un material que sabemos que aguanta. Lo encuentras en dos productos: uno para cualquier diseño, personaje o foto, y otro pensado para el logo de tu negocio. Los dos se piden por cantidad de piezas y reciben prueba digital antes de producirse.",
          "Para un detalle de boda, de XV años, de bautizo o de baby shower, el indicado es [Stickers de Vinil Personalizados](/productos/stickers-vinil-impermeable). Para la marca de tu empresa en un evento, mira [Stickers y Etiquetas con tu Logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Qué puedes convertir en un sticker de vinil para tu evento",
        body: [
          "Puedes convertir en sticker de vinil cualquier diseño, personaje o foto: la foto de tu mascota, el personaje favorito de quien cumple años o el diseño de tu celebración. Envíanos tu imagen, logo o idea en el formato que tengas, aunque no sea el ideal, y partimos de ahí para preparar tu pedido.",
          "Con la foto de tu perro o gato hacemos un sticker troquelado con su silueta. Para un personaje, mándanos la referencia. Puedes ver trabajos reales en nuestra [galería de stickers](/galeria) y conocer más sobre los [stickers personalizados para mascotas](/blog/stickers-personalizados-para-mascotas).",
        ],
      },
      {
        heading: "Corte y acabado: lo que sí puedes elegir",
        body: [
          "Al pedir stickers de vinil eliges el corte, troquelado o semitroquelado, el acabado, mate, brillante u holográfico, y el tamaño, chico, mediano o grande. El holográfico tiene un costo extra por pieza. El material no cambia con estas opciones: sigue siendo el mismo vinil premium.",
          "Si dudas entre los dos cortes, lee la comparación de [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          headers: ["Qué eliges", "Opciones"],
          rows: [
            ["Corte", "Troquelado o semitroquelado"],
            ["Acabado", "Mate, brillante u holográfico"],
            ["Tamaño", "Chico (hasta 4 cm), mediano (hasta 5.5 cm) o grande (hasta 7 cm)"],
          ],
        },
      },
      {
        heading: "Cuánto cuestan los stickers de vinil",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en Stickers de Vinil Personalizados y $${priceOf("stickers-logo-personalizado", 100)} en Stickers y Etiquetas con tu Logo. El mínimo es de 40 piezas en el primero y de 50 en el segundo. El precio cambia según el tamaño, y el precio por pieza baja desde la pieza 80 y otra vez desde la 500.`,
          `En tamaño chico, 150 piezas de Stickers de Vinil Personalizados cuestan $${priceOf("stickers-vinil-impermeable", 150)} y 200 piezas cuestan $${priceOf("stickers-vinil-impermeable", 200)}. La tabla compara ambos productos, y en la guía de [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers) puedes seguir leyendo sobre precios.`,
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 150, 200, 300], "es"),
        },
      },
      {
        heading: "Cómo pedirlos y cuándo llegan",
        body: [
          `Mándanos tu diseño por WhatsApp o pídelo desde la tienda. Te enviamos una prueba digital, normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. Desde que la apruebas, el pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
          `Si estás en Guadalajara, tu pedido puede estar listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. Producimos en Guadalajara y enviamos a todo México.`,
          "Consulta el detalle de [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados), la [comparación con imprentas online](/blog/yume-vs-imprentas-online-stickers) y la guía sobre [dónde imprimir stickers en México](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Los stickers de vinil llevan laminado?",
        a: "Sí. Todos llevan laminado BOPP de alta calidad, incluido sin costo extra. El acabado mate, brillante u holográfico se elige aparte.",
      },
      {
        q: "¿Se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla. A partir del mínimo de cada producto puedes elegir una cantidad o escribir la exacta que necesitas.",
      },
      {
        q: "¿Puedo pedir un sticker de más de 7 cm?",
        a: "Sí, se cotiza aparte. Escríbenos por WhatsApp con la medida y la cantidad que necesitas.",
      },
      {
        q: "¿Cuánto cuesta el envío a domicilio?",
        a: `El envío nacional cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. La compra en línea cobra el total.",
      },
      {
        q: "¿Qué hago si mi pedido llega con un defecto de fábrica?",
        a: "Avísanos dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú. En defectos de fábrica hacemos cambio, sin reembolso.",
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
    modifiedAt: "2026-12-03",
    intro:
      "Un menú de boda personalizado es una de las piezas de la papelería del evento, y se decide junto con el save the date, la invitación y los stickers. Esta guía te da un orden de decisiones, referencias de calendario, los datos que necesitas para cotizar y cómo pedirlo en Yume. Para tiempos y precios reales, cotizamos por WhatsApp.",
    sections: [
      {
        heading: "Menú de boda personalizado: qué es y qué piezas lo acompañan",
        body: [
          "Un menú de boda personalizado es la tarjeta con los platillos de tu banquete, diseñada con los nombres de los novios, la fecha y el estilo de tu evento. Forma parte de la papelería de boda, junto con el save the date, la invitación y los stickers.",
          "Las piezas dependen unas de otras: la lista de invitados define cuántas necesitas y el banquete define el texto del menú. Por eso el orden importa más que la fecha exacta de cada pedido.",
          "Yume cotiza el menú, las [invitaciones personalizadas para eventos](/blog/como-pedir-invitaciones-personalizadas-para-eventos) y los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) para cerrar sobres o sellar bolsitas.",
        ],
      },
      {
        heading: "Calendario hacia atrás: cuándo pedir cada pieza",
        body: [
          "Cuenta hacia atrás desde la fecha de tu boda. Como referencia de guías del sector, el save the date se envía entre 10 y 12 meses antes y las invitaciones unos 3 meses antes, aunque otras guías dan rangos distintos. El menú se define después de cerrar el banquete.",
          "Son rangos de referencia, no tiempos de producción de Yume. Para planear fechas, revisa [cuándo enviar las invitaciones](/blog/cuando-enviar-invitaciones-de-boda) y [cuándo pedir los souvenirs](/blog/cuando-pedir-souvenirs-de-boda). Si tu boda es pronto, escríbenos cuanto antes con tu fecha.",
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
          "Porque el texto del menú sale del banquete. Si apruebas un diseño de invitaciones y menú y después cambia un platillo, habría que ajustar piezas ya diseñadas. Fija primero los platillos definitivos con tu banquetero y después encarga la papelería que los acompaña.",
          "En las guías en español que revisamos, el menú casi no aparece en los plazos: la degustación se trata como un paso aparte y sin fecha de impresión.",
        ],
      },
      {
        heading: "¿Cambia el calendario si viajan tus invitados o es temporada alta?",
        body: [
          "Puede cambiar. Si tu boda es en temporada alta o tus invitados viajan, dínoslo al cotizar para tenerlo en cuenta al fijar el calendario. Las guías dan rangos distintos para estos casos, así que no hay una cifra única: confirma por WhatsApp los tiempos de cada pieza.",
        ],
      },
      {
        heading: "Si eres planner: cómo coordinar la papelería de varias bodas",
        body: [
          "Trata la papelería como un solo proyecto por cliente: reúne la lista de invitados, el menú definitivo y la referencia visual, y cotiza el conjunto en un solo mensaje por WhatsApp. Así recibes una propuesta con prueba digital y una línea de diseño común.",
          "Pide la prueba digital de cada pieza y confirma con tu cliente antes de aprobar. Si trabajas con varias bodas al año, escríbenos para coordinar cantidades y fechas de cada evento.",
          "Para más detalle, revisa la [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara) y cómo funciona la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Qué información necesitamos para cotizar tu menú de boda personalizado",
        body: [
          "Necesitamos cuatro cosas: la cantidad de menús, el texto exacto con los platillos en el orden en que se sirven, la fecha del evento y una idea de estilo. Si todavía no tienes todo definido, escríbenos igual y lo vamos completando contigo.",
          "La referencia visual importa sobre todo si quieres que el menú combine con las invitaciones u otra papelería del mismo evento. También ayuda saber si va solo, una tarjeta por lugar, o junto con el nombre del invitado o la mesa asignada, porque esa decisión cambia el diseño desde el inicio.",
          "Puedes enviarnos estos datos desde la [página de contacto](/contacto).",
        ],
      },
      {
        heading: "Un menú por invitado o uno por mesa",
        body: [
          "Un menú por invitado se coloca en cada lugar y cada persona lo tiene a la mano; uno por mesa se comparte entre quienes se sientan juntos. La diferencia principal está en la cantidad que pides y en cuánto texto cabe cómodo.",
          "Por invitado se ve más personal y permite incluir el nombre de cada persona en el mismo diseño. Por mesa pides menos piezas y funciona bien si el menú es corto o si prefieres un solo elemento decorativo al centro. Si dudas, cuéntanos el número de invitados y de mesas y te orientamos.",
          "Si en el banquete habrá opciones vegetarianas, sin gluten o para niños, decide si van en el mismo menú o en una línea aparte, para que el diseño no se sature.",
        ],
      },
      {
        heading: "Qué texto poner y cómo revisarlo",
        body: [
          "El texto lleva un título, como los nombres de los novios o la fecha, los tiempos de la comida en orden y los platillos de cada uno. Antes de enviarlo, confirma cada nombre con tu banquetero, porque el texto que mandes se imprime tal cual.",
          "Una estructura posible: entrada, sopa o crema, plato fuerte, postre y, si aplica, la bebida o el brindis. Entre más corto y claro el texto, más espacio queda para el diseño.",
          "Para revisar, pide a una segunda persona que lea el texto completo, sobre todo nombres propios, acentos y cantidades, y que el orden coincida con el que se va a servir.",
        ],
      },
      {
        heading: "El proceso de diseño y aprobación",
        body: [
          "El proceso tiene tres pasos: nos mandas tus datos, te enviamos una propuesta de diseño como prueba digital y, cuando la apruebas, pasa a producción. Antes de aprobar puedes pedir ajustes, como corregir el orden de los platillos o cambiar un color.",
          "La prueba digital existe para detectar erratas antes de imprimir, así que léela con la misma calma que el texto original.",
        ],
      },
      {
        heading: "Cómo combinar el menú con el resto de tu papelería",
        body: [
          "Usa la misma línea de diseño que tus invitaciones: mismos colores, misma tipografía y mismos detalles. Así la mesa, el sobre y la bolsita de regalo se leen como un solo conjunto y no como piezas compradas por separado, y evitas decidir el estilo desde cero.",
          "Para sellar bolsitas o cerrar sobres, revisa los [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas). Para el detalle que se lleva cada invitado, mira los [dulceros personalizados](/productos/dulceros-personalizados) y las ideas de [souvenirs de boda](/blog/souvenirs-de-boda-personalizados).",
          "También puedes sumar [tatuajes temporales para boda](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas) en la pista de baile y completar la mesa con [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados).",
        ],
      },
      {
        heading: "Cuándo cotizar tu papelería con Yume",
        body: [
          "Cotiza en cuanto tengas la fecha, una lista aproximada de invitados y el banquete cerrado, aunque falten ajustes menores. Escríbenos por WhatsApp con el tipo de evento, la fecha y las piezas que quieres, y te damos tiempos y precios reales para tu boda.",
          "Si dudas entre un diseño a medida y algo prediseñado, revisa [papelería personalizada frente a plantillas](/blog/papeleria-personalizada-vs-plantillas-genericas).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta el menú de boda personalizado?",
        a: "Se cotiza caso por caso según la cantidad y el diseño. Escríbenos por WhatsApp con tu fecha y número de menús y te preparamos la cotización.",
      },
      {
        q: "¿También hacen números de mesa?",
        a: "Sí, hacemos números de mesa. Cuéntanos cuántas mesas tendrás y pide la cotización junto con tus menús.",
      },
      {
        q: "¿Pueden cotizar place cards o programas?",
        a: "Pregúntanos por WhatsApp si podemos cotizar la pieza que necesitas para tu boda.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. La compra en línea cobra el total.",
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: "Sí. Producimos en Guadalajara y enviamos a cualquier parte de México.",
      },
      {
        q: "¿Qué pasa si mi pedido llega con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avísanos dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; el cliente paga ese envío.",
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "dulceros-personalizados"],
    relatedBlogSlugs: ["como-pedir-invitaciones-personalizadas-para-eventos", "cuando-enviar-invitaciones-de-boda", "souvenirs-de-boda-personalizados", "stickers-para-bodas-eventos-y-fiestas", "papeleria-personalizada-vs-plantillas-genericas", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "tatuajes-temporales-para-boda-eventos-y-fiestas", "detalles-de-mesa-boda-personalizados", "guia-wedding-planners-detalles-personalizados-guadalajara"],
    quoteMessage: "Hola, me interesa cotizar la papelería de mi boda (menú, invitaciones y stickers).",
  },
  {
    slug: "tarjetas-de-presentacion-consultorio",
    title: "Tarjetas de presentación para consultorio: cómo pedirlas",
    metaTitle: "Tarjetas de presentación para consultorio",
    description:
      "Tarjetas de presentación para consultorio: qué datos necesitas, cómo verificar tu cédula, la prueba digital y cómo cotizarlas junto con tu recetario.",
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-12-03",
    intro:
      "Si ya pediste tu recetario médico personalizado, es común querer tarjetas de presentación para consultorio con el mismo diseño: es algo que el paciente se puede llevar de la consulta, junto con la receta. Esta guía te explica qué datos preparar, cómo verificar tu cédula, qué conviene poner en la tarjeta y cómo es el proceso para cotizar la tuya en Yume.",
    sections: [
      {
        heading: "Qué datos necesitas para cotizar tus tarjetas de presentación de consultorio",
        body: [
          "Para cotizar tus tarjetas de presentación de consultorio necesitamos tu nombre completo, especialidad, número de cédula profesional (y de especialidad, si aplica), los datos de contacto del consultorio y la cantidad de tarjetas. Son datos que también preparas para tu recetario, así que si ya lo pediste, tienes buena parte lista.",
          "Los datos de contacto son la dirección del consultorio, el teléfono y, si quieres, redes sociales, correo o sitio web. Si trabajas en más de un consultorio, dinos cuál debe aparecer en la tarjeta o si prefieres una tarjeta distinta por cada lugar.",
          "Si ya tienes tu membrete o logo de una pieza anterior (como el recetario), dínoslo al cotizar: podemos usar el mismo diseño en la tarjeta para que ambas piezas se vean consistentes, en vez de armar algo nuevo desde cero.",
        ],
      },
      {
        heading: "Cómo verificar tu cédula profesional antes de imprimir",
        body: [
          "Antes de imprimir, copia el número de cédula tal como aparece en tu cédula oficial, sin reescribirlo de memoria. La cédula la tramita la Dirección General de Profesiones de la SEP, y el número exacto es el que debe ir impreso. Si tienes cédula de especialidad, confírmala por separado.",
          "Si tramitaste tu cédula en línea, la SEP la entrega en formato digital por correo electrónico. Según el boletín de la SEP, las cédulas físicas mantienen su vigencia, así que cualquiera de las dos sirve para tomar el número exacto.",
          "Un dígito equivocado queda impreso en las tarjetas. Por eso, cuando te enviemos la prueba digital, revisa el número de cédula contra tu documento antes de aprobar. Para saber qué datos lleva una receta, consulta [los datos obligatorios de una receta médica en México](/blog/datos-obligatorios-receta-medica-mexico).",
        ],
      },
      {
        heading: "Qué poner en la tarjeta de presentación (y qué dejar fuera)",
        body: [
          "Una tarjeta de consultorio funciona mejor con pocos datos y legibles: tu nombre, especialidad, número de cédula, teléfono, dirección y un medio de contacto digital. Es una recomendación de diseño, no una regla: tu colegio, institución o estado pueden pedir otros datos, así que confírmalo con ellos si trabajas bajo alguna.",
          "Deja fuera lo que cambia seguido. Si tu horario, tu teléfono o tus tarifas se actualizan cada pocos meses, no los imprimas en toda una tanda de tarjetas: prefiere un dato estable, como tu correo o un código QR a tu página o tu agenda en línea.",
          "Si usas un QR, pruébalo con tu celular en la prueba digital antes de aprobar. Cuida también que el texto sea de un tamaño cómodo de leer: el paciente puede revisar la tarjeta días después, en casa.",
        ],
      },
      {
        heading: "El proceso de diseño y aprobación de tu tarjeta",
        body: [
          "El proceso de tu tarjeta tiene cuatro momentos: nos mandas tus datos, armamos una propuesta de diseño, te enviamos una prueba digital y solo mandamos a producción cuando la apruebas. En la prueba puedes pedir ajustes, que es el momento de corregir cualquier dato antes de que se imprima.",
          "El proceso es el mismo si pides la tarjeta sola o junto con tu recetario en la misma cotización. Producimos en Guadalajara y enviamos a cualquier parte de México; los tiempos y el costo de tu pedido te los confirmamos al cotizar.",
        ],
      },
      {
        heading: "Por qué pedir tus tarjetas junto con tu recetario",
        body: [
          "Pedir tus tarjetas junto con tu recetario te permite usar un solo membrete para las dos piezas: misma tipografía, mismos colores y mismos datos. Tu consultorio se ve más consistente y no partes de cero con cada pieza, porque un mismo diseño sirve de base para ambas.",
          `Si ya tienes el membrete listo, el [recetario médico personalizado](/productos/recetario-medico-personalizado) de 100 hojas Media Carta cuesta $${recetarioPrice("sin-diseno")}. Si quieres que lo diseñemos contigo, cuesta $${recetarioPrice("con-diseno")}.`,
          "Si todavía no tienes tu recetario personalizado, puedes cotizar ambos juntos desde cero y armamos un solo diseño de membrete que funcione para las dos piezas. Para entender qué cambia entre las dos opciones, lee [recetario con diseño vs. sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno). Si estás en Guadalajara, mira también los [recetarios médicos personalizados en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Reseñas en Google: un complemento para tu consultorio",
        body: [
          "Si además quieres facilitar que tus pacientes dejen reseñas, Yume tiene una placa y un stand con NFC y código QR que se entregan ya programados con el enlace de reseñas de tu consultorio. Son de pago único, sin suscripción ni app, y se piden desde una pieza.",
          "La [placa NFC de reseñas](/productos/placa-resena-google-nfc) lleva adhesivo y el [stand de reseñas](/productos/stand-resena-google-nfc) se mantiene de pie, sin pegar. Los dos están disponibles en blanco o negro. Facilitan el paso para opinar, pero no garantizan reseñas. Conoce más sobre la [placa de reseñas para consultorios](/blog/placa-resenas-google-para-consultorios).",
        ],
      },
      {
        heading: "Cómo cotizar tus tarjetas de presentación por WhatsApp",
        body: [
          "Para cotizar tus tarjetas de presentación por WhatsApp, escríbenos con tus datos, la cantidad de tarjetas y, si lo tienes, tu logo o membrete. Se cotizan caso por caso, así que te respondemos con el precio de tu pedido en particular, no con una tarifa genérica.",
          "Para que la cotización salga rápida, ten a la mano lo que muestra esta tabla. Si aún no hay recetario, dinos y cotizamos ambas piezas juntas. También puedes ir a la [página de contacto](/contacto).",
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
        q: "¿Cómo empieza la producción si pido por WhatsApp?",
        a: "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%.",
      },
      {
        q: "¿Qué pasa si mi pedido tiene un defecto de fábrica?",
        a: "Procede solo el cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú. Consulta la [política de devoluciones](/politica-de-devoluciones).",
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
      {
        q: "¿La placa de reseñas sirve si el paciente no usa NFC?",
        a: "Sí. Lleva un código QR de respaldo ya impreso, así que el paciente puede escanearlo.",
      },
    ],
    relatedProductSlugs: ["recetario-medico-personalizado", "placa-resena-google-nfc", "stand-resena-google-nfc"],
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
    title: "Yume vs. imprentas de recetarios médicos: precios",
    metaTitle: "Imprentas de recetarios médicos: Yume y precios",
    description: `Imprentas de recetarios médicos vs. Yume: $${recetarioPrice("sin-diseno")} sin diseño, $${recetarioPrice("con-diseno")} con diseño, qué incluye y qué revisar al cotizar.`,
    category: "Guías",
    publishedAt: "2026-09-09",
    modifiedAt: "2026-12-03",
    intro:
      "Antes de cotizar tu recetario médico personalizado vale la pena saber qué incluye el precio que te dan, y no solo cuánto cuesta. En septiembre de 2026 revisamos los precios públicos de varias imprentas mexicanas de recetarios médicos y los comparamos contra los de Yume. Aquí encuentras los números, lo que incluye la opción de Yume y qué revisar en cualquier cotización, para que elijas con calma y sin sorpresas.",
    sections: [
      {
        heading: "¿Cómo comparamos otras imprentas con Yume?",
        body: [
          "Comparamos el precio público de un recetario médico personalizado y si ese precio incluye el diseño del membrete. En Yume tomamos como base el recetario de 100 hojas Media Carta. Los datos de las otras imprentas mexicanas vienen de sus propios sitios, revisados en septiembre de 2026.",
          "Son precios publicados directamente en el sitio de cada competidor a esa fecha, no estimaciones. Las partidas que revisamos van de 100 hojas a un bloque completo, así que antes de comparar números conviene fijarse en cuántas hojas trae cada una.",
          "Anotamos el diseño del membrete porque un recetario con tu nombre, tu especialidad, tu cédula y la dirección de tu consultorio necesita un diseño antes de imprimirse, y alguien tiene que hacerlo: tú, un diseñador externo o la imprenta.",
        ],
      },
      {
        heading: "¿Cuánto cobran las imprentas de recetarios médicos y cuánto Yume?",
        body: [
          `Las imprentas mexicanas que revisamos publicaban de $300 a $900 MXN por partida, en papel Bond u Opalina. En Yume, el recetario médico personalizado de 100 hojas Media Carta cuesta $${recetarioPrice("sin-diseno")} MXN con tu diseño listo, o $${recetarioPrice("con-diseno")} MXN con el diseño del membrete incluido.`,
          "La tabla pone las tres referencias lado a lado. Las dos opciones de Yume están en la ficha del [recetario médico personalizado](/productos/recetario-medico-personalizado).",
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
          "Incluye 100 hojas Media Carta (14 × 21.5 cm) en papel Bond 90 gr blanco, tu membrete con nombre, cédula, especialidad y dirección del consultorio, y una prueba digital que apruebas antes de producir. En la opción con diseño, armamos ese membrete contigo desde cero.",
          "Producimos sobre pedido, así que tu recetario se hace con tus datos y no sale de un stock genérico. Puedes enviarnos tu diseño en formato editable o pedirnos que lo diseñemos contigo.",
          "Si también piensas pedir una tarjeta de presentación, podemos usar el mismo membrete en las dos piezas. Lo explicamos en la guía de [tarjetas para tu consultorio](/blog/tarjetas-de-presentacion-consultorio).",
        ],
      },
      {
        heading: "¿Cuándo conviene la opción sin diseño o con diseño?",
        body: [
          "Elige sin diseño si ya tienes tu membrete en un archivo editable con logo, datos y distribución. Elige con diseño si es tu primer recetario personalizado, el que usas se ve anticuado o no tienes el archivo a la mano. La diferencia está en quién resuelve el membrete.",
          "Con diseño, nos das tus datos (nombre, cédula profesional, especialidad y dirección del consultorio), armamos una propuesta visual y la ajustamos contigo hasta que quede como quieres, antes de imprimir.",
          "Sin diseño es la ruta más directa cuando ese trabajo ya está hecho, por ejemplo con un diseñador o con una imprenta anterior. Tienes el detalle de ambas rutas en la guía [con diseño vs. sin diseño](/blog/recetario-medico-con-diseno-vs-sin-diseno).",
        ],
      },
      {
        heading: "¿Qué revisar al cotizar recetarios médicos?",
        body: [
          "Revisa cinco cosas: cuántas hojas trae la partida, el tamaño, el papel, si el diseño del membrete va incluido y si recibes una prueba digital antes de imprimir. Con esos datos comparas cotizaciones equivalentes, aunque el precio final cambie de una imprenta a otra.",
          "Cuando tengas la prueba, compara cada dato contra tu cédula y tus datos reales, en especial la cédula profesional y el teléfono. Con las 100 hojas ya impresas, un dato equivocado obliga a repetir el trabajo.",
          "Para ver qué datos van preimpresos y cuáles se llenan por paciente, revisa el [formato de receta médica](/blog/datos-obligatorios-receta-medica-mexico). Si todavía dudas entre papel y sistema, está la comparación de [recetario impreso vs. digital](/blog/recetario-medico-impreso-vs-digital).",
        ],
      },
      {
        heading: "¿Cómo se pide y se paga tu recetario médico?",
        body: [
          "Primero eliges la opción con diseño o sin diseño, en la tienda o por WhatsApp. La compra en línea cobra el total; en los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. Después compartes tu archivo o tus datos y revisas la prueba digital.",
          "Si hay un defecto de fábrica, aplica solo cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú. Puedes consultar la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "¿Cuánto tarda y cuánto cuesta el envío de un recetario?",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, el envío a domicilio toma ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles y la recolección en Casa Blanca toma ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. El envío a todo México cuesta $${NATIONAL_SHIPPING_PRICE} MXN.`,
          `Las compras de $${FREE_SHIPPING_THRESHOLD} MXN o más tienen envío y recolección gratis.`,
        ],
      },
      {
        heading: "¿Qué significa esta comparación para ti?",
        body: [
          `Lo que cambia entre cotizaciones no es solo el precio de impresión, sino quién resuelve el membrete. No encontramos, en las imprentas revisadas, ninguna que anunciara "diseñamos tu membrete contigo" dentro del costo. Eso es justo lo que cubre la opción con diseño de Yume.`,
          "Si ya tienes tu membrete resuelto, la opción sin diseño es la que te corresponde. Si no, escríbenos por WhatsApp con tus datos y te ayudamos a elegir. También puedes leer sobre [recetarios médicos en Guadalajara](/blog/recetarios-medicos-personalizados-guadalajara).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo cambiar de opción después de pedir?",
        a: "Sí. Puedes cambiar entre con diseño y sin diseño por WhatsApp, siempre antes de aprobar la prueba digital.",
      },
      {
        q: "¿La NOM-004 define un formato de receta?",
        a: "No. La NOM-004-SSA3-2012 no establece un formato específico de receta. Pide que las notas del expediente clínico lleven fecha, hora y nombre completo de quien las elabora, con letra legible. Es información general: confirma con tu colegio, tu estado o tu institución si te piden algo más.",
      },
      {
        q: "¿Los precios de las otras imprentas siguen vigentes?",
        a: "Son los precios públicos que revisamos en septiembre de 2026 y pueden cambiar. Confirma el precio actual en el sitio de cada imprenta antes de decidir.",
      },
      {
        q: "¿Puedo recoger mi recetario en Guadalajara?",
        a: `Sí. Hay ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca para recoger en la zona metropolitana de Guadalajara.`,
      },
      {
        q: "¿Atienden consultorios fuera de Guadalajara?",
        a: "Sí. Producimos en Guadalajara y enviamos a todo México. Como la aprobación del diseño se hace a distancia, el proceso es el mismo si tu consultorio está en Zapopan, Monterrey o en otra ciudad.",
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
    metaTitle: "Placa de reseñas de Google con NFC: qué es y precio",
    description:
      "Qué es una placa de reseñas de Google con NFC y QR, cómo funciona, qué incluye su precio y qué reglas de Google debes respetar al pedir reseñas.",
    category: "Guías",
    publishedAt: "2026-09-15",
    modifiedAt: "2026-12-03",
    intro:
      "Una placa de reseñas de Google con NFC y código QR lleva a tu cliente a la ficha correcta sin que tenga que buscar tu negocio. Aquí tienes qué es, cómo funciona, qué incluye su precio, qué revisar antes de comprarla, cómo elegir entre placa y stand y cómo pedir reseñas respetando las reglas de Google.",
    sections: [
      {
        heading: "Qué es una placa de reseñas de Google con NFC",
        body: [
          "Una placa de reseñas de Google con NFC es una pieza física con un chip y un código QR ligados al enlace de reseñas de tu negocio. Tu cliente acerca su teléfono o escanea el código y llega directo a la pantalla para escribir su opinión en tu ficha de Google.",
          "En Yume la encuentras como [placa de reseñas NFC](/productos/placa-resena-google-nfc) o como [stand de reseñas](/productos/stand-resena-google-nfc). La opinión siempre la escribe tu cliente, y lo que diga depende de su experiencia contigo.",
        ],
      },
      {
        heading: "Cómo funciona una placa de reseñas, paso a paso",
        body: [
          "Tu cliente acerca el teléfono a la placa, o escanea el código QR con la cámara, y se abre la pantalla de reseña de tu negocio. Ahí inicia sesión en su cuenta de Google, escribe lo que piensa y publica. Tú no tienes que dictarle el nombre ni pedirle que busque tu ficha.",
          "Si todavía no tienes lista tu ficha, empieza por [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas).",
        ],
      },
      {
        heading: "Cuánto cuesta una placa de reseñas de Google y qué incluye",
        body: [
          "El precio vigente de la placa y del stand de Yume aparece en la ficha de cada producto, junto con la opción de agregar tu logo. Es un pago único, sin suscripción, e incluye NFC, código QR impreso de respaldo y la programación con el enlace de reseñas de tu negocio.",
          "Revisa el precio en la página de la [placa NFC de reseñas](/productos/placa-resena-google-nfc) o del [stand NFC para mostrador](/productos/stand-resena-google-nfc). Para entender los modelos de cobro, lee sobre [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion).",
        ],
      },
      {
        heading: "Qué revisar antes de comprar una placa NFC de reseñas",
        body: [
          "Antes de comprar una placa NFC de reseñas, confirma cinco cosas: si el enlace se puede cambiar después, si hay renovación o mensualidad, cuánto se paga de envío, si trae código QR de respaldo y quién la deja programada. Así comparas el costo completo y no solo el precio de la pieza.",
          "Cuando la recibas, acerca un teléfono y escanea el QR para comprobar que los dos accesos abren la ficha de tu negocio. Si tienes dudas sobre cambios de enlace o envío, escríbenos desde la [página de contacto](/contacto).",
        ],
        table: {
          headers: ["Qué revisar", "Placa y stand de Yume"],
          rows: [
            ["Cambio de enlace", "Consúltalo con nosotros antes de pedir"],
            ["Renovación o mensualidad", "Pago único, sin suscripción"],
            ["Envío", "Revísalo antes de pagar"],
            ["QR de respaldo", "Ya va impreso"],
            ["Programación", "Se entrega con tu enlace de reseñas"],
          ],
        },
      },
      {
        heading: "Placa o stand NFC: cuál te conviene",
        body: [
          "La placa conviene si tienes un punto fijo donde pegarla, como mostrador, caja o pared, porque lleva adhesivo. El stand conviene si prefieres colocarlo de pie sobre un escritorio o una mesa, sin pegar nada, y moverlo cuando cambies de lugar. Los dos usan NFC y código QR.",
          "Aquí puedes ver [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume). Si también estás considerando una tarjeta, revisa la comparación de [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir).",
        ],
      },
      {
        heading: "Cómo conseguir más reseñas de Google: el método en tres pasos",
        body: [
          "Para conseguir más reseñas de Google de forma correcta, invita a todos tus clientes reales a contar su experiencia, dales un acceso directo a tu ficha con enlace, NFC o QR, y responde las opiniones que lleguen. La placa resuelve el acceso; la invitación y las respuestas siguen siendo tu trabajo.",
          "Si además quieres opiniones privadas para mejorar, puedes [hacer una encuesta de satisfacción](/blog/como-hacer-una-encuesta-de-satisfaccion-del-cliente), sin usarla para decidir a quién le pides una reseña.",
        ],
      },
      {
        heading: "Cuándo pedir la reseña y qué decir",
        body: [
          "Menciona la reseña al terminar la atención, con una sola frase y sin presionar. Por ejemplo: «Si quieres contar cómo te fue, aquí puedes dejar tu reseña, ahora o cuando prefieras». No pidas una calificación ni un texto específico, y deja claro que tu cliente puede decir que no.",
          "Esto importa cuando tienes una placa en el mostrador o en la mesa: la política de Google indica que no se debe exigir ni presionar a los clientes para que reseñen mientras están en el establecimiento, ni pedirles que incluyan contenido específico.",
        ],
      },
      {
        heading: "NFC y QR juntos, no uno u otro",
        body: [
          "El NFC abre el enlace al acercar el teléfono, sin instalar nada, siempre que el equipo tenga NFC y esté activado. El código QR es el respaldo: se escanea con la cámara cuando el NFC no está disponible. Con los dos en la misma pieza, tu cliente elige cómo entrar.",
          "Para ver el detalle, tenemos la comparación de [placa NFC contra QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) y la explicación de [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
        ],
      },
      {
        heading: "Dónde colocar la placa NFC de reseñas",
        body: [
          "Coloca la placa en un punto visible donde tu cliente ya recibió el servicio: junto a la caja, en el mostrador de recepción, en la mesa o en el escritorio del consultorio. El QR debe quedar descubierto para poder escanearlo y la placa al alcance de la mano para acercar el teléfono.",
          "Hay más ejemplos de ubicación en [dónde poner la placa](/blog/donde-poner-placa-resenas-google).",
        ],
      },
      {
        heading: "Qué no hacer: las reglas de Google sobre pedir reseñas",
        body: [
          "Google permite pedir reseñas de experiencias auténticas, siempre sin incentivos ni intentos de influir en la calificación o el contenido. Su política prohíbe ofrecer pagos, descuentos o productos gratis a cambio de publicar, cambiar o retirar una reseña. También prohíbe desalentar las opiniones negativas o pedir selectivamente las positivas.",
          "Puedes revisar más casos en la guía de [reglas de reseñas de Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas).",
        ],
      },
      {
        heading: "Cómo responder las reseñas que lleguen",
        body: [
          "Responde tanto las reseñas buenas como las malas, con un tono amable y profesional y en pocas líneas. Google recomienda hacerlo para mostrar que la opinión del cliente importa. Ante una crítica, contesta pronto, ofrece una disculpa cuando corresponda y no publiques datos privados de quien la escribió.",
        ],
      },
      {
        heading: "Para qué negocios sirve una placa de reseñas",
        body: [
          "Una placa de reseñas sirve a negocios locales con un punto de atención, como restaurantes, consultorios, salones y barberías. También a quienes trabajan en eventos, como wedding planners y proveedores, que pueden tener el stand en su oficina o mesa de trabajo y compartirlo cuando un cliente quiera contar su experiencia.",
          "Tenemos guías por giro: [placa para restaurantes](/blog/placa-resenas-google-para-restaurantes), [placa para consultorios](/blog/placa-resenas-google-para-consultorios), [salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias) y [planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos).",
        ],
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["placas-resenas-google-pago-unico-vs-suscripcion", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-usar-placa-resenas-google-yume", "como-configurar-perfil-de-google-y-pedir-resenas", "placa-nfc-funciona-iphone-android", "donde-poner-placa-resenas-google", "que-si-y-que-no-pedir-resenas-google-politicas", "tarjeta-nfc-resenas-google-que-elegir", "placa-resenas-google-para-consultorios", "placa-resenas-google-para-restaurantes", "placa-resenas-google-para-salones-esteticas-y-barberias", "placa-resenas-google-para-planners-y-eventos", "como-hacer-una-encuesta-de-satisfaccion-del-cliente"],
    faq: [
      {
        q: "¿Qué es un google review stand?",
        a: "Es el nombre en inglés con el que se busca un soporte de reseñas de Google. En Yume corresponde al stand de reseñas con NFC y QR.",
      },
      {
        q: "¿Una placa NFC garantiza más reseñas o una mejor calificación?",
        a: "No. Facilita el acceso a tu ficha, pero cada cliente decide si opina y qué escribe.",
      },
      {
        q: "¿Mis clientes necesitan una cuenta de Google?",
        a: "Sí. Según la ayuda de Google Business Profile, hay que iniciar sesión en una cuenta de Google para dejar una reseña.",
      },
      {
        q: "¿Necesito una app para usar la placa de Yume?",
        a: "No. La placa y el stand de Yume funcionan sin una app propia que tengas que contratar o administrar.",
      },
      {
        q: "¿Puedo pedir una sola pieza?",
        a: "Sí. La placa y el stand se venden desde una pieza, en blanco o negro.",
      },
      {
        q: "¿Puedo ponerle a mi equipo una meta de reseñas?",
        a: "No conviene hacerlo: la política de Google incluye como conducta prohibida que el comercio pida a su personal solicitar un número determinado de reseñas.",
      },
      {
        q: "¿Puedo compartir el acceso sin tener la placa enfrente?",
        a: "Sí. Google menciona en su ayuda que puedes recordar a tus clientes que pueden dejar reseñas compartiendo un enlace o un código QR de tu ficha.",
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
    modifiedAt: "2026-12-03",
    intro:
      "En Yume, el NFC y el QR de tu placa de reseñas de Google se configuran con el enlace de tu negocio desde que la producimos: la sacas de la caja y está lista para que tus clientes la usen. Esta guía te explica, paso a paso, qué nos mandas, cómo la pruebas, dónde la pones y qué hacer si algo cambia en tu negocio.",
    sections: [
      {
        heading: "Qué necesitamos de ti antes de producir tu placa de reseñas de Google",
        body: [
          "Solo necesitamos el enlace de tu reseña de Google o, si no lo tienes a la mano, el nombre exacto de tu negocio tal como aparece en Google. Te lo pedimos por WhatsApp después de tu compra, y con eso programamos el NFC y generamos el código QR antes de producir tu placa.",
          "Mientras más preciso sea el dato, mejor: si tu negocio comparte nombre con otros, mándanos el enlace directo o la dirección de tu ficha para que la placa lleve a la correcta. Para eso existe este paso: tus clientes no tendrán que buscarte entre resultados parecidos.",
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
        heading: "Cuántas piezas puedes pedir y si tu placa de reseñas tiene mensualidad",
        body: [
          "Puedes pedir tu placa o tu stand desde una sola pieza, con un pago único. No hay mensualidad, no necesitas descargar una aplicación y no creas una cuenta con nosotros. La entregamos ya programada con el enlace de reseñas de tu negocio y con el código QR impreso.",
          "Las dos versiones también se pueden pedir con tu logo. Revisa las opciones de la [placa NFC con QR](/productos/placa-resena-google-nfc) o del [stand NFC con QR](/productos/stand-resena-google-nfc). Si estás comparando formas de cobro, tenemos una guía de [pago único vs suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion).",
        ],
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
          "El QR existe como respaldo: sirve cuando el teléfono tiene el NFC desactivado o cuando la persona prefiere usar la cámara. Por eso conviene que el código quede visible y sin tapar, aunque el NFC sea la vía más rápida. Puedes ver la comparación de [placa NFC vs QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas) y la guía sobre [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
          "Puedes mencionarla al pagar, al recoger un pedido o al terminar una consulta. Una frase breve y neutral basta: «Puedes dejarnos tu reseña acercando tu teléfono a la placa».",
        ],
      },
      {
        heading: "Dónde colocar tu placa para que se use",
        body: [
          "Colócala donde tu cliente esté cerca de ti al cerrar su visita: junto a la caja, en el mostrador de recepción, en la mesa al llegar la cuenta o en el escritorio al terminar una consulta. Evita esquinas o paredes alejadas, donde nadie se detiene.",
          "Cuida que el frente de la placa no quede detrás de objetos, tarjeteros o cables, porque el NFC se lee acercando el teléfono y el QR necesita verse completo. Revisa de vez en cuando que siga limpia y a la vista.",
          "Para elegir el punto exacto, revisa [dónde poner tu placa](/blog/donde-poner-placa-resenas-google). También tenemos guías para [consultorios](/blog/placa-resenas-google-para-consultorios), [restaurantes](/blog/placa-resenas-google-para-restaurantes), [salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias) y [eventos](/blog/placa-resenas-google-para-planners-y-eventos).",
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
          "Colocar la placa es el primer paso: facilita que tu cliente llegue a la pantalla de reseña, pero no garantiza que la escriba. Lo que sigue es acostumbrarte a mencionarla con todos tus clientes, sin escoger a quién, como parte normal de cada visita.",
          "Si tu ficha de negocio aún no está lista, revisa cómo [configurar tu perfil de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas). Para ideas de cuándo y cómo pedirlas, lee cómo [conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr) con NFC y QR, y consulta [qué pedir y qué evitar](/blog/que-si-y-que-no-pedir-resenas-google-politicas).",
          "Y para conocer mejor a tus clientes, puedes [hacer una encuesta de satisfacción](/blog/como-hacer-una-encuesta-de-satisfaccion-del-cliente).",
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
      {
        q: "¿Puedo pedir la placa o el stand con mi logo?",
        a: "Sí. Tanto la Placa como el Stand tienen opción con el logo de tu negocio, que puedes consultar en su página de producto.",
      },
      {
        q: "¿Qué hace mi cliente si su NFC está apagado?",
        a: "Puede abrir la cámara de su teléfono y escanear el código QR impreso, que lleva a la misma pantalla de reseña.",
      },
    ],
    relatedProductSlugs: ["placa-resena-google-nfc", "stand-resena-google-nfc"],
    relatedBlogSlugs: ["placas-resenas-google-pago-unico-vs-suscripcion", "como-conseguir-mas-resenas-de-google-nfc-qr", "placa-nfc-vs-codigo-qr-impreso-resenas", "como-configurar-perfil-de-google-y-pedir-resenas", "donde-poner-placa-resenas-google", "placa-nfc-funciona-iphone-android", "que-si-y-que-no-pedir-resenas-google-politicas", "placa-resenas-google-para-consultorios", "placa-resenas-google-para-restaurantes", "placa-resenas-google-para-salones-esteticas-y-barberias", "placa-resenas-google-para-planners-y-eventos", "como-hacer-una-encuesta-de-satisfaccion-del-cliente"],
  },
  {
    slug: "papeleria-personalizada-vs-plantillas-genericas",
    title: "Papelería personalizada vs. plantillas genéricas",
    metaTitle: "Papelería personalizada vs. plantillas genéricas",
    description:
      "Papelería personalizada vs. plantillas genéricas: qué cambia en una boda, un evento o tu marca y cuándo conviene el diseño a medida.",
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-12-10",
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
        a: `100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} MXN.`,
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
    title: "Stickers para empaques de negocio: guía y qué pedir",
    description:
      "Stickers para empaques de negocio y eventos: dónde pegarlos, tamaños, cortes, acabados, qué archivo mandar y cómo pedir tu prueba digital.",
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-12-10",
    intro:
      "El empaque es uno de los puntos de contacto más fáciles de mejorar: no necesitas cambiar tu caja o tu bolsa, basta con cerrarla o decorarla con un sticker que lleve tu logo, tu nombre o el de los festejados. Esta guía de stickers para empaques de negocio y de evento cubre usos, tamaños, opciones, archivos y cómo cotizar.",
    sections: [
      {
        heading: "Para qué sirven los stickers para empaques de negocio",
        body: [
          "Los stickers para empaques de negocio sirven para cerrar una bolsa o una caja, identificar el producto y darle un detalle de marca sin cambiar el empaque. Se colocan en la solapa, la tapa o el frente, y pueden usarse igual en una tienda, un regalo de boda o un kit de bienvenida.",
          "Algunos usos son sellar la solapa de una bolsa de papel o kraft, cerrar una caja de cartón, identificar la tapa de un frasco o pegarlo directo en el producto. Si vendes piezas artesanales, revisa las [etiquetas para velas y jabones](/blog/etiquetas-personalizadas-velas-jabones-productos-artesanales). Si vendes en bazares, revisa las [etiquetas para bazares](/blog/etiquetas-personalizadas-bazares-emprendedores-guadalajara).",
        ],
      },
      {
        heading: "Cómo colocar el sticker según el tipo de empaque",
        body: [
          "Cada empaque pide un lugar distinto: en una bolsa el sticker va en la solapa para sellarla, en una caja de regalo sobre la tapa o el cierre, y en una tarjeta o un detalle para invitados en una esquina o al centro. Elige el sitio antes de definir el tamaño.",
        ],
        table: {
          headers: ["Empaque", "Dónde va el sticker", "Qué logra"],
          rows: [
            ["Bolsa de papel o kraft", "Sobre la solapa", "Sella la bolsa y muestra tu marca"],
            ["Caja de cartón o de regalo", "En la tapa o en el cierre", "Cierra la caja y la identifica"],
            ["Frasco o producto", "En la tapa o directo en el producto", "Etiqueta el producto"],
            ["Tarjeta o detalle para invitados", "En una esquina o al centro", "Personaliza el detalle"],
          ],
        },
      },
      {
        heading: "Stickers para empaques de eventos: bodas, regalos y kits",
        body: [
          "En un evento, el sticker convierte un empaque simple en un detalle planeado: sella la bolsa de recuerdos, cierra la caja de regalo o identifica el kit de bienvenida con el nombre de los festejados o el logo de la empresa. Así cada recuerdo llega identificado a manos de tus invitados.",
          "Sirve para bodas, bautizos, XV años, baby showers, posadas y eventos de empresa. Si organizas eventos para otras personas, puedes pedir un diseño distinto para cada uno. Encuentra más ideas de [stickers para bodas y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas).",
          "Si además piensas en un detalle para la mesa de dulces, mira nuestros [dulceros personalizados](/productos/dulceros-personalizados): puedes repetir los colores y el nombre del sticker para que todo se vea coordinado.",
        ],
      },
      {
        heading: "Qué tamaño de sticker elegir para tus empaques",
        body: [
          "En Yume puedes elegir entre tres tamaños de sticker: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. El precio por pieza cambia según el tamaño: el chico es la base, y el mediano y el grande suman un monto a cada sticker.",
          "El tamaño se elige en la página del producto, junto con el corte y el acabado. Para entender el presupuesto, consulta [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
          ],
        },
      },
      {
        heading: "Stickers con logo o de vinil para tus empaques",
        body: [
          "Para el logo de tu negocio o de tu evento están los stickers y etiquetas con logo, que se piden desde 50 piezas. Para convertir un personaje, una mascota o una foto en sticker están los stickers de vinil personalizados, desde 40 piezas. La elección depende de tu diseño.",
          "Conoce los [stickers con tu logo](/productos/stickers-logo-personalizado) y los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), o mira trabajos en nuestra [galería](/galeria). Si dudas entre materiales, está la comparación de [vinil contra papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Etiquetas personalizadas para empaques: qué pedir",
        body: [
          "Al pedir define cuatro cosas: la forma de corte, el acabado, la cantidad y el tamaño. En Yume eliges corte troquelado o semitroquelado, y acabado mate, brillante u holográfico. La cantidad puede ser cualquier número entero a partir del mínimo del producto que elijas.",
          "Para elegir el corte, compara [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Si todavía decides cuántas piezas necesita tu marca, revisa los [stickers según tu marca](/blog/stickers-para-marca-pequena-vs-grande).",
        ],
      },
      {
        heading: "Qué archivo mandar y cómo funciona la prueba digital",
        body: [
          "Puedes mandar tu logo por WhatsApp en PNG, PDF, AI o SVG con fondo transparente. Antes de imprimir recibes una prueba digital para revisar el diseño, y nada se produce sin tu aprobación. Es el momento de confirmar que tu nombre, tu logo o la fecha aparezcan como los quieres.",
          "En los stickers de vinil, la prueba digital llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes.",
        ],
      },
      {
        heading: "Tiempos y cotización por WhatsApp",
        body: [
          "Para cotizar, escríbenos por WhatsApp con tu logo, la cantidad y el tamaño que buscas. Producimos en Guadalajara y enviamos a todo México, así que puedes pedir para un evento local o para uno en otro estado. Si tu empaque lleva fecha, pide con tiempo.",
          "Antes de fijar tu fecha, revisa los [tiempos de un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados). Para otras dudas están las [preguntas frecuentes](/preguntas-frecuentes).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-para-marca-pequena-vs-grande", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados", "dulceros-personalizados-guadalajara", "troquelado-vs-semitroquelado-stickers"],
    faq: [
      {
        q: "¿Los stickers se venden por planilla?",
        a: "No. Se venden por cantidad de piezas, así que pides la cantidad exacta que necesitas.",
      },
      {
        q: "¿Los stickers llevan laminado?",
        a: "Sí. Todos nuestros stickers llevan laminado BOPP de alta calidad, incluido sin costo extra.",
      },
      {
        q: "¿Los stickers para empaques resisten el agua?",
        a: "Los stickers y etiquetas con tu logo son resistentes al agua. Los stickers de vinil personalizados resisten el agua, el sol y los rayones.",
      },
      {
        q: "¿El acabado holográfico cuesta más?",
        a: "Sí. El acabado holográfico suma un costo extra por cada pieza.",
      },
      {
        q: "¿Puedo pedir stickers de más de 7 cm?",
        a: "En los stickers de vinil, si necesitas una medida más grande o algo específico, escríbenos por WhatsApp con la medida y la cantidad para cotizarlo aparte.",
      },
      {
        q: "¿Qué pasa si todavía no tengo un logo?",
        a: "Podemos ayudarte a construir uno simple para arrancar. Escríbenos por WhatsApp.",
      },
    ],
  },
  {
    slug: "stickers-para-marca-pequena-vs-grande",
    title: "Stickers para marca pequeña vs grande: cuántos pedir",
    metaTitle: "Stickers para marca pequeña vs grande",
    description: `Stickers para marca pequeña o grande: cuántos pedir según tu etapa o evento. 100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)}, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-09-23",
    modifiedAt: "2026-12-10",
    intro:
      "Una marca que recién arranca y una que ya vende seguido no necesitan la misma cantidad de stickers, y un evento tampoco: una boda de 80 invitados, una posada de empresa o un regalo para alguien especial piden otra cuenta. En Yume se vende por cantidad de piezas, no por planilla, así que puedes pedir lo que realmente necesitas. Aquí te explicamos cómo elegir la cantidad correcta según tu etapa, qué cuesta cada opción y qué esperar del proceso.",
    sections: [
      {
        heading: "Stickers para marca pequeña: empieza con el mínimo",
        body: [
          `Si tu marca es pequeña, puedes empezar con el mínimo: 50 piezas de [stickers con tu logo](/productos/stickers-logo-personalizado) por $${priceOf("stickers-logo-personalizado", 50)} o 40 piezas de [stickers de vinil](/productos/stickers-vinil-impermeable) por $${priceOf("stickers-vinil-impermeable", 40)}, en tamaño chico. Es una forma de probar tu diseño sin comprometerte a un pedido grande.`,
          "Después puedes repetir el mismo diseño sin volver a empezar. Si los quieres para sellar una bolsa de regalo, cerrar una caja o acompañar un pedido, revisa las ideas de [stickers para empaques](/blog/stickers-para-empaques-de-negocio).",
        ],
      },
      {
        heading: "Si tu marca ya vende seguido: cómo calcular el total",
        body: [
          `Si tu marca ya vende seguido, calcula el total según las piezas, el tamaño y el acabado. El precio por pieza baja desde la pieza 80 y otra vez desde la 500. 100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} con tu logo y $${priceOf("stickers-vinil-impermeable", 100)} en vinil personalizado.`,
          "La tabla de abajo muestra cantidades típicas con precios tomados del catálogo. En los stickers de vinil puedes elegir una cantidad del selector o escribir la cantidad exacta que necesitas.",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Etiquetas con logo o stickers de vinil: cuál elegir",
        body: [
          "La diferencia principal está en el uso: Stickers y Etiquetas con tu Logo está pensado para el logo de tu negocio, y Stickers de Vinil Personalizados para cualquier diseño, personaje, mascota o foto. Según la ficha, es el mismo tipo de vinil, con distinto mínimo y escalón de precio.",
          "En los dos eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico, este último con un costo extra por pieza. El laminado BOPP va incluido. Para decidir, revisa [troquelado vs. semitroquelado](/blog/troquelado-vs-semitroquelado-stickers) y [vinil vs. papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Stickers para un evento o un regalo: cuenta invitados",
        body: [
          "Para una boda, un bautizo, unos XV años o una posada, cuenta personas en lugar de ventas: una pieza por invitado si va en bolsitas o botellas, y una por sobre si sellas invitaciones. A ese número súmale las que quieras para mesas, letreros y fotos.",
          "El sticker puede llevar el nombre, la fecha o el tema de la celebración. Si tu cuenta queda por debajo del mínimo, se pide el mínimo del producto. Para ver usos, tamaños y formatos, visita la guía de [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Cuánto tarda y cómo se entrega tu pedido",
        body: [
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago. Desde que la apruebas, el pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
          `El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y la recolección en sucursal $${CASABLANCA_PRICE}; en compras de $${FREE_SHIPPING_THRESHOLD} o más, ambos son gratis. Si tu pedido tiene fecha fija, pide con margen. Hay más detalles en la guía sobre [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).`,
        ],
      },
      {
        heading: "Cómo cotizar tus stickers",
        body: [
          "Para cotizar, mándanos por WhatsApp tu logo o diseño, la cantidad y el tamaño que buscas. Te preparamos una prueba digital y no se produce nada hasta que la apruebas. Producimos en Guadalajara y enviamos a todo México. Si aún no tienes diseño, cuéntanos para qué lo quieres.",
          "También puedes ver [trabajos en la galería](/galeria) o comparar opciones en la guía sobre [dónde imprimir stickers](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    faq: [
      {
        q: "¿El precio cambia según el tamaño?",
        a: "Sí. Hay tres tamaños: chico (hasta 4 cm), mediano (hasta 5.5 cm) y grande (hasta 7 cm), y el precio por pieza sube con el tamaño.",
      },
      {
        q: "¿Y si necesito un sticker de más de 7 cm?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Los stickers resisten el agua?",
        a: "Los stickers de vinil son resistentes al agua, al sol y a rayones, y las etiquetas con tu logo son resistentes al agua, según la ficha de cada producto.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker de vinil troquelado con su silueta.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "La producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Qué pasa si mi pedido tiene un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avísanos dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; ese envío corre por tu cuenta.",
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
    modifiedAt: "2026-12-10",
    intro:
      "Un sticker con el nombre de los novios, la fecha o el tema de la fiesta convierte una bolsita o una caja de recuerdo en un detalle que se ve planeado. Esta guía explica cómo usar stickers para bodas, eventos y fiestas en bolsitas de recuerdo, cajas, sobres y botellas, qué formato y tamaño pedir, cuánto cuestan y con qué anticipación encargarlos.",
    sections: [
      {
        heading: "Stickers para bodas, eventos y fiestas: por qué hacen especial un recuerdo",
        body: [
          "Un sticker personalizado con nombres, fecha o tema convierte un recuerdo genérico en un detalle hecho para tu evento. Sirve como sello o etiqueta en bolsitas, cajas, sobres, frascos y botellas, y se pide por pieza para bodas, XV años, bautizos, baby showers, graduaciones y fiestas infantiles.",
          "Crónica describe una tendencia hacia recuerdos de autor, funcionales y con estética propia, donde una etiqueta sobria personaliza el detalle. Un sticker con nombres o fecha cumple ese papel.",
          "Si todavía estás eligiendo el recuerdo que llevará tu sticker, mira estas [ideas de souvenirs de boda](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Stickers personalizados para bolsitas de recuerdo",
        body: [
          "Para sellar una bolsita de recuerdo puedes pedir un sticker con las iniciales de los novios, la fecha o el nombre de la festejada. Se vende por cantidad de piezas, no por planilla, y antes de imprimir recibes una prueba digital para revisar tu diseño.",
          "Boda: iniciales de los novios y fecha para bolsitas de detalle, sobres de invitación o frascos de la mesa de dulces.",
          "XV años: el nombre de la festejada o el tema de la fiesta en bolsitas, botellas y recuerdos.",
          "Baby shower, bautizo o primera comunión: el nombre del festejado o un ícono del tema en cajitas y bolsas de recuerdo.",
          "Fiesta infantil: el personaje o diseño del tema en dulceros y bolsitas sorpresa.",
          "Despedida de soltera o evento de empresa: una frase, un logo o el nombre del evento en botellas y regalos para los asistentes.",
        ],
      },
      {
        heading: "Cajas de recuerdo y otros empaques",
        body: [
          "En una caja de recuerdo, el sticker funciona como sello o como etiqueta con el nombre del evento. También se usa en sobres de invitación, frascos de la mesa de dulces y botellas del brindis. El vinil de Yume resiste agua, sol y rayones.",
          "Para comparar materiales, revisa la guía de [stickers de vinil vs. papel](/blog/stickers-vinil-vs-papel-diferencias). Si el recuerdo es un dulcero, mira los [dulceros para bodas](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower), y si el sticker irá en los frascos, las ideas de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda).",
        ],
      },
      {
        heading: "Qué formato pedir según el empaque",
        body: [
          "Al pedir eliges el corte, troquelado o semitroquelado, y el acabado: mate, brillante u holográfico, este último con costo extra por pieza. Todos llevan laminado BOPP de alta calidad sin importar el acabado. Para un monograma usa etiquetas con logo; para ilustraciones o fotos, stickers de vinil.",
          "Para entender la diferencia entre cortes, lee [troquelado vs. semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "Puedes pedir tu monograma como [etiquetas con tu logo](/productos/stickers-logo-personalizado) y tus personajes, fotos o ilustraciones como [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). En la [galería de trabajos](/galeria) hay ejemplos reales.",
        ],
      },
      {
        heading: "Tamaños de stickers para bodas y fiestas",
        body: [
          "Hay tres tamaños de stickers para bodas y fiestas: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. El precio por pieza cambia según el tamaño. Si necesitas en vinil una medida mayor o algo específico, se cotiza por WhatsApp.",
          "El tamaño se elige al pedir, junto con el corte y el acabado, tanto en etiquetas con logo como en stickers de vinil.",
        ],
      },
      {
        heading: "Cómo cuadrar el sticker con la paleta del evento",
        body: [
          "Para que el sticker combine con tu evento, usa la misma paleta, tipografía e iniciales de la invitación y el menú. Mándanos tu diseño armado, o los nombres, la fecha y los colores, y revisa en la prueba digital cómo queda antes de imprimir.",
          "Estas guías te ayudan con el resto de las piezas: [invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos), [menú de boda personalizado](/blog/menu-de-boda-personalizado) y [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados). Para los invitados, también hay [tatuajes temporales para fiestas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas).",
          "Si organizas el evento de una clienta, mándanos el diseño y la cantidad: trabajamos con prueba digital y trato directo por WhatsApp. También tenemos una [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cuántos stickers pedir y cuánto cuestan",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con tu logo y $${priceOf("stickers-vinil-impermeable", 100)} en stickers de vinil. El mínimo es de 50 piezas en etiquetas con logo y de 40 en vinil, así que puedes pedir una cantidad cercana a tus invitados o mesas.`,
          "Para planear el total de recuerdos, revisa [cuántos souvenirs pedir](/blog/cuantos-souvenirs-pedir-por-evento). Esta es la tabla de precio por cantidad y tamaño:",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cuánto tarda y con cuánta anticipación pedirlo",
        body: [
          `La producción y entrega a domicilio toman de ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles desde que apruebas la prueba digital, en cualquier parte de México. La prueba llega normalmente en un máximo de 24 horas después del pago. Para recoger en una sucursal Casa Blanca de Guadalajara son de ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
          `${EVENT_LEAD.es} Para organizar tus fechas, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda) y [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).`,
          `El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y la recolección en sucursal $${CASABLANCA_PRICE}; en compras de $${FREE_SHIPPING_THRESHOLD} o más, ambos son gratis.`,
        ],
      },
      {
        heading: "Dónde imprimir tus stickers y cómo cotizar",
        body: [
          "Puedes pedir tus stickers a Yume: producimos en Guadalajara y enviamos a todo México. Para cotizar, mándanos por WhatsApp los nombres, la fecha, el estilo o los colores, o tu diseño ya armado, junto con la cantidad. No se produce nada hasta que apruebas la prueba digital.",
          "Si quieres revisar qué considerar antes de elegir proveedor, lee [dónde imprimir stickers personalizados](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo pedir stickers con una foto o un personaje para la fiesta?",
        a: "Sí, en stickers de vinil. Mándanos la referencia del personaje y preparamos una prueba digital. Con la foto de tu perro o gato podemos hacer un sticker troquelado con su silueta.",
      },
      {
        q: "¿En qué se diferencian las etiquetas con logo y los stickers de vinil?",
        a: "Usan el mismo tipo de vinil, con distinto mínimo y precio. Las etiquetas con logo están pensadas para un logo; los stickers de vinil, para cualquier diseño, personaje, mascota o foto.",
      },
      {
        q: "¿También hacen números de mesa para boda?",
        a: "Sí, hacemos números de mesa. Escríbenos por WhatsApp para cotizarlos junto con tus stickers.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "En pedidos por WhatsApp, la producción empieza con un anticipo del 50%. En la compra en línea se cobra el total.",
      },
      {
        q: "¿Qué pasa si mi pedido llega con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; el envío lo paga el cliente.",
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["souvenirs-de-boda-personalizados", "mesa-de-dulces-para-boda", "cuando-pedir-souvenirs-de-boda", "tatuajes-temporales-para-boda-eventos-y-fiestas", "menu-de-boda-personalizado", "como-pedir-invitaciones-personalizadas-para-eventos", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "stickers-vinil-vs-papel-diferencias", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers", "donde-imprimir-stickers-personalizados-mexico"],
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
    modifiedAt: "2026-12-10",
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
        a: "Compra [tatuajes de 5 x 5 cm](/productos/tatuajes-temporales-personalizados) en línea desde $7.50 por pieza, con mínimo de 40. El precio por pieza baja desde las piezas 200, 1,000, 1,500 y 3,000; otros tamaños se cotizan por WhatsApp.",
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
    modifiedAt: "2026-12-10",
    intro:
      "Si buscas dónde mandar hacer stickers personalizados para un evento o un regalo, tienes tres caminos: plataformas internacionales de impresión, marketplaces con catálogo y un estudio que diseña contigo. Esta guía los compara con criterios claros, explica qué stickers pedir para cada ocasión y cómo funciona el proceso para imprimirlos en línea en México, sin comprar equipo ni ir a una imprenta física.",
    sections: [
      {
        heading: "Dónde mandar hacer stickers personalizados: plataforma, marketplace o estudio",
        body: [
          "Para un evento o un regalo con fecha, conviene mandar hacer los stickers donde te den prueba digital, tirada corta y producción en México. Las plataformas internacionales, los marketplaces y un estudio con diseño sirven para cosas distintas; la tabla compara lo que sus páginas publican.",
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
          "Los stickers de vinil cuestan desde $5.50, $8 y $11 por pieza en tamaño chico, mediano y grande; las etiquetas con logo desde $5, $7.50 y $10.50. El mínimo es de 40 piezas en vinil y 50 en etiquetas con logo. El precio por pieza baja desde la pieza 80 y otra vez desde la 500.",
          "Para ver la tabla por cantidad, ejemplos y el envío, lee [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
      },
      {
        heading: "Tamaños de stickers personalizados: chico, mediano o grande",
        body: [
          "Hay tres tamaños: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. Eliges uno al pedir. Si no estás seguro de cuál te conviene, dinos dónde vas a pegar el sticker y lo ajustamos contigo en la prueba digital.",
          "Estos tamaños aplican tanto a los stickers de vinil como a las etiquetas con tu logo.",
        ],
      },
      {
        heading: "Stickers para imprimir en casa vs. mandarlos a imprimir",
        body: [
          "Si quieres stickers troquelados, resistentes al agua y en la cantidad que necesitas, lo más práctico es pedirlos ya impresos. Mandarlos a hacer evita comprar equipo de corte y recortar pieza por pieza. Imprimir en casa solo tiene sentido para pocas piezas, si ya tienes impresora y herramientas.",
          "Si buscabas stickers para imprimir o pegatinas personalizadas y prefieres recibirlos ya cortados, puedes ver el producto en [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "Cómo elegir dónde imprimir stickers personalizados sin equivocarte",
        body: [
          "Compara cinco cosas antes de elegir: si te mandan prueba digital antes de imprimir, qué tipo de corte ofrecen, el mínimo de piezas, si cobran por pieza o por planilla y cuánto cuesta el envío. Así comparas ofertas parecidas sin fijarte solo en el precio de lista.",
          "Si quieres ver cómo se compara el proceso de Yume con otras opciones en línea, revisa [Yume vs imprentas online](/blog/yume-vs-imprentas-online-stickers).",
        ],
      },
      {
        heading: "Vinil o etiquetas con logo: cuál pedir",
        body: [
          "Stickers y Etiquetas con tu Logo está pensado para el logo de tu negocio y se pide desde 50 piezas. Stickers de Vinil Personalizados sirve para cualquier diseño, personaje, mascota o foto y se pide desde 40 piezas. Es el mismo tipo de vinil, con distinto mínimo y precio por pieza.",
          "Si buscas un diseño propio, un personaje o la foto de tu mascota, elige el vinil personalizado. Si lo que quieres es sellar o identificar con tu marca, mira las [etiquetas con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Qué necesitas tener listo antes de cotizar",
        body: [
          "Necesitas tres cosas: tu diseño, logo o foto, el tamaño aproximado que quieres y la cantidad de piezas. No tiene que estar terminado: con una referencia o un boceto ya podemos empezar a cotizar y ajustar antes de la prueba digital. Si es para un evento, suma la fecha.",
          "Puedes escribir el número exacto de piezas que necesitas desde el mínimo.",
          "Si tu diseño tiene una forma especial o un color clave, como el de la paleta de un evento, avísanos desde el inicio y lo revisamos contigo antes de producir.",
        ],
      },
      {
        heading: "Corte y acabado: cómo elegir tus stickers personalizados",
        body: [
          "Al pedir eliges el tipo de corte (troquelado o semitroquelado) y el acabado (mate, brillante u holográfico). Todos nuestros stickers llevan laminado BOPP de alta calidad, sin costo extra y sin importar el acabado que escojas, así que no tienes que pedirlo por separado.",
          "El troquelado corta el material y el respaldo siguiendo la silueta del diseño, así que cada sticker queda individual. El semitroquelado corta solo el material y deja el respaldo, útil si los vas a entregar en hoja o los vas a pegar uno por uno. Hay más detalle en [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "Si dudas entre vinil y papel, revisa las [diferencias entre vinil y papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Cómo funciona pedir stickers personalizados en línea",
        body: [
          "Mandas tu diseño y la cantidad por WhatsApp o desde la tienda en línea, te confirmamos el precio y te enviamos una prueba digital antes de imprimir. Puedes pedir ajustes de tamaño o color; cuando la apruebas, se produce y se envía a cualquier parte de México.",
          "Para saber cuándo te llega, revisa [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
      {
        heading: "Qué stickers pedir para una boda, baby shower, posada o regalo",
        body: [
          "Para un evento, lo importante es que el sticker tenga un uso claro: sellar una bolsita, cerrar una caja de regalo, acompañar un detalle de mesa o pegar uno en una copa. Con ese uso defines el tamaño y la cantidad, que cuadras al número de invitados desde 40 piezas en vinil.",
          "Por ejemplo, un diseño con los nombres y la fecha para los recuerdos de una boda o un bautizo, o el personaje favorito del festejado en un cumpleaños. Para un regalo, la foto de un ser querido convertida en sticker troquelado. Más ideas en [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas), [recuerdos de baby shower](/blog/recuerdos-baby-shower-personalizados) y [stickers para mascotas](/blog/stickers-personalizados-para-mascotas).",
          "Para sumar otros detalles a tu celebración, revisa los [souvenirs de boda](/blog/souvenirs-de-boda-personalizados) y los [dulceros personalizados](/productos/dulceros-personalizados).",
          "Algunas plataformas muestran otros usos de evento, como reservas (save the date), invitaciones, tarjetas de agradecimiento y name tags, siguiendo la temática o los colores elegidos.",
          "Si organizas el evento de otra persona, como wedding planner o planner de eventos, mándanos por WhatsApp el diseño que aprobó tu clienta, la cantidad y la fecha. Trabajamos con prueba digital y trato directo, así cada evento queda con su propio diseño. Conoce más en la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados). Si es un evento de tu empresa, como una [posada con detalles personalizados](/blog/detalles-posada-empresa-personalizados), suma tu logo y la cantidad según los asistentes.",
        ],
      },
      {
        heading: "Impresión de stickers troquelados: qué incluye tu pedido",
        body: [
          "Un pedido de stickers troquelados incluye el vinil premium, el corte a la silueta de tu diseño y la prueba digital con hasta 2 rondas de ajustes, todo dentro del precio por pieza. Se suman aparte dos conceptos: el acabado holográfico, si lo eliges, y el envío cuando tu compra no llega al monto de envío gratis.",
          "El holográfico suma $0.50 MXN por pieza. Los acabados mate y brillante cuestan lo mismo, y el corte, ya sea troquelado o semitroquelado, tampoco cambia el precio.",
        ],
      },
      {
        heading: "Cómo es el proceso de impresión de stickers troquelados, paso a paso",
        body: [
          `Son seis pasos: eliges producto, tamaño y cantidad; mandas tu diseño, personaje o foto; recibes la prueba digital, normalmente en un máximo de 24 horas después del pago; la apruebas o pides ajustes; se produce en ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles desde que la apruebas; y se envía a todo México en ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles.`,
          "No se imprime nada sin tu aprobación.",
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
          "Pide con margen: cada orden se produce sobre pedido y el reloj empieza cuando apruebas la prueba digital, no cuando pagas. Cuéntanos la fecha de tu evento por WhatsApp y revisamos contigo los tiempos de producción y envío antes de que apruebes.",
          "Si estás preparando una fiesta, conoce las opciones de [stickers para eventos](/blog/impresion-de-stickers-para-eventos).",
        ],
      },
      {
        heading: "Dónde imprimir stickers personalizados en Guadalajara y el resto de México",
        body: [
          "Producimos en Guadalajara, Jalisco, y enviamos a todo México; si estás en la zona metropolitana puedes recoger en una de las 11 sucursales Casa Blanca. Todo el proceso es a distancia, así que pedir desde otra ciudad es igual de fácil.",
          `El envío a domicilio cuesta $199 MXN y la recolección en sucursal Casa Blanca cuesta $20 MXN; ambos son gratis desde $${FREE_SHIPPING_THRESHOLD} MXN.`,
          "También puedes revisar las opciones de [etiquetas y stickers en Guadalajara](/blog/etiquetas-stickers-personalizados-cerca-de-mi-guadalajara).",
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
        q: "¿Cuánto cuestan 100 stickers personalizados?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} MXN. El holográfico suma $0.50 por pieza.`,
      },
      {
        q: "¿Y si necesito un sticker de más de 7 cm o una medida específica?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Qué es el laminado BOPP?",
        a: "Es una película de alta calidad muy reconocida en la industria de las etiquetas.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí, envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Puedo pedir stickers de mis personajes favoritos?",
        a: "Sí, mándanos la referencia del personaje o diseño que quieras y te preparamos una prueba digital.",
      },
      {
        q: "¿Los stickers sirven para botellas, laptops o patinetas?",
        a: "Los de vinil son premium y resisten el agua, el sol y los rayones: aguantan bien en botellas, laptops, patinetas o superficies que se mojan o se exponen al sol. Las etiquetas con tu logo son resistentes al agua.",
      },
    ],
  },
  {
    slug: "cuanto-tarda-un-pedido-de-stickers-personalizados",
    title: "Cuánto tarda un pedido de stickers personalizados",
    metaTitle: "Cuánto tarda un pedido de stickers personalizados",
    description:
      "Cuánto tarda un pedido de stickers personalizados en Yume: prueba digital, producción y envío a todo México o recolección en Guadalajara.",
    category: "Guías",
    publishedAt: "2026-10-06",
    modifiedAt: "2026-12-10",
    intro:
      "Si necesitas tus stickers para una fecha, ya sea una boda, un cumpleaños, un baby shower, un evento de tu empresa o un lanzamiento, lo primero es saber cuántos días tarda cada etapa. Estos son los tiempos de un pedido en Yume, desde que pagas hasta que lo tienes en tus manos, y cómo contar hacia atrás desde tu fecha para pedir a tiempo.",
    sections: [
      {
        heading: "¿Cuánto tarda en llegar un pedido de stickers personalizados?",
        body: [
          `Un pedido de stickers personalizados tarda de ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en llegar a tu domicilio en México, contados desde que apruebas la prueba digital. Si lo recoges en una sucursal Casa Blanca de Guadalajara, tarda de ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
          "La siguiente tabla separa el tiempo de cada etapa para que veas de dónde sale el total.",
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
        heading: "Las etapas de un pedido de stickers, una por una",
        body: [
          "Un pedido de stickers pasa por cuatro etapas: prueba digital, aprobación, producción y entrega. La prueba llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. La producción arranca cuando la apruebas, y la entrega es a domicilio o en sucursal.",
          "Prueba digital: es la imagen de cómo quedará tu sticker. Si quieres un cambio, puedes pedirlo antes de aprobarla.",
          "Pago: si pides por WhatsApp, la producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
        ],
      },
      {
        heading: "Qué hace que tu pedido tarde más o menos",
        body: [
          "Lo que más mueve el plazo es qué tan rápido apruebas la prueba digital, porque la producción empieza ahí y no cuando pagas. También cambia el total si pides ajustes, ya que tu aprobación puede llegar más tarde, y si eliges envío a domicilio o recolección en Guadalajara.",
        ],
      },
      {
        heading: "Qué eliges antes de pagar: corte, acabado y tamaño",
        body: [
          "Antes de pagar eliges la cantidad, el tamaño, el tipo de corte y el acabado de tus stickers. El corte puede ser troquelado o semitroquelado; el acabado, mate, brillante u holográfico. Los tamaños son chico, mediano y grande, y decidirlo desde el primer mensaje ayuda a planear fechas.",
          "El tamaño chico es de hasta 4 cm, el mediano hasta 5.5 cm y el grande hasta 7 cm. Todos nuestros stickers llevan laminado BOPP de alta calidad. Para decidir, revisa [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers) y [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
      },
      {
        heading: "Cómo planear hacia atrás desde la fecha de tu evento",
        body: [
          "Parte de la fecha de tu evento y cuenta hacia atrás: primero el envío o la recolección, después la producción y, antes de todo, los días que tardes en aprobar la prueba digital. Esa suma te muestra el calendario de tu pedido de stickers.",
          `${EVENT_LEAD.es} Si organizas varios eventos, haz la misma cuenta para cada uno, con su propia fecha.`,
          "Cuando tengas la fecha clara, elige entre [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), para cualquier diseño, personaje o foto, y [stickers con tu logo](/productos/stickers-logo-personalizado), para tu marca o tu evento.",
        ],
      },
      {
        heading: "Qué avisarnos si tu pedido es para un evento",
        body: [
          "Avísanos la fecha de tu evento desde el primer mensaje, ya sea una boda, un cumpleaños, un baby shower o un evento de empresa. Con ese dato revisamos contigo si el calendario alcanza antes de que pagues. Cuéntanos también si prefieres envío a domicilio o recolección en Guadalajara.",
          "Si tu fecha es muy justa, escríbenos por WhatsApp antes de pagar. Puedes encontrarnos en la [página de contacto](/contacto).",
          "Para ideas de uso, revisa [stickers para bodas y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas) e [impresión de stickers para eventos](/blog/impresion-de-stickers-para-eventos). Si todavía estás comparando opciones, mira [dónde imprimir stickers en México](/blog/donde-imprimir-stickers-personalizados-mexico) y [Yume frente a otras imprentas](/blog/yume-vs-imprentas-online-stickers).",
        ],
      },
      {
        heading: "Recoger tu pedido de stickers en Guadalajara",
        body: [
          `Si estás en Guadalajara, puedes recoger tu pedido en una de las 11 sucursales Casa Blanca de la zona metropolitana. A la producción se suma solo ${PICKUP_EXTRA_DAYS} día hábil. La recolección cuesta $20 MXN y es gratis en compras de $750 MXN o más.`,
          "Puedes elegir la sucursal que te quede más cerca. Si buscas opciones locales, visita la guía de [stickers cerca de ti](/blog/etiquetas-stickers-personalizados-cerca-de-mi-guadalajara).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["donde-imprimir-stickers-personalizados-mexico", "yume-vs-imprentas-online-stickers", "cuanto-cuesta-imprimir-stickers", "troquelado-vs-semitroquelado-stickers", "impresion-de-stickers-para-eventos"],
    faq: [
      {
        q: "¿Se imprime algo antes de que apruebe la prueba?",
        a: "No. No imprimimos nada sin tu aprobación de la prueba digital.",
      },
      {
        q: "¿Los fines de semana y los festivos cuentan en los plazos?",
        a: "Los plazos son en días hábiles, así que los fines de semana no cuentan. Los días festivos no están contados en la estimación, por eso es un cálculo aproximado.",
      },
      {
        q: "¿Cuál es el pedido mínimo de stickers?",
        a: "Los stickers de vinil personalizados se piden desde 40 piezas y los stickers con tu logo desde 50 piezas.",
      },
      {
        q: "¿Puedo pedir stickers de vinil de más de 7 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad, y te cotizamos aparte.",
      },
      {
        q: "¿Cuánto cuesta el envío a domicilio?",
        a: "El envío a domicilio a todo México cuesta $199 MXN y es gratis en compras de $750 MXN o más.",
      },
      {
        q: "¿Qué pasa si mi pedido llega con un defecto de fábrica?",
        a: "Aplica solo cambio, sin reembolso. Avísanos dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso. El envío de regreso lo pagas tú.",
      },
    ],
  },
  {
    slug: "troquelado-vs-semitroquelado-stickers",
    title: "Semitroquelado vs troquelado: cuál elegir en stickers",
    description:
      "Qué es el semitroquelado, en qué cambia frente al troquelado y qué corte elegir para stickers de bodas, XV años, baby shower y eventos.",
    category: "Guías",
    publishedAt: "2026-10-16",
    modifiedAt: "2026-12-10",
    intro:
      "Al pedir stickers personalizados te topas con dos palabras: semitroquelado y troquelado. En Yume hacemos los dos y tú eliges al pedir. Esta guía explica qué es cada uno, en qué se diferencian y cuál te conviene para una boda, unos XV años, un baby shower, un bautizo o un evento de empresa.",
    sections: [
      {
        heading: "¿Qué es el semitroquelado?",
        body: [
          "El semitroquelado, o kiss cut, es un corte que atraviesa solo la capa del sticker y deja intacto el respaldo. La forma de tu diseño queda marcada y la base permanece entera alrededor. En Yume lo eliges al pedir tus stickers personalizados, igual que el troquelado, que separa cada pieza.",
          "Sticker Mule describe su kiss cut como un sticker con forma personalizada sobre un respaldo rectangular. Según esa misma fuente, el respaldo protege los diseños delicados. Es la descripción de su propio producto.",
        ],
      },
      {
        heading: "Troquelado vs semitroquelado: en qué se diferencian",
        body: [
          "La diferencia está en la profundidad del corte. El troquelado, o die cut, sigue el contorno exterior, atraviesa el vinil y la base, y deja cada pieza suelta y lista para usar. El semitroquelado corta solo el vinil, así que el sticker llega todavía pegado a su respaldo.",
          "StickerApp distingue además un tercer corte, el through cut, que atraviesa el material, incluso en zonas interiores, para crear huecos. En la página de producto de Yume las opciones de corte son dos: troquelado y semitroquelado.",
        ],
        table: {
          headers: ["Aspecto", "Troquelado (die cut)", "Semitroquelado (kiss cut)"],
          rows: [
            ["Qué se corta", "Vinil y base, por completo", "Solo el vinil; la base queda entera"],
            ["Cómo lo recibes", "Cada sticker suelto", "Sticker sobre su respaldo"],
            ["Forma del sticker", "La del diseño", "La del diseño"],
          ],
        },
      },
      {
        heading: "¿Semitroquelado o troquelado para bodas, XV años y baby shower?",
        body: [
          "Elige troquelado si cada pieza se entrega suelta y la silueta es parte de la estética, como un detalle dentro de un recuerdo. Elige semitroquelado si tus invitados o los niños van a despegar el sticker con facilidad, o si quieres un margen de respaldo alrededor de un diseño delicado.",
          "Imagina un sticker con el nombre de los novios y la fecha dentro de un kit de bienvenida, o uno con el nombre de la quinceañera o del bebé en cada recuerdo. Es una guía de uso, no una regla: los dos cortes funcionan en un evento.",
          "Para ver más ocasiones, revisa los [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas) y las ideas de [recuerdos para baby shower](/blog/recuerdos-baby-shower-personalizados). Un diseño con nombre o foto se pide como [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
        ],
        table: {
          headers: ["Si tu caso es...", "Te conviene"],
          rows: [
            ["Cada invitado recibe su sticker suelto", "Troquelado"],
            ["La silueta recortada es parte de la estética", "Troquelado"],
            ["Invitados o niños van a despegarlo", "Semitroquelado"],
            ["Quieres un margen alrededor de un diseño delicado", "Semitroquelado"],
          ],
        },
      },
      {
        heading: "¿Qué corte conviene a planners y eventos de empresa?",
        body: [
          "Para un evento de empresa o un pedido de planner, decide según la entrega: troquelado cuando cada pieza va suelta en un kit, semitroquelado cuando cada persona la despegará de su respaldo. En ambos casos recibes una prueba digital, así puedes mostrar el diseño a tu cliente antes de producir.",
          "Si la pieza lleva el logo de la empresa, la opción son las [etiquetas con tu logo](/productos/stickers-logo-personalizado). Para un personaje, una mascota o una foto, son los stickers de vinil. Los dos productos aceptan ambos cortes y se venden por cantidad de piezas, no por planilla.",
          "Si organizas eventos para terceros, conoce [Yume para planners](/planners) y cómo funciona la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "¿Cómo va la línea de corte en el archivo?",
        body: [
          "La línea de corte indica la forma por la que se cortará el sticker, y cada proveedor tiene su propio proceso. Como referencia, la guía de StickerApp coloca esa línea 2 mm por fuera del arte para sus pedidos. No es una medida de Yume ni una norma del sector.",
          "En Yume nos envías tu imagen o diseño y revisas la prueba antes de imprimir. Si tienes dudas sobre el contorno de tu pieza, escríbenos por WhatsApp antes de pagar.",
        ],
      },
      {
        heading: "Cómo elegir semitroquelado o troquelado al pedir",
        body: [
          "Eliges Troquelado o Semitroquelado en la página del producto antes de agregar al carrito, junto con el tamaño y el acabado: mate, brillante u holográfico. Tu elección queda guardada en el pedido y todos nuestros stickers llevan laminado BOPP de alta calidad, sin importar el corte que elijas.",
          "La prueba digital llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. Nada se imprime sin tu aprobación.",
          "Si tu duda es sobre el material, revisa la comparación de [stickers de vinil vs papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "¿Cuánto cuestan los stickers semitroquelados y troquelados?",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} MXN en Stickers de Vinil Personalizados y $${priceOf("stickers-logo-personalizado", 100)} MXN en Stickers y Etiquetas con tu Logo. El mínimo de compra es de 40 piezas en vinil y de 50 en etiquetas con logo. El precio cambia según el tamaño y la cantidad, como muestra la tabla de esta sección.`,
          "Pide la cantidad exacta que necesitas: la eliges o la escribes al hacer tu pedido. Para más contexto, revisa [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "¿Cuánto tarda mi pedido y cómo lo recibo?",
        body: [
          `Desde que apruebas la prueba digital, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en Casa Blanca en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. Producimos en Guadalajara y enviamos a todo México, y los días se cuentan desde la aprobación de tu prueba.`,
          `El envío cuesta $${NATIONAL_SHIPPING_PRICE} MXN y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} MXN o más. Para un evento, haz tu pedido con al menos 3 a 4 semanas de anticipación. Para más detalle, lee [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).`,
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál se despega más fácil, el troquelado o el semitroquelado?",
        a: "El semitroquelado. La guía de StickerApp lo describe como el más fácil de despegar.",
      },
      {
        q: "¿Cómo se maneja el borde en un sticker troquelado?",
        a: "Como referencia, en el proceso de StickerApp, para un sticker sin borde el diseño se extiende 2 mm más allá de la línea de corte. Si en Yume quieres tu pieza con o sin borde blanco, escríbenos por WhatsApp antes de pagar y revísalo en tu prueba digital.",
      },
      {
        q: "¿Se puede imprimir el respaldo del semitroquelado?",
        a: "Sticker Mule señala que el respaldo de su kiss cut ofrece un área imprimible, por ejemplo para datos de la marca. En un evento podría llevar nombres, fecha o un mensaje si el proveedor imprime el respaldo. Si lo quieres en Yume, pregúntanos por WhatsApp antes de pagar para confirmar si es posible.",
      },
      {
        q: "¿El tipo de corte cambia el precio?",
        a: "No. Elegir troquelado o semitroquelado no suma costo por pieza. El acabado holográfico sí tiene un costo extra, que ves al elegirlo.",
      },
      {
        q: "¿Qué tamaños de sticker puedo pedir?",
        a: "Chico (hasta 4 cm), mediano (hasta 5.5 cm) y grande (hasta 7 cm). Si necesitas una medida más grande o algo específico, se cotiza por WhatsApp.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua?",
        a: "Los Stickers de Vinil Personalizados son de vinil premium resistente al agua, al sol y a rayones.",
      },
    ],
    sources: [
      { label: "StickerApp: die cut, kiss cut y through cut", url: "https://stickerapp.com/blog/sticker-academy/die-cut-kiss-cut-through-cut-explained" },
      { label: "Sticker Mule: stickers kiss cut", url: "https://www.stickermule.com/mx/support/kiss-cut-stickers" },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "stickers-para-bodas-eventos-y-fiestas", "cuanto-tarda-un-pedido-de-stickers-personalizados", "donde-imprimir-stickers-personalizados-mexico"],
  },
  {
    slug: "cuanto-duran-los-tatuajes-temporales-y-como-quitarlos",
    title: "¿Cuánto duran los tatuajes temporales y cómo se quitan?",
    metaTitle: "Cuánto duran los tatuajes temporales y cómo quitarlos",
    description:
      "¿Cuánto duran los tatuajes temporales? De 1 a 7 días según tipo y zona. Mira la tabla, cómo quitarlos con aceite y la alerta de henna negra.",
    category: "Guías",
    publishedAt: "2026-10-17",
    modifiedAt: "2026-12-10",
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
        heading: "Cómo se aplican los tatuajes temporales, paso a paso",
        body: [
          "Para saber cómo se aplican los tatuajes temporales, conviene seguir el proceso en orden: preparar la zona de la piel donde irá el diseño, colocarlo y cuidarlo después. Antes de empezar, evita los productos con aceite y la exfoliación. Se aplican en cuatro pasos: retira la película de plástico, coloca el tatuaje con el diseño hacia la piel limpia y seca, humedece bien el papel con agua y presiona 20 a 30 segundos, y retira el papel con suavidad. Espera unos segundos a que seque antes de tocar el tatuaje.",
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
          "Evita los productos con aceite y la exfoliación antes de aplicarlo, y si se moja, seca a toques sin frotar. Si estás planeando la celebración, revisa estas ideas de [tatuajes para bodas](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Cómo se quitan los tatuajes temporales",
        body: [
          "Para quitarlo, lo habitual es usar aceite de bebé, de coco o de oliva: se aplica sobre el tatuaje, se deja actuar un momento, se frota suave con algodón y se lava con agua y jabón. No hace falta raspar ni usar objetos.",
          "La tabla resume las dos opciones para quitar tus tatuajes temporales y los cuidados de cada una.",
        ],
        table: {
          headers: ["Método", "Cómo usarlo", "Cuidado"],
          rows: [
            ["Aceite de bebé, de coco o de oliva", "Aplica, deja actuar, frota suave con algodón y lava con agua y jabón. Repite si queda diseño", "Hidrata la piel después"],
            ["Alcohol isopropílico", "Con moderación, porque es más fuerte y reseca la piel", "Pruébalo antes en una zona pequeña, no lo acerques a los ojos ni a mucosas y no lo uses sobre piel irritada"],
          ],
        },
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
          "En Yume hacemos tatuajes temporales a la medida con tu logo, tu diseño o tus fotos: estampillas, personajes, fotos de pareja o de infancia. Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; el precio por pieza baja desde las piezas 200, 1,000, 1,500 y 3,000. Otros tamaños se cotizan por WhatsApp. La producción toma 2 a 3 días hábiles después del anticipo del 50% y enviamos a todo México o puedes recogerlos en Guadalajara.",
          "Puedes ver el servicio en [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados).",
          "Más ideas: [tatuajes para eventos](/blog/tatuajes-temporales-personalizados-para-eventos), [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas) y [stickers de vinil](/productos/stickers-vinil-impermeable) con el mismo diseño.",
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
        q: "¿Dura más un tatuaje temporal resistente al agua que un transfer estándar?",
        a: "Según las estimaciones de Ink-Bond, un vendedor, el resistente al agua dura unos 3 a 5 días si no se frota, y el transfer estándar unos 1 a 3 días.",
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
    description: `Etiquetas escolares personalizadas en Guadalajara: qué llevan y cuándo pedirlas. 100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}, con prueba digital.`,
    category: "Guías",
    publishedAt: "2026-10-17",
    modifiedAt: "2026-12-10",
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
          "Hay tres tamaños: chico de hasta 4 cm, mediano hasta 5.5 cm y grande hasta 7 cm. Al pedir eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Todas llevan laminado BOPP, y el holográfico tiene un costo extra por pieza.",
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
        a: `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} MXN. El precio depende del tamaño y de la cantidad.`,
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
        q: "¿Puedo pedir una etiqueta de más de 7 cm o con una medida específica?",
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
    title: "Etiquetas con nombre para botellas, loncheras y mochilas",
    metaTitle: "Etiquetas con nombre: botellas, loncheras, mochilas",
    description:
      "Etiquetas con nombre para botellas, loncheras y mochilas: dónde pegarlas, cómo cuidarlas, cuántas pedir y cuánto cuestan en vinil resistente al agua.",
    category: "Guías",
    publishedAt: "2026-10-17",
    modifiedAt: "2026-12-10",
    intro:
      "Una botella, una lonchera o una mochila sin nombre se pierde más fácil, y en un salón donde todos tienen la misma, se confunde. Una etiqueta con nombre lo resuelve en segundos. Esta guía explica dónde pegarla, cómo aplicarla y cuidarla, qué diseño, tamaño y acabado elegir, cuántas pedir y cuánto cuestan. Las hacemos en Guadalajara y enviamos a todo México.",
    sections: [
      {
        heading: "Dónde pegar etiquetas con nombre en cada objeto",
        body: [
          "Pega la etiqueta en una parte lisa y plana de cada objeto: en el cuerpo de la botella o el termo, lejos de la tapa y de la base; en la tapa o en un costado liso de la lonchera; y en una zona plana por fuera de la mochila. Evita costuras, orillas y relieves, donde se despega primero.",
          "Si no quieres que el nombre se vea a simple vista, en la mochila también puedes pegarla por dentro. La tabla resume dónde conviene en cada caso, incluido el estuche.",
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
          "Limpia y seca bien la superficie antes de empezar. Despega el respaldo sin tocar el adhesivo, coloca primero el centro de la etiqueta y presiona con el dedo desde ahí hacia las orillas para sacar el aire. Por último, deja pasar un rato antes de mojar el objeto o guardarlo en la mochila.",
          "Si la superficie es curva, como la de una botella, hazlo con calma y por partes para que la etiqueta quede pareja.",
        ],
      },
      {
        heading: "Cómo cuidar las etiquetas durante el ciclo escolar",
        body: [
          "El vinil que usamos resiste el agua, el sol y los rayones, según la ficha del producto, pero no es indestructible. Para que dure el ciclo escolar, no raspes la etiqueta ni dejes el objeto en remojo largo, y si una orilla se levanta, revisa dónde quedó pegada.",
          "Las botellas y los termos son los objetos que más se mojan y se lavan, así que ahí conviene más el cuidado: lávalos con calma y no talles la etiqueta con una esponja áspera.",
        ],
      },
      {
        heading: "Qué diseño elegir para una etiqueta con nombre",
        body: [
          "Elige letra grande y colores con buen contraste entre la letra y el fondo, para que el nombre se lea de lejos. A los más chicos les ayuda un dibujo para reconocer sus cosas; para los más grandes funciona mejor algo sencillo con nombre y apellido.",
          "Si son varios hermanos, pide un color distinto para cada uno: así saben cuál es la suya sin leer. También puedes agregar el grado o el grupo, o un teléfono de contacto en las etiquetas de la mochila y la lonchera.",
          "No necesitas tener el diseño listo: cuéntanos qué nombre y qué estilo te gustan. Para inspirarte, mira los [trabajos en la galería](/galeria).",
        ],
      },
      {
        heading: "Tamaños, corte y acabado de tus etiquetas con nombre",
        body: [
          "Puedes elegir entre tres tamaños: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. También escoges el corte, troquelado o semitroquelado, y el acabado: mate, brillante u holográfico. Todas llevan laminado BOPP de alta calidad sobre vinil premium.",
          "El acabado holográfico tiene un costo extra por pieza. Para decidir el corte, revisa las diferencias entre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Si dudas del material, compara [vinil frente a papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Cuántas etiquetas con nombre pedir",
        body: [
          "Cuenta cada objeto que quieres marcar, multiplícalo por el número de hijos y suma unas cuantas de repuesto. Se venden por cantidad de piezas, no por planilla, con un mínimo de 40 piezas, así que puedes pedir cerca del número que realmente necesitas.",
          "Un ejemplo: una botella, un termo, una lonchera, una mochila y un estuche son 5 etiquetas por niño; con dos hermanos son 10, y con repuestos para cuadernos y libros llegas a las 40 piezas del mínimo. Si además quieres marcar los útiles, la cuenta completa está en la guía de [etiquetas escolares personalizadas](/blog/etiquetas-escolares-personalizadas-guadalajara).",
          "Si no sabes cuántas necesitas, escríbenos con tu lista de objetos y te ayudamos a calcularlo.",
        ],
      },
      {
        heading: "Cuánto cuestan las etiquetas con nombre y cómo cotizarlas",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)}. El precio es por pieza y depende del tamaño que elijas para tus etiquetas. Para cotizar, mándanos por WhatsApp el nombre, el diseño y la cantidad, y antes de imprimir recibirás una prueba digital para aprobar.`,
          "La prueba llega normalmente en un máximo de 24 horas después del pago, con hasta 2 rondas de ajustes. No imprimimos nada sin tu aprobación. También puedes elegir tus opciones en la página de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Así se ve el precio por cantidad:",
        ],
        table: {
          ...sizeTable(["stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cuándo llegan y cuánto cuesta el envío",
        body: [
          `Desde que apruebas la prueba digital, el pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo para que lo recojas en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
          `El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y la recolección en sucursal $${CASABLANCA_PRICE}; en compras de $${FREE_SHIPPING_THRESHOLD} o más, ambos son gratis. Conviene pedirlas con unas semanas de anticipación al inicio de clases. Cada etapa se explica en [tiempos de un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).`,
          "Si lo que buscas son etiquetas para tu negocio y no para la escuela, mira cómo se piden [en rollo, hoja o pieza](/blog/impresion-de-etiquetas-rollo-hoja-o-por-pieza).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo poner un personaje o una foto en la etiqueta?",
        a: "Sí. Puedes pedirlas con tu propio diseño, un personaje o una foto. Mándanos la imagen o la referencia por WhatsApp junto con el nombre.",
      },
      {
        q: "¿El laminado BOPP se cobra aparte?",
        a: "No. El laminado BOPP va siempre incluido, sin costo extra, sea cual sea el acabado que elijas.",
      },
      {
        q: "¿Puedo pedir una etiqueta de más de 7 cm?",
        a: "Sí, como medida especial. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿En qué se diferencian de los stickers con logo?",
        a: "Los Stickers de Vinil Personalizados sirven para cualquier diseño, personaje o foto, desde 40 piezas. Los Stickers y Etiquetas con tu Logo están pensados para el logo de un negocio, desde 50 piezas.",
      },
      {
        q: "¿Dónde puedo recoger mi pedido en Guadalajara?",
        a: `En la zona metropolitana de Guadalajara puedes elegir entre ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable"],
    relatedBlogSlugs: ["etiquetas-escolares-personalizadas-guadalajara", "stickers-vinil-vs-papel-diferencias", "troquelado-vs-semitroquelado-stickers", "cuanto-tarda-un-pedido-de-stickers-personalizados", "impresion-de-etiquetas-rollo-hoja-o-por-pieza", "stickers-personalizados-para-mascotas"],
    serviceLink: { href: "/productos/stickers-vinil-impermeable", label: "Ver stickers de vinil personalizados" },
    quoteMessage: "Hola, quiero cotizar etiquetas con nombre para botellas, loncheras y mochilas.\n\nNombre(s):\nCantidad aproximada:\n¿Ya tengo diseño? (sí / no):",
  },
  {
    slug: "impresion-de-etiquetas-rollo-hoja-o-por-pieza",
    title: "Impresión de etiquetas: en rollo, en hoja o por pieza",
    metaTitle: "Impresión de etiquetas: en rollo, en hoja o por pieza",
    description:
      "Impresión de etiquetas en rollo, en hoja o por pieza: cuál elegir según cantidad, diseños y material, con precios reales desde 50 piezas.",
    category: "Guías",
    publishedAt: "2026-10-20",
    modifiedAt: "2026-12-10",
    intro:
      "Cuando buscas dónde mandar a hacer la impresión de etiquetas, una de las primeras decisiones es el formato: en rollo, en hoja o por pieza. Cada uno responde a una necesidad distinta, ya sea el empaque de tu marca, los detalles de una boda o el souvenir de un baby shower. Aquí los comparas antes de pedir.",
    sections: [
      {
        heading: "Impresión de etiquetas: qué cambia entre rollo, hoja y pieza",
        body: [
          "La diferencia está en cómo llegan las etiquetas y cómo se aplican. En rollo vienen en una tira continua sobre un respaldo, pensada para tiradas largas. En hoja vienen precortadas en un pliego y se despegan a mano. Por pieza se cortan a la forma de tu diseño y pides por cantidad.",
        ],
        table: {
          headers: ["Formato", "Cómo llega", "Cómo se aplica", "En Yume"],
          rows: [
            ["Rollo", "Tira continua sobre un respaldo", "Con etiquetadora o a mano desde un soporte", "No está en catálogo"],
            ["Hoja", "Varias etiquetas precortadas en un pliego", "A mano", "No es nuestro formato"],
            ["Pieza", "Cortada a la forma de tu diseño", "A mano", "Sí, es lo que hacemos"],
          ],
        },
      },
      {
        heading: "Etiquetas en rollo: para volumen y máquinas etiquetadoras",
        body: [
          "Las etiquetas en rollo convienen cuando repites el mismo diseño muchas veces y las aplicas con una máquina etiquetadora. También se pueden pegar a mano desde un soporte, pero su ventaja aparece en tiradas largas. Si cambias de diseño seguido, puedes terminar comprando más de las que vas a usar.",
          "Un rollo imprimible necesita una impresora específica. En Yume no tenemos etiquetas en rollo en el catálogo, así que escríbenos por WhatsApp antes de pedir si tu proyecto lo requiere.",
        ],
      },
      {
        heading: "Etiquetas en hoja: varias en un mismo pliego",
        body: [
          "La hoja reúne varias etiquetas precortadas en un pliego y cada una se despega a mano. Es práctica para necesidades pequeñas u ocasionales y para probar un diseño en tiradas cortas de temporada. Su límite está en que las medidas y las formas ya vienen definidas en el pliego.",
          "Las hojas de etiquetas se imprimen en impresoras estándar de inyección de tinta o láser. Si estás comparando hacerlo en casa contra mandarlas a hacer, revisa [dónde imprimir stickers personalizados](/blog/donde-imprimir-stickers-personalizados-mexico).",
        ],
      },
      {
        heading: "Etiquetas por pieza: cortadas a la forma de tu diseño",
        body: [
          "La etiqueta por pieza sigue la silueta de tu logo o diseño y la pides por cantidad de piezas, no por hoja ni por rollo. Es el formato que trabajamos en Yume, con prueba digital para que apruebes cómo se ve tu etiqueta antes de imprimir.",
          "Al pedir eliges entre [troquelado o semitroquelado](/blog/troquelado-vs-semitroquelado-stickers): el primero entrega cada etiqueta suelta y el segundo la corta a la forma sobre su respaldo.",
          "También eliges el tamaño: chico (hasta 4 cm), mediano (hasta 5.5 cm) o grande (hasta 7 cm).",
          "Para el logo de tu marca están las [etiquetas con tu logo](/productos/stickers-logo-personalizado), y para un personaje, una mascota o una foto, los [stickers de vinil](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "Etiquetas para eventos: cuándo conviene pedir por pieza",
        body: [
          "Un evento suele pedir varios diseños en cantidades pequeñas: uno para los souvenirs, otro para la mesa de dulces y otro para las copas. Por eso la etiqueta por pieza encaja bien en bodas, baby showers, bautizos y eventos de empresa, donde cada detalle lleva su propia imagen.",
          "Haz tu pedido con al menos 3 a 4 semanas de anticipación a la fecha de tu celebración. Para entender cada etapa, revisa [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados), y para inspirarte, nuestra guía de [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Material y acabado: el formato no da la resistencia al agua",
        body: [
          "Lo que decide si una etiqueta resiste el agua es su material, no que venga en rollo, hoja o pieza. Los Stickers de Vinil Personalizados son de vinil premium con laminado BOPP y resisten el agua, el sol y los rayones. Una etiqueta de papel no se vuelve impermeable.",
          "En acabado eliges mate, brillante u holográfico, y este último tiene un costo extra por pieza. El laminado BOPP va incluido en todos nuestros stickers. La comparación de materiales está en [vinil vs. papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Cuánto cuesta la impresión de etiquetas por pieza",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-logo-personalizado", 100)} MXN en etiquetas con tu logo y $${priceOf("stickers-vinil-impermeable", 100)} MXN en stickers de vinil con tu diseño. El precio cambia según el tamaño que elijas, y en la tabla puedes comparar ambos productos en distintas cantidades antes de hacer tu pedido.`,
          `El pedido mínimo es de 50 piezas en las etiquetas con tu logo ($${priceOf("stickers-logo-personalizado", 50)} MXN en tamaño chico) y de 40 piezas en los stickers de vinil ($${priceOf("stickers-vinil-impermeable", 40)} MXN en tamaño chico).`,
          `El envío va aparte: $${NATIONAL_SHIPPING_PRICE} a todo México o $${CASABLANCA_PRICE} si recoges en una sucursal de Guadalajara, y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. Hay más detalle en [cuánto cuesta imprimir stickers](/blog/cuanto-cuesta-imprimir-stickers).`,
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "Cómo elegir entre rollo, hoja o pieza en 4 preguntas",
        body: [
          "Antes de pedir, responde cuántas etiquetas necesitas y de cuántos diseños, cómo las vas a pegar, qué forma tiene tu logo y si se van a mojar. Con esas cuatro respuestas puedes decidir entre rollo, hoja o pieza y evitar un formato que no corresponda a tu proyecto.",
        ],
        table: {
          headers: ["Tu respuesta", "Qué considerar"],
          rows: [
            ["Necesitas decenas o cientos", "Por pieza"],
            ["Necesitas miles del mismo diseño cada mes", "Cotizar en rollo"],
            ["Las pegas con máquina etiquetadora", "Rollo"],
            ["Las pegas a mano", "Por pieza o en hoja"],
            ["Tu logo tiene una forma propia", "Por pieza, cortada a su forma"],
            ["Se van a mojar", "Un material resistente, como el vinil"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "¿Cuándo recibo la prueba digital de mis etiquetas?",
        a: "La prueba digital llega en un máximo de 24 horas después del pago.",
      },
      {
        q: "¿Cuánto tarda en llegar mi pedido de etiquetas?",
        a: `Desde que apruebas la prueba, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, o está listo para recoger en una sucursal de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles.`,
      },
      {
        q: "¿En qué se diferencian las etiquetas con tu logo de los stickers de vinil?",
        a: "Usan el mismo tipo de vinil, con distinto mínimo y precio. Las etiquetas con tu logo están pensadas para la imagen de tu negocio y los stickers de vinil para cualquier diseño, personaje, mascota o foto.",
      },
      {
        q: "¿Puedo pedir una etiqueta de más de 7 cm?",
        a: "Sí, escríbenos por WhatsApp con la medida y la cantidad para cotizarla aparte.",
      },
      {
        q: "¿Cómo se paga si pido por WhatsApp?",
        a: "En pedidos por WhatsApp, la producción empieza con un anticipo del 50%. La compra en línea cobra el total.",
      },
      {
        q: "¿Qué pasa si mis etiquetas llegan con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; el envío de regreso lo pagas tú.",
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-vinil-vs-papel-diferencias", "donde-imprimir-stickers-personalizados-mexico", "troquelado-vs-semitroquelado-stickers", "cuanto-cuesta-imprimir-stickers"],
  },
  {
    slug: "etiquetas-navidenas-personalizadas",
    title: "Etiquetas navideñas personalizadas para posada",
    metaTitle: "Etiquetas navideñas personalizadas: vinil y PDF",
    description:
      "Etiquetas navideñas personalizadas para regalos, botellas, aguinaldos y posadas: en vinil con tu diseño y prueba digital, o en PDF gratis.",
    category: "Guías",
    publishedAt: "2026-10-19",
    modifiedAt: "2026-12-10",
    intro:
      "Una posada tiene varios momentos que piden un detalle con nombre: el aguinaldo, la mesa de bebidas, el intercambio y el recuerdo del invitado. Las etiquetas navideñas y para posada de Yume se hacen en vinil, con tu diseño y en la forma que quieras, para la familia, la escuela o la empresa. Aquí va qué etiqueta va en cada momento, qué material elegir, cuánto cuestan y cuándo pedirlas.",
    sections: [
      {
        heading: "Qué llevan las etiquetas navideñas personalizadas",
        body: [
          "Las etiquetas navideñas personalizadas llevan un mensaje corto y un dibujo de temporada, como un pino, una esfera, una estrella o un muñeco de nieve. También puedes sumar el nombre de cada persona, una foto o el logo de tu negocio. Tú dices qué quieres decir y te mandamos una prueba digital.",
          "Algunos mensajes que funcionan bien son “Feliz Navidad”, “Con cariño de la familia López” o “Felices fiestas 2026”.",
          "La prueba incluye hasta 2 rondas de ajustes y no imprimimos nada sin tu aprobación.",
        ],
      },
      {
        heading: "En qué se usan las etiquetas para regalos y botellas",
        body: [
          "Las etiquetas navideñas se usan en regalos, botellas, bolsitas de aguinaldo, dulceros de posada y cajas de pedidos de diciembre. En vinil son resistentes al agua, así que funcionan en superficies que se mojan. En cada uso puedes cambiar el texto: un saludo para la familia, una dedicatoria para una amistad o un agradecimiento para tus clientes.",
          "Para botellas de vino, ponche o licor que vas a regalar, puedes poner el nombre de quien la recibe. En las bolsitas de aguinaldo y en los dulceros, un mismo diseño une todo el conjunto. Para las cajas de dulces, revisa los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
          "Si tienes un negocio, puedes ponerlas en los empaques, bolsas y cajas de tus pedidos de diciembre, o en los regalos para tus clientes. Aquí hay más ideas de [stickers para empaques](/blog/stickers-para-empaques-de-negocio).",
        ],
      },
      {
        heading: "Etiquetas para posada: cuál va en cada momento",
        body: [
          "En una posada hay cuatro momentos naturales para una etiqueta: la bolsita de aguinaldo, la mesa de bebidas, el regalo del intercambio y el recuerdo que se lleva cada invitado. Con el mismo diseño y un texto distinto en cada una, toda la posada se ve planeada.",
          "Según la guía de posadas de Pluxee, los aguinaldos suelen ser bolsitas con dulces, cacahuates, mandarinas, tejocotes o fruta, y la fiesta suma piñata, ponche, tamales, pozole, juegos e intercambio de regalos. Para el regalo, mira también los [detalles para intercambio navideño](/blog/detalles-personalizados-intercambio-navideno).",
          "Si en lugar de una fiesta grande haces una cena con invitados, puedes poner el nombre de cada persona en su copa o en su regalo, con un mismo diseño en toda la mesa.",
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
          "Si la etiqueta va en una botella refrigerada, en una bolsa que puede mojarse o en algo expuesto al sol, elige vinil: los stickers de vinil personalizados resisten agua, sol y rayones. Para pocos regalos que quieras resolver en casa, tienes la hoja gratis en PDF.",
          "Para el logo de tu negocio, usa las [etiquetas con tu logo](/productos/stickers-logo-personalizado). Para nombres, personajes, mascotas o fotos, elige los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "Etiquetas navideñas para imprimir gratis",
        body: [
          "Descarga nuestra hoja gratis en PDF: trae 12 etiquetas por hoja con espacio para “Para” y “De”, en una versión a color y otra en blanco y negro para que los niños las coloreen. Imprímela en tamaño carta, en cartulina o en papel adhesivo y recórtala por la línea punteada.",
          "Si prefieres tu propio diseño, nombre o logo impreso en vinil, puedes ver ejemplos reales en la [galería de trabajos](/galeria).",
        ],
      },
      {
        heading: "Tamaños, forma, acabado y precio de las etiquetas en vinil",
        body: [
          "Las etiquetas en vinil se piden en tres tamaños: chico (hasta 4 cm), mediano (hasta 5.5 cm) y grande (hasta 7 cm). Eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. El holográfico tiene un costo extra por pieza.",
          "El corte sigue la forma de tu diseño: redondas, de esfera, de estrella o cuadradas. Todos nuestros stickers llevan laminado BOPP de alta calidad.",
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), con mínimo de 40 piezas, y $${priceOf("stickers-logo-personalizado", 100)} en las [etiquetas con tu logo](/productos/stickers-logo-personalizado), con mínimo de 50 piezas.`,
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
    relatedBlogSlugs: ["dulceros-navidenos-personalizados", "detalles-personalizados-intercambio-navideno", "detalles-posada-empresa-personalizados", "guia-planners-proveedor-detalles-personalizados", "prueba-digital-pedido-evento-planners", "stickers-para-empaques-de-negocio", "cuanto-tarda-un-pedido-de-stickers-personalizados", "troquelado-vs-semitroquelado-stickers", "buen-fin-2026-stickers-y-dulceros-personalizados"],
    faq: [
      {
        q: "¿Cuánto cuestan las etiquetas navideñas personalizadas?",
        a: `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} en stickers de vinil personalizados (mínimo 40 piezas) y $${priceOf("stickers-logo-personalizado", 100)} en etiquetas con tu logo (mínimo 50 piezas).`,
      },
      {
        q: "¿Qué diferencia hay entre stickers de vinil y etiquetas con logo?",
        a: "Es el mismo tipo de vinil, con distinto mínimo y escalón de precio. Las etiquetas con tu logo están pensadas para el logo de tu negocio (desde 50 piezas); los stickers de vinil personalizados sirven para cualquier diseño, personaje, mascota o foto (desde 40 piezas).",
      },
      {
        q: "¿Puedo pedir una etiqueta navideña de más de 7 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad que necesitas y la cotizamos aparte.",
      },
      {
        q: "¿Puedo poner la foto de mi mascota en una etiqueta navideña?",
        a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker de vinil troquelado con su silueta.",
      },
      {
        q: "¿Las etiquetas de vinil se venden por planilla o por pieza?",
        a: "Los stickers de vinil personalizados se venden por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "La producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Hay envío gratis o recolección en Guadalajara?",
        a: `Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Si estás en la zona metropolitana de Guadalajara, puedes recoger por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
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
    modifiedAt: "2026-12-10",
    intro:
      "Los souvenirs de boda personalizados convierten un detalle de mesa en algo que tus invitados sí quieren llevarse a casa: un recuerdo con el nombre de los novios y la fecha, dentro de un diseño propio. Hoy el nombre y la fecha solos ya no bastan, lo que se queda es una pieza pensada para tu boda. Esta guía te explica qué puedes pedir en Yume, cómo darle un diseño elegante, cuántos pedir, cómo combinarlo con tu papelería y cuándo cotizar para llegar con calma a tu boda.",
    sections: [
      {
        heading: "¿Qué regalar a los invitados de una boda?",
        body: [
          "Para elegir qué regalar a los invitados de una boda, busca un detalle que cada persona pueda llevarse y conservar, con el nombre de los novios y la fecha dentro de un diseño propio. En Yume puedes pedir dulceros, stickers de vinil y tatuajes temporales, y ves el diseño en prueba digital antes de producir.",
          "Más abajo verás cómo funciona cada una de esas tres piezas, cuántas pedir según tu lista de invitados, cuánto cuestan por cantidad y cuándo cotizar. También puedes recorrer la [galería de trabajos](/galeria).",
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
          "Cuando nos escribas, cuéntanos tu paleta y si hay un detalle de su historia que quieran en el diseño, como un lugar, una flor o una ilustración. Lo llevamos a la prueba digital.",
        ],
      },
      {
        heading: "Ideas de souvenirs de boda personalizados con nombre y fecha",
        body: [
          "Con Yume puedes hacer tres tipos de souvenir de boda: dulceros con los nombres de los novios, stickers con iniciales y fecha para sellar tus detalles, y tatuajes temporales para la pista de baile. Los tres se diseñan contigo y te mostramos una prueba digital antes de producir.",
          "Dulceros: una cajita con asa en cartulina opalina, con el nombre de los novios y la temática de tu boda. Llega armada y vacía, lista para llenar. Puede ir en la mesa de dulces, para que cada invitado arme la suya, o ya llena en cada lugar como recuerdo. Conoce los [dulceros personalizados](/productos/dulceros-personalizados) y la guía de [dulceros para bodas, XV y baby shower](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
          "Stickers: iniciales y fecha en [stickers de vinil](/productos/stickers-vinil-impermeable), para sellar bolsitas de detalle, cerrar sobres de invitación o decorar frascos de la mesa de dulces. Si buscas más ideas, revisa los [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
          "Tatuajes temporales: las iniciales de los novios o la fecha como detalle en la mesa de bienvenida o en la pista. El invitado se lo lleva puesto el resto de la fiesta y aparece en las fotos. Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; el precio por pieza baja desde las piezas 200, 1,000, 1,500 y 3,000. Otros tamaños se cotizan por WhatsApp. Mira los [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados) y la guía de [tatuajes temporales para boda](/blog/tatuajes-temporales-para-boda-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Stickers para recuerdos de boda: tamaño, corte y acabado",
        body: [
          "Los stickers de vinil para boda se piden en tres tamaños: chico de hasta 4 cm, mediano hasta 5.5 cm y grande hasta 7 cm. Tú eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Todos llevan laminado BOPP.",
          "El acabado holográfico tiene un costo adicional por pieza y el precio cambia según el tamaño. Para decidir el corte, revisa las diferencias entre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "¿Cuántos recuerdos de boda pedir y cuánto cuestan?",
        body: [
          "Pide un souvenir por invitado confirmado. En Yume se vende por pieza exacta, así que parte de tu lista de asistentes: el mínimo es de 10 piezas en dulceros y de 40 en stickers de vinil, y los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; otros tamaños se cotizan por WhatsApp.",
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
        ],
      },
      {
        heading: "Souvenirs de boda personalizados para wedding planners",
        body: [
          "Si organizas la boda de un cliente como wedding planner, mándanos la paleta, el estilo y la lista de invitados confirmada. El trato es directo por WhatsApp y puedes ver la prueba digital con tu cliente antes de aprobar. Así ambos revisan nombres, fecha y colores en el mismo diseño.",
          "Conoce la [página para planners](/planners) y la [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
      {
        heading: "¿Cuándo pedir los recuerdos de boda?",
        body: [
          "Cotiza en cuanto tengas fecha, lugar y una idea de los colores, y pide en firme cuando la lista de invitados esté casi cerrada. Así queda margen para revisar la prueba digital, hacer ajustes y recibir el pedido sin prisas antes de la boda, sobre todo si tu evento tiene fecha fija.",
          `La prueba digital llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. Desde que la apruebas, tu pedido llega a domicilio en ${PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min} a ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles en cualquier parte de México, o está listo para recoger en una sucursal Casa Blanca de Guadalajara en ${PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS} a ${PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS} días hábiles. ${EVENT_LEAD.es}`,
          "Si también pides invitaciones o menús, conviene coordinar todo en la misma conversación para que los tiempos de cada pieza se acomoden a tu fecha. Para el calendario completo, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
      {
        heading: "Recuerdos de boda elegantes y sencillos",
        body: [
          "Un diseño sencillo puede reunir los nombres de la pareja, la fecha y los colores de la celebración. Piensa primero en cómo quieres entregar el detalle: un dulcero personalizado ofrece espacio para que elijas su contenido, mientras que un sticker de vinil puede cerrar una bolsita o decorar un frasco.",
          "Para coordinarlo con los lugares de tus invitados, consulta las ideas de [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados).",
        ],
      },
      {
        heading: "Recuerdos de boda civil y de iglesia",
        body: [
          "Tanto en una boda civil como en una ceremonia de iglesia, el recuerdo puede reflejar el estilo que la pareja eligió para celebrar. Un dulcero con nombre y temática permite preparar un detalle para cada invitado; llega armado y vacío para que ustedes decidan qué poner dentro. También pueden elegir stickers de vinil con su diseño.",
          "Si después de la ceremonia habrá una recepción, consideren en qué momento quieren entregar las piezas y cuántas personas asistirán. Compartan su fecha al pedir información para organizar el pedido con tiempo.",
        ],
      },
      {
        heading: "Recuerdos de boda para invitados: qué entregar",
        body: [
          "Para elegir qué entregar, parte de tu lista de invitados y del momento de la celebración. Puedes preparar un dulcero por persona y llenarlo con lo que elijas, o colocar los dulceros en una mesa para que cada quien tome uno. La guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) reúne ideas para organizar ese espacio.",
          "Para el relleno y las cantidades, revisa [dulces para dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda) y [cuántos dulceros para boda](/blog/cuantos-dulceros-pedir-para-una-boda). Si habrá niños en la lista, consulta [dulceros para niños invitados](/blog/dulceros-para-ninos-invitados-boda).",
        ],
      },
      {
        heading: "Cómo cotizar tus recuerdos de boda",
        body: [
          "Escríbenos por WhatsApp con los nombres de los novios, la fecha, los colores o tu diseño ya armado y el número de invitados. Te preparamos la cotización, y antes de producir te mandamos una prueba digital: no producimos nada hasta que la apruebas. Producimos en Guadalajara y enviamos a todo México.",
          "Si te queda alguna duda, revisa las [preguntas frecuentes](/preguntas-frecuentes) o la página de [contacto](/contacto).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué recuerdos de boda puedo dar a los invitados?",
        a: "Puedes dar dulceros personalizados para llenar, stickers de vinil con tu diseño o tatuajes temporales. No hacemos botellas ni aromas.",
      },
      {
        q: "¿Puedo ver el diseño antes de que se produzca?",
        a: "Sí. Te enviamos una prueba digital y no se fabrica nada hasta que la apruebas.",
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
        q: "¿Los stickers de boda pueden llevar una foto o a nuestra mascota?",
        a: "Sí. Puedes enviar tu diseño, un personaje o una foto, incluida la de tu perro o gato, y revisas la prueba digital antes de imprimir.",
      },
      {
        q: "¿Puedo pedir un sticker de más de 7 cm?",
        a: "Sí. Las medidas más grandes o específicas se cotizan por WhatsApp con la medida y la cantidad.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Es vinil resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Envían a otras ciudades de México?",
        a: `Sí. El envío a domicilio cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más.`,
      },
      {
        q: "¿Cuánto cuestan los tatuajes temporales para boda?",
        a: "Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; el precio por pieza baja desde las piezas 200, 1,000, 1,500 y 3,000. Otros tamaños se cotizan por WhatsApp.",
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
    title: "Buen Fin 2026: stickers y dulceros personalizados",
    description: "Buen Fin 2026: stickers y dulceros personalizados. El cupón YumeBuenFin terminó el 17 de noviembre. Mira cómo pedir hoy para tu evento.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-12-10",
    intro: "Actualización: la promoción del Buen Fin 2026 ya terminó. Aquí queda lo que ofreció y, sobre todo, cómo pedir hoy stickers y dulceros personalizados para tu posada, boda, baby shower o XV años: productos, opciones, prueba digital y envío.",
    sections: [
      {
        heading: "Buen Fin 2026: fechas del descuento en stickers y dulceros",
        body: [
          "El Buen Fin 2026 fue del 13 al 17 de noviembre y ya terminó. En Studio Yume, el cupón YumeBuenFin dio 15% de descuento en los productos de la tienda en línea, sin monto mínimo, durante esos cinco días. Hoy la tienda ya no lo acepta, pero puedes pedir tus piezas personalizadas.",
          "Fueron cinco días continuos, de viernes a martes, que coincidieron con el fin de semana largo por la Revolución Mexicana. El Buen Fin lo coordinan la Secretaría de Economía y Concanaco Servytur.",
        ],
      },
      {
        heading: "¿Todavía sirve el cupón YumeBuenFin?",
        body: [
          "No. El cupón YumeBuenFin fue válido del 13 de noviembre a las 00:00 al 17 de noviembre a las 23:59, hora de Ciudad de México, y fuera de esas fechas la tienda no lo acepta. Los precios vigentes están en la ficha de cada producto de la [tienda en línea](/productos).",
        ],
      },
      {
        heading: "Stickers y dulceros personalizados que puedes pedir hoy",
        body: [
          "Puedes pedir [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) desde 40 piezas, [etiquetas con tu logo](/productos/stickers-logo-personalizado) desde 50 y [dulceros personalizados](/productos/dulceros-personalizados) desde 10. Los stickers de vinil aceptan cualquier diseño, personaje, mascota o foto, las etiquetas llevan el logo de tu marca y los dulceros, nombre y temática.",
          "Los tatuajes de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40; el precio por pieza baja desde las piezas 200, 1,000, 1,500 y 3,000. Otros tamaños se cotizan por WhatsApp.",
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
        heading: "Tamaños, cortes y acabados de los stickers de vinil",
        body: [
          "Los stickers de vinil se piden en tres tamaños: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. Eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico, este último con costo extra. Todos llevan laminado BOPP.",
          "El vinil es resistente al agua, al sol y a rayones. Si necesitas una medida más grande o algo específico, se cotiza por WhatsApp. Para elegir el corte, revisa las diferencias entre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Cómo comprar tranquilo un pedido personalizado",
        body: [
          "Antes de pagar, revisa los términos de entrega, devoluciones y costos de envío, y guarda tus comprobantes y confirmaciones electrónicas, como recomienda Profeco. En Studio Yume recibes una prueba digital antes de imprimir, normalmente en un máximo de 24 horas después de tu pago, con hasta 2 rondas de ajustes.",
          "Nada se produce sin tu aprobación. La compra en línea cobra el total; en los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. Antes de comprar, consulta la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "Envío y recolección de tu pedido",
        body: [
          `El envío a todo México cuesta $${NATIONAL_SHIPPING_PRICE} y es gratis en compras de $${FREE_SHIPPING_THRESHOLD} o más. Si estás en Guadalajara, también puedes recoger tu pedido en una sucursal Casa Blanca por $${CASABLANCA_PRICE}, o gratis desde $${FREE_SHIPPING_THRESHOLD} de compra. Si tu evento tiene fecha fija, pregúntanos los tiempos por WhatsApp antes de pagar.`,
        ],
      },
      {
        heading: "Detalles para posadas, Navidad, bodas y XV años",
        body: [
          "Después del Buen Fin, puedes pedir stickers y dulceros personalizados para posadas, bodas, baby showers, bautizos, comuniones y XV años. Para empezar, ten a la mano el diseño o logo, el texto exacto, como nombres y fechas, y la cantidad. El dulcero puede llevar el nombre de quien celebra o de tu empresa.",
          "Si eres wedding planner o event planner, mándanos el diseño, el texto y la cantidad de cada evento. Para el relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
          "Para la temporada, tienes ideas de [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados), [etiquetas navideñas personalizadas](/blog/etiquetas-navidenas-personalizadas) y [dulceros navideños](/blog/dulceros-navidenos-personalizados). Si estás en la zona, consulta los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
    ],
    faq: [
      { q: "¿Los dulceros incluyen dulces?", a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas." },
      { q: "¿El laminado BOPP de los stickers cuesta extra?", a: "No. Va incluido en todos los stickers; lo que eliges es el acabado." },
      { q: "¿Puedo hacer stickers con la foto de mi mascota?", a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta." },
      { q: "¿Los stickers se venden por planilla o por pieza?", a: "Se venden por cantidad de piezas, no por planilla." },
      { q: "¿Qué pasa si mi pedido tiene un defecto de fábrica?", a: "Se cambia, sin reembolso. Avísanos con fotos o video dentro de las 48 horas posteriores a la entrega y envía el artículo de regreso; ese envío lo pagas tú." },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["etiquetas-navidenas-personalizadas", "dulceros-navidenos-personalizados", "detalles-posada-empresa-personalizados", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara"],
    sources: [
      { label: "El Buen Fin 2026: fechas oficiales y recomendaciones de Profeco (Ruptura 360)", url: "https://ruptura360.mx/periodismo-de-servicio/el-buen-fin-2026-fechas-oficiales-mexico/" },
    ],
  },
  // Dulceros cluster lives in its own file (blog-dulceros.ts).
  ...dulceroPosts,
  {
    slug: "detalles-posada-empresa-personalizados",
    title: "Detalles para posada de empresa personalizados",
    metaTitle: "Detalles para posada de empresa personalizados",
    description:
      "Detalles para posada de empresa personalizados: dulceros con logo, stickers, cuántos pedir, cuándo hacerlo y qué consultar con tu contador.",
    category: "Guías",
    publishedAt: "2026-11-04",
    modifiedAt: "2026-12-10",
    intro:
      "Los detalles para posada de empresa personalizados, con el nombre de cada persona o tu logo, ayudan a que la celebración se sienta pensada para tu equipo y tus clientes. Aquí tienes opciones de dulceros y stickers, cuántos pedir, una referencia de presupuesto por persona, cómo contar hacia atrás desde la fecha y qué consultar con tu contador.",
    sections: [
      {
        heading: "Detalles para posada de empresa personalizados: ideas para equipo y clientes",
        body: [
          "Los detalles para una posada de empresa personalizados se eligen según quién los recibe: tu equipo, tus clientes o ambos. Un dulcero con nombre y logo, o stickers con el diseño de la posada, son opciones sencillas que se sienten hechas para esa celebración y no como un obsequio genérico.",
          "Muchas guías de regalos de fin de año se enfocan en despensas, kits, termos o tarjetas de regalo. Un detalle de evento va por otro lado: lleva el nombre de la persona o el diseño de tu posada.",
          "Nuestro [dulcero personalizado](/productos/dulceros-personalizados) es tipo lunch box, con asa. Para la temporada, mira los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados) y, para el relleno, [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Dulceros para posada de empresa: cuántos pedir",
        body: [
          "Para saber cuántos dulceros pedir, parte de las personas confirmadas, separa equipo y clientes y suma un margen para invitados de última hora, personal que se incorpore y reposición. Es una regla práctica de Yume, no un estándar de la industria. El pedido mínimo es de 10 piezas.",
          "Cuenta cada grupo por separado: el equipo recibe un dulcero con su nombre o con el nombre del equipo, y los clientes uno con tu logo y el nombre de la posada.",
        ],
      },
      {
        heading: "Cómo poner el logo de tu empresa en un dulcero",
        body: [
          "Para poner tu logo en un dulcero, envíanoslo por WhatsApp junto con el nombre de la posada. La personalización incluye nombre, temática y el logo de tu marca. Antes de producir te mandamos una prueba digital, y nada se produce hasta que tú la apruebas.",
          "Si quieres que combine con la decoración o la invitación de tu posada, mándanos una foto y adaptamos el diseño a esos colores.",
        ],
      },
      {
        heading: "Stickers para la posada de empresa: tamaños, corte y acabado",
        body: [
          "Puedes llevar el diseño de tu posada en [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), con mínimo de 40 piezas, o tu marca en [stickers con tu logo](/productos/stickers-logo-personalizado), desde 50 piezas. En los de vinil eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico.",
          "Los stickers de vinil llevan laminado BOPP y son resistentes al agua, al sol y a rayones. El acabado holográfico tiene un costo extra por pieza. Si necesitas una medida más grande que las de la tabla, la cotizamos por WhatsApp.",
          "Para elegir el corte, revisa las diferencias entre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
          ],
        },
      },
      {
        heading: "Cuánto presupuestar por persona: equipo y clientes",
        body: [
          "Como referencia, una guía del sector sugiere por persona de $300 a $700 MXN para equipo operativo o masivo, de $700 a $1,500 para mandos medios y más de $1,500 para ejecutivos o clientes clave. Es una guía comercial, no una norma ni un precio de Yume.",
          "Con esa referencia puedes dividir tu lista: un detalle uniforme para todo el equipo y una pieza con más diseño y tu logo para clientes clave. El precio de nuestras piezas depende del producto y de la cantidad, y aparece en la página de cada uno.",
        ],
      },
      {
        heading: "Detalles para tu equipo: un extra que no sustituye el aguinaldo",
        body: [
          "El detalle de posada para tu equipo es un extra y no reemplaza el aguinaldo. El artículo 87 de la Ley Federal del Trabajo fija el aguinaldo en al menos 15 días de salario, pagado antes del 20 de diciembre. Piensa tu dulcero o tus stickers como un gesto adicional.",
          "Antes de entregar cualquier regalo a tu equipo, consulta con tu contador cómo se clasifica: como prestación, ingreso en especie u otro concepto. La forma de entrega y el nombre comercial no lo determinan.",
        ],
      },
      {
        heading: "La posada no es obligatoria: qué considerar si el costo se reparte",
        body: [
          "La posada laboral no es obligatoria. Según una nota de El Imparcial, la empresa no puede imponer la asistencia ni la cooperación económica, ni descontar dinero, afectar la evaluación o condicionar prestaciones por no participar. Es una nota periodística, no el texto de la ley.",
          "Si tienes dudas sobre tu caso, consulta a un especialista antes de pedir aportaciones al personal.",
        ],
      },
      {
        heading: "Detalles para clientes: qué considerar antes de regalar",
        body: [
          "Para clientes, elige un detalle ligado a tu marca y al evento. Según referencias del sector, los obsequios a clientes en general no son deducibles, salvo los ligados a la venta de productos o con fin publicitario. Llevar tu logo no promete que lo sean: tu contador valida cada caso.",
          "Un dulcero con tu logo y el nombre de la posada es un recuerdo de marca que tus clientes se llevan del evento.",
        ],
      },
      {
        heading: "Calendario inverso: cuándo pedir los detalles de tu posada",
        body: [
          "Para saber cuándo pedir, cuenta hacia atrás desde la fecha de tu posada: entrega, producción, aprobación de la prueba digital y diseño. La producción empieza cuando apruebas la prueba, así que esa aprobación es la fecha que más cuenta. Escríbenos en cuanto tengas fecha y lista aproximada.",
          "Una guía del sector recomienda planear los regalos varias semanas antes de la entrega, sobre todo si hay personalización, volumen o envíos a varias ubicaciones. La fecha estimada de entrega aparece en la página del producto y en el carrito.",
          "Enviamos a todo México y, si estás en la zona metropolitana de Guadalajara, puedes recoger en una sucursal. Para ver opciones desde Jalisco, revisa los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cómo pedir por WhatsApp: anticipo y cambios",
        body: [
          "Si pides por WhatsApp, cuéntanos cuántos invitados son, separando equipo y clientes, y la fecha de la posada. En esos pedidos la producción empieza con un anticipo del 50%, mientras que la compra en línea cobra el total. Así sabes cómo se paga antes de decidir.",
          "Si una pieza tiene un defecto de fábrica, hacemos cambio, sin reembolso. Avísanos dentro de las 48 horas siguientes a la entrega, con fotos o video, y envía el artículo de regreso. Ese envío corre por tu cuenta.",
        ],
      },
      {
        heading: "Factura y contador: qué consultar antes de cotizar",
        body: [
          "Antes de cotizar, consulta con tu contador si necesitas factura, porque un CFDI válido por sí solo no garantiza la deducción. También hay que acreditar la operación, que el gasto sea estrictamente indispensable y que el pago sea por un medio autorizado. Tu contador decide qué aplica.",
          "Como referencia, una guía del sector menciona estos puntos de comprobación: pagos de más de $2,000 MXN por transferencia, cheque nominativo o tarjeta, CFDI, registro contable y una lista de beneficiarios como buena práctica. Es la guía de un proveedor, no asesoría fiscal.",
        ],
      },
      {
        heading: "Otros eventos de empresa: aniversario y eventos con clientes",
        body: [
          "Los detalles personalizados también acompañan otros momentos de tu empresa, como un aniversario o una reunión con clientes. Cada ocasión tiene su propia guía, así que puedes elegir la que se parezca a tu evento y escribirnos por WhatsApp con la fecha y el número de invitados.",
          "Revisa las ideas para el [aniversario de tu empresa](/blog/aniversario-empresa-detalles-personalizados), los [eventos con clientes](/blog/detalles-evento-con-clientes-personalizados), los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales), los [detalles de fin de año](/blog/detalles-fin-de-ano-clientes-colaboradores-personalizados) y el [intercambio navideño](/blog/detalles-personalizados-intercambio-navideno).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["dulceros-navidenos-personalizados", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "dulceros-para-eventos-empresariales", "aniversario-empresa-detalles-personalizados", "detalles-evento-con-clientes-personalizados", "detalles-fin-de-ano-clientes-colaboradores-personalizados", "detalles-personalizados-intercambio-navideno"],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿La posada o la cena navideña de la empresa es deducible?",
        a: "No hay una deducción general y automática para posadas ni cenas navideñas. Depende de la finalidad, los beneficiarios y la documentación.",
      },
      {
        q: "¿Hacen números de mesa para la cena de la posada?",
        a: "Sí, hacemos números de mesa. Escríbenos por WhatsApp para cotizarlos junto con tus detalles.",
      },
      {
        q: "¿Los stickers se venden por planilla o por pieza?",
        a: "Los stickers de vinil se venden por cantidad de piezas, no por planilla. Puedes elegir la cantidad o escribirla.",
      },
      {
        q: "¿Qué diferencia hay entre los stickers de vinil y los stickers con logo?",
        a: "Es el mismo tipo de vinil. Los stickers con tu logo están pensados para la marca de tu negocio, y los de vinil personalizados para cualquier diseño, personaje o foto, como la ilustración de tu posada.",
      },
    ],
    sources: [
      { label: "El Imparcial: ¿pueden obligarme a cooperar para la posada de mi trabajo?", url: "https://www.elimparcial.com/mexico/2025/12/01/pueden-obligarme-a-cooperar-para-la-posada-de-mi-trabajo-esto-dice-la-lft/" },
    ],
  },
  {
    slug: "guia-planners-proveedor-detalles-personalizados",
    title: "Proveedor de detalles para wedding planner en Guadalajara",
    metaTitle: "Proveedor de detalles para wedding planners",
    description:
      "Proveedor de detalles para wedding planner en Guadalajara: brief, prueba digital, aprobación por escrito, anticipo y entrega por WhatsApp.",
    category: "Guías",
    publishedAt: "2026-10-29",
    modifiedAt: "2026-12-10",
    intro:
      "Si organizas bodas en Guadalajara, tu trabajo es que todo llegue a tiempo y que la pareja quede feliz. Esta guía explica cómo trabajamos en Yume con wedding planners: qué puedes pedir, qué datos reunir, cómo se aprueba la prueba digital, cómo se paga y cómo se coordina cada evento por WhatsApp.",
    sections: [
      {
        heading: "Qué esperar de un proveedor de detalles para wedding planner en Guadalajara",
        body: [
          "Un proveedor de detalles personalizados para wedding planner debe darte tres cosas: una prueba digital que la pareja pueda revisar, fechas claras por escrito y trato directo por WhatsApp. Así no tienes que adivinar ni perseguir a nadie, y tu clienta ve el diseño antes de que se produzca nada.",
          "Conoce la página de [Yume para planners](/planners) y la guía de [detalles para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Qué productos puedes pedir para un evento",
        body: [
          "Para un evento puedes pedir dulceros con nombre y temática, stickers con el diseño de la boda, tatuajes temporales, menús de boda e invitaciones. Los stickers, dulceros y tatuajes de 5 x 5 cm tienen precio publicado en el sitio. Los menús, las invitaciones y otros tamaños de tatuajes se cotizan por WhatsApp.",
          "Revisa los [dulceros personalizados](/productos/dulceros-personalizados), los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), los [stickers con tu logo](/productos/stickers-logo-personalizado) y los [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados). Para papelería de la boda, mira el [menú de boda personalizado](/blog/menu-de-boda-personalizado) y cómo [pedir invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos).",
        ],
        table: {
          headers: ["Producto", "Mínimo de compra", "Qué defines"],
          rows: [
            ["Dulceros personalizados", "10 piezas", "Nombre y temática"],
            ["Stickers de vinil", "40 piezas", "Diseño, tamaño, corte y acabado"],
            ["Stickers con logo", "50 piezas", "Logo y tamaño"],
            ["Tatuajes de 5 x 5 cm", "Desde $7.50 por pieza", "Mínimo 40 piezas"],
            ["Menús e invitaciones", "Se confirma por WhatsApp", "Cotización según tu evento"],
          ],
        },
      },
      {
        heading: "Cómo elegir tamaño, corte y acabado de los stickers de boda",
        body: [
          "En los stickers de vinil eliges tres cosas: el tamaño, el tipo de corte y el acabado. Hay chico de hasta 4 cm, mediano hasta 5.5 cm y grande hasta 7 cm, con corte troquelado o semitroquelado y acabado mate, brillante u holográfico.",
          "El precio depende del tamaño y el acabado holográfico tiene un costo extra por pieza. Todos llevan laminado BOPP de alta calidad. Para comparar los cortes, lee sobre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers), y para ver usos en la celebración, los [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Qué datos reunir antes de hacer el pedido",
        body: [
          "Antes de escribirnos, reúne cinco datos: nombres de la pareja, fecha de la boda, paleta de colores, número de invitados y las referencias que tengas, como una foto de la invitación o de la decoración. Con eso preparamos la prueba digital sin tantas vueltas de mensajes.",
          "Si todavía no tienes definido el diseño, manda la foto de la invitación o de la decoración y partimos de ahí. Para ordenar tu información, usa este [checklist para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
      },
      {
        heading: "Cómo es el flujo de un pedido, de la cotización a la entrega",
        body: [
          "El flujo es sencillo: envías el brief por WhatsApp, preparamos la prueba digital, la pareja la revisa, se aprueba por escrito, se produce y se entrega. En los productos de la tienda, la producción se cuenta desde la aprobación de la prueba, no desde que haces el pedido.",
          "Para menús, invitaciones y otros tamaños de tatuajes, el proceso y los tiempos se confirman por WhatsApp según tu evento.",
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
          "Deja la aprobación escrita en el mismo chat donde recibiste la prueba. Si quieres ver el proceso con más detalle, lee cómo funciona la [prueba digital para eventos](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Qué confirmar por escrito antes de prometer una fecha",
        body: [
          "Antes de prometerle una fecha a tu clienta, confirma por escrito tres datos: la cantidad final de piezas, la fecha límite para aprobar la prueba digital y la fecha de entrega. Con esos datos en el mismo chat, cualquier cambio queda registrado y todos saben qué se acordó.",
          "Si cada pieza lleva el nombre del invitado, la confirmación de asistencia marca el calendario, así que ayuda acordar desde el inicio una fecha de cierre de la lista.",
        ],
      },
      {
        heading: "Anticipo y pago de un pedido para boda",
        body: [
          "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%, mientras que la compra en línea cobra el total. Para una planner, esto define qué explicarle a la pareja: en el pedido por chat hay un anticipo antes de producir y en la tienda en línea se paga el total.",
          "Los productos de la tienda están reunidos en el [catálogo de productos](/productos).",
        ],
      },
      {
        heading: "Cuándo empezar: el calendario hacia atrás desde la boda",
        body: [
          "Empieza en cuanto tengas la fecha y una idea del diseño, y arma el calendario hacia atrás desde la boda: primero la entrega, luego la producción, después la aprobación de la prueba, el cierre de la lista de invitados y el brief. Mientras más tarde apruebes, más tarde llega el pedido.",
          "Los días de producción y envío de los productos de la tienda aparecen en la página de cada uno. Para planear los recuerdos, lee [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda), [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda) y el [presupuesto de recuerdos por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado). Para las invitaciones, revisa [cuándo enviar invitaciones de boda](/blog/cuando-enviar-invitaciones-de-boda).",
        ],
      },
      {
        heading: "Qué pasa si una pieza llega con defecto de fábrica",
        body: [
          "Los defectos de fábrica se resuelven solo con cambio, sin reembolso. Hay que avisar dentro de las 48 horas siguientes a la entrega, con fotos o video, y enviar el artículo de regreso, con el envío pagado por el cliente. El plazo corre desde la entrega, no desde el día de la boda.",
          "Puedes consultar la [política de devoluciones](/politica-de-devoluciones) antes de explicársela a tu clienta.",
        ],
      },
      {
        heading: "Pedidos por evento, no en serie",
        body: [
          "Yume trabaja por evento, no en volumen industrial. Cada boda tiene sus nombres, su fecha y su paleta, así que cada pedido se prepara por separado. Si manejas varias bodas al año, escríbenos para cada una, siempre con la misma ruta de brief, prueba y aprobación.",
          "Para cada celebración puedes inspirarte en la [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda), los [detalles de mesa personalizados](/blog/detalles-de-mesa-boda-personalizados) y los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Entrega y trato por WhatsApp para que tu cliente quede contento",
        body: [
          "Yume produce en Guadalajara, Jalisco, y envía a todo México; en la zona metropolitana también puedes recoger en una sucursal. Dinos la sede y la fecha del evento desde el inicio para planear la entrega junto con tu calendario. Cotización, prueba digital y aprobación van en un solo chat.",
          "Para empezar, entra a la página de [contacto de Yume](/contacto). Si además quieres que tu servicio de planeación se vea más en Google, conoce la [placa de reseñas para planners](/blog/placa-resenas-google-para-planners-y-eventos).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "stickers-logo-personalizado"],
    relatedBlogSlugs: ["souvenirs-de-boda-personalizados", "dulceros-personalizados-guadalajara", "prueba-digital-pedido-evento-planners", "checklist-planners-pedido-detalles-evento", "guia-wedding-planners-detalles-personalizados-guadalajara", "cuando-pedir-souvenirs-de-boda"],
    faq: [
      {
        q: "¿El dulcero incluye dulces?",
        a: "No. El dulcero es tipo lunch box, con asa, y llega armado y vacío, listo para llenar con lo que tú elijas. Puedes ver más opciones locales en la guía de [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Son de vinil premium resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Puedo pedir stickers de más de 7 cm para una boda?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y los cotizamos aparte.",
      },
      {
        q: "¿Hacen números de mesa para bodas?",
        a: "Sí. Escríbenos por WhatsApp con la fecha y los datos de tu evento para cotizarlos.",
      },
      {
        q: "¿En qué se diferencian los stickers con logo de los stickers de vinil personalizados?",
        a: "Usan el mismo tipo de vinil, con distinto mínimo y escalón de precio. Los stickers con logo están pensados para el logo de un negocio y los de vinil personalizados para cualquier diseño, personaje o foto.",
      },
    ],
  },
  {
    slug: "detalles-de-mesa-boda-personalizados",
    title: "Detalles personalizados para mesa de boda: menú y stickers",
    metaTitle: "Detalles personalizados para mesa de boda",
    description:
      "Detalles personalizados para mesa de boda: cómo unir menú, dulcero y stickers con un mismo diseño para que la mesa se vea planeada.",
    category: "Guías",
    publishedAt: "2026-10-29",
    modifiedAt: "2026-12-10",
    intro:
      "Una mesa de boda se ve planeada cuando cada pieza parece parte de lo mismo. Menú, números de mesa, dulcero y stickers pueden llevar el mismo color, la misma letra y el mismo símbolo, y entonces el conjunto se siente cuidado. Aquí tienes cómo combinarlos, qué lleva la tarjeta de menú, cómo tratar las alergias, qué opciones de sticker puedes elegir y qué revisar por invitado y por mesa antes de cotizar.",
    sections: [
      {
        heading: "Qué detalles personalizados para mesa de boda funcionan juntos",
        body: [
          "Los detalles personalizados para mesa de boda funcionan juntos cuando comparten un mismo sistema: una paleta, una tipografía y un símbolo o monograma que se repite. El menú, el dulcero y los stickers son piezas distintas, pero con ese hilo conductor la mesa se lee como un solo conjunto y no como compras sueltas.",
          "Un blog de bodas menciona etiquetas para botellas de vino o agua, que también sirven como marcadores de mesa con número, frases o monogramas en cubiertos o platos, velas y frascos de recuerdo. Estas son las piezas de Yume que puedes combinar y cómo se pide cada una.",
        ],
        table: {
          headers: ["Pieza", "Pedido mínimo", "Dónde se pide"],
          rows: [
            ["Stickers de vinil", "40 piezas", "Ficha del producto"],
            ["Stickers con tu logo", "50 piezas", "Ficha del producto"],
            ["Dulceros personalizados", "10 piezas", "Ficha del producto"],
            ["Menú de boda", "Según cotización", "WhatsApp"],
            ["Números de mesa", "Según cotización", "WhatsApp"],
          ],
        },
      },
      {
        heading: "El menú de boda como tarjeta de lugar",
        body: [
          "Una forma de simplificar la mesa es usar el menú también como tarjeta de lugar, con el nombre de cada invitado arriba del menú. Así una sola pieza cumple dos funciones y la mesa se ve más limpia. Si quieres ver más ideas, revisa el [menú de boda personalizado](/blog/menu-de-boda-personalizado) de Yume.",
        ],
      },
      {
        heading: "Números de mesa para tu boda",
        body: [
          "Sí, en Yume hacemos números de mesa para boda. Se cotizan por WhatsApp: cuéntanos cuántas mesas tendrás y compártenos tu monograma, tus colores o una foto de la invitación como referencia. Así revisamos tu pedido junto con las demás piezas de la mesa y te respondemos con la cotización.",
        ],
      },
      {
        heading: "Qué lleva la tarjeta de menú de boda",
        body: [
          "Una tarjeta de menú lleva un encabezado con el nombre de la pareja o el monograma, la fecha si quieres, y los platos en orden de servicio con una descripción breve. Los maridajes y la frase de cierre son opcionales. Esa referencia viene de una guía de papelería y no es una norma.",
        ],
      },
      {
        heading: "Alergias y dietas en el menú de boda",
        body: [
          "Si quieres marcar dietas en el menú, una guía de papelería recomienda abreviaturas con letras (V, VE, GF, DF, N, SF) después del nombre del plato, con una leyenda al pie. Para alergias graves sugiere una línea que remita al equipo de catering, porque la tarjeta no es un documento de gestión de alergias.",
          "Una guía de bodas propone dejar espacio en el RSVP para alergias y dietas, pedirle al catering la lista de ingredientes de cada plato y compartirla con los invitados que tienen alergias. También sugiere publicar el menú en el sitio web de la boda y, si hay buffet, etiquetar los platos (vegano, vegetariano, sin gluten, sin nueces) y dejar que quien tiene alergias se sirva primero.",
          "Cuéntanos qué abreviaturas quieres marcar y las acomodamos en el diseño.",
        ],
      },
      {
        heading: "Dulcero y stickers: un detalle por puesto",
        body: [
          "Para que la mesa no se sature, elige un solo detalle por puesto y repite su diseño en lo demás. Puede ser un dulcero con el nombre del invitado o un sticker con el monograma de la boda en una etiqueta. Lo importante es que colores y símbolo coincidan con el menú.",
          "Una guía de papelería de boda da otros ejemplos para ese detalle: un florero pequeño, una galleta de fiesta con etiqueta o una mini botella con etiqueta con el nombre.",
          "La personalización del dulcero incluye nombre y temática. Puedes verlo en la ficha de [dulceros personalizados](/productos/dulceros-personalizados) o en la guía de [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Si habrá niños en la boda, mira las ideas de [dulceros para niños invitados](/blog/dulceros-para-ninos-invitados-boda). Para etiquetas y marcadores con tu monograma, están los [stickers con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Stickers para mesa de boda: tamaños, corte y acabado",
        body: [
          "Los stickers de vinil de Yume se piden en tres tamaños, con corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Todos llevan laminado BOPP y son resistentes al agua, al sol y a rayones. Puedes mandarnos tu monograma o cualquier diseño y pedir la cantidad exacta de piezas desde el mínimo.",
          "El acabado holográfico tiene un costo adicional por pieza. Si necesitas una medida más grande o algo específico, se cotiza por WhatsApp. El precio por tamaño está en la ficha de [stickers de vinil](/productos/stickers-vinil-impermeable). Para decidir el corte, revisa la comparación de [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
          ],
        },
      },
      {
        heading: "Orden de decisiones para una mesa que se vea planeada",
        body: [
          "Decide en este orden: primero la paleta, luego la tipografía y por último el símbolo o monograma que se repetirá. Con esas tres decisiones tomadas, cada pieza se diseña sobre la misma base y no hay que rehacer nada al sumar el menú, el dulcero o los stickers.",
          "Escríbenos por WhatsApp y te decimos cómo alinear el diseño con tu paleta. En stickers y dulceros te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas. Si trabajas con una wedding planner, comparte con ella la paleta y la prueba para que las piezas coincidan con el resto de la decoración.",
        ],
      },
      {
        heading: "Cuándo cerrar el diseño del menú y pedir las piezas",
        body: [
          "Cierra el diseño del menú cuando el catering ya lo haya confirmado. Una referencia de papelería indica que eso suele ocurrir entre 6 y 8 semanas antes de la boda, pero no es un estándar del sector. Para los tiempos de tu pedido con Yume, escríbenos por WhatsApp.",
          "Si además vas a dar recuerdos, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
      {
        heading: "Checklist por invitado y por mesa",
        body: [
          "Un checklist corto evita olvidos: por invitado, revisa tarjeta o menú con su nombre, un detalle de recuerdo y la etiqueta o sticker que lo acompaña; por mesa, revisa marcador con número, menú o carta y la pieza compartida. Confirma todo contra tu lista de invitados antes de pedir.",
          "Las cantidades dependen de tu lista de invitados y de cuántas mesas tengas. Con esos números podemos cotizar el conjunto. Si vas a dar un dulcero por persona, revisa [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Qué planear después de los detalles de mesa",
        body: [
          "Si ya tienes definido el sistema de la mesa, el siguiente paso es decidir el recuerdo que se llevan los invitados y la mesa de dulces. Cada tema tiene su guía: aquí te dejamos los enlaces para seguir planeando con el mismo diseño y sin empezar de cero cada pieza.",
          "Revisa la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda), el [presupuesto de recuerdos por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado), los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados) y las ideas de [stickers para bodas](/blog/stickers-para-bodas-eventos-y-fiestas).",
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
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Puedo pedir la cantidad exacta de dulceros?",
        a: "Sí. A partir del mínimo puedes escribir la cantidad que necesitas, y el precio por pieza es el mismo a cualquier cantidad.",
      },
      {
        q: "¿Puedo usar una foto en los stickers de la boda?",
        a: "Sí. Los stickers de vinil se personalizan con tu diseño, personaje o foto.",
      },
      {
        q: "¿Los stickers se venden por planilla?",
        a: "No. Los stickers de vinil se venden por cantidad de piezas.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "En los pedidos por WhatsApp la producción empieza con un anticipo del 50%. La compra en línea cobra el total.",
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: "Sí. Trabajamos desde Guadalajara y enviamos a todo México.",
      },
    ],
  },
  {
    slug: "mesa-de-dulces-para-boda",
    title: "Mesa de dulces para boda: cómo armarla y personalizarla",
    metaTitle: "Mesa de dulces para boda: cómo armarla",
    description:
      "Cómo armar una mesa de dulces para boda: cuántos dulces calcular, qué poner en cada dulcero, cómo montarla y personalizar dulceros con prueba digital.",
    category: "Guías",
    publishedAt: "2026-11-10",
    modifiedAt: "2026-12-10",
    intro:
      "Una mesa de dulces para boda bien pensada se ve, se fotografía y se disfruta. En esta guía encuentras cuántos dulces y recipientes calcular, qué poner en ellos, cómo montar la mesa, qué decir en las etiquetas y cómo personalizar dulceros y stickers para que combinen con tu boda. También hay una sección para wedding planners.",
    sections: [
      {
        heading: "Cuántos dulces calcular para la mesa de dulces de tu boda",
        body: [
          "Como punto de partida, una guía de España propone unos 150 g de dulces por invitado en bodas pequeñas, unos 100 g en medianas y unos 80 g en grandes. Para 100 invitados serían unos 10 kg si la mesa es sobre todo de golosinas. Son cifras orientativas, no una norma.",
          "Si añades mini brownies, donuts, bombones o galletas, puedes reducir la cantidad de dulce suelto.",
          "Una guía del sector recuerda que la cantidad depende de los invitados, la duración, el lugar y el catering, así que conviene afinar la cifra con tu wedding planner o con el salón.",
        ],
      },
      {
        heading: "Cuántos dulceros o tarros necesitas en la mesa",
        body: [
          "Una guía del sector orienta con tarros medianos: de 4 a 6 para 50 invitados, de 10 a 12 para entre 50 y 150, y unos 15 o 16 para 200. Sirve como referencia para saber cuántos recipientes llenar, no como regla. Ajústala según los tipos de dulce y el tamaño de tu mesa.",
          "Conviene empezar por los tipos de dulce que quieres ofrecer y después definir el número de recipientes. En la página de [dulceros personalizados](/productos/dulceros-personalizados) ves el precio vigente. Para más detalle por número de invitados, revisa [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Qué dulces poner en cada dulcero de la mesa",
        body: [
          "Elige variedad y etiqueta cada dulcero. Una guía del sector sugiere al menos 6 variedades de dulces como referencia, y otra recomienda combinar clásicos como gominolas, nubes y bombones con minis, cake pops, brownies o galletas decoradas. Así la mesa ofrece opciones distintas y tú decides qué lleva cada recipiente.",
          "Para más ideas de relleno, revisa nuestra guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y la de [qué dulces poner en un dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda).",
        ],
      },
      {
        heading: "Cómo armar la mesa de dulces para boda paso a paso",
        body: [
          "Define un concepto y una paleta, elige un punto de atención y acomoda por alturas: lo bajo al frente y lo alto al fondo. Una guía del sector recomienda recipientes transparentes, bandejas a distintas alturas o cajas de madera para que se vea el contenido, con una línea de estilo coherente.",
          "Una guía del sector propone 10 pasos que van de la inspiración al diseño gráfico, con cartelitos y banderines, e incluyen un croquis de la mesa. Otra guía añade pinzas para servirse y, como alternativa higiénica y sin filas, las presentaciones individuales.",
          "Los dulceros dan color a la mesa y, si los personalizas, repiten el diseño de tu boda. Para otros detalles, mira los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados), los [detalles de mesa para boda](/blog/detalles-de-mesa-boda-personalizados) y el [menú de boda personalizado](/blog/menu-de-boda-personalizado).",
        ],
      },
      {
        heading: "Etiquetas para la mesa: sabores, alérgenos y detalles",
        body: [
          "Una etiqueta útil dice qué hay en cada dulcero. Una guía del sector aconseja etiquetar los sabores, indicar los alérgenos y señalar las opciones sin gluten, sin azúcar o veganas. Así tus invitados eligen con más información y la mesa se ve ordenada, además de bonita.",
          "También puedes sumar cartelitos con los nombres de la pareja. Como detalle personalizado, una guía del sector propone bolsitas cerradas con una etiqueta con la fecha de la boda y los nombres o las iniciales de la pareja. Otra opción es dejar bolsas o tarros al final de la mesa para que cada invitado se sirva.",
        ],
      },
      {
        heading: "Stickers personalizados para tu mesa de dulces para boda",
        body: [
          "Los stickers de vinil de Yume aceptan tu diseño, personaje o foto, así que puedes llevar a ellos los nombres o la imagen de tu invitación. Eliges tamaño chico, mediano o grande, corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Recibes una prueba digital antes de imprimir.",
          "El tamaño chico llega hasta 4 cm, el mediano va hasta 5.5 cm y el grande hasta 7 cm. El pedido mínimo es de 40 piezas; el precio depende del tamaño y el acabado holográfico tiene costo extra. Consúltalo en [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) y encuentra más ideas en [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
      },
      {
        heading: "Cómo personalizar los dulceros para boda",
        body: [
          "Un dulcero de Yume se personaliza con el nombre y la temática que elijas, por ejemplo los nombres de la pareja y los tonos de tu boda. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas. Así mesa y recuerdo comparten diseño.",
          "Nuestro dulcero es tipo lunch box, con asa. Mándanos una foto de tu invitación o de la decoración y adaptamos el diseño a esos colores. Puedes ver los [dulceros personalizados](/productos/dulceros-personalizados) y cotizarlos por WhatsApp.",
          "Si estás en la zona, conoce también los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cuándo pedir los dulceros de tu mesa de dulces",
        body: [
          "Pide los dulceros cuando tengas definidos la paleta y el número de invitados, y deja tiempo para revisar la prueba digital y aprobarla. Escríbenos por WhatsApp con la fecha de tu boda, cuántos invitados esperas y cuántos dulceros quieres, para cotizar con los datos de tu evento.",
          "Si también planeas recuerdos para tus invitados, mira [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
      {
        heading: "Mesa de dulces con wedding planner: qué compartir con nosotros",
        body: [
          "Si eres wedding planner o trabajas con una, lo útil es tener definidos el número de invitados, la paleta y el croquis de la mesa. Con eso cotizamos los dulceros, enviamos una prueba digital para que el diseño se apruebe y coordinamos todo por WhatsApp, con trato directo contigo.",
          "Cada evento se cotiza por separado, así que puedes escribirnos con los datos de cada boda que organices. Conoce más en la [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "souvenirs-de-boda-personalizados", "cuantos-dulceros-pedir-para-una-boda", "stickers-para-bodas-eventos-y-fiestas"],
    serviceLink: { href: "/productos/dulceros-personalizados", label: "Ver dulceros personalizados" },
    quoteMessage: "Hola, me interesa cotizar dulceros personalizados para mi mesa de dulces de boda.",
    faq: [
      {
        q: "¿La mesa de dulces sustituye al postre?",
        a: "No. Según una guía del sector, la mesa de dulces acompaña al postre y al banquete, no los sustituye.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces que tú elijas.",
      },
      {
        q: "¿Cuál es el pedido mínimo de dulceros?",
        a: "El pedido mínimo es de 10 piezas.",
      },
      {
        q: "¿Puedo agregar la fecha de la boda al dulcero?",
        a: "Escríbenos por WhatsApp con el dato que quieres incluir y lo confirmamos antes de cotizar.",
      },
      {
        q: "¿Puedo pedir stickers de más de 7 cm?",
        a: "Sí, se cotizan aparte. Mándanos por WhatsApp la medida y la cantidad.",
      },
      {
        q: "¿También hacen números de mesa?",
        a: "Sí hacemos números de mesa. Escríbenos por WhatsApp con los datos de tu boda para cotizarlos.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "La producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Hacen envíos fuera de Guadalajara?",
        a: "Sí, hacemos envíos a todo México.",
      },
    ],
  },
  {
    slug: "cuando-enviar-invitaciones-de-boda",
    title: "Cuándo enviar invitaciones de boda y qué datos incluir",
    metaTitle: "Cuándo enviar invitaciones de boda y qué incluir",
    description:
      "Cuándo enviar invitaciones de boda: plazos para el save the date, la invitación y el RSVP según guías del sector, con tabla y qué datos incluir.",
    category: "Guías",
    publishedAt: "2026-11-02",
    modifiedAt: "2026-12-03",
    intro:
      "Las guías no coinciden en una sola cifra para saber cuándo enviar invitaciones de boda: los plazos cambian si la boda es local o de destino y si hay invitados que viajan. Aquí tienes rangos de referencia, una tabla y un ejemplo con fechas para ordenar tu calendario de atrás hacia adelante, y lo que debe llevar la invitación para que tus invitados respondan.",
    sections: [
      {
        heading: "Cuándo enviar invitaciones de boda: el plazo según cada fuente",
        body: [
          "Para una boda local, una guía del sector sitúa el envío de las invitaciones formales entre 6 y 8 semanas antes, aunque también menciona de 3 a 4 meses. Otras fuentes dan plazos distintos según el tipo de boda, así que toma estas cifras como referencia y no como regla fija.",
          "Si hay invitados que viajan, adelanta el envío. Otra guía recomienda sumar unas semanas cuando vienen del extranjero.",
        ],
      },
      {
        heading: "Cuándo enviar invitaciones de boda de destino",
        body: [
          "Para una boda de destino, una síntesis de guías propone enviar la invitación de 10 a 12 semanas antes. Si no hubo save the date, la misma síntesis sube el plazo a 3 a 4 meses antes, un margen mayor que el de 6 a 8 semanas citado para bodas locales.",
          "En estas bodas también se adelantan las otras dos fechas: el save the date y la confirmación de asistencia. Los rangos de cada una están en las secciones siguientes y en la tabla del cronograma.",
        ],
      },
      {
        heading: "Cuándo enviar el save the date",
        body: [
          "Una guía del sector recomienda enviar el save the date de 7 a 10 meses antes de la boda, y de 10 a 12 meses si cae en fin de semana largo o es de destino. Otra guía sugiere como mínimo 6 meses, con fecha y lugar ya confirmados.",
          "En bodas de destino, una síntesis de guías sube el rango a 8 a 12 meses antes, y algunas guías llegan hasta 14. El motivo es que tus invitados necesitan tiempo para planear sus vuelos. Una guía del sector sugiere omitir el save the date cuando faltan menos de unas 8 semanas y enviar directamente la invitación formal.",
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
        heading: "Ejemplo de calendario para una boda el 16 de octubre de 2027",
        body: [
          "Para una boda local el 16 de octubre de 2027, el save the date saldría entre el 16 de diciembre de 2026 y el 16 de marzo de 2027, la invitación entre el 21 de agosto y el 4 de septiembre, y la confirmación vencería entre el 18 y el 25 de septiembre.",
          "Las fechas salen de contar hacia atrás con los rangos de 7 a 10 meses, 6 a 8 semanas y 3 a 4 semanas, en ese orden. Es solo un ejemplo: si usas otro rango de la tabla, las fechas cambian.",
        ],
      },
      {
        heading: "Qué debe llevar la invitación para recibir respuestas",
        body: [
          "Según una guía del sector, la invitación debe incluir una forma de responder, ya sea el sitio web de la boda o una tarjeta RSVP con sobre prepagado o con dirección, y una fecha límite de confirmación explícita. Sin esos dos elementos, tus invitados no sabrán cómo ni cuándo contestar.",
          "Si solo unos pocos invitados vienen de otro país, una guía del sector sugiere avisarles antes por mensaje o correo, aunque la invitación formal salga en el calendario normal.",
        ],
      },
      {
        heading: "Cómo pedir tus invitaciones de boda en Yume",
        body: [
          "En Yume cotizas tus invitaciones de boda por WhatsApp. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas. En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. Pide tu cotización con tiempo.",
          "Para saber cómo preparar tu solicitud, revisa la guía para [pedir invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos).",
        ],
      },
      {
        heading: "Qué más ordenar en el calendario de tu boda",
        body: [
          "Las invitaciones son solo una parte del calendario de tu boda. Cuando ya tengas definidas las fechas de envío y de confirmación, puedes planear con calma los otros detalles: recuerdos para invitados, detalles de mesa y menú. Cada uno tiene su propia guía en nuestro blog.",
          "Para los recuerdos, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda) y las ideas de [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados). Para la mesa, mira nuestros [dulceros personalizados](/productos/dulceros-personalizados), la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) y la del [menú de boda personalizado](/blog/menu-de-boda-personalizado).",
          "Si quieres otro detalle con tu propio diseño, conoce los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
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
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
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
        q: "¿Qué pasa si mi pedido a Yume llega con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avisa dentro de las 48 horas siguientes a la entrega con fotos o video y envía el artículo de regreso. El envío de regreso lo pagas tú.",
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
    modifiedAt: "2026-12-04",
    intro:
      "Si buscas dulceros para 15 años mujer, la pregunta no es solo qué poner dentro, sino cómo lograr que combinen con el nombre y el tema de la quinceañera. Aquí tienes ideas de tema por paleta, cómo integrar el nombre, qué personalizar, cómo presentar y etiquetar los dulces, cuántos dulceros pedir, con cuánta anticipación y cómo hacerlo con prueba digital. Está escrito para mamás, papás y planners que cuidan el detalle.",
    sections: [
      {
        heading: "Dulceros para 15 años mujer: qué ofrecer y cómo elegirlos",
        body: [
          "Un dulcero para 15 años mujer se elige por tres cosas: que lleve el nombre de la quinceañera, que combine con los colores de la fiesta y que el invitado quiera conservarlo. Nuestro dulcero es tipo lunch box, con asa, y llega armado y vacío para que tú decidas qué lleva dentro.",
          "Como criterio para recuerdos en general, El Imparcial señala que uno bueno tiene uso real, representa a la quinceañera y no se siente genérico. También sugiere preferir menos piezas, pero bonitas y útiles.",
          "Si quieres ideas de relleno, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero), y mira los [dulceros personalizados](/productos/dulceros-personalizados) que preparamos con el nombre de la quinceañera.",
        ],
      },
      {
        heading: "Ideas de tema para dulceros de 15 años con nombre",
        body: [
          "Un tema se define con una paleta de color y un motivo, no con adornos sueltos. Elige dos o tres colores de la fiesta y un motivo, como flores o un monograma, y platícalo con nosotros por WhatsApp para llevarlo al dulcero junto con el nombre de la quinceañera.",
          "Estas ideas son puntos de partida de paleta y motivo, no tendencias medidas. Para ver ideas parecidas en otras fiestas, revisa los [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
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
          "Para recuerdos en general, El Imparcial menciona foto, nombre, fecha, iniciales, mensajes cortos y colores de la fiesta. Si te interesa una foto o un mensaje en el dulcero, pregúntalo por WhatsApp antes de contar con ello.",
          "Una guía de candy bar para bodas sugiere cerrar los dulces con una etiqueta personalizada con fecha y nombres o iniciales, y adaptar todo al tema del evento. Es una idea que se traslada bien a un XV.",
        ],
      },
      {
        heading: "Qué hace elegante a un dulcero de XV años",
        body: [
          "Un dulcero de XV años se ve elegante cuando usa pocos colores, un nombre legible y una tipografía discreta, y cuando combina con la invitación y la decoración de la mesa. La elegancia viene de la coordinación, no de sumar adornos. Una foto de la invitación nos sirve para adaptar el diseño.",
          "Para que el nombre se sienta propio, decide si va solo el de pila o completo. Si coordinas el evento como planner, conoce la [página para planners](/planners) y mándanos la paleta y la invitación de tu cliente.",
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
          "La guía de Bodas.net sugiere etiquetar los sabores y los alérgenos, e indicar qué opciones son sin gluten, sin azúcar o veganas. Así cada invitado sabe qué toma y nadie tiene que preguntar, algo que puedes llevar a las etiquetas de la mesa de tus XV.",
          "La nota de Diario de Yucatán recomienda al menos dos opciones sin gluten y una vegana, bien etiquetadas.",
        ],
      },
      {
        heading: "Cuántos dulceros pedir para unos XV años",
        body: [
          "La cantidad depende de a quién quieras entregar el detalle. Para recuerdos en general, El Imparcial propone uno por familia o pareja, más algunos extras. Nuestro dulcero tiene un pedido mínimo de 10 piezas y a partir de ahí puedes escribir la cantidad exacta que necesitas.",
          "El ejemplo de ese medio es de 60 a 70 recuerdos para 100 invitados. No es una regla ni una cifra específica de dulceros: si quieres que cada invitado se lleve el suyo, cuenta uno por persona.",
          "Para ver otro caso, revisa cuántos [dulceros para una boda](/blog/cuantos-dulceros-pedir-para-una-boda) conviene pedir.",
        ],
      },
      {
        heading: "Con cuánta anticipación pedir dulceros para 15 años",
        body: [
          "Pide tus dulceros con al menos 3 a 4 semanas de anticipación a la fiesta. Ese margen es la referencia para pedidos de evento en Yume. El Imparcial también recomienda encargar los recuerdos con varias semanas de anticipación y solicitar una muestra antes de confirmar, sobre todo si llevan foto.",
          "Si coordinas varios detalles para la misma fiesta, consulta el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
      },
      {
        heading: "Cómo pedir tus dulceros para 15 años con prueba digital",
        body: [
          "Cuéntanos por WhatsApp el nombre de la quinceañera, los colores de la fiesta y cuántos dulceros necesitas. Te enviamos una prueba digital del diseño antes de producir, y nada se produce hasta que la apruebas. Revísala con calma y pídenos los ajustes que hagan falta.",
          "Aquí explicamos [cómo funciona la prueba digital](/blog/prueba-digital-pedido-evento-planners). Trabajamos por pedido desde Guadalajara, Jalisco, con envío a todo México. Si estás cerca, mira los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "cuantos-dulceros-pedir-para-una-boda", "mesa-de-dulces-para-boda", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "checklist-planners-pedido-detalles-evento"],
    faq: [
      {
        q: "¿Puedo llenar los dulceros con dulces regionales?",
        a: "Sí, tú eliges el relleno. El Imparcial propone bolsitas con dulces regionales para dar identidad local a la fiesta, con las coyotas mini como ejemplo sonorense, una idea que puedes adaptar a tu ciudad.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "La producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Qué pasa si mi pedido llega con un defecto de fábrica?",
        a: "Aplica solo cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; el envío de regreso lo pagas tú.",
      },
      {
        q: "¿También hacen números de mesa para XV años?",
        a: "Sí hacemos números de mesa. Escríbenos por WhatsApp para cotizarlos junto con tus dulceros.",
      },
      {
        q: "¿Dónde veo el precio vigente de los dulceros?",
        a: "En la ficha de Dulceros Personalizados, dentro de la sección de productos de este sitio.",
      },
    ],
    sources: [
      {
        label: "Recuerdos para 15 años: ideas originales con fotos (El Imparcial)",
        url: "https://www.elimparcial.com/locurioso/2026/05/14/recuerdos-para-15-anos-ideas-originales-con-fotos-que-las-quinceaneras-guardaran-para-siempre/",
      },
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
    modifiedAt: "2026-12-10",
    intro:
      "Cumplir 30, 40, 50 o 60 años merece un detalle que se sienta pensado, no una broma de cotillón. Si preparas una sorpresa para tu mamá, tu papá o tu pareja, o el festejo de un cliente, aquí tienes ideas de recuerdos personalizados para cumpleaños de adultos: una línea visual por década, qué personalizar, cómo combinar piezas y cómo revisar la prueba digital.",
    sections: [
      {
        heading: "Qué recuerdos personalizados para cumpleaños de adultos elegir por hito",
        body: [
          "Para un cumpleaños de adulto conviene elegir un recuerdo sobrio que lleve el nombre y el año del festejado, y repetir el mismo diseño en todas las piezas. En Yume puedes combinar dulceros, stickers de vinil y tatuajes temporales para eventos, todos con prueba digital antes de producir.",
          "Si organizas una sorpresa para tu mamá, tu papá o tu pareja, conviene pensar el conjunto completo antes de elegir piezas sueltas. Para más inspiración, revisa estas propuestas de [regalo sorpresa con dulceros](/blog/regalo-sorpresa-personalizado-ideas-con-dulceros).",
          "La tabla compara las tres piezas por pedido mínimo y por lo que puedes personalizar en cada una.",
        ],
        table: {
          headers: ["Pieza", "Pedido mínimo", "Qué puedes personalizar"],
          rows: [
            ["Dulcero", "10 piezas", "Nombre y temática"],
            ["Stickers de vinil", "40 piezas", "Tu diseño, personaje o foto"],
            ["Tatuajes temporales de 5 x 5 cm", "Desde $7.50 por pieza, mínimo 40", "El diseño de la fiesta"],
          ],
        },
      },
      {
        heading: "Una línea visual elegante para cada década",
        body: [
          "Una forma sencilla de acertar es darle una personalidad a cada década. Para los 40 conviene un diseño moderno y limpio, para los 50 uno sofisticado con pocos elementos, y para los 60 uno cálido que cuente una historia con fotos o recuerdos. Es una guía de diseño, no una regla.",
          "La tabla resume una idea de estilo para cada edad. Úsala como punto de partida y ajústala a los gustos de quien cumple años. Para los 30, puedes partir de la línea moderna y darle más color.",
        ],
        table: {
          headers: ["Década", "Línea visual", "Qué personalizar"],
          rows: [
            ["30 años", "Moderna y con más color", "Nombre y año en una tipografía sencilla, con una paleta viva"],
            ["40 años", "Moderna y limpia", "Nombre y año en una tipografía sencilla, con dos colores"],
            ["50 años", "Sofisticada", "Nombre y año con pocos elementos y colores sobrios"],
            ["60 años", "Cálida y con historia", "Una foto o un detalle familiar, con una paleta cálida"],
          ],
        },
      },
      {
        heading: "Qué personalizar: nombre, año, foto o paleta",
        body: [
          "Cada pieza puede llevar el nombre del festejado, el año que cumple, una foto o los colores de la fiesta. Elige primero cuáles de esos elementos van a mandar en el diseño y úsalos igual en cada pieza, para que dulceros, stickers y tatuajes se lean como un solo conjunto.",
          "Si ya tienes la invitación, úsala como referencia para que todo se vea de la misma fiesta: mándanos una foto y adaptamos el diseño a esos colores.",
          "Si tu festejo es en la ciudad, revisa las ideas de [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara) con nombre y temática.",
        ],
      },
      {
        heading: "Stickers de vinil para cumpleaños de adultos: tamaño, corte y acabado",
        body: [
          "Los stickers de vinil de Yume vienen en tres tamaños: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. Tú eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico, con prueba digital antes de imprimir.",
          "Son de vinil premium y todos llevan laminado BOPP. El precio depende del tamaño y el acabado holográfico tiene un costo extra por pieza. Puedes revisar las opciones en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
          "Para entender la diferencia entre los dos cortes, lee sobre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Para ver ejemplos reales de trabajos, visita la [galería de Yume](/galeria).",
        ],
      },
      {
        heading: "Cómo combinar dulceros, stickers y tatuajes temporales",
        body: [
          "Piensa en tres piezas con el mismo diseño: el dulcero como detalle principal, un sticker como recuerdo adicional y un tatuaje temporal para animar la fiesta. Si repiten nombre, año y paleta, los tres se leen como un conjunto cuidado y no como cotillón.",
          "El dulcero llega armado y vacío, así que tú eliges qué lleva dentro. Si necesitas ideas, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
          "Para la tercera pieza, conoce los [tatuajes temporales personalizados](/productos/tatuajes-temporales-personalizados). Para ver cómo se usan en una fiesta, lee sobre [tatuajes temporales para eventos](/blog/tatuajes-temporales-personalizados-para-eventos).",
        ],
      },
      {
        heading: "Cuándo pedir y cómo evitar errores con la prueba digital",
        body: [
          "Pide con calma y no a última hora, para que haya tiempo de revisar la prueba digital con quien cumple años o con quien te ayuda a organizar. Para tus tiempos exactos, escríbenos por WhatsApp y te los confirmamos según las piezas que elijas.",
          "La producción corre a partir de que apruebas la prueba digital y después viene el envío, así que considera ambos tramos antes de la fecha de la fiesta.",
          "Antes de aprobar, revisa el nombre, el año y los colores. Para ver cómo funciona este paso, lee sobre la [prueba digital en pedidos de evento](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Cumpleaños de adultos para planners y empresas: piezas por evento",
        body: [
          "Si organizas el festejo de un cliente o de tu empresa, piensa en piezas por evento: un mismo diseño con nombre, año y paleta para todos los invitados. Yume trabaja con prueba digital y trato directo por WhatsApp, así que puedes ajustar el diseño antes de producir.",
          "Para planners, el cumpleaños de un adulto se resuelve como cualquier evento: defines nombre, año y paleta con tu cliente, nos mandas esa referencia y te enviamos la prueba digital para que la apruebe. Para una empresa, aplica lo mismo con el nombre del grupo o tu logo.",
          "Si trabajas con proveedores, revisa la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) y [cuántos recuerdos pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Cómo pedirlo: diseño, prueba digital y WhatsApp",
        body: [
          "El proceso es directo: nos escribes por WhatsApp, nos cuentas para quién es y qué estilo imaginas, y preparamos el diseño. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas. Así llegas a la fiesta con un detalle que ya viste y aprobaste.",
          "En tu primer mensaje puedes incluir el nombre del festejado, el año que cumple, los colores o una foto de la invitación, las piezas que te interesan y cuántas necesitas de cada una.",
          "Si el detalle principal será el dulcero, empieza por la ficha de [dulceros personalizados](/productos/dulceros-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable", "tatuajes-temporales-personalizados"],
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
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Son de vinil premium resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Puedo pedir un sticker de más de 7 cm?",
        a: "Sí, como cotización aparte. Escríbenos por WhatsApp con la medida y la cantidad.",
      },
      {
        q: "¿Los stickers se venden por planilla?",
        a: "No. Se venden por cantidad de piezas y puedes pedir la cantidad exacta que necesitas a partir del mínimo.",
      },
      {
        q: "¿Hacen envíos fuera de Guadalajara?",
        a: "Sí. Atendemos Guadalajara y Zapopan y hacemos envíos a todo México.",
      },
      {
        q: "¿Puedo pedir para el cumpleaños de un cliente o de mi empresa?",
        a: "Sí. Defines nombre, año y paleta, nos mandas la referencia y te enviamos la prueba digital. Con cantidades grandes, escríbenos por WhatsApp.",
      },
    ],
    sources: [],
  },
  {
    slug: "dulceros-para-ninos-invitados-boda",
    title: "Dulceros para niños en una boda: ideas y cómo entregarlos",
    metaTitle: "Dulceros para niños en una boda: ideas",
    description:
      "Ideas de dulceros para niños en una boda: qué poner según la edad, cómo combinarlos con la boda y cuándo entregarlos a cada niño.",
    category: "Guías",
    publishedAt: "2026-11-03",
    modifiedAt: "2026-12-04",
    intro:
      "Los niños también son invitados, y un detalle con su nombre los hace sentir parte del día. Un dulcero individual, pensado con los colores de la boda, se ve planeado y le da a cada niño algo propio. Aquí tienes qué elegir, qué poner dentro según la edad, cómo cuidar las alergias, cómo personalizarlo, quién lo entrega, cuántos pedir y cómo organizar el pedido.",
    sections: [
      {
        heading: "Dulceros para niños en una boda: qué conviene elegir",
        body: [
          "Para los niños de una boda conviene un dulcero individual con su nombre y los colores de la boda. Así cada niño recibe algo propio, que se ve como parte del diseño y no como un detalle suelto. La pieza es tipo lunch box, con asa, y se personaliza con nombre y temática.",
          "Aquí hablamos de una pieza por niño, distinta de una [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) compartida por todos los invitados.",
        ],
      },
      {
        heading: "Qué poner dentro según la edad de cada niño",
        body: [
          "Ajusta el relleno a la edad. Como ideas de partida: de 2 a 5 años, libro para colorear, crayones, marionetas de dedo y plastilina; de 6 a 10, lápices, origami, coches de madera y un rompecabezas; de 11 a 13, un rompecabezas 3D y origami.",
          "Si quieres sumar algo dulce, puedes combinar galletas, gomitas, dulces tradicionales mexicanos y un detalle pequeño como [stickers de vinil](/productos/stickers-vinil-impermeable) del mismo diseño. Para preescolar, evita dulces duros y piezas pequeñas que se puedan tragar.",
          "Para más inspiración, lee [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y las ideas de [dulces para dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda).",
        ],
      },
      {
        heading: "Alergias e intolerancias: pregunta antes de llenar el dulcero",
        body: [
          "Antes de elegir el relleno, pregunta a los padres por las alergias o intolerancias de cada niño. Puedes incluir esa pregunta en la confirmación de asistencia o encargársela a tu planner. Con las respuestas en mano, decides qué lleva cada dulcero antes de comprar los dulces.",
          "Puedes ajustar el relleno niño por niño y avisar del contenido en una etiqueta.",
        ],
      },
      {
        heading: "Cómo personalizar el dulcero para que combine con la boda",
        body: [
          "Cada dulcero lleva el nombre del niño y una temática. Para que combine con la boda, mándanos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
          "Si organizas eventos para tus clientes, conoce cómo funciona la [prueba digital con planners](/blog/prueba-digital-pedido-evento-planners). Y si también buscas un detalle para los adultos, revisa los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Cuándo y cómo entregar los dulceros a los niños",
        body: [
          "Tienes tres momentos para entregarlos: sobre el plato, para que cada niño lo encuentre al sentarse; en mano durante la fiesta; o al final, para llevar a casa. Elige el que mejor encaje con el programa y el horario de tu boda.",
          "Un dulcero sobre el plato se ve como parte de la decoración de la mesa. Al final de la fiesta funciona como recuerdo con su nombre.",
        ],
      },
      {
        heading: "Quién reparte los dulceros: planner, salón o familia",
        body: [
          "Define desde antes quién entrega cada dulcero: puede ser tu wedding planner, el personal del salón o la persona que acompañe a los niños, según lo que acuerdes con cada uno. Compártele la lista de nombres y la hora en que quieres que se repartan durante la celebración.",
          "Como cada dulcero lleva un nombre, quien los reparta sabe para quién es cada uno. Si buscas apoyo profesional en la ciudad, revisa la [guía de wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cómo cotizarlos",
        body: [
          "Pide un dulcero por cada niño confirmado en tu lista de invitados, con un mínimo de 10 piezas. Para cotizar, escríbenos por WhatsApp con los nombres de los niños y una foto de la invitación. Enviamos a Guadalajara, Zapopan y a cualquier parte de México.",
          "En la página de [dulceros personalizados](/productos/dulceros-personalizados) ves el producto y su precio vigente. Si la boda es cerca de casa, revisa la guía de [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara); para calcular cantidades, lee [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Cuándo pedir los dulceros para la boda",
        body: [
          "Pide los dulceros con anticipación y no cuentes solo los días de fabricación: primero revisas y apruebas la prueba digital, después empieza la producción y al final viene el envío. Reunir pronto los nombres de los niños y la foto de la invitación te da margen para revisar el diseño.",
          "Para organizar el calendario de tus otros detalles, revisa [cuándo pedir recuerdos de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "cuantos-dulceros-pedir-para-una-boda", "mesa-de-dulces-para-boda", "souvenirs-de-boda-personalizados", "guia-wedding-planners-detalles-personalizados-guadalajara", "cuando-pedir-souvenirs-de-boda", "que-dulces-poner-en-dulcero-de-boda"],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Puedo pedir una cantidad exacta de dulceros?",
        a: "Sí. A partir de 10 piezas puedes pedir cualquier cantidad entera, así la ajustas a tu lista de niños.",
      },
      {
        q: "¿Cómo se paga un pedido de dulceros?",
        a: "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. En la compra en línea se cobra el total.",
      },
      {
        q: "¿Qué pasa si un dulcero llega con un defecto de fábrica?",
        a: "Se cambia, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; ese envío corre por tu cuenta.",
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
    modifiedAt: "2026-12-10",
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
          "En cada hito del aniversario cambian la cifra y el mensaje, mientras el logo y los colores de tu marca se mantienen. Para tu pedido define tres datos: la cifra o fecha del aniversario, un mensaje breve y el nombre del evento. Con eso y tu logo se arma el diseño.",
          "Antes de producir recibes una prueba digital, y nada se produce sin tu aprobación. Para ver ese paso con más detalle, revisa la [prueba digital de un pedido](/blog/prueba-digital-pedido-evento-planners).",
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
          "Para un aniversario de empresa tienes tres piezas: dulcero personalizado desde 10 piezas, stickers con tu logo desde 50 y stickers de vinil desde 40. El dulcero se llena con lo que tú elijas; los stickers lo acompañan o decoran otras piezas. Esta tabla resume el mínimo y la personalización de cada una.",
          "A partir de cada mínimo puedes pedir la cantidad exacta que necesitas, en números enteros.",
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
          "El dulcero personalizado es una opción concreta para un evento de empresa. Es tipo lunch box, con asa, llega armado y vacío para que tú elijas qué lleva dentro, y la personalización incluye el nombre y la temática, además del logo de tu empresa. El precio por pieza es el mismo en cualquier cantidad.",
          "Pon en el diseño el nombre del evento, la cifra del aniversario y los colores de tu marca, y tendrás una pieza que se ve planeada para esa ocasión. Conoce los [dulceros personalizados](/productos/dulceros-personalizados) y lee [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) para ideas de relleno. Para otros eventos de empresa, mira los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales). Si tu evento es en Guadalajara, revisa [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Stickers con logo para acompañar el detalle de aniversario",
        body: [
          "Los stickers con logo sirven para acompañar el dulcero o decorar una botella de bienvenida. Puedes pedirlos con el logo de tu empresa o con un diseño del aniversario. Los [stickers con tu logo](/productos/stickers-logo-personalizado) tienen un mínimo de 50 piezas y su precio por pieza depende del tamaño que elijas.",
          "Si prefieres una ilustración del evento en lugar del logo, existen los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Todos nuestros stickers llevan laminado BOPP de alta calidad.",
        ],
      },
      {
        heading: "Tamaños, corte y acabado de los stickers de aniversario",
        body: [
          "Los stickers se piden en tres tamaños: chico, hasta 4 cm; mediano, hasta 5.5 cm, y grande, hasta 7 cm. Eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. El holográfico tiene un costo adicional por pieza.",
          "En los stickers de vinil, una medida más grande o algo específico se cotiza por WhatsApp. Para decidir el corte, compara [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "¿Es deducible un detalle de aniversario? Qué consultar con tu contador",
        body: [
          "La deducibilidad depende de a quién entregas el detalle y de cómo lo documentas, y puede cambiar según el caso. Antes de comprar, pregunta a tu contador si el detalle es para clientes, empleados o aliados, y qué comprobantes necesitas. En Yume no damos asesoría fiscal.",
          "Lleva a tu contador el tipo de detalle, la cantidad de piezas y quiénes lo recibirán. Con esos datos puede orientarte sobre cómo documentarlo.",
        ],
      },
      {
        heading: "Cómo planear el pedido del aniversario con tu planner",
        body: [
          "Planea el pedido del aniversario a partir de tu lista de invitados y de las piezas que elegiste. Si coordinas el evento como planner, mándanos por WhatsApp una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Confirma fechas antes de fijar el día.",
          "Para preguntar por producción y envío, usa la [página de contacto](/contacto). Si tu aniversario cae en temporada de posadas, mira los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados) y los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "dulceros-navidenos-personalizados", "dulceros-para-eventos-empresariales", "detalles-evento-con-clientes-personalizados", "detalles-posada-empresa-personalizados"],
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
      {
        q: "¿El laminado BOPP de los stickers tiene costo extra?",
        a: "No. El laminado BOPP va incluido en todos nuestros stickers; lo que tú eliges es el acabado.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Son de vinil premium, resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Los stickers de vinil se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla.",
      },
    ],
    sources: [],
  },
  {
    slug: "guia-wedding-planners-detalles-personalizados-guadalajara",
    title: "Detalles personalizados para wedding planners en Guadalajara",
    metaTitle: "Detalles personalizados para wedding planners",
    description:
      "Detalles personalizados para wedding planners en Guadalajara: cotización por boda, prueba digital, mínimos, anticipo y qué dejar por escrito.",
    category: "Guías",
    publishedAt: "2026-11-05",
    modifiedAt: "2026-12-10",
    intro:
      "Los detalles personalizados para wedding planners parten de una idea simple: cada boda que coordinas tiene sus propios nombres, fecha y paleta. Aquí ves cómo pedir cotización, aprobar la prueba, qué piezas combinar y qué condiciones explicar a tus clientes en Guadalajara, Zapopan y todo México.",
    sections: [
      {
        heading: "Detalles personalizados para wedding planners: qué debe ofrecer tu proveedor",
        body: [
          "Un proveedor de detalles personalizados para wedding planners debe darte un proceso claro: cotización por evento, diseño con prueba digital antes de producir, comunicación directa y piezas coherentes entre sí. Tu volumen es por boda, no industrial, así que lo importante es que cada evento se vea planeado y que sepas qué esperar en cada paso.",
          "Si quieres ver primero una de las piezas, revisa nuestros [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Para una visión más amplia, tenemos [la guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
      },
      {
        heading: "Cómo pedir una cotización por evento",
        body: [
          "Para cotizar una boda escríbenos por WhatsApp con los datos básicos: fecha, ciudad, número de invitados, paleta de colores, las piezas que te interesan y los textos o nombres que llevarán. Cada boda se cotiza como un pedido aparte, con las piezas del evento juntas, para orientarte sobre cantidades y mínimos.",
          "Los mínimos publicados son de 10 piezas para dulceros, de 40 piezas para [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) y de 50 piezas para etiquetas con logo.",
          "Para calcular cantidades, revisa [cuántos dulceros para boda](/blog/cuantos-dulceros-pedir-para-una-boda) o [cuántos souvenirs por evento](/blog/cuantos-souvenirs-pedir-por-evento). Para hablar de dinero con la pareja, está la guía de [presupuesto de recuerdos por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado).",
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
        heading: "Pruebas digitales y aprobación de textos",
        body: [
          "En los stickers de vinil y en los dulceros te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas. Revisa en ella nombres, fechas, ortografía y colores con la pareja, porque ese es el punto de control del pedido de cada boda.",
          "En los stickers de vinil, la prueba llega normalmente en un máximo de 24 horas después del pago e incluye hasta 2 rondas de ajustes. El proceso se explica en [prueba digital para eventos](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Fechas límite: cuándo cerrar textos y cambios",
        body: [
          "Cierra textos y aprobación con margen, no la semana de la boda. Los plazos de producción y envío de cada pieza se confirman por WhatsApp al cotizar, cuando ya conocemos la fecha de tu evento. Con esa fecha puedes fijar con la pareja un día límite para cambios.",
          "Para ubicar el pedido en tu calendario, revisa [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
      {
        heading: "Un paquete coherente: dulceros, stickers y tatuajes temporales",
        body: [
          "Cuando los dulceros, los stickers y los tatuajes temporales comparten paleta, tipografía y textos, la boda se ve planeada de principio a fin. Diseñarlos juntos para un mismo evento te da una identidad visual consistente, y tú coordinas un solo proveedor en lugar de varios.",
          "El [dulcero personalizado](/productos/dulceros-personalizados) se hace con nombre y temática. Para ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). Los [tatuajes temporales para eventos](/productos/tatuajes-temporales-personalizados) de 5 x 5 cm se compran en línea desde $7.50 por pieza, con mínimo de 40. Otros tamaños se cotizan por WhatsApp.",
          "También puedes cotizar el [menú de boda personalizado](/blog/menu-de-boda-personalizado) y las [invitaciones para eventos](/blog/como-pedir-invitaciones-personalizadas-para-eventos). Si además quieres marcar tus propios entregables, tenemos [etiquetas con tu logo](/productos/stickers-logo-personalizado).",
        ],
      },
      {
        heading: "Stickers de vinil para boda: tamaños, cortes y acabados",
        body: [
          "Los stickers de vinil para boda se piden en tres tamaños, con corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Tú eliges la combinación al hacer el pedido, así que puedes ajustar cada boda a su diseño. El acabado holográfico tiene un costo adicional por pieza.",
          "Si dudas entre los dos cortes, mira [troquelado o semitroquelado](/blog/troquelado-vs-semitroquelado-stickers). Para ver usos en celebraciones, revisa [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas).",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
          ],
        },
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
          "Para una lista más completa, usa el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento).",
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
        heading: "Anticipo y cambios por defecto de fábrica",
        body: [
          "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%, mientras que la compra en línea cobra el total. Son condiciones que puedes incluir en tu propuesta a la pareja, junto con la política de cambios por defectos que explicamos abajo.",
          "Los defectos de fábrica se resuelven solo con cambio, sin reembolso. Hay que avisar dentro de las 48 horas de la entrega, con fotos o video, y enviar el artículo de regreso; ese envío lo paga el cliente. Consulta la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "Cómo empezar con tu próxima boda",
        body: [
          "Cuéntanos la fecha, el número de invitados y la paleta de tu próxima boda, y armamos una cotización de las piezas que necesites. Si trabajas varias bodas al año, podemos mantener un criterio de diseño y comunicación constante contigo. Escríbenos por WhatsApp desde nuestra [página de contacto](/contacto).",
          "Para conocer cómo trabajamos con organizadoras de eventos, visita la [página para planners](/planners).",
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
        a: "Sí, enviamos a todo México. En la zona metropolitana de Guadalajara también puedes recogerlas en una sucursal de paquetería Casa Blanca.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero, tipo lunch box con asa, llega armado y vacío para que tú o la pareja decidan qué lleva dentro.",
      },
      {
        q: "¿Hacen números de mesa para bodas?",
        a: "Sí hacemos números de mesa. Cuéntanos por WhatsApp la fecha y el diseño de la boda para cotizarlos.",
      },
      {
        q: "¿Los stickers llevan laminado?",
        a: "Sí. Todos nuestros stickers llevan laminado BOPP de alta calidad.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Los stickers de vinil son resistentes al agua, al sol y a rayones.",
      },
      {
        q: "¿Puedo pedir stickers de más de 7 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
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
    modifiedAt: "2026-12-07",
    intro:
      "Regalar dulces es fácil; lograr que se sientan como un regalo sorpresa personalizado es lo difícil. Un dulcero con nombre y temática convierte los dulces favoritos de mamá, de tu pareja o de tus invitados en un detalle que se ve pensado. Aquí van ideas por ocasión y por persona, qué personalizar, qué poner dentro y cómo pedirlo.",
    sections: [
      {
        heading: "¿Qué es un regalo sorpresa personalizado con dulcero?",
        body: [
          "Un regalo sorpresa personalizado con dulcero es un contenedor tipo lunch box, con asa, que lleva el nombre y la temática que elijas, y que llenas con los dulces de esa persona. Sirve para cumpleaños, aniversarios, bodas y como detalle de mesa en un evento.",
          "Funciona cuando lleva algo que solo tiene sentido para esa persona: su nombre, una temática o un detalle que le encante. Un dulcero junta las dos cosas: son dulces que disfruta y un diseño hecho solo para ella o para él.",
        ],
      },
      {
        heading: "Ideas de regalo sorpresa con dulces para mamá",
        body: [
          "Para mamá funciona un dulcero con su nombre y una temática que ella reconozca, como flores o sus colores favoritos. Tú eliges qué lleva dentro: sus dulces de siempre, chocolates o galletas. Así el regalo se ve cuidado y sabe a lo que a ella le gusta.",
          "Si la sorpresa es de parte de varios hijos, puedes pedir un dulcero para cada hermana, tía o abuela, cada uno con su nombre. El pedido mínimo es de 10 piezas, así que esta idea encaja mejor cuando el regalo se reparte entre varias personas.",
        ],
      },
      {
        heading: "Ideas para tu pareja: aniversario, cumpleaños y San Valentín",
        body: [
          "Para tu pareja, el dulcero puede llevar sus nombres juntos y una temática que recuerde algo de ustedes, como un viaje o un color. Funciona para un aniversario, un cumpleaños o San Valentín. Adentro van sus dulces favoritos, y el diseño es lo que lo vuelve un regalo y no solo una caja de dulces.",
        ],
      },
      {
        heading: "Regalo sorpresa para cumpleaños, baby shower, bautizo o graduación",
        body: [
          "Para estas celebraciones, el regalo sorpresa se arma igual: eliges un nombre y una temática ligada a la ocasión, como los colores de la fiesta o algo que le encante a quien festejas. Como son eventos con invitados, cada dulcero puede quedarse como recuerdo de ese día.",
          "Para inspirarte según la ocasión, tenemos ideas de [detalles para cumpleaños de adultos](/blog/detalles-cumpleanos-adultos-personalizados), [recuerdos de baby shower](/blog/recuerdos-baby-shower-personalizados), [dulceros para bautizo](/blog/dulceros-para-bautizo-y-primera-comunion) y [dulceros para graduación](/blog/dulceros-para-graduacion).",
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
          "Para más opciones, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y [qué dulces le puedo poner a un dulcero](/blog/que-dulces-le-puedo-poner-a-un-dulcero).",
        ],
      },
      {
        heading: "Qué personalizar: nombre, temática y detalles",
        body: [
          "La personalización de nuestro dulcero incluye el nombre y la temática que elijas. Con eso puedes armar un regalo para una persona concreta, con un tema que le guste. Cualquier otro detalle, como una fecha o una frase, se consulta por WhatsApp al cotizar, porque depende del diseño.",
          "Mándanos una referencia de los colores o del estilo que le gusta a esa persona y adaptamos el diseño. Puedes ver la ficha de los [dulceros personalizados](/productos/dulceros-personalizados).",
          "Si quieres sumar un detalle pequeño, los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) admiten cualquier diseño, personaje, mascota o foto. Se piden desde 40 piezas y también llevan prueba digital antes de imprimir.",
        ],
      },
      {
        heading: "Para bodas, planners y eventos de empresa",
        body: [
          "Un dulcero también funciona como detalle de mesa o recuerdo para una boda, un cumpleaños o un evento de empresa. Si eres planner o organizas un evento, puedes pedir varios con el nombre y la temática del evento, siempre con prueba digital antes de producir.",
          "Para bodas, mira la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) o las ideas de [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower). Si organizas eventos para otros, está la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados), y para tu empresa, los [detalles de aniversario empresarial](/blog/aniversario-empresa-detalles-personalizados).",
          "Si tu fecha cae en temporada, revisa los [dulceros para Día de Muertos](/blog/dulceros-dia-de-muertos-noviembre) o los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
        ],
      },
      {
        heading: "Cómo coordinar la sorpresa y pedirlo con anticipación",
        body: [
          "Para coordinar la sorpresa, primero cotizas por WhatsApp con la ocasión, el nombre y la fecha en que lo necesitas. Después te enviamos una prueba digital del diseño y nada se produce hasta que la apruebas. Así revisas el nombre y la temática antes de la producción.",
          "El precio vigente por pieza está en la ficha de [dulceros para regalar](/productos/dulceros-personalizados), donde puedes elegir la cantidad o escribirla.",
          "Atendemos Guadalajara, Zapopan y enviamos a todo México. Si estás en la zona, revisa los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "mesa-de-dulces-para-boda", "dulceros-para-eventos-sociales-boda-xv-baby-shower", "dulceros-dia-de-muertos-noviembre", "dulceros-navidenos-personalizados"],
    sources: [],
    faq: [
      {
        q: "¿Con cuánto tiempo debo pedirlo para una fecha especial?",
        a: "Depende de la fecha. Escríbenos por WhatsApp con el día en que lo necesitas y te confirmamos los tiempos de producción y envío.",
      },
      {
        q: "¿Cómo se paga el pedido?",
        a: "Si pides por WhatsApp, la producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Puedo poner el logo de mi empresa en el dulcero?",
        a: "Sí. La personalización puede incluir el logo de tu marca, útil para un regalo a colaboradores o clientes.",
      },
      {
        q: "¿También hacen números de mesa para bodas?",
        a: "Sí, hacemos números de mesa. Escríbenos por WhatsApp para cotizarlos.",
      },
      {
        q: "¿Qué pasa si llega con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú.",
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
    title: "Qué dulces poner en un dulcero de boda: ideas y cuántos",
    metaTitle: "Qué dulces poner en un dulcero de boda y cuántos",
    description:
      "Qué dulces poner en un dulcero de boda: ideas para adultos, cuántos tipos y gramos por invitado, cómo presentarlos y cómo pedirlo personalizado.",
    category: "Guías",
    publishedAt: "2026-11-09",
    modifiedAt: "2026-11-30",
    intro:
      "Si te preguntas qué dulces poner en un dulcero de boda, aquí tienes ideas para invitados adultos por perfil de sabor, cuántos tipos elegir, cuántos kilos calcular y cómo presentarlos. Esta guía es para ti, para tu pareja y para la wedding planner, con opciones también para XV años y baby shower.",
    sections: [
      {
        heading: "Qué dulces poner en un dulcero de boda para adultos",
        body: [
          "Para invitados adultos conviene una selección corta y con carácter: chocolate amargo, frutos secos, cítricos, algún toque con licor y un dulce clásico para quien prefiere lo sencillo. Elige piezas que se coman en un bocado y que combinen con el menú, en lugar de llenar la mesa de golosinas infantiles.",
          "Un dulcero es más pequeño que una mesa de dulces completa. Si quieres más ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). Si también habrá niños, mira los [dulceros para niños invitados](/blog/dulceros-para-ninos-invitados-boda).",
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
        heading: "Cuántos kilos de dulce calcular según tus invitados",
        body: [
          "Para saber cuántos kilos comprar, multiplica los gramos por invitado por el número de asistentes y divide entre mil. Por ejemplo, 100 invitados con otros postres suman de 15 a 20 kg; con los dulces solo como decoración, de 8 a 10 kg en total.",
          "La tabla aplica las referencias de la sección anterior. Son cuentas aritméticas, no una cantidad garantizada.",
        ],
        table: {
          headers: ["Invitados", "Solo decorativo", "Con otros postres", "Sustituye la mesa de postres"],
          rows: [
            ["50", "4 a 5 kg", "7.5 a 10 kg", "Unos 15 kg"],
            ["100", "8 a 10 kg", "15 a 20 kg", "Unos 30 kg"],
            ["150", "12 a 15 kg", "22.5 a 30 kg", "Unos 45 kg"],
          ],
        },
      },
      {
        heading: "Cómo ajustar el dulcero al menú y al horario de la boda",
        body: [
          "Piensa en el dulcero como parte del banquete, no como un añadido. Si ya hay postre, el dulce pasa a ser un detalle y bastan cantidades menores; si sustituye al postre, necesitas más. Según una guía del sector, a mediodía se consume menos dulce que en una cena nupcial más ligera.",
          "La misma guía señala que en un banquete clásico se sirve una ración de postre por invitado y que conviene reservar algo extra.",
          "Antes de comprar, responde cuatro preguntas con tu catering o tu planner: ¿el dulcero sustituye al postre o lo acompaña?, ¿los invitados comerán los dulces en la boda o se los llevarán?, ¿a qué hora se abrirá el dulcero? y ¿cuántos adultos asisten?",
        ],
      },
      {
        heading: "Dulces para llevar a casa: cuántas bolsitas por invitado",
        body: [
          "Si los invitados se llevan dulces a casa, calcula de una a una y media bolsitas por invitado, según una calculadora argentina. El tamaño del envase condiciona cuánto dulce cabe por persona, y si la boda es sobre todo de adultos, las bolsitas más pequeñas ahorran dinero.",
          "Si quieres que el detalle se vea igual de cuidado en casa, puedes sumar [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con tu diseño.",
        ],
      },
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
          "Bodas.net recomienda recipientes transparentes y pinzas para servirse en una mesa de dulces. Si te inclinas por la mesa, revisa la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda). Para comparar el gasto, consulta el [presupuesto por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado).",
        ],
      },
      {
        heading: "Cómo presentar el dulcero: rótulos y personalización",
        body: [
          "Presenta pocas opciones bien cuidadas: una selección corta se ve ordenada y no saturada. Agrúpalos por perfil, rotula cada dulce con su nombre y deja que el dulcero lleve el nombre de los novios y la temática de tu boda, para que la mesa se vea coordinada con el resto del evento.",
        ],
      },
      {
        heading: "Cómo pedir tu dulcero de boda personalizado",
        body: [
          "Pide tus [dulceros personalizados](/productos/dulceros-personalizados) con el nombre y la temática que elijas. Antes de producir te enviamos una prueba digital para que revises el diseño. Calcula primero cuántos invitados recibirán uno y, si quieres cotizar o resolver dudas, escríbenos por WhatsApp antes de confirmar.",
          "Para definir el número, revisa [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda). Para organizar tu fecha, consulta [cuándo pedir souvenirs](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "mesa-de-dulces-para-boda", "cuantos-dulceros-pedir-para-una-boda", "dulceros-para-xv-anos-elegantes", "recuerdos-baby-shower-personalizados", "dulceros-para-eventos-sociales-boda-xv-baby-shower"],
    faq: [
      {
        q: "¿Los dulceros de boda incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, así que tú eliges lo que lleva dentro.",
      },
      {
        q: "¿Cuál es el pedido mínimo de dulceros personalizados?",
        a: "El pedido mínimo es de 10 piezas.",
      },
      {
        q: "¿Puedo pedir la cantidad exacta de dulceros para mis invitados?",
        a: "Sí. A partir del mínimo puedes elegir una cantidad de la lista o escribir el número entero que necesitas en la página del producto.",
      },
      {
        q: "¿Debo señalar los alérgenos de los dulces?",
        a: "Bodas.net aconseja etiquetar los sabores, señalar los alérgenos y ofrecer opciones sin gluten, sin azúcar o veganas.",
      },
      {
        q: "¿Envían los dulceros fuera de Guadalajara?",
        a: "Sí, hacemos envíos a todo México.",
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
    modifiedAt: "2026-12-10",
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
          "Puedes pedir la cantidad exacta que necesitas a partir del mínimo. Una medida mayor de 7 cm o algo más específico se cotiza por WhatsApp. Si dudas entre los dos cortes, revisa las diferencias entre [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          headers: ["Decisión", "Opciones"],
          rows: [
            ["Tamaño", "Chico (hasta 4 cm), mediano (hasta 5.5 cm) o grande (hasta 7 cm)"],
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
    modifiedAt: "2026-12-10",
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
            ["Tamaño", "Chico (hasta 4 cm), mediano (hasta 5.5 cm) o grande (hasta 7 cm)"],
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
        q: "¿Puedo pedir un sticker de boda de más de 7 cm?",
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
    modifiedAt: "2026-12-10",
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
          "Los stickers tienen tres tamaños: chico, hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. El precio por pieza depende del tamaño y el acabado holográfico suma un extra por pieza.",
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
        q: "¿Puedo pedir un sticker de más de 7 cm?",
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
    modifiedAt: "2026-12-10",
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
          "Los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) se piden en tamaño chico (hasta 4 cm), mediano (hasta 5.5 cm) o grande (hasta 7 cm), con [corte troquelado o semitroquelado](/blog/troquelado-vs-semitroquelado-stickers) y acabado mate, brillante u holográfico (el holográfico tiene un costo extra por pieza). Si la pieza llevará tu marca o la de tu clienta, revisa los [stickers con tu logo](/productos/stickers-logo-personalizado).",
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
        q: "¿Y si necesito un sticker de más de 7 cm o una medida específica?",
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
    modifiedAt: "2026-12-10",
    intro:
      "Un evento con clientes es una ocasión para agradecer, y un detalle con tu logo o el nombre de tu empresa ayuda a que el evento se vea planeado. Esta guía te ayuda a elegir el detalle según el tipo de evento, revisar los pedidos mínimos, conocer las opciones de los stickers y ordenar el calendario hacia atrás desde tu fecha.",
    sections: [
      {
        heading: "Detalles personalizados para evento con clientes: qué elegir",
        body: [
          "Para un evento con clientes puedes elegir entre dulceros personalizados y stickers con tu logo. Los dos llevan tu marca y sirven como gesto de agradecimiento. Decide según la ocasión, ya sea lanzamiento, aniversario, cena u open house, y según la cantidad de piezas que realmente necesitas.",
          "En los [dulceros personalizados](/productos/dulceros-personalizados), la personalización incluye el nombre y la temática que elijas, también el logo de tu empresa. Los [stickers con tu logo](/productos/stickers-logo-personalizado) están pensados para el logo de tu negocio.",
          "Para otras ocasiones de empresa, revisa los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales), los [detalles para aniversario de empresa](/blog/aniversario-empresa-detalles-personalizados), los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados) y los [detalles de fin de año](/blog/detalles-fin-de-ano-clientes-colaboradores-personalizados).",
          "Si necesitas variantes dentro del mismo evento, escríbenos por WhatsApp y lo revisamos contigo.",
        ],
        table: {
          headers: ["Tipo de evento", "Detalle posible"],
          rows: [
            ["Lanzamiento", "Dulcero personalizado con tu logo"],
            ["Aniversario con clientes", "Dulcero con la temática del aniversario y tu logo"],
            ["Cena", "Dulcero con el nombre de tu empresa"],
            ["Open house", "Stickers con tu logo"],
          ],
        },
      },
      {
        heading: "Cuántos detalles pedir para un evento con clientes",
        body: [
          "Parte de tu lista de confirmados y revisa el mínimo de cada pieza: los dulceros personalizados se piden desde 10 unidades, los stickers de vinil personalizados desde 40 y los stickers con tu logo desde 50. Cierra la cantidad antes de aprobar el diseño.",
          "Arriba de cada mínimo puedes pedir la cantidad exacta: elige una opción o escribe el número de piezas en la ficha del producto.",
          "Si quieres calcular cantidades según la ocasión, revisa [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Stickers de vinil para tu evento: tamaño, corte y acabado",
        body: [
          "En los stickers de vinil personalizados eliges tres cosas en la página del producto: tamaño, corte y acabado. Hay tamaño chico, mediano y grande, corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Sirven para tu logo y también para cualquier otro diseño o foto.",
          "El precio por pieza depende del tamaño, y el acabado holográfico tiene un costo adicional por pieza. Consúltalo en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable).",
          "Si dudas entre los dos cortes, compara [troquelado o semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
          ],
        },
      },
      {
        heading: "Calendario hacia atrás desde la fecha del evento",
        body: [
          "Empieza por la fecha del evento y ve hacia atrás: entrega, producción, aprobación de la prueba digital, brief con tu diseño y lista de confirmados. Los plazos de producción y envío se confirman por WhatsApp con tu fecha, así que escríbenos antes de comprometer una entrega con tus clientes.",
          "Si la lista cambia después de aprobar el diseño, avísanos por WhatsApp lo antes posible para revisar qué se puede ajustar.",
          "Para ver cómo funciona la revisión del diseño, lee sobre la [prueba digital para eventos](/blog/prueba-digital-pedido-evento-planners). Si organizas eventos para otros, tienes el [checklist de pedido para planners](/blog/checklist-planners-pedido-detalles-evento).",
        ],
        table: {
          headers: ["Etapa (de atrás hacia adelante)", "Qué pasa"],
          rows: [
            ["Fecha del evento", "Punto de partida para contar hacia atrás"],
            ["Entrega", "Defines cuándo quieres tener el pedido contigo"],
            ["Producción", "Empieza cuando apruebas la prueba digital"],
            ["Aprobación", "Revisas la prueba digital y la apruebas"],
            ["Brief y cantidad", "Nos mandas tu logo o idea y el número de piezas"],
          ],
        },
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: [
      "cuantos-souvenirs-pedir-por-evento",
      "aniversario-empresa-detalles-personalizados",
      "detalles-posada-empresa-personalizados",
      "dulceros-para-eventos-empresariales",
      "detalles-fin-de-ano-clientes-colaboradores-personalizados",
      "prueba-digital-pedido-evento-planners",
      "checklist-planners-pedido-detalles-evento",
      "troquelado-vs-semitroquelado-stickers",
    ],
    sources: [],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí. Los stickers de vinil personalizados son de vinil premium, resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Los stickers llevan laminado?",
        a: "Sí. Todos nuestros stickers llevan laminado BOPP, incluido sin costo extra.",
      },
      {
        q: "¿Puedo pedir un sticker de más de 7 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Trabajan con planners y empresas?",
        a: "Sí. Trabajamos con planners y empresas que organizan eventos, con trato directo por WhatsApp.",
      },
      {
        q: "¿Hacen envíos fuera de Guadalajara?",
        a: "Sí. Enviamos a todo México.",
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
    modifiedAt: "2026-11-30",
    intro:
      "Antes de comprar una placa NFC, la duda más honesta es si funcionará con el teléfono de tus clientes o invitados. La respuesta tiene condiciones. Aquí están para iPhone y Android, con una lista de revisión si no lee, la diferencia entre placa y stand, y la prueba que conviene hacer antes de usarla.",
    sections: [
      {
        heading: "¿La placa NFC funciona con iPhone y Android sin app?",
        body: [
          "Sí, con condiciones. Un iPhone XS o posterior lee la placa en segundo plano sin abrir ninguna app, siempre que lleve un enlace https. En Android, la placa se lee con la pantalla encendida y el NFC activado. Estas condiciones cambian según el teléfono, y cada caso se explica en las secciones siguientes.",
          "Decir que funciona en todos los teléfonos simplifica demasiado, y conocer los límites te ahorra sorpresas el día que la placa ya está a la vista.",
        ],
      },
      {
        heading: "Qué pasa en un iPhone al acercar la placa NFC",
        body: [
          "En un iPhone aparece una notificación en la pantalla y la persona debe tocarla para abrir el enlace; no se abre sola. Apple documenta esta lectura en segundo plano desde el iPhone XS, y solo procesa etiquetas NDEF con un registro de URL. Si el enlace no tiene app asociada, se abre en Safari.",
          "Apple lee únicamente el primer registro URL del mensaje y no admite esquemas de URL personalizados, así que conviene usar enlaces https normales. Si tu placa lleva un enlace a Instagram, WhatsApp, Maps o un álbum de fotos, que sea un enlace https.",
        ],
      },
      {
        heading: "Qué necesita un Android para leer la placa NFC",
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
        heading: "Metal y estuches: qué puede interferir con la placa NFC",
        body: [
          "El metal cercano distorsiona el campo del NFC, y una placa común pegada sobre una superficie metálica puede dejar de leer. Las placas para metal llevan una capa de ferrita que las aísla, por eso son más gruesas. Antes de pegar la tuya, pruébala sobre la superficie real.",
          "Los estuches con anillos metálicos, placas o ranuras para tarjetas pueden interferir, y los muy gruesos pueden reducir el alcance. Es un consejo práctico, no una medida: en tu primera prueba no quites el estuche, y si no responde, quítalo y repite.",
          "Si pensabas ponerla sobre metal, [consulta por WhatsApp](/contacto) antes de pedirla y revisamos tu caso.",
        ],
      },
      {
        heading: "Por qué la placa NFC lleva un QR de respaldo",
        body: [
          "Porque ningún método de lectura funciona en todos los teléfonos. Apple indica que no todos los dispositivos admiten la lectura en segundo plano y recomienda ofrecer una alternativa. Por eso la placa de Yume lleva el QR ya impreso: si el NFC no responde, la persona abre la cámara y escanea.",
          "La [placa de reseñas NFC](/productos/placa-resena-google-nfc) reúne las dos vías de lectura en una sola pieza. Si quieres ver la comparación completa, revisa [placa NFC frente al QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas).",
        ],
      },
      {
        heading: "Placa NFC o stand: cómo se coloca cada uno",
        body: [
          "La placa NFC de Yume lleva adhesivo para pegarla y el stand se sostiene de pie, sin pegar nada. Elige según prefieras dejar la pieza pegada en un lugar o simplemente apoyada. Ambos formatos están disponibles en blanco o negro, con o sin tu logo.",
          "Puedes ver el [stand de reseñas NFC](/productos/stand-resena-google-nfc) o comparar formatos en la guía de [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir). Si quieres tu marca en la pieza, revisa la [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo). Sobre la forma de cobro, está la comparación de [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion).",
        ],
      },
      {
        heading: "Prueba rápida de la placa NFC antes de mostrarla",
        body: [
          "Haz la prueba con el teléfono real y en el lugar real donde vivirá la placa: la mesa, el mostrador o el soporte. Acerca la parte trasera del teléfono con la pantalla encendida; en iPhone toca la notificación. Si en unos segundos no pasa nada, escanea el QR con la cámara.",
          "Si es para un evento, prueba con la placa ya montada en su soporte, no suelta sobre la mesa. Para decidir el lugar, revisa [cómo usar la placa](/blog/como-usar-placa-resenas-google-yume) y [dónde poner la placa](/blog/donde-poner-placa-resenas-google). Si trabajas con eventos, mira la [placa para planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos).",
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
        q: "¿La placa NFC de reseñas tiene mensualidad?",
        a: "No. La placa y el stand de Yume son de pago único, sin suscripción ni app.",
      },
      {
        q: "¿La placa llega ya programada?",
        a: "Sí. Yume la entrega programada con el enlace de reseñas de tu negocio, así que no tienes que configurar el NFC ni generar el código.",
      },
      {
        q: "¿Puedo pedir una sola pieza?",
        a: "Sí. Tanto la placa como el stand de reseñas se piden desde 1 pieza.",
      },
      {
        q: "¿La placa garantiza más reseñas en Google?",
        a: "No. Facilita el paso para dejar una reseña, pero no garantiza cuántas vas a recibir.",
      },
      {
        q: "¿Cómo se paga el pedido?",
        a: "Si pides por WhatsApp, la producción empieza con un anticipo del 50%. La compra en línea cobra el total.",
      },
      {
        q: "¿Qué pasa si mi placa llega con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú.",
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
    modifiedAt: "2026-12-03",
    intro:
      "Una placa de reseñas solo sirve si el cliente la ve y sabe qué hacer: un QR escondido no se usa. Esta guía te dice dónde ponerla según tu tipo de negocio (caja, mesa o recepción), cómo dejarla a la altura de los ojos, qué texto llevar y qué errores evitar. Está pensada para un negocio con una sola placa.",
    sections: [
      {
        heading: "Dónde poner el QR de reseñas de Google si solo tienes una placa",
        body: [
          "Pon la placa donde el cliente ya está parado o sentado, a la altura de los ojos: junto a la terminal de pago, en la mesa o en la recepción después del servicio. Elige un solo lugar principal y suma otro solo si de verdad hace falta.",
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
          "En una tienda o local con caja, coloca la placa junto a la terminal de pago, a la altura de los ojos, de frente al cliente y sin nada que la tape. Así la ve justo al pagar, mientras sigue frente al mostrador, sin tener que buscarla en otra parte del local.",
          "Si quieres que además identifique a tu negocio, mira la guía de la [placa NFC con logo](/blog/placa-nfc-personalizada-con-logo).",
        ],
      },
      {
        heading: "Mesa: a la vista durante la visita",
        body: [
          "En restaurantes y cafeterías, la placa de mesa funciona cuando queda en la línea de visión de quien está sentado, sin estorbar la conversación ni la comida. Si el cliente tiene que mover platos o vasos para verla, ya quedó en mal lugar y conviene cambiarla.",
          "Si tu negocio es de comida o café, revisa la guía de [placa de reseñas para restaurantes](/blog/placa-resenas-google-para-restaurantes).",
        ],
      },
      {
        heading: "Recepción: después del servicio, nunca antes",
        body: [
          "En consultorios, salones y otros negocios con recepción, la placa va en el mostrador o en la zona de espera posterior al servicio, cuando el cliente ya vivió la atención. Pedir la reseña antes es prematuro: todavía no hay una experiencia completa que opinar.",
          "Si atiendes pacientes, tienes la guía de [placa de reseñas para consultorios](/blog/placa-resenas-google-para-consultorios), y si tienes salón o barbería, la [guía para salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias). En ambos casos la placa va a la vista de todos, no solo de quien parece conforme.",
          "Si tu trabajo son las bodas o las celebraciones, mira las [reseñas para planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos).",
        ],
      },
      {
        heading: "Salida, ticket o empaque: cuándo sumar un segundo punto",
        body: [
          "Suma un segundo punto solo si tu cliente no siempre pasa por el lugar principal. La salida es una opción cuando ya terminó la atención, y el ticket o el empaque pueden llevar también tu QR de reseñas. Piensa en pocos puntos bien visibles: dos o tres ubicaciones bastan.",
          "Para combinar la placa con otras formas de pedir opiniones, revisa [cómo conseguir más reseñas](/blog/como-conseguir-mas-resenas-de-google-nfc-qr).",
        ],
      },
      {
        heading: "Qué texto poner junto a la placa",
        body: [
          "Junto a la placa pon una frase corta y clara que diga qué hacer. Tus clientes necesitan saber que es para dejar una reseña de tu negocio en Google y que basta con acercar el celular o escanear el código QR. Usa un tono neutral para todos.",
          "Dos ejemplos de textos cortos: en el mostrador, «¿Qué tal tu visita? Escanea para dejar una reseña rápida», y a la salida, «Gracias por venir. Escanea y cuéntanos cómo nos fue».",
          "Tu equipo también puede mencionarla en voz alta, con la misma invitación para cada cliente: «Nos ayuda mucho tu opinión, puedes acercar tu celular a la placa».",
        ],
      },
      {
        heading: "Errores que hacen que nadie la use",
        body: [
          "Los errores más comunes son esconder la placa detrás de la caja o bajo el nivel del mostrador, dejarla sin texto, llenar el local de códigos distintos y cubrirla con metal, que interfiere con el NFC. Revisa estos cuatro puntos antes de darla por instalada.",
          "Para decidir entre las dos tecnologías, mira la comparación de [placa NFC o QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas).",
        ],
      },
      {
        heading: "Cómo pedirla sin incentivos y a todos los clientes",
        body: [
          "Google prohíbe ofrecer pagos, descuentos o bienes y servicios gratis a cambio de reseñas, y también pedir reseñas positivas solo a ciertos clientes. Por eso la placa debe estar a la vista de todos, con un texto neutral y sin promociones atadas a la reseña.",
          "Pedir reseñas auténticas sin incentivo sí está permitido. Puedes repasar [qué permite Google](/blog/que-si-y-que-no-pedir-resenas-google-politicas) y, para preparar tu perfil, [cómo pedir reseñas de Google](/blog/como-configurar-perfil-de-google-y-pedir-resenas).",
        ],
      },
      {
        heading: "Placa o stand: cuál va en cada lugar",
        body: [
          "Elige la placa con adhesivo si el lugar es una caja o un mostrador donde puedes pegar, y el stand si es una mesa donde prefieres no pegar nada. Ambos se entregan programados con el enlace de reseñas de tu negocio, así que decides según la superficie.",
          "Mira la [placa de reseñas NFC](/productos/placa-resena-google-nfc) para caja o recepción y el [stand de reseñas NFC](/productos/stand-resena-google-nfc) para mesas. Si también estás considerando otro formato, revisa [tarjeta o placa NFC](/blog/tarjeta-nfc-resenas-google-que-elegir).",
        ],
        table: {
          headers: ["Lugar", "Opción", "Cómo se coloca"],
          rows: [
            ["Caja, mostrador o recepción", "Placa", "Se pega con su adhesivo"],
            ["Mesa", "Stand", "Se para solo, sin pegar"],
          ],
        },
      },
      {
        heading: "Elegido el lugar: qué incluye la placa de Yume",
        body: [
          "La placa de Yume llega ya programada con el enlace de reseñas de tu negocio y con el QR de respaldo impreso, así que el cliente puede acercar el celular o escanear desde el mismo lugar. Se pide desde 1 pieza, con pago único, sin suscripción ni app.",
          "Al recibirla, pruébala antes de pegarla siguiendo [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume). Para comparar modelos de cobro, lee [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion), y si te preocupan los teléfonos de tus clientes, revisa la [compatibilidad con iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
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
        a: "En el punto donde tu cliente vive el final de la atención: la caja en una tienda, la mesa en un restaurante o la recepción en un consultorio, salón o barbería.",
      },
      {
        q: "¿Puedo pedir la reseña antes del servicio?",
        a: "No conviene. Espera a que el cliente termine de ser atendido para que tenga algo real que contar.",
      },
      {
        q: "¿Placa o stand para una mesa?",
        a: "El stand, porque se sostiene de pie y no deja nada pegado en la mesa.",
      },
      {
        q: "¿Puedo dar un descuento a quien deje una reseña?",
        a: "No. La política de Google no permite incentivos a cambio de reseñas, y un descuento es uno de ellos.",
      },
      {
        q: "¿Qué pasa si un cliente no puede usar el NFC?",
        a: "Puede escanear con la cámara el código QR de respaldo que va impreso en la placa de Yume.",
      },
      {
        q: "¿En qué colores está la placa de Yume?",
        a: "En blanco o negro, y también puedes pedirla con tu logo.",
      },
      {
        q: "¿La placa de Yume necesita suscripción?",
        a: "No. Se paga una sola vez y no hay mensualidades.",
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
    modifiedAt: "2026-12-03",
    intro:
      "Las reglas de Google para pedir reseñas son claras en lo esencial: puedes pedirlas, pero no ofrecer nada a cambio, no filtrar solo a los clientes contentos y no presionar ni dictar qué escribir. Esta guía separa lo permitido de lo prohibido con base en el texto oficial, muestra ejemplos de mensajes, explica qué pasa si te sancionan y cómo pedir la reseña a todos por igual.",
    sections: [
      {
        heading: "Reglas de Google para pedir reseñas en resumen",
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
        heading: "Ejemplos de mensajes para pedir reseñas dentro de las reglas",
        body: [
          "Un mensaje para pedir reseñas cumple las reglas de esta guía cuando invita a cualquier cliente real a contar su experiencia, sin premio, sin filtro previo, sin calificación sugerida y sin texto dictado. Los ejemplos de la tabla aplican esos criterios a frases que un negocio podría usar.",
          "Son redacciones nuestras para ilustrar, no textos oficiales de Google. Si quieres adaptar una, revisa que el cambio no agregue un premio, una pregunta que filtre o una petición sobre lo que debe decir la reseña.",
        ],
        table: {
          headers: ["Mensaje de ejemplo", "¿Cumple?", "Motivo"],
          rows: [
            ["“Gracias por tu visita. Si quieres, cuenta en Google cómo fue tu experiencia.”", "Sí", "Invita sin premio ni calificación sugerida, siempre que se use con todos"],
            ["“Deja una reseña y te damos un descuento en tu próxima compra.”", "No", "Ofrece un incentivo"],
            ["“¿Quedaste contento? Entonces te mando el enlace.”", "No", "Filtra quién recibe la invitación"],
            ["“Regálanos cinco estrellas.”", "No", "Intenta influir en la calificación"],
            ["“Menciona en tu reseña a quien te atendió.”", "No", "Pide contenido específico"],
            ["“Antes de irte, escribe tu reseña aquí conmigo.”", "No", "Presiona y exige que se deje en el local"],
            ["“Si cambias tu reseña negativa, te compensamos.”", "No", "Ofrece algo a cambio de modificarla"],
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
          "Cuando lo tengas claro, decide el lugar con la guía de [dónde poner tu placa](/blog/donde-poner-placa-resenas-google) y repasa [cómo conseguir más reseñas con NFC y QR](/blog/como-conseguir-mas-resenas-de-google-nfc-qr).",
        ],
      },
      {
        heading: "Reglas de reseñas en Google según tu tipo de negocio",
        body: [
          "Esta guía no hace excepciones por giro: revisa las mismas prácticas permitidas y prohibidas si tienes un restaurante, un consultorio, una barbería o un salón de eventos. Las siguientes guías enlazadas tratan cada tipo de negocio, para que lleves la petición a tu caso sin salirte de lo anterior.",
          "Para comida y bebida están la guía de [placa para restaurantes](/blog/placa-resenas-google-para-restaurantes) y la de [reseñas para restaurantes y cafeterías](/blog/como-conseguir-resenas-google-restaurante-cafeteria). Para salud, la de [placa para consultorios](/blog/placa-resenas-google-para-consultorios) y la de [reseñas para dentistas](/blog/resenas-google-dentistas-consultorios).",
          "Para belleza, revisa la [placa para salones y barberías](/blog/placa-resenas-google-para-salones-esteticas-y-barberias). Si organizas celebraciones, está la [placa para planners y eventos](/blog/placa-resenas-google-para-planners-y-eventos).",
        ],
      },
      {
        heading: "Cómo pedir la reseña a todos por igual con placa NFC o QR",
        body: [
          "Pide la reseña a todos tus clientes por igual y deja que cada quien escriba lo que piensa. La placa NFC o el código QR solo son el camino al enlace oficial de tu perfil: no cambian las reglas. Lo que cuenta es que no ofrezcas nada a cambio ni elijas a quién se lo pides.",
          "Un mensaje neutral que sirve para todos: “Si quieres, una reseña de tu experiencia nos ayuda mucho. Acerca tu celular a la placa o escanea el QR.” No menciona descuentos, no pregunta si estuvo contento y no pide una calificación concreta.",
          "Si vendes detalles personalizados para eventos, como Yume, el momento natural es después de entregar el pedido: un mensaje por WhatsApp, igual para clientes y para planners, sin descuento a cambio y sin pedir que mencionen algo concreto.",
          "Nuestra [placa de reseñas NFC](/productos/placa-resena-google-nfc) se entrega ya programada con el enlace de reseñas de tu negocio y con el QR de respaldo impreso. Se paga una sola vez, sin suscripción ni app. No promete más reseñas: facilita el paso, y las reglas de esta guía siguen siendo las mismas. Si prefieres una pieza de mostrador, conoce el [stand de reseñas NFC](/productos/stand-resena-google-nfc).",
          "Para elegir entre ambos medios, revisa [placa NFC o QR impreso](/blog/placa-nfc-vs-codigo-qr-impreso-resenas), y para colocarla y usarla, [cómo usar tu placa](/blog/como-usar-placa-resenas-google-yume). También puedes comparar [pago único o suscripción](/blog/placas-resenas-google-pago-unico-vs-suscripcion) y resolver dudas sobre [NFC en iPhone y Android](/blog/placa-nfc-funciona-iphone-android).",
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
      {
        q: "¿La placa y el stand de reseñas se colocan igual?",
        a: "No. La placa lleva adhesivo para pegarla, mientras que el stand se mantiene de pie, sin pegar.",
      },
      {
        q: "¿En qué colores y desde cuántas piezas puedo pedirlos?",
        a: "La placa y el stand están disponibles en blanco o negro, y puedes pedir desde 1 pieza.",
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
    metaTitle: "Reseñas de Google para restaurante y cafetería",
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
    modifiedAt: "2026-12-10",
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
          "Elige según dónde va a estar el sticker. Para botellas, laptops, patinetas o superficies que se mojan o reciben sol, nuestro vinil premium con laminado BOPP resiste el agua, el sol y los rayones. En Yume los stickers personalizados se hacen en ese vinil, también los que van en sobres, cajas o tarjetas.",
          "Al pedir eliges el acabado, mate, brillante u holográfico, y el corte, troquelado o semitroquelado. Para comparar a fondo, lee [vinil vs papel en stickers](/blog/stickers-vinil-vs-papel-diferencias) y revisa [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers) para elegir el corte.",
        ],
      },
      {
        heading: "Qué tamaño de sticker mantiene legibles nombres y fechas",
        body: [
          "Nuestros stickers de vinil se hacen en tres tamaños: chico hasta 4 cm, mediano hasta 5.5 cm y grande hasta 7 cm. Si el diseño lleva nombres, fecha o una frase, las medidas mediana y grande dan más espacio al texto que la chica.",
          "El tamaño define el precio por pieza, que puedes consultar en [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Si dudas qué tamaño cabe en tu pieza, mándanos una foto por WhatsApp.",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
            ["Más grande", "Se cotiza por WhatsApp"],
          ],
        },
      },
      {
        heading: "Stickers con fotos, personajes o mascotas para tu fiesta",
        body: [
          "Para un cumpleaños, un baby shower o una sorpresa, tus stickers pueden llevar tu propio diseño, un personaje o una foto, no solo un logo. Mándanos la imagen o una referencia del personaje que quieres. Si es la foto de tu perro o gato, la convertimos en un sticker troquelado con su silueta.",
          "Puedes ver ejemplos reales de trabajos anteriores en la [galería de Yume](/galeria). Si la sorpresa gira alrededor de un perro o un gato, revisa los [stickers personalizados para mascotas](/blog/stickers-personalizados-para-mascotas).",
        ],
      },
      {
        heading: "Cómo coordinar los stickers con tu papelería y tu paleta",
        body: [
          "Parte de los colores y la tipografía de la invitación o del menú, y repítelos en el sticker. Así el sello del sobre, la etiqueta de la bolsita y la tarjeta de agradecimiento parecen una sola familia. Si ya tienes la papelería, mándanos una foto por WhatsApp para trabajar el diseño con esa paleta.",
          "Si aún no tienes la papelería, empieza por [cómo pedir papelería personalizada en línea](/blog/como-pedir-papeleria-personalizada-en-linea) o por las [invitaciones personalizadas para eventos](/blog/como-pedir-invitaciones-personalizadas-para-eventos). Para la mesa, mira los [detalles de mesa de boda personalizados](/blog/detalles-de-mesa-boda-personalizados) y el [menú de boda personalizado](/blog/menu-de-boda-personalizado). Si quieres un nombre distinto en cada sticker, pregunta por WhatsApp si es posible en tu pedido.",
        ],
      },
      {
        heading: "Qué revisar en la prueba digital antes de imprimir",
        body: [
          "Antes de imprimir, te mandamos una prueba digital para que revises nombres, fechas y colores. Es el momento de confirmar que cada palabra esté bien escrita, que los colores combinen con tu papelería y que el corte y el acabado elegidos sean los que quieres.",
          "Si tienes dudas sobre tu archivo, confírmalo con nosotros por WhatsApp antes de enviarlo.",
        ],
      },
      {
        heading: "Cuántos stickers pedir para tu evento",
        body: [
          "Cuenta primero cuántas piezas vas a decorar: invitados, mesas y regalos. Nuestro pedido mínimo de stickers de vinil es de 40 piezas, y puedes escribir la cantidad exacta que necesitas, no solo las opciones del menú, para pedir justo lo que tu evento requiere.",
          "Para calcular las piezas de otros detalles del evento, usa la guía de [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Stickers con tu logo para eventos de empresa",
        body: [
          "Si el sticker lleva el logo de tu empresa para una posada, un aniversario o un lanzamiento, revisa los [stickers con tu logo](/productos/stickers-logo-personalizado), que parten de 50 piezas. Para cualquier otro diseño, personaje o foto están los stickers de vinil personalizados. Ambos usan el mismo tipo de vinil y cambian en pedido mínimo y precio.",
          "Para planear otros regalos de la misma ocasión, mira los [detalles de posada para empresa](/blog/detalles-posada-empresa-personalizados) y los [detalles de aniversario de empresa](/blog/aniversario-empresa-detalles-personalizados).",
        ],
      },
      {
        heading: "Cómo trabajar con planners y familiares que organizan el pedido",
        body: [
          "Si organizas el evento para otra persona, define quién aprueba el diseño y quién recibe el pedido, y usa la prueba digital como punto de acuerdo. Así la novia, la planner o el familiar revisan la misma versión antes de imprimir, y el trato sigue directo por WhatsApp.",
          "Si trabajas con clientes, revisa la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners), el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) y la página para [planners](/planners).",
        ],
      },
      {
        heading: "Cómo pedir tus stickers para el evento",
        body: [
          "En la ficha del producto armas tu pedido con las opciones que definiste, y adjuntas tu imagen o diseño en el chat de WhatsApp. Hacemos envíos a domicilio a todo México, así que puedes pedir desde Guadalajara, Zapopan o cualquier otra ciudad del país.",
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
        q: "¿Los stickers se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿Qué es el laminado BOPP y tiene costo extra?",
        a: "Es una película de alta calidad muy reconocida en la industria de las etiquetas. Todos nuestros stickers de vinil la llevan y va incluida sin costo extra.",
      },
      {
        q: "¿El acabado holográfico cuesta más?",
        a: "Sí. El acabado holográfico suma un costo extra por pieza sobre el precio que corresponde al tamaño.",
      },
      {
        q: "¿Puedo pedir una medida mayor a 7 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
    ],
  },
  {
    slug: "que-dulces-le-puedo-poner-a-un-dulcero",
    title: "Qué dulces ponerle a un dulcero: guía por ocasión y edad",
    metaTitle: "Qué dulces ponerle a un dulcero: por ocasión y edad",
    description:
      "Qué dulces ponerle a un dulcero según la ocasión y la edad: ideas para niños, adultos, boda, XV años y bautizo, cantidades y aviso de alérgenos.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-12-03",
    intro:
      "Un dulcero se ve bien cuando el relleno combina con la edad de quien lo recibe, con la ocasión y con los colores del evento. Aquí tienes qué dulces ponerle a un dulcero para niños pequeños, niños mayores, adolescentes y adultos, y para boda, XV años, baby shower, bautizo, posada, cumpleaños y graduación. Incluye una referencia de cantidad por invitado, una nota para avisar de alérgenos y cómo coordinar colores y empaque.",
    sections: [
      {
        heading: "Qué dulces le puedo poner a un dulcero: la regla general",
        body: [
          "Puedes poner chocolate, gomitas, galletas, bombones o dulces tradicionales mexicanos, según tres cosas: quién lo recibe, la ocasión y los colores del evento. Piensa primero en la edad de tus invitados y después en el estilo de la fiesta, para que el relleno se vea parte del mismo detalle.",
          "La tabla resume las ideas de esta guía por edad y ocasión, como inspiración y no como norma. Para más opciones, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y conoce los [dulceros personalizados](/productos/dulceros-personalizados) de Yume.",
        ],
        table: {
          headers: ["Edad u ocasión", "Ideas de relleno"],
          rows: [
            ["Niños pequeños", "Sabores suaves en porciones seguras"],
            ["Niños mayores", "Más variedad, según la temática"],
            ["Adolescentes", "Mezcla de texturas y chocolate"],
            ["Adultos", "Chocolate, texturas variadas y un toque salado o picante"],
            ["Boda", "Dulces clásicos, macarons o trufas"],
            ["XV años", "Galletas decoradas, bombones o trufas en el color de la fiesta"],
            ["Baby shower", "Gomitas, nubes o galletas decoradas"],
            ["Bautizo", "Pocas variedades en colores coordinados"],
            ["Posada o fiesta mexicana", "Mazapanes, dulces de tamarindo y mango deshidratado"],
            ["Cumpleaños o graduación", "Dulces que le gusten a quien celebra"],
          ],
        },
      },
      {
        heading: "Qué dulces ponerles a los niños según la edad",
        body: [
          "Para niños pequeños conviene elegir sabores suaves y porciones seguras, y evitar dulces duros o piezas chicas que se puedan tragar. Con niños mayores puedes subir la variedad y seguir la temática de la fiesta. Para adolescentes, una mezcla de texturas y chocolate suele funcionar como punto de partida.",
          "Los sabores suaves, las porciones seguras y la mezcla para adolescentes son sugerencias de una tienda en línea: criterios prácticos, no normas.",
          "Si el dulcero es para una fiesta infantil, mira las [ideas de dulceros para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil) y los [dulceros para el Día del Niño](/blog/dulceros-para-dia-del-nino).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero para adultos",
        body: [
          "Para adultos funcionan el chocolate, las texturas variadas y un toque salado o picante. Una guía de manualidades señala que los dulceros se reparten tanto a niños como a adultos, y que en el caso de los adultos se incluyen dulces que pican. El toque salado es sugerencia de Yume.",
          "Si es un cumpleaños, revisa los [detalles de cumpleaños para adultos](/blog/detalles-cumpleanos-adultos-personalizados).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de boda",
        body: [
          "Para un dulcero de boda conviene una paleta sobria y una mezcla de dulces clásicos con algunos más especiales y visuales, como macarons o trufas. Si hay invitados que no pueden comer azúcar, suma opciones sin azúcar. Es una sugerencia editorial de Yume para seguir el estilo de la boda.",
          "Mantén una sola línea, romántica, vintage o minimalista, y que el diseño del dulcero la siga. Si quieres más ideas, revisa el [dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda) y los [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero de XV años",
        body: [
          "Para XV años conviene que el relleno siga el color de la fiesta: galletas decoradas, bombones o trufas en la paleta elegida se ven como parte del mismo evento. Es una sugerencia editorial de Yume, no una norma. Busca que el dulcero y los dulces cuenten una sola historia visual.",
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
          "Para un bautizo conviene una paleta sobria, por ejemplo blanco y dorado, con pocas variedades y colores coordinados, porque suele ser un evento íntimo. Unas galletas sencillas con la inicial del bebé son una idea editorial de Yume. Con el nombre del bautizado, el dulcero se vuelve un recuerdo.",
          "Para más ideas, revisa los [dulceros para bautizo](/blog/dulceros-para-bautizo-y-primera-comunion).",
        ],
      },
      {
        heading: "Qué dulces poner en un dulcero para posada o fiesta mexicana",
        body: [
          "Para una posada o fiesta mexicana puedes apostar por dulces tradicionales, como mazapanes, dulces de tamarindo y mango deshidratado. Combinarlos con el diseño del dulcero y los colores de tu evento es una sugerencia editorial de Yume, no una norma. Así el relleno también se siente de la ocasión.",
          "Si organizas una posada o un evento con clientes, revisa los [detalles de posada para empresa](/blog/detalles-posada-empresa-personalizados), los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales) y los [dulceros navideños](/blog/dulceros-navidenos-personalizados).",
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
          "Para avisar de alérgenos, separa los dulces que llevan frutos secos u otros alérgenos del resto, como sugiere una tienda en línea. Es un criterio práctico, no una norma. Si hay invitados con alergias, avisa a las familias qué lleva el dulcero antes de la fiesta para que decidan con tranquilidad.",
          "Como tú eliges el relleno, puedes dejar fuera los ingredientes que preocupen a tus invitados.",
        ],
      },
      {
        heading: "Cuánto dulce calcular por invitado",
        body: [
          "No hay una cifra única de dulce por invitado. Bodas.net, un sitio de España, menciona unos 100 gramos de dulces por persona como orientación para una candy bar. Úsala solo como referencia aproximada y ajústala según si el dulcero es un recuerdo pequeño o parte de una mesa de postres.",
          "Si lo que quieres calcular es el número de piezas, revisa [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Cómo coordinar colores y empaque con tu evento",
        body: [
          "Para que el dulcero y el relleno se vean como un solo detalle, elige una paleta del evento y repítela en el diseño del dulcero y en los dulces. Si hay tema, mantén la misma línea en todo. Es un criterio editorial de Yume, pensado para que el evento se vea planeado.",
          "Si además armarás una mesa, revisa la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda). Si organizas eventos para otras personas, la página de [planners](/planners) y el [checklist de pedido para planners](/blog/checklist-planners-pedido-detalles-evento) te ayudan a coordinar el pedido.",
        ],
      },
      {
        heading: "Cómo pedir tu dulcero personalizado",
        body: [
          "Pide tu dulcero personalizado con el nombre de quien lo recibe y la temática que elijas. Es tipo lunch box, con asa, y llega armado y vacío para que tú decidas el relleno. El pedido mínimo es de 10 piezas y antes de producir te enviamos una prueba digital.",
          "Mándanos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Nada se produce hasta que apruebas la prueba.",
          "Conoce el [dulcero personalizado](/productos/dulceros-personalizados), revisa la guía de [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara) o escríbenos desde [contacto](/contacto) para cotizar tu evento.",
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
        q: "¿Puedo pedir una cantidad exacta, como 37 dulceros?",
        a: "Sí. A partir de 10 piezas puedes pedir cualquier cantidad entera, así la ajustas a tu lista de invitados.",
      },
      {
        q: "¿El dulcero puede llevar el logo de mi empresa?",
        a: "Sí. La personalización puede incluir el logo de tu marca, además del nombre y la temática que elijas.",
      },
      {
        q: "¿Qué dulces ponerle a un dulcero para niños pequeños?",
        a: "Sabores suaves en porciones seguras. Deja fuera los dulces duros y las piezas chicas que se puedan tragar.",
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
        a: "Dile a cada familia, antes de la fiesta, qué lleva el dulcero. Una tienda en línea sugiere además separar los dulces con frutos secos u otros alérgenos.",
      },
    ],
  },
  {
    slug: "detalles-personalizados-intercambio-navideno",
    title: "Detalles personalizados para intercambio navideño: ideas",
    metaTitle: "Detalles personalizados para intercambio navideño",
    description:
      "Ideas de detalles personalizados para tu intercambio navideño: qué personalizar en amigo secreto, regalo robado y posada, y cuándo pedirlos.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-12-03",
    intro:
      "Un intercambio navideño sale mejor cuando el detalle encaja con la dinámica. Aquí tienes ideas de regalos personalizados para amigo secreto, regalo robado y posada, cuánto gastar como referencia, cómo evitar errores de nombre o de tiempo y cuándo pedirlos.",
    sections: [
      {
        heading: "Detalles personalizados para intercambio navideño según la dinámica",
        body: [
          "Los detalles personalizados para un intercambio navideño se eligen según la dinámica. En el amigo secreto, donde sabes quién recibe, puedes usar su nombre. En el regalo robado y el elefante blanco cualquiera puede quedarse con el regalo, así que funciona mejor un diseño con tema o estilo.",
          "La tabla resume qué personalizar en cada caso para que decidas primero la dinámica y después el detalle.",
        ],
        table: {
          headers: ["Dinámica", "Quién recibe", "Qué personalizar"],
          rows: [
            ["Amigo secreto", "Una persona que ya conoces por el sorteo", "Nombre y temática navideña"],
            ["Regalo robado", "Cualquier participante", "Diseño temático sin nombre"],
            ["Elefante blanco", "Cualquier participante", "Diseño con tema o estilo, sin nombre"],
            ["Posada con el mismo detalle", "Todos los invitados", "Un diseño de grupo"],
          ],
        },
      },
      {
        heading: "Amigo secreto: un detalle con nombre",
        body: [
          "En el amigo secreto a cada persona le toca un destinatario concreto, así que ahí tiene sentido poner su nombre. Un dulcero personalizado con ese nombre y una temática navideña se ve pensado para quien lo abre, y tú decides con qué llenarlo según lo que sabes de sus gustos.",
          "Puedes ver cómo es el producto en nuestros [dulceros personalizados](/productos/dulceros-personalizados), y si buscas ideas de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Regalo robado: diseño temático sin nombre",
        body: [
          "En el regalo robado se acuerda un tipo de regalo y un tope de precio, y cada participante puede robar un regalo ya abierto. Como cualquiera puede quedárselo, conviene un diseño temático sin nombre propio, con colores y motivos de la temporada que le gusten a cualquiera.",
          "Según Publimetro, es una variante del Santa Secreto que se difundió en redes en 2025. En la versión de mini regalos, cada persona compra tantos obsequios como jugadores haya.",
          "Otra alternativa común es el elefante blanco, donde cada quien lleva un regalo envuelto, sin etiqueta y dentro del presupuesto.",
        ],
      },
      {
        heading: "Cuánto gastar en un intercambio navideño en México",
        body: [
          "Como referencia de 2024, una encuesta de casino.mx citada por Expansión ubicó el gasto promedio en 773 pesos por persona. Es una cifra de hace dos años, no un tope para tu grupo. Abajo está la diferencia entre mujeres y hombres que reporta la misma nota.",
          "Según ese texto, las mujeres gastan en promedio 970 pesos por regalo y los hombres 590. Además, el 73% de los consumidores planeaba pagar los regalos con el aguinaldo.",
          "Las guías de Secret Santa coinciden en cuatro reglas: fijar el presupuesto antes del sorteo, sortear los nombres al azar y en secreto, compartir listas de deseos o límites de temática, y fijar pronto la fecha. Sus rangos en dólares son de EE. UU. y no sirven de referencia para México.",
        ],
      },
      {
        heading: "Posada familiar o de empresa: un mismo diseño para el grupo",
        body: [
          "Si en tu posada familiar o de empresa todos los invitados reciben lo mismo, conviene un solo diseño navideño para el grupo, con el nombre de la empresa, el logo o la familia. Así el detalle se reconoce como parte del evento y no depende de ningún sorteo.",
          "Para ideas pensadas para equipos de trabajo, revisa los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados). Si prefieres algo de temporada para repartir, mira los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
          "Si el regalo es para tu equipo o tus clientes fuera de la posada, tenemos más [detalles de fin de año](/blog/detalles-fin-de-ano-clientes-colaboradores-personalizados).",
        ],
      },
      {
        heading: "Dulceros o stickers: qué pedir para tu intercambio",
        body: [
          "Pide dulceros si quieres un detalle que se pueda llenar, con pedido mínimo de 10 piezas. Elige stickers de vinil si quieres sumar tu diseño, personaje o foto a otros regalos, con mínimo de 40 piezas. Antes de elegir, revisa ambos mínimos contra el número de personas.",
          "Si en tu intercambio cada quien compra un solo regalo, una opción es que una persona haga el pedido para todo el grupo. Si quieres un nombre distinto en cada pieza, confírmalo por WhatsApp antes de pedir.",
          "Puedes revisar los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) y, para más ideas de temporada, las [etiquetas navideñas personalizadas](/blog/etiquetas-navidenas-personalizadas).",
        ],
      },
      {
        heading: "Para planners y organizadoras: presentación cuidada",
        body: [
          "Si organizas el intercambio o eres planner, un detalle de bajo volumen con presentación cuidada hace que el evento se vea planeado. Lo práctico es definir la dinámica, el diseño y la cantidad antes de pedir, para que la conversación sobre tu pedido empiece completa.",
          "Si trabajas con eventos de clientes, la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) explica cómo coordinar pedidos con un proveedor de detalles personalizados, y el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) te ayuda a tener todo listo antes de pedir.",
        ],
      },
      {
        heading: "Cómo evitar errores de nombre y de tiempo",
        body: [
          "Dos errores se pueden evitar con tiempo: un nombre mal escrito y un pedido hecho tarde. Para lograrlo, confirma la ortografía de cada nombre cuando salga el sorteo y revisa la prueba digital con calma antes de aprobarla. Así corriges cualquier detalle antes de que empiece la producción.",
          "Si el sorteo se hace tarde y el nombre se conoce a última hora, una opción es elegir un diseño temático sin nombre para no depender de ese dato. En un grupo de oficina, conviene que una sola persona reúna la lista y la cantidad.",
          "Para entender cómo se revisa antes de producir, lee sobre la [prueba digital para eventos](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Cuándo pedir tu detalle personalizado",
        body: [
          "Pide en cuanto tengas la fecha y el número de personas. Si tu intercambio es en diciembre, escríbenos por WhatsApp con esos dos datos antes de comprar, y te decimos qué alcanza a llegar a tiempo, contando la prueba digital, la producción y el envío.",
          "Los precios y las condiciones vigentes están en la ficha de cada producto.",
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
        q: "¿El dulcero incluye dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con lo que tú elijas.",
      },
      {
        q: "¿Puedo ver el diseño antes de que se produzca?",
        a: "Sí. Te enviamos una prueba digital y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota o con un personaje?",
        a: "Sí. Envíanos la foto de tu perro o gato, o la referencia del personaje que quieres, y lo convertimos en sticker.",
      },
      {
        q: "¿Qué corte y acabado puedo elegir en los stickers de vinil?",
        a: "Puedes elegir corte troquelado o semitroquelado, y acabado mate, brillante u holográfico. El holográfico tiene un costo adicional por pieza que puedes ver en la ficha del producto.",
      },
      {
        q: "¿Puedo pedir una cantidad exacta de stickers?",
        a: "Sí. Se venden por pieza y puedes elegir o escribir la cantidad que necesitas, a partir del pedido mínimo.",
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
    modifiedAt: "2026-12-10",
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
        heading: "Stickers para souvenirs de fin de año: tamaños y acabados",
        body: [
          "Los stickers para tus souvenirs de fin de año son de vinil con laminado BOPP, en tres tamaños y acabado mate, brillante u holográfico. Se venden por pieza y eliges corte troquelado o semitroquelado. El diseño puede ser el tema de tu fiesta, un personaje o una foto.",
          "Es vinil premium resistente al agua, al sol y a rayones. El precio por pieza depende del tamaño y el acabado holográfico tiene un costo adicional: consúltalo en la ficha de [stickers de vinil impermeable](/productos/stickers-vinil-impermeable). Para conocer la diferencia entre cortes, está la comparación de [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
        table: {
          headers: ["Tamaño de sticker", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
          ],
        },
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
          "Puedes mandarnos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Aquí explicamos cómo funciona la [prueba digital del pedido](/blog/prueba-digital-pedido-evento-planners). Si tu pedido lleva stickers, también puedes revisar [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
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
        q: "¿Cuál es el pedido mínimo de dulceros y stickers?",
        a: "Los dulceros se piden desde 10 piezas y los stickers de vinil desde 40. En ambos puedes pedir la cantidad exacta a partir del mínimo.",
      },
      {
        q: "¿Puedo pedir un sticker de más de 7 cm?",
        a: "Sí. Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿El laminado de los stickers se cobra aparte?",
        a: "No. Todos los stickers de vinil llevan laminado BOPP sin costo extra.",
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
    modifiedAt: "2026-12-10",
    intro:
      "Enero llega con los regalos de Reyes, la rosca y, semanas después, la Candelaria. Una etiqueta o un sticker con nombre y mensaje convierte un regalo cualquiera en un detalle que se ve planeado. Aquí tienes qué poner en las etiquetas Reyes Magos para regalos, rosca y tamales, cómo elegir producto, tamaño y acabado, y cuándo pedirlas para llegar a tiempo.",
    sections: [
      {
        heading: "Etiquetas Reyes Magos para regalos: qué poner en ellas",
        body: [
          "Una etiqueta de Reyes Magos funciona mejor cuando lleva el nombre de quien recibe el regalo y un mensaje corto, como «De parte de los Reyes» o una frase de la familia. Con esos dos datos el regalo se ve pensado, sin saturar el diseño ni competir con el papel.",
          "Puedes usar frases como «Para Sofía, de los Reyes Magos» o «Con cariño, tu familia».",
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
          "La tabla resume cuándo se usa cada pieza y qué texto puede llevar.",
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
          "Si además quieres entregar dulces, los [dulceros personalizados](/productos/dulceros-personalizados) llevan nombre y temática, llegan armados y vacíos y tienen pedido mínimo de 10 piezas. Para los regalos de diciembre están las [etiquetas navideñas personalizadas](/blog/etiquetas-navidenas-personalizadas).",
        ],
      },
      {
        heading: "Etiquetas Reyes Magos: stickers de vinil o con tu logo",
        body: [
          "Para tus etiquetas Reyes Magos, elige stickers de vinil personalizados si quieres convertir en sticker cualquier diseño, personaje, mascota o foto. Elige stickers y etiquetas con tu logo si la pieza lleva la marca de tu negocio. Es el mismo tipo de vinil, con distinto pedido mínimo y escalón de precio.",
          "Revisa las fichas de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) y de [stickers con tu logo](/productos/stickers-logo-personalizado).",
        ],
        table: {
          headers: ["Producto", "Para qué está pensado", "Pedido mínimo"],
          rows: [
            ["Stickers de vinil personalizados", "Cualquier diseño, personaje, mascota o foto", "40 piezas"],
            ["Stickers y etiquetas con tu logo", "El logo de tu negocio", "50 piezas"],
          ],
        },
      },
      {
        heading: "Tamaño, corte y acabado: cómo elegir tu sticker",
        body: [
          "En los stickers de vinil eliges tamaño, corte y acabado. Hay tres tamaños: chico hasta 4 cm, mediano hasta 5.5 cm y grande hasta 7 cm. El corte es troquelado o semitroquelado, y el acabado es mate, brillante u holográfico.",
          "Todos los stickers de vinil llevan laminado BOPP, sin importar el acabado que elijas. Para decidir el corte, lee [troquelado o semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Qué incluye un pedido personalizado de etiquetas de Reyes",
        body: [
          "Un pedido personalizado en Yume se diseña con tu nombre y tu mensaje, o con la imagen que nos envíes. Antes de imprimir recibes una prueba digital y nada se produce hasta que la apruebas. Así revisas nombres, texto y diseño antes de que existan las piezas.",
          "Puedes ver ejemplos reales de nuestro trabajo en la [galería de trabajos](/galeria). Si tu idea es para un evento o un regalo de empresa, escríbenos por WhatsApp y te cotizamos. Los precios y las cantidades los ves en la ficha de cada producto.",
        ],
      },
      {
        heading: "Cuándo pedir tus etiquetas Reyes Magos para llegar a enero",
        body: [
          "Pide tus etiquetas con tiempo y cuenta hacia atrás desde la fecha en que las vas a usar: 6 de enero para regalos y rosca, 2 de febrero para los tamales. Considera la aprobación del diseño, la producción y el envío antes de elegir el día de tu pedido.",
          "Los días de producción y envío están en la [guía de tiempos de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-vinil-impermeable", "stickers-logo-personalizado", "dulceros-personalizados"],
    relatedBlogSlugs: ["etiquetas-navidenas-personalizadas", "detalles-posada-empresa-personalizados", "troquelado-vs-semitroquelado-stickers", "cuanto-tarda-un-pedido-de-stickers-personalizados", "detalles-evento-con-clientes-personalizados"],
    sources: [
      {
        label: "UnoTV: Día de la Candelaria, por qué se comen tamales el 2 de febrero",
        url: "https://www.unotv.com/nacional/dia-de-la-candelaria-por-que-se-comen-tamales-2-febrero/",
      },
    ],
    faq: [
      {
        q: "¿Qué quiere decir la palabra tamal?",
        a: "Según UnoTV, viene del náhuatl «tamalli», que significa «envuelto», y los tamales tienen origen prehispánico.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua y el sol?",
        a: "Sí, el vinil premium de nuestros stickers es resistente al agua, al sol y a rayones.",
      },
      {
        q: "¿Los stickers de vinil se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla.",
      },
      {
        q: "¿Puedo pedir una medida especial?",
        a: "Sí. Si necesitas algo más grande o específico, escríbenos por WhatsApp y lo cotizamos.",
      },
      {
        q: "¿El acabado holográfico tiene costo extra?",
        a: "Sí, el acabado holográfico suma un costo por pieza. Lo puedes consultar en la ficha del producto.",
      },
    ],
  },
  {
    slug: "dulceros-detalles-fin-de-ano-escolar",
    title: "Dulceros fin de año escolar: detalles y cuándo pedir",
    description:
      "Dulceros fin de año escolar personalizados: qué detalle va con cada nivel, cómo pedirlos y fechas del calendario SEP 2026-2027.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-12-03",
    intro:
      "Cuando el ciclo escolar se acerca a su cierre, llegan las preguntas: qué darle a tu hijo o a su grupo, a las maestras y a los invitados de la ceremonia. Un dulcero con nombre, generación o tema convierte los dulces de siempre en un detalle que se ve pensado. Aquí encuentras las fechas del calendario SEP, ideas por destinatario, cómo hacer tu pedido y qué confirmar con la escuela.",
    sections: [
      {
        heading: "Cuándo pedir dulceros para el cierre del ciclo escolar 2026-2027",
        body: [
          "Según el calendario de la SEP 2026-2027 para educación básica, el último día de clases es el viernes 9 de julio de 2027 y el ciclo suma 185 días efectivos. Toma esa fecha como referencia y confirma la de tu ceremonia, porque cada estado o plantel puede ajustar el calendario.",
          "Si el grupo es de preparatoria, revisa el calendario con su plantel. Cuando tengas la fecha, compártela desde la [página de contacto](/contacto) junto con la cantidad de dulceros que necesitas.",
        ],
      },
      {
        heading: "Línea de tiempo para pedir sin prisa antes de las vacaciones",
        body: [
          "Una línea de tiempo sencilla tiene tres pasos: define ahora el grupo y el diseño, aprueba la prueba digital antes de las vacaciones de invierno o de Semana Santa, y deja la entrega prevista antes del cierre de julio. La tabla reúne las fechas del calendario SEP.",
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
          "Preescolar, primaria, secundaria y preparatoria son niveles con graduación, y en los cuatro puedes partir de la misma idea: un dulcero con el nombre de cada persona y la generación o el tema del grupo. Lo que cambia es quién lo recibe: alumnos, maestras o invitados.",
          "Si el festejo es de egreso, encuentra más ideas en los [dulceros para graduación](/blog/dulceros-para-graduacion).",
        ],
        table: {
          headers: ["Quién lo recibe", "Idea de personalización"],
          rows: [
            ["Alumnos", "Nombre de cada alumno y generación"],
            ["Maestras", "Nombre de cada maestra y tema del grupo"],
            ["Invitados a la ceremonia", "Nombre de la generación o del grupo"],
          ],
        },
      },
      {
        heading: "Cómo personalizar el dulcero: nombre, generación o tema",
        body: [
          "El dulcero de Yume es tipo lunch box, con asa, y se personaliza con nombre, temática y logo. Antes de producir recibes una prueba digital, y nada se produce hasta que la apruebas. Si prefieres no usar nombres individuales, la generación o el tema sirve para todos.",
          "Un kínder de Monterrey entregó a cada alumno un obsequio con foto, dulces, botella personalizada y rompecabezas, según una nota que resume un video viral. Es un ejemplo anecdótico, no una cifra.",
          "Para acompañar el dulcero puedes sumar [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con el mismo diseño. Se venden por pieza, desde 40 piezas, en troquelado o semitroquelado, con acabado mate, brillante u holográfico (el holográfico tiene costo adicional).",
        ],
      },
      {
        heading: "Cómo hacer tu pedido de dulceros: cantidad y pago",
        body: [
          "El pedido mínimo es de 10 dulceros y puedes pedir la cantidad exacta a partir de ahí. La compra en línea cobra el total; en pedidos por WhatsApp, la producción empieza con un anticipo del 50%. El precio vigente está en la ficha de [dulceros personalizados](/productos/dulceros-personalizados).",
          "Para calcular la cantidad de tu grupo, apóyate en [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Qué confirmar con la escuela antes de pedir",
        body: [
          "Confirma tres cosas con la escuela: la fecha real del cierre y de la ceremonia de cada nivel, cuántos alumnos y maestras reciben detalle, y qué se permite entregar en el plantel. No verificamos reglas escolares, así que la respuesta válida es la de tu escuela.",
          "Cuando tengas claro qué se puede entregar, encuentra ideas de relleno en [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Pedidos para planners, escuelas y empresas",
        body: [
          "Yume trabaja pedidos por evento, como una ceremonia, una fiesta de graduación o un grupo concreto, para Guadalajara, Zapopan y con envío a todo México. Si organizas como planner, escuela o empresa, manda por WhatsApp la fecha, la cantidad y una referencia del diseño.",
          "Si coordinas varios pedidos, el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) ayuda a ordenar la información y la [página de planners](/planners) explica cómo trabajamos. Si estás en la ciudad, conoce también los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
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
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, para que tú elijas qué lleva dentro.",
      },
      {
        q: "¿Cuánto tarda mi pedido si la ceremonia es en julio?",
        a: "Escríbenos por WhatsApp con la fecha de la ceremonia y la cantidad, y te confirmamos los tiempos de producción y envío para tu caso.",
      },
      {
        q: "¿Qué pasa si un dulcero llega con defecto de fábrica?",
        a: "Aplica solo cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; ese envío lo paga el cliente.",
      },
    ],
  },
  {
    slug: "detalles-fin-de-ano-clientes-colaboradores-personalizados",
    title: "Detalles de fin de año para colaboradores y clientes",
    description:
      "Detalles de fin de año para colaboradores y clientes: presupuesto por nivel, personalización sobria, base fiscal y cuándo pedirlos.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-12-03",
    intro:
      "Fin de año trae posadas, cierres y agradecimientos para tu equipo y para tus clientes. Para acertar con los detalles de fin de año para colaboradores y clientes conviene definir el presupuesto por nivel, personalizar sin que parezca publicidad, entender la regla fiscal básica y pedir con tiempo. Esta guía es para empresas y planners que organizan posadas, kits de bienvenida o entregas a clientes.",
    sections: [
      {
        heading: "Detalles de fin de año para colaboradores: cuánto invertir por nivel",
        body: [
          "Como referencia, Pluxee, un proveedor de beneficios, sugiere invertir de $300 a $700 MXN por persona en equipos operativos o masivos, de $700 a $1,500 MXN en mandos medios y más de $1,500 MXN en clientes clave y directivos. Es una guía de segmentación, no una norma.",
          "Con tres grupos definidos, decides el presupuesto de cada uno antes de elegir la pieza. Si ya tienes tu monto por persona, cuéntanos por WhatsApp cuántas personas son y revisamos qué detalle encaja.",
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
          "Personaliza con el nombre de cada persona, un mensaje breve y un diseño sobrio. Pluxee, proveedor de beneficios, recomienda usar un logo discreto para que el regalo no parezca promocional. Así, quien lo recibe puede sentir que alguien pensó en esa persona, en lugar de recibir propaganda de la empresa.",
          "Una opción es compartir un mismo diseño para todo el equipo con el nombre de cada quien, y preparar otra versión con tu logo para clientes clave.",
        ],
      },
      {
        heading: "Qué piezas personalizadas puedes pedir a Yume",
        body: [
          "En Yume puedes pedir un [dulcero personalizado](/productos/dulceros-personalizados) con el nombre y el logo de tu marca, [stickers con logo](/productos/stickers-logo-personalizado) para cerrar un empaque o [stickers de vinil](/productos/stickers-vinil-impermeable) con tu propio diseño. La pieza que elijas depende de cómo quieras entregar tu agradecimiento y de tu presupuesto.",
          "El dulcero es tipo lunch box, con asa. Los stickers de vinil pueden ser troquelados o semitroquelados, llevan laminado BOPP, resisten el agua, el sol y los rayones, y se piden en acabado mate, brillante u holográfico.",
          "Si buscas un diseño de temporada, mira las ideas de [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
        ],
      },
      {
        heading: "Detalle personalizado frente a regalo de catálogo",
        body: [
          "Un regalo de catálogo puede ser igual al que entrega cualquier otra empresa. Un detalle personalizado lleva el nombre de quien lo recibe, un mensaje y un diseño pensado para tu evento o tu marca. Esa diferencia hace que se vea planeado, sobre todo en posadas y entregas a clientes.",
          "Si organizas una posada, revisa los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados). Para clientes, mira los [detalles para eventos con clientes](/blog/detalles-evento-con-clientes-personalizados).",
          "Para un intercambio entre compañeros, tienes más ideas de [detalles para intercambio navideño](/blog/detalles-personalizados-intercambio-navideno). Y si tu empresa celebra un hito, mira los [detalles para aniversario de empresa](/blog/aniversario-empresa-detalles-personalizados).",
        ],
      },
      {
        heading: "Colaboradores y clientes no se manejan igual en lo fiscal",
        body: [
          "En general, los obsequios a clientes no son deducibles, salvo que se relacionen directamente con la venta de bienes o servicios y se ofrezcan a los clientes de forma general (LISR art. 28, fracc. III). Un regalo aislado para un cliente específico no es deducible automáticamente.",
          "Para colaboradores, Pluxee indica que el regalo puede ser deducible al 100% si no representa ingreso exento para el trabajador y se cumplen los requisitos fiscales, como CFDI y registro contable. Es el blog de un proveedor, no un criterio del SAT.",
          "La misma guía señala que los pagos de más de $2,000 MXN deben hacerse por transferencia, cheque nominativo o tarjeta (LISR art. 27). Antes de comprar, valida con tu contador lo que aplique a tu empresa.",
        ],
      },
      {
        heading: "El detalle de fin de año no sustituye al aguinaldo",
        body: [
          "No lo sustituye. El aguinaldo es una prestación laboral que la Ley Federal del Trabajo (art. 87) manda pagar antes del 20 de diciembre, es decir, hasta el 19 de diciembre de 2026, con un mínimo de 15 días de salario. El detalle se entrega aparte.",
        ],
      },
      {
        heading: "Cuándo pedir los detalles personalizados de fin de año",
        body: [
          "Pide con varias semanas de anticipación, sobre todo si hay personalización, volumen o envíos a varias ubicaciones. Comprar a última hora reduce la disponibilidad y las opciones de personalización. Para tu fecha concreta, escríbenos por WhatsApp con el día de la entrega y te confirmamos los tiempos de producción.",
          "Cuenta hacia atrás desde la fecha de tu posada o entrega, y deja espacio para aprobar la prueba digital, producir y, si aplica, enviar. Si coordinas varios pedidos, apóyate en el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento) y revisa cómo funciona la [prueba digital](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Cómo pedir si organizas la posada o la entrega de tu empresa",
        body: [
          "Define primero la lista de personas, el presupuesto por nivel y la fecha. Con esos datos, Yume prepara el diseño, te envía una prueba digital y trabaja contigo directo por WhatsApp hasta la aprobación. Nada se produce hasta que apruebas la prueba, donde revisas nombre, mensaje y logo.",
          "Si eres planner o agencia, la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados) explica cómo trabajar con un proveedor de detalles personalizados.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["detalles-posada-empresa-personalizados", "detalles-evento-con-clientes-personalizados", "dulceros-navidenos-personalizados", "aniversario-empresa-detalles-personalizados", "detalles-personalizados-intercambio-navideno"],
    sources: [
      { label: "Pluxee: guía de regalo corporativo ideal", url: "https://www.pluxee.mx/blog/guia-regalo-corporativo-ideal/" },
      { label: "Uno TV: cuándo cae el aguinaldo 2026, fecha límite y cálculo del pago", url: "https://www.unotv.com/negocios/cuando-cae-el-aguinaldo-2026-fecha-limite-y-calculo-del-pago/" },
    ],
    faq: [
      {
        q: "¿Cuál es el pedido mínimo de cada pieza?",
        a: "Los dulceros personalizados se piden desde 10 piezas, los stickers y etiquetas con tu logo desde 50 y los stickers de vinil personalizados desde 40.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, así que tú eliges qué lleva dentro.",
      },
      {
        q: "¿Cómo se paga un pedido de fin de año?",
        a: "En los pedidos por WhatsApp la producción empieza con un anticipo del 50%. La compra en línea cobra el total.",
      },
      {
        q: "¿Qué pasa si una pieza llega con defecto de fábrica?",
        a: "Solo aplica cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso. El envío de regreso lo paga el cliente.",
      },
      {
        q: "¿Qué conviene guardar al comprar detalles para el equipo?",
        a: "Según Pluxee, el CFDI, el registro contable y, como buena práctica, evidencia de quién recibió el regalo.",
      },
      {
        q: "¿También hacen números de mesa para la posada?",
        a: "Sí, hacemos números de mesa. Escríbenos por WhatsApp con la fecha de tu posada para cotizarlos.",
      },
    ],
  },
  {
    slug: "cuanto-cuesta-imprimir-stickers",
    title: "Cuánto cuesta imprimir stickers personalizados",
    metaTitle: "Cuánto cuesta imprimir stickers: precios desde $5",
    description: "Cuánto cuesta imprimir stickers personalizados: desde $5 por pieza según tamaño, mínimo 40 piezas, qué cambia el precio y cuánto cuesta el envío.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-12-10",
    intro:
      "Cuánto cuesta imprimir stickers depende del tamaño, el acabado y la cantidad de piezas. Aquí tienes los precios reales de Yume, con tabla por cantidad, ejemplos de pedidos y lo que suma o no suma al total, para que sepas cuánto gastarás antes de pedir.",
    sections: [
      {
        heading: "¿Cuánto cuesta imprimir stickers personalizados?",
        body: [
          "Los stickers de vinil cuestan desde $5.50, $8 y $11 por pieza en tamaño chico, mediano y grande; las etiquetas con logo desde $5, $7.50 y $10.50. El mínimo es de 40 piezas en vinil y 50 en etiquetas con logo. El precio por pieza baja desde la pieza 80 y otra vez desde la 500.",
          "Precio total por cantidad en cada tamaño:",
        ],
        table: {
          ...sizeTable(["stickers-logo-personalizado", "stickers-vinil-impermeable"], [50, 100, 200, 300], "es"),
        },
      },
      {
        heading: "De qué depende el precio de los stickers",
        body: [
          "En Yume el precio depende del tamaño y de la cantidad de piezas. El corte, troquelado o semitroquelado, y los acabados mate y brillante cuestan lo mismo. Solo el acabado holográfico suma $0.50 por pieza, y cada tamaño tiene su propio precio por pieza.",
          "Todos llevan laminado BOPP de alta calidad y vinil premium resistente al agua, al sol y a los rayones, así que no pagas extra por eso. El troquelado corta el vinil y el papel de respaldo; el semitroquelado corta solo el vinil. Para entender qué corte te conviene, lee [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "En otros proveedores también pesan la forma, el material y la urgencia del pedido. En una guía de precios de un proveedor de EE. UU., los círculos, cuadrados y rectángulos no llevan recargo de corte y los contornos personalizados cuestan más. Por eso conviene confirmar siempre la cotización. Si dudas entre materiales, revisa [stickers de vinil vs papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Ejemplos de cuánto cuesta un pedido",
        body: [
          `100 piezas (tamaño chico): $${priceOf("stickers-vinil-impermeable", 100)} MXN antes del envío. El holográfico suma $0.50 por pieza.`,
          "Si los quieres para una boda, un bautizo o un cumpleaños, revisa las ideas de [stickers para bodas, eventos y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas) y la guía de [impresión de stickers para eventos](/blog/impresion-de-stickers-para-eventos).",
        ],
      },
      {
        heading: "Stickers de vinil o etiquetas con logo: cuál pedir",
        body: [
          "Elige stickers de vinil si quieres convertir en sticker cualquier diseño, personaje, mascota o foto. Elige etiquetas con tu logo si están pensadas para la marca de tu negocio. Es el mismo tipo de vinil, pero cada producto tiene su propio mínimo de compra y su propio precio por pieza.",
          "Para un detalle de fiesta o un regalo, entra a [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Para tu marca, revisa las [etiquetas personalizadas con logo](/productos/stickers-logo-personalizado). También puedes ver ejemplos en la [galería de trabajos](/galeria).",
        ],
      },
      {
        heading: "¿Pedir más stickers baja el precio por pieza?",
        body: [
          "En Yume, no: el precio por pieza es el mismo a cualquier cantidad, y solo cambia con el tamaño y el acabado. Para calcular tu total, multiplica las piezas por el precio de la opción que elegiste. Desde el mínimo de cada producto puedes pedir la cantidad exacta que necesitas.",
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
          "Para saber cuánto costará tu pedido, elige el tamaño, el corte, el acabado y la cantidad en la ficha del producto: el precio se calcula al momento. Si necesitas una medida mayor a 7 cm o algo específico, escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
          "Para planear tu fecha, revisa [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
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
        q: "¿Se venden por planilla o por pieza?",
        a: "Se venden por pieza, no por planilla.",
      },
      {
        q: "¿Veo mi diseño antes de que se imprima?",
        a: "Sí. Recibes una prueba digital, normalmente en un máximo de 24 horas después de tu pago, con hasta 2 rondas de ajustes. No se produce nada hasta que la apruebas.",
      },
      {
        q: "¿Cómo se paga un pedido de stickers?",
        a: "En la compra en línea se cobra el total. En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí, envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Qué pasa si mi pedido llega con un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avísanos dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; el envío de regreso corre por tu cuenta.",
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
    modifiedAt: "2026-12-10",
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
        ],
      },
      {
        heading: "Qué puedes pedir: stickers de vinil, etiquetas con logo y más",
        body: [
          "Para un evento, lo más práctico son los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con tu diseño, personaje o foto, que llevan laminado BOPP. Si necesitas el logo de una marca, existen los [stickers con tu logo](/productos/stickers-logo-personalizado). Tamaños y mínimos están en cada ficha de producto.",
          "Los dos usan el mismo tipo de vinil, con distinto mínimo y distinto precio. La tabla resume para qué está pensado cada uno.",
          "Si quieres sumar otro detalle al evento, también hay [dulceros personalizados](/productos/dulceros-personalizados) y [tatuajes temporales](/productos/tatuajes-temporales-personalizados). Para ideas por ocasión, mira la guía de [stickers para bodas y fiestas](/blog/stickers-para-bodas-eventos-y-fiestas), y para útiles, la de [etiquetas escolares en Guadalajara](/blog/etiquetas-escolares-personalizadas-guadalajara).",
        ],
        table: {
          headers: ["Producto", "Pensado para", "Mínimo"],
          rows: [
            ["Stickers de vinil personalizados", "Cualquier diseño, personaje, mascota o foto", "40 piezas"],
            ["Stickers y etiquetas con tu logo", "El logo de tu negocio", "50 piezas"],
          ],
        },
      },
      {
        heading: "Tamaños, cortes y acabados de tus stickers personalizados",
        body: [
          "En stickers personalizados eliges tres cosas: tamaño, corte y acabado. Hay tamaño chico, mediano y grande; el corte puede ser troquelado o semitroquelado, y el acabado mate, brillante u holográfico. Eliges las tres opciones en la ficha de stickers de vinil, junto con la cantidad de piezas que necesitas.",
          "El corte sigue la forma de tu diseño. Si dudas entre las dos opciones, revisa la comparación de [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
          "El tamaño cambia el precio por pieza, y el monto vigente aparece en la ficha del producto. Estas son las medidas de cada tamaño en stickers de vinil.",
        ],
        table: {
          headers: ["Tamaño", "Medida"],
          rows: [
            ["Chico", "Hasta 4 cm"],
            ["Mediano", "Hasta 5.5 cm"],
            ["Grande", "Hasta 7 cm"],
          ],
        },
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
          "Para la temporada, hay guías de [etiquetas navideñas personalizadas](/blog/etiquetas-navidenas-personalizadas) y de [etiquetas para regalos de Reyes](/blog/etiquetas-stickers-regalos-reyes-magos-rosca). También puedes ver ejemplos reales de nuestro trabajo en la [galería de Yume](/galeria).",
        ],
      },
      {
        heading: "Recolección en Casa Blanca o envío: cómo recibes tu pedido",
        body: [
          "Si estás en Guadalajara o su zona, puedes elegir recolección en una sucursal de paquetería Casa Blanca. Si estás en otra ciudad, el pedido sale por envío nacional a todo México. Los costos y plazos vigentes están en la ficha del producto.",
          "La sucursal es de la paquetería, no una tienda de Yume. Para calcular fechas con un evento en mente, lee [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados) de stickers personalizados.",
          "Para otras dudas están las [preguntas frecuentes](/preguntas-frecuentes), y las condiciones de cambio están en la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "Qué conviene revisar antes de elegir proveedor, más que la cercanía",
        body: [
          "Antes de la distancia, revisa cuatro cosas: si te dan prueba digital antes de producir, quién produce y dónde, qué acabado tendrá la etiqueta y qué plazo te dan frente a la fecha de tu evento. Con eso claro, pedir a distancia es una decisión informada.",
          "La página de vinil de MOO, una tienda en línea, vende por hojas y sin tamaños personalizados, y no menciona prueba digital ni tiempos de entrega.",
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
        q: "¿Los stickers se venden por planilla o por pieza?",
        a: "Se venden por cantidad de piezas, no por planilla. En la ficha de stickers de vinil puedes elegir una cantidad o escribir la que necesitas.",
      },
      {
        q: "¿El laminado BOPP tiene costo extra?",
        a: "No. El laminado BOPP va incluido en todos nuestros stickers, sin costo extra.",
      },
      {
        q: "¿El acabado holográfico cuesta lo mismo que el mate o el brillante?",
        a: "No. El holográfico suma un costo extra por pieza, y el monto vigente está en la ficha del producto.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Puedo pedir stickers de mis personajes favoritos?",
        a: "Sí. Mándanos una referencia del personaje o diseño que quieres y te preparamos la prueba.",
      },
      {
        q: "¿Qué pasa si necesito una medida más grande de 7 cm?",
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
    modifiedAt: "2026-12-10",
    intro:
      "Una vela o un jabón con una etiqueta que lleva un nombre y una fecha deja de ser un producto y se vuelve un recuerdo. Si buscas etiquetas para velas personalizadas para una boda, un baby shower, un kit de bienvenida o un regalo corporativo, aquí ves qué etiqueta de Yume conviene, qué tamaños hay, cuál es el mínimo, cómo se pide con prueba digital y qué conviene confirmar si además vendes tu producto.",
    sections: [
      {
        heading: "Etiquetas para velas personalizadas: qué pedir para un evento",
        body: [
          "Para un detalle de evento, pide etiquetas con el nombre de los festejados, la fecha o tu logo, en vinil con laminado BOPP y el tamaño que mejor acomode a tu vela, jabón o pieza artesanal. Las pides por pieza, para un evento concreto, y ves una prueba digital antes de imprimir.",
          "Funciona para bodas, baby showers, kits de bienvenida y regalos corporativos. Si eres planner, puedes coordinar el pedido de tu cliente directo por WhatsApp. El proceso completo está en la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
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
          "Hay tres tamaños: chico, hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. El precio por pieza sube con el tamaño. Si necesitas una medida mayor o algo específico, se cotiza por WhatsApp con la medida y la cantidad.",
          "El tamaño se elige en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), junto con el corte y el acabado.",
        ],
        table: {
          headers: ["Tamaño", "Medida", "Cómo se pide"],
          rows: [
            ["Chico", "Hasta 4 cm", "Se elige en la ficha del producto"],
            ["Mediano", "Hasta 5.5 cm", "Cada tamaño tiene su propio precio por pieza"],
            ["Grande", "Hasta 7 cm", "Cada tamaño tiene su propio precio por pieza"],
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
        ],
      },
      {
        heading: "Mínimo de piezas y precio por etiqueta",
        body: [
          "El mínimo es de 40 piezas en los stickers de vinil personalizados, que sirven para cualquier diseño. Pasando el mínimo puedes escribir la cantidad exacta que necesitas, por ejemplo una por cada detalle de tu evento. El total depende de esa cantidad, del tamaño y del acabado que elijas en la ficha.",
          "El precio vigente se muestra en la ficha de [stickers de vinil personalizados](/productos/stickers-vinil-impermeable). Si lo que quieres es repetir el logo de tu negocio, revisa las [etiquetas con tu logo](/productos/stickers-logo-personalizado), que usan el mismo tipo de vinil.",
        ],
        table: {
          headers: ["Opción", "Pensada para", "Mínimo"],
          rows: [
            ["Stickers de vinil personalizados", "Cualquier diseño, personaje, mascota o foto", "40 piezas"],
            ["Stickers y etiquetas con tu logo", "El logo de tu negocio", "50 piezas"],
          ],
        },
      },
      {
        heading: "Cómo pedir con prueba digital por WhatsApp",
        body: [
          "Eliges producto, tamaño, corte y acabado en la ficha, y nos mandas tu logo, imagen o diseño por WhatsApp. Antes de imprimir recibes una prueba digital para revisar nombres, fechas y colores. Así confirmas el diseño de tus etiquetas antes de que empiece la impresión.",
          "Si organizas eventos para clientes, revisa la guía de [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners) y el [checklist de pedido para planners](/blog/checklist-planners-pedido-detalles-evento). Para saber los tiempos, consulta [cuánto tarda un pedido](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados).",
        ],
      },
      {
        heading: "Anticipo, envío y cambios al pedir tus etiquetas",
        body: [
          "Si pides por WhatsApp, la producción empieza con un anticipo del 50 %. Si compras en línea, se cobra el total. Yume envía a todo México, y si una pieza llega con defecto de fábrica corresponde cambio, sin reembolso, avisando dentro de las 48 horas posteriores a la entrega.",
          "El aviso va con fotos o video, y el artículo se envía de regreso con el envío a tu cargo. Los detalles están en la [política de devoluciones](/politica-de-devoluciones).",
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
        q: "¿Qué es el laminado BOPP?",
        a: "Es una película de alta calidad muy reconocida en la industria de las etiquetas.",
      },
      {
        q: "¿Las etiquetas se venden por planilla?",
        a: "No. Se venden por cantidad de piezas.",
      },
      {
        q: "¿Puedo hacer etiquetas con la foto de mi mascota?",
        a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Las normas ASTM de velas son obligatorias en EE. UU.?",
        a: "Según la CPSC, las normas ASTM F2058, F2179 y F2417 son voluntarias: son consensos de la industria y no son obligatorias por ley.",
      },
    ],
  },
  {
    slug: "etiquetas-personalizadas-bazares-emprendedores-guadalajara",
    title: "Etiquetas personalizadas para bazares en Guadalajara",
    description:
      "Etiquetas personalizadas para bazares en Guadalajara: elige producto, material, tamaño, corte y cantidad, y revisa cuándo falta el etiquetado legal.",
    category: "Guías",
    publishedAt: "2026-11-17",
    modifiedAt: "2026-12-10",
    intro:
      "Si vendes en bazares de Guadalajara, tu etiqueta es parte de tu marca: acompaña a tu producto y se va a casa con quien lo compra. Esta guía de etiquetas personalizadas para emprendedores reúne qué producto, material, tamaño, corte y cantidad pedir, cuándo una etiqueta de marca no basta y cómo llevarlas a un evento.",
    sections: [
      {
        heading: "Etiquetas personalizadas para bazares: qué producto elegir",
        body: [
          "Para un puesto de bazar en Guadalajara hay dos opciones: [Stickers y Etiquetas con tu Logo](/productos/stickers-logo-personalizado), pensado para la marca de tu negocio, y [Stickers de Vinil Personalizados](/productos/stickers-vinil-impermeable), para cualquier diseño, personaje o foto. Es el mismo tipo de vinil; cambian el uso y el pedido mínimo.",
          "Emprendedor.com recomienda tratar la etiqueta y el empaque como una herramienta de marca: llama la atención en el anaquel, comunica la personalidad del producto y genera confianza. Para un puesto de bazar, esa idea aplica directo a tu etiqueta.",
        ],
        table: {
          headers: ["Qué comparas", "Etiquetas con tu Logo", "Stickers de Vinil"],
          rows: [
            ["Pensado para", "El logo de tu negocio", "Cualquier diseño, personaje, mascota o foto"],
            ["Pedido mínimo", "50 piezas", "40 piezas"],
            ["Laminado BOPP", "Incluido", "Incluido"],
          ],
        },
      },
      {
        heading: "Qué material elegir según tu producto de bazar",
        body: [
          "Elige según dónde vivirá la etiqueta. Según COSMOS, el papel sirve para uso temporal o en interiores y es económico, mientras que el vinil es el indicado cuando hace falta resistencia al agua y a la abrasión. En Yume las etiquetas son de vinil premium, resistente al agua, al sol y a rayones.",
          "Todos nuestros stickers llevan además laminado BOPP, sin costo extra. Para ver las diferencias entre materiales con más detalle, revisa la comparación de [vinil vs papel](/blog/stickers-vinil-vs-papel-diferencias).",
        ],
      },
      {
        heading: "Qué tamaño de etiqueta pedir para tu producto",
        body: [
          "Los stickers de Yume se piden en tres tamaños: chico, de hasta 4 cm; mediano, hasta 5.5 cm; y grande, hasta 7 cm. El precio por pieza cambia según el tamaño que elijas, y puedes consultar el monto vigente en la página de cada producto.",
          "Revisa los montos en la ficha de [etiquetas con tu logo](/productos/stickers-logo-personalizado) o en la de [stickers de vinil](/productos/stickers-vinil-impermeable).",
        ],
      },
      {
        heading: "Troquelado, semitroquelado y acabado: cómo decidir",
        body: [
          "Al hacer tu pedido eliges el corte y el acabado. El corte puede ser troquelado o semitroquelado, y el acabado puede ser mate, brillante u holográfico. De los tres acabados, el holográfico es el que tiene un costo extra por pieza, que se muestra en la página del producto.",
          "Si quieres entender la diferencia entre los dos cortes antes de elegir, revisa la guía de [troquelado vs semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Cuántas piezas pedir para un bazar",
        body: [
          "En Yume las etiquetas se venden por cantidad de piezas, no por planilla. Una vez cubierto el pedido mínimo del producto, puedes elegir una cantidad de la lista o escribir el número entero que necesitas, así tu tiraje de bazar se ajusta a lo que planeas usar.",
          "Emprendedor.com señala que la impresión digital sirve para tiradas cortas, como pruebas de mercado, productos de temporada y ediciones limitadas. Si quieres probar un diseño nuevo en un bazar, puedes empezar con el mínimo.",
          "Para comparar formatos, revisa la guía de [etiquetas en rollo, hoja o por pieza](/blog/impresion-de-etiquetas-rollo-hoja-o-por-pieza).",
        ],
      },
      {
        heading: "Etiqueta de marca o etiquetado legal: cuándo no basta",
        body: [
          "Una etiqueta decorativa de marca no basta para cumplir, porque no sustituye el etiquetado legal del producto. En México, la NOM-050-SCFI-2004 regula la información comercial y el etiquetado general de productos, y los alimentos y bebidas no alcohólicas preenvasados tienen además la NOM-051-SCFI/SSA1-2010.",
          "Revisa la norma que aplica a lo que vendes antes de imprimir. Los requisitos exactos están en el texto oficial. Si vendes [velas, jabones u otros productos artesanales](/blog/etiquetas-personalizadas-velas-jabones-productos-artesanales), revisa también esa guía.",
        ],
      },
      {
        heading: "Qué mandarnos para empezar tu pedido",
        body: [
          "Para empezar solo necesitas tu logo o tu diseño. En la página del producto eliges cantidad, tamaño, corte y acabado, y después adjuntas tu archivo en el chat de WhatsApp. Con ese material te mandamos una prueba digital antes de imprimir, para que lo revises.",
          "Si tu marca aún no tiene un logo definido, puedes partir de otro diseño, un personaje o una foto. Mira [ejemplos de nuestros trabajos](/galeria) o ideas de [stickers para empaques de negocio](/blog/stickers-para-empaques-de-negocio).",
        ],
      },
      {
        heading: "Etiquetas como detalle de evento: planners y empresas",
        body: [
          "Las mismas etiquetas pueden convertirse en un detalle de evento para una boda, una posada o un lanzamiento. Se piden por evento, con el nombre del evento o tu logo, en la cantidad que corresponda a tus invitados o asistentes, y las pueden encargar tanto planners como empresas que organizan sus propias celebraciones.",
          "Para ideas por ocasión, revisa [stickers para bodas y eventos](/blog/stickers-para-bodas-eventos-y-fiestas) e [impresión de stickers para eventos](/blog/impresion-de-stickers-para-eventos). Si organizas eventos para tus clientes, visita la [página para planners](/planners).",
        ],
      },
      {
        heading: "Etiquetas para bazares en Guadalajara: pedido y entrega",
        body: [
          "Si estás en Guadalajara o Zapopan, puedes pedir tus etiquetas en línea o por WhatsApp. Si tu bazar es fuera de la ciudad, enviamos a todo México. Antes de confirmar la fecha, revisa los plazos de producción y envío, porque son tiempos distintos que se suman.",
          "Consulta [cuánto tarda un pedido de stickers](/blog/cuanto-tarda-un-pedido-de-stickers-personalizados). También puedes ver ideas de [stickers para negocios en Guadalajara](/blog/stickers-personalizados-para-negocios-guadalajara) o [escribirnos por contacto](/contacto).",
        ],
      },
    ],
    relatedProductSlugs: ["stickers-logo-personalizado", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["stickers-personalizados-para-negocios-guadalajara", "stickers-para-empaques-de-negocio", "troquelado-vs-semitroquelado-stickers", "impresion-de-etiquetas-rollo-hoja-o-por-pieza", "stickers-vinil-vs-papel-diferencias", "impresion-de-stickers-para-eventos", "etiquetas-personalizadas-velas-jabones-productos-artesanales"],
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
        q: "¿Qué hago si necesito una etiqueta de más de 7 cm?",
        a: "Escríbenos por WhatsApp con la medida y la cantidad y te cotizamos aparte.",
      },
      {
        q: "¿Los stickers de vinil sirven para botellas o laptops?",
        a: "Sí. Nuestros Stickers de Vinil Personalizados aguantan bien en botellas, laptops, patinetas o superficies que se mojan o se exponen al sol.",
      },
      {
        q: "¿Puedo hacer stickers con la foto de mi mascota?",
        a: "Sí. Envíanos una foto de tu perro o gato y la convertimos en un sticker troquelado con su silueta.",
      },
      {
        q: "¿Cómo se paga un pedido de etiquetas?",
        a: "Si pides por WhatsApp, la producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Qué pasa si mis etiquetas tienen un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avísanos dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; ese envío lo paga el cliente.",
      },
    ],
  },
  {
    slug: "cuantos-dulces-lleva-un-dulcero-por-invitado",
    title: "Cuántos dulces lleva un dulcero por invitado",
    description:
      "Cuántos dulces lleva un dulcero: método en 3 pasos para calcular piezas por invitado, repartirlas por variedad y ajustar si hay pastel de boda.",
    category: "Guías",
    publishedAt: "2026-12-07",
    modifiedAt: "2026-12-07",
    intro:
      "Antes de comprar los dulces para tus dulceros conviene saber cuántas piezas necesitas. Aquí tienes un método en 3 pasos para calcular cuántos dulces lleva un dulcero por invitado, cómo repartirlos entre variedades, qué cambia si hay pastel y qué dejar fuera para los más pequeños.",
    sections: [
      {
        heading: "Cuántos dulces lleva un dulcero: la respuesta corta",
        body: [
          "No encontramos una cifra oficial de cuántos dulces lleva un dulcero. Lo que sí puedes hacer es calcularlo: decides cuántas piezas quieres que reciba cada invitado, lo multiplicas por el número de invitados y repartes el total entre las variedades que elijas. Así compras lo justo y todos los dulceros quedan iguales.",
          "Las referencias que citamos más abajo hablan de la mesa de dulces completa, no de un dulcero en particular. Por eso la cantidad que elijas es una guía práctica para tu evento, no una norma. La puedes ajustar según la edad de tus invitados, el tamaño del dulcero y lo que habrá además en la fiesta, como pastel o mesa de dulces.",
        ],
      },
      {
        heading: "Método en 3 pasos para calcular las piezas",
        body: [
          "Paso 1: piezas totales igual a invitados por piezas por persona. Paso 2: divide ese total entre las variedades que vas a comprar. Paso 3: cuenta cuántas piezas de cada variedad compras y comprueba que todas caben en tu dulcero. Es un método propio de Yume, una guía práctica y no una norma.",
          "Para saber qué cabe, llena un dulcero de muestra con las piezas que elegiste antes de comprar todo. La capacidad depende del tamaño del dulcero y de lo grandes que sean los dulces, así que seis caramelos pequeños y seis piezas grandes no ocupan lo mismo.",
          "Ejemplo de cálculo: con 5 variedades y 6 piezas por invitado, 100 invitados necesitan 120 piezas de cada variedad. La tabla muestra el total de piezas para 50, 100 y 150 invitados según cuántas piezas quieras dar a cada uno.",
        ],
        table: {
          headers: ["Invitados", "Con 4 piezas c/u", "Con 6 piezas c/u", "Con 8 piezas c/u"],
          rows: [
            ["50", "200", "300", "400"],
            ["100", "400", "600", "800"],
            ["150", "600", "900", "1200"],
          ],
        },
      },
      {
        heading: "Cómo repartir los dulces entre variedades",
        body: [
          "Reparte el total en partes iguales entre las variedades: divide las piezas totales entre el número de dulces distintos que vas a comprar. Con 300 piezas y 4 variedades son 75 de cada una. Después puedes subir la cantidad de lo que prefieran tus invitados y bajar la de lo demás.",
          "Como referencia, Bodas.net recomienda de 5 a 7 variedades de postres en una mesa dulce y Crehana sugiere 6 o más. Son cifras para mesas completas, así que en un dulcero puedes usar menos variedades si prefieres que se vea ordenado. La tabla te ayuda a ver cuántas piezas comprar de cada una según tu total.",
          "Si la división no es exacta, redondea hacia arriba para que no falte ninguna pieza. Si todavía no tienes definidos los dulces, la guía de [qué dulces poner en un dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda) te ayuda a elegirlos.",
        ],
        table: {
          headers: ["Total de piezas", "4 variedades", "5 variedades", "6 variedades"],
          rows: [
            ["300", "75", "60", "50"],
            ["600", "150", "120", "100"],
            ["900", "225", "180", "150"],
          ],
        },
      },
      {
        heading: "¿Cambia la cantidad si hay pastel?",
        body: [
          "Sí cambia. Bodas.net da como referencia de 3 a 4 raciones de postre por invitado cuando no hay pastel de boda y unas 2 cuando sí lo hay. Es un dato para mesas de postres en España, pero muestra la lógica: si el pastel ya cubre el postre, el dulcero puede llevar menos piezas.",
          "Una ración no es una pieza de dulcero, así que no uses esas cifras como número de piezas. Úsalas para decidir si tu dulcero es el postre principal o un detalle para llevar.",
          "Si además tendrás mesa de dulces, revisa cómo armar la [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) y decide qué dulces van en la mesa y cuáles en el dulcero, para no comprar dos veces la misma cantidad.",
        ],
      },
      {
        heading: "Dulces por dulcero para niños pequeños",
        body: [
          "Para menores de 4 años, deja fuera los caramelos duros, pegajosos o viscosos, la goma de mascar y los malvaviscos. La Academia Americana de Pediatría los incluye entre los alimentos con riesgo de asfixia, y aconseja considerar también el desarrollo y la madurez de cada niño.",
          "Si en tu lista hay niños pequeños, arma dos versiones del relleno: una sin esos dulces y otra para el resto de los invitados. Calcula cada grupo por separado y después suma, así sabes cuánto comprar de cada cosa.",
          "Por ejemplo, 80 invitados con 6 piezas son 480 piezas, y 20 niños con 4 piezas son 80, para un total de 560. Las cantidades solo ilustran el cálculo. En una boda con niños, mira también las ideas de [dulceros para niños invitados](/blog/dulceros-para-ninos-invitados-boda).",
        ],
      },
      {
        heading: "Menos azúcar y un detalle que no se come",
        body: [
          "Puedes poner menos dulces y completar el dulcero con un detalle que no se come. La OMS recomienda limitar los azúcares libres a menos del 10% de la energía diaria durante toda la vida, y señala que bajar a 5% o menos puede dar beneficios adicionales.",
          "Esa recomendación habla de la alimentación diaria y no dice cuántas piezas poner en un dulcero. Sí es un buen motivo para elegir pocos dulces que de verdad gusten en lugar de llenar por llenar.",
          "Como detalle, puedes sumar [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) con el diseño de la fiesta, que se piden por pieza desde 40. Para más opciones de relleno, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Boda, XV años y cumpleaños: cómo decidir las piezas",
        body: [
          "Para boda, XV años o cumpleaños, el método es el mismo; lo que cambia es el papel del dulcero. Si es el único dulce de la fiesta, pon más piezas por invitado. Si acompaña a un pastel o a una mesa de dulces, pon menos. Define ese papel antes de comprar los dulces.",
          "Con invitados adultos, en una boda o en un evento de empresa, el dulcero puede funcionar como un detalle para llevar: pocas piezas, bien elegidas, y un diseño que combine con la celebración. Si es para tu compañía, mira los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales).",
          "Para XV años, mira los [dulceros para XV años elegantes](/blog/dulceros-para-xv-anos-elegantes). Para fiestas infantiles, las [ideas de dulceros para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil).",
        ],
      },
      {
        heading: "Cuántos dulceros pedir",
        body: [
          "Pide un dulcero por cada invitado que vaya a recibirlo y suma 1 o 2 extra por si llega alguien de último momento. Es un criterio práctico nuestro, no un estándar. En Yume el dulcero personalizado se pide desde 10 piezas, así que puedes pedir la cantidad exacta.",
          "Cuenta los extra también al comprar los dulces. Por ejemplo, para 80 invitados con 2 dulceros de reserva son 82 dulceros. Con 5 piezas en cada uno necesitas 410 piezas, que repartidas en 5 variedades son 82 de cada una.",
          "En una boda no siempre se entrega uno por persona, por ejemplo si decides darlo por familia. Para definirlo, revisa [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda). Cuando tengas el número, entra a los [dulceros personalizados](/productos/dulceros-personalizados) y cotiza por WhatsApp.",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados", "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["cuantos-dulceros-pedir-para-una-boda", "que-dulces-poner-en-dulcero-de-boda", "mesa-de-dulces-para-boda", "que-poner-en-un-dulcero"],
    sources: [
      { label: "Bodas.net: todo lo que debéis saber antes de montar una candy bar", url: "https://www.bodas.net/articulos/todo-lo-que-debeis-saber-antes-de-montar-una-candy-bar--c2448" },
      { label: "Crehana: cómo armar una mesa dulce", url: "https://www.crehana.com/blog/estilo-vida/como-armar-mesa-dulce/" },
      { label: "HealthyChildren.org (Academia Americana de Pediatría): prevención de la asfixia", url: "https://www.healthychildren.org/spanish/health-issues/injuries-emergencies/paginas/choking-prevention.aspx" },
      { label: "OMS: alimentación sana", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
    ],
    faq: [
      {
        q: "¿Los dulceros de Yume incluyen los dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces que tú elijas.",
      },
      {
        q: "¿Puedo personalizar el dulcero con nombre o logo?",
        a: "Sí. La personalización incluye el nombre y la temática que elijas, también el logo de tu marca. Antes de producir te enviamos una prueba digital.",
      },
      {
        q: "¿Con cuánto tiempo debo pedir los dulceros para un evento?",
        a: "Pide con al menos 3 a 4 semanas de anticipación, para tener margen de revisar la prueba digital, producir y recibir tu pedido.",
      },
      {
        q: "¿Cómo se paga un pedido por WhatsApp?",
        a: "La producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Envían dulceros fuera de Guadalajara?",
        a: "Sí. Atendemos Guadalajara y Zapopan, y enviamos a todo México.",
      },
    ],
  },
  {
    slug: "variedad-dulces-dulceros-guia-planners",
    title: "Variedad de dulces para dulceros: guía para planners",
    description:
      "Variedad de dulces para dulceros en bodas y eventos: cómo armar la mezcla, preguntar alergias y separar el surtido infantil. Guía para planners.",
    category: "Guías",
    publishedAt: "2026-12-08",
    intro:
      "En Yume el dulcero se entrega armado y vacío, con pedido mínimo de 10 piezas, así que el surtido lo defines tú con tu cliente. Para decidirlo, cruza sabores con las alergias y edades de los invitados.",
    sections: [
      {
        heading: "Cómo armar la variedad de cada evento",
        body: [
          "Arma la mezcla por grupos y decide con tu cliente cuáles entran: enchilados, gomitas, chocolates y tradicionales mexicanos. Entre los tradicionales están la alegría de amaranto, los ates de membrillo, guayaba, tejocote o mango, los dulces de coco y la palanqueta, que lleva cacahuate.",
          "Si es una boda, revisa estas [ideas de dulces para boda](/blog/que-dulces-poner-en-dulcero-de-boda). Para calcular el relleno, consulta [cuántos dulces por dulcero](/blog/cuantos-dulces-lleva-un-dulcero-por-invitado).",
        ],
      },
      {
        heading: "Qué preguntar sobre alergias antes de comprar",
        body: [
          "Pregunta en la confirmación de asistencia si alguien tiene alergia a cacahuate, frutos de cáscara, huevo, leche de vaca, trigo o soya. El CEVECE del Estado de México los incluye entre los alimentos que con más frecuencia se asocian a alergias infantiles.",
          "No es una lista completa, así que deja un espacio para que cada invitado escriba otras alergias.",
        ],
      },
      {
        heading: "Qué cambiar si habrá niños pequeños",
        body: [
          "Separa el surtido infantil del de adultos. HealthyChildren, de la Academia Americana de Pediatría, pide mantener fuera del alcance de menores de 4 años, o según el desarrollo de cada niño, los caramelos duros, pegajosos o viscosos, los malvaviscos, la goma de mascar, los frutos secos, las semillas y las palomitas.",
          "La Asociación Española de Pediatría marca como riesgo alto hasta los 3 a 6 años los caramelos duros, las gomitas, los chicles, las peladillas y las palomitas.",
        ],
        table: {
          headers: ["Dulce", "Qué revisar antes de incluirlo"],
          rows: [
            ["Caramelos duros y chicles", "Riesgo de atragantamiento en niños pequeños"],
            ["Gomitas", "Riesgo alto hasta los 3 a 6 años según la AEP"],
            ["Malvaviscos", "Riesgo de atragantamiento según HealthyChildren"],
            ["Peladillas", "Llevan almendra y tienen riesgo de atragantamiento"],
            ["Palanqueta", "Lleva cacahuate"],
          ],
        },
      },
      {
        heading: "Etiquetas y alérgenos: qué decirle a tu cliente",
        body: [
          "Guarda la etiqueta original de cada dulce y no prometas dulceros libres de alérgenos. En México, los alimentos preenvasados declaran sus alérgenos precedidos de 'Contiene' o 'Puede contener', según el resumen del despacho Garrigues sobre la NOM-051.",
          "Si juntas varios dulces en un mismo dulcero, avisa a tu cliente que puede haber contacto cruzado.",
        ],
      },
      {
        heading: "Cómo pedir los dulceros: prueba, pago y cambios",
        body: [
          "Pide tus [dulceros personalizados](/productos/dulceros-personalizados) con nombre y temática o logo; son tipo lunch box, con asa, y el precio vigente está en su ficha. Antes de producir te enviamos una prueba digital y nada se produce hasta que la apruebas.",
          "En pedidos por WhatsApp, la producción empieza con un anticipo del 50%; la compra en línea cobra el total. Un defecto de fábrica se resuelve con cambio, sin reembolso: avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso, con el envío a tu cargo.",
          "Para ordenar tu cronograma usa el [checklist para planners](/blog/checklist-planners-pedido-detalles-evento), y para hablar de tu evento entra a la [página de contacto](/contacto).",
        ],
      },
    ],
    relatedProductSlugs: ["dulceros-personalizados"],
    relatedBlogSlugs: ["que-dulces-poner-en-dulcero-de-boda", "cuantos-dulces-lleva-un-dulcero-por-invitado", "checklist-planners-pedido-detalles-evento", "prueba-digital-pedido-evento-planners"],
    sources: [
      { label: "HealthyChildren (AAP): prevención de atragantamientos", url: "https://www.healthychildren.org/Spanish/health-issues/injuries-emergencies/Paginas/Choking-Prevention.aspx" },
      { label: "EnFamilia (AEP): verdades y mitos sobre atragantamientos", url: "https://enfamilia.aeped.es/printpdf/noticias/5-verdades-5-mitos-sobre-atragantamientos" },
      { label: "CEVECE Estado de México: tríptico sobre alergias", url: "https://cevece.edomex.gob.mx/sites/cevece.edomex.gob.mx/files/files/docs/tripticos/2019/Semana15.pdf" },
      { label: "Garrigues: etiquetado de alimentos y bebidas en México", url: "https://www.garrigues.com/sites/default/files/noticias/files/mexico_etiquetado_alimentos_bebidas.pdf" },
      { label: "Tus Buenas Noticias: dulces mexicanos", url: "https://www.tusbuenasnoticias.com/noticias/mexico/2023/01/04/17261-conoce-algunos-dulces-100-por_ciento-mexicanos" },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
