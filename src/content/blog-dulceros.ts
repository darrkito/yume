import type { BlogPost } from "@/content/blog";
import { getProduct, tieredPrice } from "@/content/products";
import { EVENT_LEAD, CASABLANCA_BRANCHES, CASABLANCA_PRICE, FREE_SHIPPING_THRESHOLD, NATIONAL_TRANSIT_DAYS, PICKUP_EXTRA_DAYS, PRODUCTION_DAYS } from "@/content/shipping";

// Dulceros (party favor boxes) cluster, one post per real Google Trends query
// group from the 2026-10 research (MX, 12 months): "dulceros" is the head
// term (~10x "cajas sorpresa"); top related: navideños, para niños/niña,
// dulces para dulceros, ideas de dulceros, para cumpleaños/fiesta, día del
// niño, bautizo, halloween, cajas/bolsas/vasos dulceros; rising: día del
// niño, graduación, fiesta infantil. Character names are deliberately left
// out of titles and copy (trademarks): themes are described generically.
// Facts only from content/products.ts and content/shipping.ts: $75 c/u,
// mínimo 10, 15.7 × 11.7 × 9.9 cm, cartulina opalina, nombre + temática,
// llegan armados, prueba digital, 3-5 días de producción.
const PUBLISHED = "2026-10-06";
const DULCERO = "dulceros-personalizados";
// Local price helper (blog.ts imports this file, so it can't import priceOf back).
const dulceroTotal = (qty: number) => tieredPrice(getProduct(DULCERO)!.tiers!, qty).toLocaleString("en-US");
const dulceroUnit = tieredPrice(getProduct(DULCERO)!.tiers!, 10) / 10;

export const dulceroPosts: BlogPost[] = [
  {
    slug: "dulceros-personalizados-guadalajara",
    title: "Dulceros personalizados en Guadalajara: precio y medidas",
    description: `Dulceros personalizados en Guadalajara: primeras 100 piezas a $${dulceroUnit} c/u, mínimo 10, con nombre y temática. Envíos a todo México y presupuesto por invitado.`,
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-12-03",
    intro:
      "Un dulcero personalizado es la cajita que se lleva cada invitado al terminar la fiesta: con el nombre del festejado y la temática del evento, deja de ser una bolsa genérica y se vuelve parte de la decoración. En Yume los hacemos tipo lunch box, con asa, desde Guadalajara y con envío a todo México. Esta guía reúne lo que necesitas saber antes de pedirlos para un cumpleaños, un baby shower, una boda o un evento de tu empresa: precio del dulcero, presupuesto por invitado con el relleno, medidas, material, tiempos y cómo funciona el diseño.",
    sections: [
      {
        heading: "Cuánto cuestan los dulceros personalizados en Guadalajara",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas. Puedes pedir la cantidad exacta de invitados, sin paquetes cerrados. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Desde $${FREE_SHIPPING_THRESHOLD} el envío nacional es gratis.`,
          `Por ejemplo, 10 dulceros son $${dulceroTotal(10)}, 12 son $${dulceroTotal(12)}, 20 son $${dulceroTotal(20)} y 30 son $${dulceroTotal(30)}. Si estás en la zona metropolitana de Guadalajara, puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
          `Es un precio por pieza de trabajo a medida: cada dulcero lleva el nombre y la temática de tu evento. Puedes ver el producto en la página de [dulceros personalizados](/productos/${DULCERO}).`,
        ],
      },
      {
        heading: "Qué suma el presupuesto por invitado de tus dulceros",
        body: [
          `El presupuesto por invitado de tus dulceros suma tres partes: el dulcero, el relleno y el envío. Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con nombre y temática incluidos. El relleno lo eliges tú, así que su costo cambia según la marca y lo que prefieras.`,
          "El dulcero llega armado y vacío, por eso el relleno es un gasto aparte. Esta tabla separa quién define cada parte de la cuenta:",
        ],
        table: {
          headers: ["Parte del presupuesto", "Quién la define", "Cómo se cobra"],
          rows: [
            ["Dulcero personalizado", "Yume", `Primeras 100 piezas: $${dulceroUnit} c/u, con nombre y temática`],
            ["Relleno", "Tú", "Depende de los dulces que elijas"],
            ["Envío nacional", "Yume", `Gratis desde $${FREE_SHIPPING_THRESHOLD} de compra`],
          ],
        },
      },
      {
        heading: "Presupuesto por invitado: ejemplos para 50 y 100 personas",
        body: [
          `La fórmula es simple: dulcero personalizado más relleno es igual al costo por invitado. Con el dulcero a $${dulceroUnit} en las primeras 100 piezas, solo falta decidir cuánto gastarás en el relleno de cada uno. Multiplica por tus invitados y revisa si tu pedido alcanza el envío gratis.`,
          `Como referencia, solo los dulceros cuestan $${dulceroTotal(50)} para 50 invitados y $${dulceroTotal(100)} para 100, sin envío.`,
        ],
        table: {
          headers: ["Invitados", "Costo de los dulceros, sin relleno ni envío"],
          rows: [
            ["50", `$${dulceroTotal(50)}`],
            ["100", `$${dulceroTotal(100)}`],
          ],
        },
      },
      {
        heading: "Dulcero personalizado o mesa de dulces: dos presupuestos distintos",
        body: [
          "Una mesa de dulces y un dulcero personalizado son opciones distintas. Cronoshare da un rango nacional de $30 a $80 MXN por persona para una mesa de dulces completa, con cifras indicativas de enero de 2026 que pueden no reflejar el mercado actual. No es el precio de un dulcero.",
          "Si estás decidiendo para una boda, revisa la guía de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) y el [presupuesto de recuerdos por invitado](/blog/presupuesto-recuerdos-de-boda-por-invitado).",
        ],
      },
      {
        heading: "Qué mueve el costo del relleno de cada dulcero",
        body: [
          "Según Cronoshare, el costo de una mesa de dulces cambia con el número de invitados, el tipo de dulces, la decoración y si está personalizada con el tema del evento. En un dulcero, el relleno lo eliges tú, así que el tipo de dulce y cuántas piezas lleva cada caja definen tu total.",
          "No damos un precio por pieza de dulce porque varía según el proveedor y la marca. Para decidir qué llevará, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y [qué dulces le puedo poner a un dulcero](/blog/que-dulces-le-puedo-poner-a-un-dulcero).",
        ],
      },
      {
        heading: "Medidas y material del dulcero tipo lunch box",
        body: [
          "El dulcero mide 15.7 × 11.7 × 9.9 cm (6.2 × 4.6 × 3.9 pulgadas), es tipo lunch box y tiene asa. Está hecho de cartulina opalina y te llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas, sin doblar ni pegar nada.",
        ],
        table: {
          headers: ["Dato", "Detalle"],
          rows: [
            ["Medidas", "15.7 × 11.7 × 9.9 cm"],
            ["Estilo", "Tipo lunch box, con asa"],
            ["Material", "Cartulina opalina"],
            ["Cómo llega", "Armado y vacío"],
          ],
        },
      },
      {
        heading: "Qué incluye la personalización del dulcero",
        body: [
          "Cada dulcero lleva el nombre que nos indiques, ya sea el del festejado, los novios, el bebé o tu empresa, y la temática que elijas. Antes de producir te enviamos una prueba digital del diseño, y nada se produce hasta que la apruebas.",
          "La temática puede ser el personaje favorito del niño, una paleta de colores, un deporte, un estilo navideño o el logo de tu marca para un evento corporativo.",
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cuánto suma cada pedido",
        body: [
          "Puedes pedir desde 10 piezas y la cantidad exacta que necesites, sin paquetes cerrados, así que puedes igualar el número de invitados. Para una boda, la guía de [cuántos dulceros pedir](/blog/cuantos-dulceros-pedir-para-una-boda) te ayuda a calcular la cantidad. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp.",
          "Esta tabla muestra el total de algunos pedidos dentro de las primeras 100 piezas, sin envío:",
        ],
        table: {
          headers: ["Piezas", "Total en MXN"],
          rows: [
            ["25", `$${dulceroTotal(25)}`],
            ["50", `$${dulceroTotal(50)}`],
            ["75", `$${dulceroTotal(75)}`],
            ["100", `$${dulceroTotal(100)}`],
          ],
        },
      },
      {
        heading: "Dulceros para boda, XV años, bautizo y primera comunión",
        body: [
          "Los dulceros se personalizan con el nombre y la temática de cada ocasión, así que sirven para bodas, XV años, bautizos y primeras comuniones. Cuéntanos la fecha, la cantidad y los colores por WhatsApp y te cotizamos; antes de producir recibes una prueba digital y nada se produce hasta que la apruebas.",
          "Si buscas ideas por ocasión, revisa los dulceros para [bautizo y primera comunión](/blog/dulceros-para-bautizo-y-primera-comunion), los dulceros de [XV años elegantes](/blog/dulceros-para-xv-anos-elegantes) y la [mesa de dulces](/blog/mesa-de-dulces-para-boda) para una boda.",
        ],
      },
      {
        heading: "Dulceros personalizados para cumpleaños, baby shower y graduación",
        body: [
          "Para un cumpleaños, un baby shower o una graduación, el dulcero lleva el nombre que nos indiques y la temática que elijas. Es tipo lunch box, con asa, se pide desde 10 piezas y llega vacío, así que el relleno y el estilo de cada festejo quedan a tu gusto.",
          "Encuentra inspiración en las [ideas para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil), los [recuerdos para baby shower](/blog/recuerdos-baby-shower-personalizados), los [dulceros para graduación](/blog/dulceros-para-graduacion) y los [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower).",
        ],
      },
      {
        heading: "Dulceros para eventos de empresa y planners",
        body: [
          "Los dulceros llevan el logo y los colores de tu marca, así que sirven para posadas, aniversarios y eventos con clientes. Si organizas eventos para otras personas, el trato es directo por WhatsApp, con prueba digital antes de producir, y cotizas la fecha, la cantidad y los colores.",
          "Para equipos y compañías, revisa los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales). Si trabajas como planner, consulta la [guía para wedding planners](/blog/guia-wedding-planners-detalles-personalizados-guadalajara) y el artículo sobre la [prueba digital del pedido](/blog/prueba-digital-pedido-evento-planners).",
        ],
      },
      {
        heading: "Tiempos de entrega: cuándo pedir tu dulcero",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital. Si los recibes por paquetería, suma ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles de envío nacional; si los recoges en una sucursal Casa Blanca de Guadalajara, suma ${PICKUP_EXTRA_DAYS} día hábil.`,
          `${EVENT_LEAD.es}`,
          "Si tu fiesta es en noviembre, mira los [dulceros para Día de Muertos](/blog/dulceros-dia-de-muertos-noviembre); si es en diciembre, los [dulceros navideños personalizados](/blog/dulceros-navidenos-personalizados).",
        ],
      },
      {
        heading: "Cómo pedir tus dulceros personalizados",
        body: [
          "Puedes pedirlos en la tienda en línea: eliges la cantidad desde 10 piezas y pagas con tarjeta u OXXO. Si prefieres platicar la temática antes de pagar, cotiza por WhatsApp. Te mandamos la prueba digital, haces tus ajustes y solo entonces entra a producción.",
          `Pídelos directamente en la página de [dulceros tipo lunch box](/productos/${DULCERO}).`,
        ],
      },
    ],
    relatedProductSlugs: [DULCERO],
    relatedBlogSlugs: ["ideas-de-dulceros-para-fiesta-infantil", "que-poner-en-un-dulcero", "que-dulces-le-puedo-poner-a-un-dulcero", "presupuesto-recuerdos-de-boda-por-invitado", "dulceros-para-eventos-empresariales", "dulceros-dia-de-muertos-noviembre", "dulceros-navidenos-personalizados", "cuantos-dulceros-pedir-para-una-boda", "dulceros-para-bautizo-y-primera-comunion", "dulceros-para-xv-anos-elegantes", "mesa-de-dulces-para-boda", "dulceros-para-graduacion", "recuerdos-baby-shower-personalizados"],
    faq: [
      {
        q: "¿Cuánto cuestan los dulces para llenar un dulcero?",
        a: "El dulcero llega vacío y el relleno lo eliges tú, así que su costo depende de los dulces que compres. Súmalo al precio del dulcero para obtener el costo por invitado.",
      },
      {
        q: "¿Cómo calculo el presupuesto por invitado?",
        a: `Suma el precio del dulcero y el de tu relleno, y multiplica por tus invitados. Con el dulcero a $${dulceroUnit} en las primeras 100 piezas, 50 dulceros son $${dulceroTotal(50)} antes del relleno y 100 son $${dulceroTotal(100)}. Para más de 100 piezas, cotiza por WhatsApp.`,
      },
      {
        q: "¿Cuánto cuesta un dulcero personalizado?",
        a: `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Desde $${FREE_SHIPPING_THRESHOLD} el envío nacional es gratis.`,
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "El pedido mínimo es de 10 piezas, y puedes pedir la cantidad exacta que necesitas, sin paquetes cerrados.",
      },
      {
        q: "¿Qué medidas tiene el dulcero?",
        a: "Mide 15.7 × 11.7 × 9.9 cm (6.2 × 4.6 × 3.9 pulgadas), es tipo lunch box, con asa, y está hecho de cartulina opalina.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Qué incluye la personalización?",
        a: "El nombre (del festejado, los novios, el bebé o tu empresa) y la temática que elijas, incluido el logo de tu marca. Te mandamos una prueba digital antes de producir y nada se produce hasta que la apruebas.",
      },
      {
        q: "¿Puedo pedir dulceros para una boda?",
        a: "Sí. Cuéntanos la fecha, la cantidad y los colores por WhatsApp y te cotizamos. Cada dulcero lleva el nombre de los novios y la temática que elijas.",
      },
      {
        q: "¿Cómo se cotiza un pedido de más de 100 piezas?",
        a: "Arriba de 100 piezas es precio mayoreo. Escríbenos por WhatsApp con la cantidad y la fecha de tu evento y te cotizamos.",
      },
      {
        q: "¿Cuánto tardan en llegar?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días hábiles de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Puedo recogerlos en Guadalajara?",
        a: `Sí. En la zona metropolitana de Guadalajara puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
      },
      {
        q: "¿Envían fuera de Guadalajara?",
        a: "Sí, enviamos a todo México por paquetería.",
      },
      {
        q: "¿Cómo se paga un pedido hecho por WhatsApp?",
        a: "En los pedidos por WhatsApp, la producción empieza con un anticipo del 50%. La compra en línea cobra el total.",
      },
      {
        q: "¿Qué pasa si mi dulcero tiene un defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avísanos dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso; el envío lo pagas tú.",
      },
    ],
    sources: [
      { label: "Cronoshare: cuánto cuesta una mesa de dulces", url: "https://www.cronoshare.com.mx/cuanto-cuesta/mesa-dulces" },
    ],
  },
  {
    slug: "ideas-de-dulceros-para-fiesta-infantil",
    title: "Ideas de dulceros para fiesta infantil y cumpleaños de niña",
    metaTitle: "Ideas de dulceros para fiesta infantil: temas y colores",
    description:
      "Ideas de dulceros para fiesta infantil: temas y colores para niña y niño, qué poner dentro, cantidades y cómo pedirlos con prueba digital.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-11-30",
    intro:
      "Un dulcero que combina con la temática y lleva el nombre de quien cumple años hace que el recuerdo de la fiesta se vea pensado. Aquí tienes ideas de dulceros para fiesta infantil y cumpleaños de niña: temas, paletas de color, qué se personaliza, cantidades con su precio, relleno y tiempos de entrega.",
    sections: [
      {
        heading: "Ideas de dulceros para fiesta infantil: cómo elegir el tema",
        body: [
          "Para elegir entre las ideas de dulceros para fiesta infantil, parte del tema que ya tienen el pastel, la invitación y la decoración. Si todavía no hay uno definido, empieza con un color principal, el nombre y la edad al frente. Así el dulcero se ve parte de la celebración.",
          "Una guía casera de Guiainfantil sugiere usar los colores y las figuras del tema favorito del niño y dejar que participe en el diseño. Es una referencia de otro sitio, pero la idea sirve para que quien cumple años se reconozca en su dulcero.",
        ],
      },
      {
        heading: "Ideas de dulceros para niña por tema",
        body: [
          "Para un cumpleaños de niña puedes partir de ocho ideas de diseño: princesa, unicornio, mariposas, bailarina, sirena, tea party, jardín y boho. Cada una se traduce en una paleta, un detalle del tema y el nombre en grande. Son puntos de partida de estilo, no productos con licencia.",
          "Para los primeros años, mariposas, jardín o un unicornio en colores tranquilos se ven dulces y no recargan el diseño. Para primaria, bailarina, sirena o tea party dejan espacio para un nombre grande y más detalle.",
        ],
      },
      {
        heading: "Paletas de color para dulceros de niña",
        body: [
          "Una paleta de dos o tres colores hace que el dulcero se vea planeado. Cuatro combinaciones para niña son rosa pastel con dorado, lila con blanco, salvia con durazno y rojo con crema. Son sugerencias de estilo de Yume y se pueden adaptar a los colores de tu invitación.",
          "Rosa pastel con dorado se siente delicado y festivo. Lila con blanco se ve fresco y limpio. Salvia con durazno es suave y natural, y rojo con crema es más clásico y llamativo.",
        ],
        table: {
          headers: ["Paleta", "Va bien con"],
          rows: [
            ["Rosa pastel con dorado", "Princesa o tea party"],
            ["Lila con blanco", "Unicornio, mariposas o sirena"],
            ["Salvia con durazno", "Jardín o boho"],
            ["Rojo con crema", "Bailarina"],
          ],
        },
      },
      {
        heading: "Qué se personaliza en un dulcero de cumpleaños",
        body: [
          "La personalización de nuestro dulcero incluye el nombre y la temática que elijas. En un cumpleaños, una opción es poner el nombre de quien celebra con su edad, por ejemplo Sofía 7 años, y repetir los colores de la fiesta en un dulcero tipo lunch box, con asa.",
          `Si la fiesta es de un grupo, como un salón, el nombre puede ser el del grupo o el de la escuela. Para ver el producto y elegir la cantidad, entra a la página de [dulceros personalizados](/productos/${DULCERO}). Si quieres sumar algo más al nombre y la temática, coméntalo al cotizar y te decimos qué se puede incluir.`,
        ],
      },
      {
        heading: "Dulceros para niña y para niño: qué cambia y qué no",
        body: [
          "Casi nada cambia entre un dulcero para niña y uno para niño: es el mismo producto, y la diferencia está en la temática, los colores y el nombre. Elige el diseño por el gusto de quien festeja, no por una regla de color. En fiestas mixtas ayuda una paleta neutra.",
          "Para una fiesta con niñas y niños, lo más práctico es un solo diseño con la temática central y el nombre del festejado. Si prefieres dos estilos distintos, coméntalo al cotizar y lo revisamos contigo. Si además preparas una celebración escolar, revisa las ideas de [dulceros para Día del Niño](/blog/dulceros-para-dia-del-nino).",
        ],
      },
      {
        heading: "Cuántos dulceros pedir para una fiesta infantil",
        body: [
          `Para saber cuántos dulceros pedir, cuenta a los niños invitados a la fiesta infantil. El pedido mínimo es de 10 piezas. Primeras 100 piezas: $${dulceroUnit} MXN por dulcero. En la tabla tienes el total de varias cantidades, y arriba de 100 piezas es precio mayoreo.`,
          "Si también vas a dar dulceros a los adultos, considera un diseño un poco más sobrio con el mismo nombre, o la misma temática: se pueden pedir juntos en una sola orden.",
          "Para cotizar más de 100 piezas, escríbenos por WhatsApp. Si vas a combinar varios recuerdos, consulta [cuántos souvenirs pedir por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
        table: {
          headers: ["Dulceros", "Total (primeras 100 piezas)"],
          rows: [
            ["10", `$${dulceroTotal(10)} MXN`],
            ["15", `$${dulceroTotal(15)} MXN`],
            ["25", `$${dulceroTotal(25)} MXN`],
            ["50", `$${dulceroTotal(50)} MXN`],
            ["100", `$${dulceroTotal(100)} MXN`],
          ],
        },
      },
      {
        heading: "Qué poner dentro de los dulceros de fiesta infantil",
        body: [
          "El dulcero llega armado y vacío, sin dulces, así que tú decides el relleno según tus invitados. Entre las opciones están los dulces de siempre, las galletas, las gomitas y un detalle pequeño, como stickers con el mismo diseño de la fiesta. Así el interior combina con el exterior.",
          "Los [stickers de vinil personalizados](/productos/stickers-vinil-impermeable) son de vinil premium resistente al agua, al sol y a rayones. Puedes elegir corte troquelado o semitroquelado y acabado mate, brillante u holográfico, este último con costo extra por pieza.",
          "Para ampliar la lista, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y [qué dulces puede llevar](/blog/que-dulces-le-puedo-poner-a-un-dulcero). Si dudas entre formatos, esta comparativa de [cajas, bolsas o vasos dulceros](/blog/cajas-bolsas-o-vasos-dulceros-cual-elegir) te ayuda a decidir.",
        ],
      },
      {
        heading: "Cómo pedir tus dulceros de cumpleaños paso a paso",
        body: [
          "Para pedir tus dulceros de cumpleaños, define cantidad, temática y nombre, y escríbenos por WhatsApp con una foto de la invitación o la decoración. Te enviamos una prueba digital y nada se produce hasta que la apruebas. Después, tu pedido pasa a producción.",
          "Ten claros cuatro datos desde el inicio: la fecha de la fiesta, el número de piezas, el nombre que va en cada dulcero y si lo recibirás por envío o lo recogerás en Guadalajara.",
        ],
      },
      {
        heading: "Si organizas la fiesta como planner: cómo pedir dulceros",
        body: [
          "Si eres planner u organizas fiestas infantiles para clientes, puedes pedir los dulceros con el nombre del festejado y la temática de cada evento. El trato es directo por WhatsApp, así que ahí mismo revisamos contigo cantidades, fecha de la fiesta y cualquier detalle que tu cliente quiera sumar.",
          "Conoce [cómo trabajar con planners](/blog/guia-planners-proveedor-detalles-personalizados) y, si tu cliente está en la zona, revisa la guía de [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cuándo pedir los dulceros para que lleguen a tiempo",
        body: [
          `La producción de los dulceros toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, y a eso se suman de ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional. Cuenta desde la fecha de la fiesta hacia atrás y haz tu pedido con holgura para aprobar el diseño sin prisas. ${EVENT_LEAD.es}`,
          "Si tienes otra duda sobre tu pedido, consulta las [preguntas frecuentes](/preguntas-frecuentes).",
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "cajas-bolsas-o-vasos-dulceros-cual-elegir", "dulceros-para-dia-del-nino"],
    faq: [
      {
        q: "¿Puedo pedir la cantidad exacta de dulceros?",
        a: "Sí. Además de las cantidades de la lista, en la página del producto o en el carrito puedes escribir el número entero que necesites a partir del mínimo.",
      },
      {
        q: "¿Puedo poner el nombre de cada invitado?",
        a: "Coméntalo al cotizar y revisamos contigo si conviene personalizar cada dulcero con un nombre distinto.",
      },
      {
        q: "¿Puedo pedir un dulcero con un personaje de moda?",
        a: "Cuéntanos por WhatsApp qué personaje tienes en mente y lo revisamos contigo antes de preparar la prueba digital.",
      },
      {
        q: "¿El envío de los dulceros puede salir gratis?",
        a: `Sí. Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis.`,
      },
      {
        q: "¿Puedo recoger mi pedido en Guadalajara?",
        a: `Sí. En la zona metropolitana de Guadalajara puedes recoger en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca por $${CASABLANCA_PRICE}. En ese caso, en lugar del envío nacional se suma ${PICKUP_EXTRA_DAYS} día hábil.`,
      },
      {
        q: "¿Conviene un dulcero de vidrio para una fiesta infantil?",
        a: "Mejor evitarlo. Guiainfantil, en su guía de dulceros caseros, recomienda las peceras de cristal para adultos por el riesgo de rotura.",
      },
      {
        q: "¿Qué datos puede llevar una etiqueta o tarjeta del dulcero?",
        a: "Como referencia, Guiainfantil recomienda incluir nombre, fecha y datos del evento en una tarjeta o etiqueta.",
      },
      {
        q: "¿Los stickers para acompañar el dulcero tienen pedido mínimo?",
        a: "Sí. Los stickers de vinil personalizados se piden desde 40 piezas y su precio depende del tamaño.",
      },
    ],
    sources: [
      {
        label: "Guiainfantil: cómo decorar de forma original tu dulcero, 6 ideas para hacer en casa",
        url: "https://www.guiainfantil.com/ocio/manualidades/como-decorar-de-forma-original-tu-dulcero-6-ideas-para-hacer-en-casa/",
      },
    ],
  },
  {
    slug: "dulceros-navidenos-personalizados",
    title: "Dulceros para posada: casa, escuela y empresa",
    metaTitle: "Dulceros para posada: casa, escuela y empresa",
    description:
      "Dulceros para posada personalizados para casa, escuela y empresa: cuál elegir, qué poner dentro, cuántos pedir, factura y cuándo ordenarlos.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-11-30",
    intro:
      "Las posadas se celebran del 16 al 24 de diciembre, y un dulcero para posada con el nombre de quien lo recibe convierte el clásico aguinaldo de dulces en un recuerdo. Esta guía separa tres casos: la posada en casa, en la escuela y en la empresa, con diseño, cantidades, factura y, sobre todo, con cuánto tiempo pedirlos.",
    sections: [
      {
        heading: "Dulceros para posada: qué cambia entre casa, escuela y empresa",
        body: [
          "Un dulcero para posada funciona igual en casa, escuela o empresa: llega armado y vacío, con nombre y temática. Lo que cambia es quién lo recibe. En casa es un detalle para cada invitado, en la escuela es uno por alumno con diseño de grupo, y en la empresa es una pieza para un evento con diseño aprobado antes.",
          `Todos parten de nuestro [dulcero personalizado](/productos/${DULCERO}). Esta tabla resume cómo se arma cada caso.`,
        ],
        table: {
          headers: ["Posada", "Qué lleva el diseño", "Cuántos pedir"],
          rows: [
            ["Casa", "Apellido de la familia o nombre de cada niño", "El número de invitados"],
            ["Escuela", "Nombre del grupo o de la escuela", "Un dulcero por alumno"],
            ["Empresa", "Colores de tu marca, logo y un detalle navideño", "Según el evento; arriba de 100 piezas se cotiza por WhatsApp"],
          ],
        },
      },
      {
        heading: "Qué dulcero navideño personalizado elegir",
        body: [
          "Un dulcero navideño personalizado funciona mejor con el nombre de quien lo recibe y una temática sencilla de la temporada, como rojo y verde con dorado, pinos o nieve. Sirve para posadas, el salón de clases o un intercambio, y llega armado y vacío para que tú elijas qué lleva dentro.",
          "Los clásicos funcionan: rojo y verde con detalles dorados, nieve y pinos, estilo nórdico en blanco y rojo, o una temática infantil con Santa, renos y muñecos de nieve. Para la escuela va el nombre del grupo o del salón; para una posada familiar, el apellido de la familia o el nombre de cada niño.",
        ],
      },
      {
        heading: "Dulceros para posada en casa y aguinaldos",
        body: [
          "En una posada, el dulcero tipo lunch box con asa reemplaza la bolsa de aguinaldo tradicional: cabe una buena porción de dulces, cacahuates, colación o mandarinas pequeñas y los niños lo cargan fácil mientras rompen la piñata. Llega armado, así que el día de la posada solo lo llenas.",
          "Mide 15.7 × 11.7 × 9.9 cm. Muchas oficinas, escuelas y familias han optado por simplificar sus posadas y reducir el gasto, y un detalle compacto con nombre encaja bien con esa idea.",
        ],
      },
      {
        heading: "Qué poner dentro de un dulcero navideño",
        body: [
          "El dulcero llega vacío, así que tú decides el relleno. Para una posada funcionan los dulces, los cacahuates, la colación y las mandarinas pequeñas, y puedes sumar un detalle como stickers del mismo diseño. Para más ideas por edad, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Dulceros para la posada del salón de clases",
        body: [
          "Para un salón, lo más sencillo es un solo diseño para todo el grupo, con el nombre del salón o de la escuela y una temática navideña. Pides un dulcero por alumno, y como el mínimo es de 10 piezas, el número se ajusta a la medida de tu grupo.",
          "Antes de comprar el relleno, pregunta a la escuela o a la asociación de padres si hay reglas sobre dulces o alergias en el grupo.",
        ],
      },
      {
        heading: "Dulceros navideños para un intercambio",
        body: [
          "Para un intercambio, el dulcero personalizado es un detalle compacto con el nombre de quien lo recibe. Antes de pedir, el grupo debe acordar cuántos participantes hay y qué monto se maneja; como el mínimo es de 10 piezas, funciona mejor en intercambios de oficina, familia o salón con varias personas.",
        ],
      },
      {
        heading: "Dulceros para posada de empresa: diseño, trato y tiempos",
        body: [
          "Para la posada de una empresa, el dulcero se pide para un evento concreto: llevas los colores de tu marca, tu logo y un detalle navideño, y el diseño se aprueba con prueba digital antes de producir. El trato es directo por WhatsApp, así que las fechas y cantidades se acuerdan por ahí.",
          "La personalización puede incluir el nombre de tu empresa, el de cada invitado o una temática de fin de año. Si organizas un evento con clientes o equipo, revisa la guía de [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales). Para la fiesta de fin de año, mira los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados). Si eres planner y coordinas varias posadas, consulta la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados). Para empaques o bolsas del mismo evento, mira las [etiquetas navideñas personalizadas](/blog/etiquetas-navidenas-personalizadas).",
        ],
      },
      {
        heading: "Por qué las empresas adelantan su posada: el aguinaldo",
        body: [
          "Muchas empresas hacen su posada en las semanas en que se paga el aguinaldo, que por ley debe pagarse antes del 20 de diciembre. Por eso conviene cerrar el pedido de dulceros de empresa con bastante anticipación a esas fechas y a la posada.",
          "Es solo una referencia de calendario, no una regla sobre cómo o cuándo hacer una posada.",
        ],
      },
      {
        heading: "Factura y gasto de la posada de empresa",
        body: [
          "Si el dulcero es para una posada de empresa, avisa desde el inicio que necesitas factura y confirma con tu contador si el gasto aplica. Según portales contables, la deducción de posadas y regalos a empleados depende de cada caso y del contrato de trabajo, así que no hay una respuesta única.",
          "Escríbenos por WhatsApp antes de pagar para confirmar la facturación de tu pedido. Los CFDI originales deben conservarse cinco años, según el artículo 30 del Código Fiscal de la Federación.",
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cuánto cuestan",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas, así que pides el número exacto de invitados o alumnos. 10 dulceros son $${dulceroTotal(10)}, 20 son $${dulceroTotal(20)} y 30 son $${dulceroTotal(30)}. Arriba de 100 piezas es precio mayoreo: escríbenos por WhatsApp y te cotizamos.`,
          `Un salón de 30 alumnos pide 30 dulceros; una posada de 20 invitados, 20. Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Si estás en la zona metropolitana de Guadalajara, puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
        ],
      },
      {
        heading: "Cuándo pedir dulceros navideños para que lleguen a tiempo",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional (o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara). Como las posadas son del 16 al 24 de diciembre, lo más seguro es pedir en noviembre. ${EVENT_LEAD.es}`,
          "Si ya tienes la fecha de tu posada o de tu festival, cuenta hacia atrás desde ese día con los plazos de arriba.",
        ],
      },
      {
        heading: "Cómo pedir tu dulcero personalizado",
        body: [
          "Para pedir, mándanos por WhatsApp cuántos dulceros necesitas, el nombre que llevará cada uno, la temática o los colores que quieres y, si aplica, tu logo. Te enviamos una prueba digital antes de producir, y nada se produce hasta que la apruebas.",
          `Puedes ver el [dulcero personalizado](/productos/${DULCERO}) y sumar [stickers de vinil](/productos/stickers-vinil-impermeable) del mismo diseño como detalle dentro. Si estás en Zapopan o Guadalajara, revisa los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).`,
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["etiquetas-navidenas-personalizadas", "dulceros-para-eventos-empresariales", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "buen-fin-2026-stickers-y-dulceros-personalizados", "detalles-posada-empresa-personalizados", "guia-planners-proveedor-detalles-personalizados"],
    sources: [
      {
        label: "Cuándo empiezan las posadas 2025 en México y cuánto cuesta hacer una posada (InformaBTL)",
        url: "https://www.informabtl.com/cuando-empiezan-las-posadas-2025-en-mexico-cuanto-cuesta-hacer-una-posada/",
      },
      {
        label: "Aguinaldo 2026 en México: cómo calcularlo y fecha límite de pago (Líder Empresarial)",
        url: "https://www.liderempresarial.com/aguinaldo-2026-en-mexico-como-calcularlo-y-cual-es-la-fecha-limite-de-pago-aqui-lo-que-debes-saber/amp/",
      },
      {
        label: "Gastos de posadas navideñas y fiesta de empleados: deducibilidad de ISR (El Conta)",
        url: "https://elconta.mx/gastos-posadas-navidenas-fiesta-empleados-deducible-isr/",
      },
      {
        label: "Deducciones autorizadas para empresas en México (Alegra)",
        url: "https://blog.alegra.com/mexico/deducciones-autorizadas-para-empresas/",
      },
    ],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Cuánto cuesta un dulcero para posada?",
        a: `Primeras 100 piezas: $${dulceroUnit} MXN por pieza, con pedido mínimo de 10. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Desde $${FREE_SHIPPING_THRESHOLD} el envío nacional es gratis.`,
      },
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "El pedido mínimo es de 10 piezas, así que puedes pedir el número exacto de invitados, alumnos o participantes del intercambio.",
      },
      {
        q: "¿Qué incluye la personalización?",
        a: "El nombre (del festejado, del grupo o de tu empresa) y la temática que elijas, incluido el logo de tu marca. Te mandamos una prueba digital antes de producir.",
      },
      {
        q: "¿Puedo pedir un diseño para todo el salón de clases?",
        a: "Sí. Lo más sencillo es un solo diseño para todo el grupo, con el nombre del salón o de la escuela y una temática navideña.",
      },
      {
        q: "¿Puedo pedir dulceros para la posada de mi empresa?",
        a: "Sí. Puedes llevar los colores de tu marca y tu logo, y el diseño se aprueba con prueba digital antes de producir. Las fechas y cantidades se acuerdan por WhatsApp.",
      },
      {
        q: "¿Pueden dar factura por los dulceros de la empresa?",
        a: "Escríbenos por WhatsApp antes de pagar para confirmar la facturación de tu pedido. Si el gasto es deducible depende de cada empresa, así que consúltalo con tu contador.",
      },
      {
        q: "¿Cuánto mide el dulcero?",
        a: "Es tipo lunch box, con asa, y mide 15.7 × 11.7 × 9.9 cm. Te llega armado.",
      },
      {
        q: "¿Cuánto tardan en llegar?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Cuándo son las posadas?",
        a: "Las posadas se celebran del 16 al 24 de diciembre, por eso conviene hacer el pedido en noviembre.",
      },
    ],
  },
  {
    slug: "dulceros-para-dia-del-nino",
    title: "Dulceros para Día del Niño: ideas para salón y familia",
    metaTitle: "Dulceros para Día del Niño: ideas y cómo pedirlos",
    description:
      "Dulceros para Día del Niño (30 de abril): diseños para el salón, reglas escolares, qué poner dentro, cuántos pedir y cuándo encargarlos.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-12-03",
    intro:
      "El 30 de abril es el Día del Niño en México, y maestras, mamás del comité y familias buscan darle algo especial a cada niño. Un dulcero con el nombre de cada niño o del grupo se siente mucho más especial que una bolsa genérica. Aquí tienes cómo elegir el diseño, qué revisar con la escuela, qué poner dentro, cuántos pedir y cuándo hacerlo.",
    sections: [
      {
        heading: "Dulceros para Día del Niño: qué diseño funciona en el salón",
        body: [
          "Para el salón funciona un solo diseño para todo el grupo, con el nombre de la escuela o del grupo y un mensaje como Feliz Día del Niño. Una temática neutra, como colores brillantes, juegos o animales, sirve igual para niños y niñas. Llega armado y vacío, para que tú elijas qué lleva dentro.",
          `Nuestro [dulcero personalizado](/productos/${DULCERO}) es tipo lunch box, con asa, y la personalización incluye nombre y temática.`,
          "Para una fiesta familiar, el mismo diseño con el nombre del festejado se siente más personal; mira más [ideas para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil).",
        ],
      },
      {
        heading: "El Día del Niño y las reglas de la escuela",
        body: [
          "Según una nota de 2025, los lineamientos de la SEP prohíben vender dentro de los planteles alimentos y bebidas con sellos de advertencia. La regla habla de venta, y las fuentes consultadas no mencionan regalos ni dulceros enviados por las familias. Por eso conviene preguntar a la escuela qué permite antes de comprar los dulces.",
          "La SEP reiteró esa restricción en un comunicado del 9 de abril de 2025, dentro de la estrategia Vida saludable, vive feliz, que según el texto abarca más de 262 mil escuelas públicas y privadas. El 24 de mayo de 2025, la presidenta Sheinbaum reconoció que niñas y niños piden que regresen los dulces a las escuelas, y aun así se mantuvo la restricción por los índices de obesidad infantil.",
          "Si la escuela prefiere menos dulces, el dulcero puede llevar otras cosas, como un juguete pequeño, artículos de papelería o [stickers personalizados](/productos/stickers-vinil-impermeable) del mismo diseño.",
        ],
      },
      {
        heading: "Qué poner dentro según la edad",
        body: [
          "Los dulces duros, las gomitas y los chicles figuran entre los alimentos con mayor riesgo de atragantamiento en niños pequeños, según la Asociación Española de Pediatría, que los menciona hasta los 3 a 6 años. Para preescolar, elige un detalle que no sea dulce, como un juguete grande o crayolas.",
          "Para primaria, si la escuela lo permite, funcionan bien paletas, chocolates, dulces enchilados, stickers y un juguete pequeño. Revisa con la escuela si hay alumnos con alergias (cacahuate, chocolate) antes de comprar el relleno.",
          "Si buscas más opciones, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y la de [dulces para un dulcero](/blog/que-dulces-le-puedo-poner-a-un-dulcero).",
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cuánto cuestan",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas, así que pides el número exacto de alumnos. La tabla muestra totales de ejemplo para distintos tamaños de grupo, sin contar el envío. Arriba de 100 piezas es precio mayoreo: escríbenos por WhatsApp y te cotizamos.`,
          `Si el comité de padres divide el costo, el precio por niño queda claro desde el principio. Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Si estás en la zona metropolitana de Guadalajara, puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca; más detalles en [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).`,
        ],
        table: {
          headers: ["Dulceros (primeras 100 piezas)", "Total en MXN"],
          rows: [
            ["10", `$${dulceroTotal(10)}`],
            ["20", `$${dulceroTotal(20)}`],
            ["25", `$${dulceroTotal(25)}`],
            ["32", `$${dulceroTotal(32)}`],
            ["50", `$${dulceroTotal(50)}`],
            ["100", `$${dulceroTotal(100)}`],
          ],
        },
      },
      {
        heading: "Cuándo pedir los dulceros para el 30 de abril",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. Pide con tiempo para tener margen de llenar los dulceros antes del 30 de abril.`,
          `${EVENT_LEAD.es}`,
          "Si además se acerca el cierre de cursos, mira las ideas de [dulceros de fin de año escolar](/blog/dulceros-detalles-fin-de-ano-escolar) y de [dulceros para graduación](/blog/dulceros-para-graduacion).",
        ],
      },
      {
        heading: "Cómo pedir dulceros para Día del Niño paso a paso",
        body: [
          "Para pedir tus dulceros, ten a la mano la cantidad, el nombre que llevarán y la temática que quieres para el grupo. Con esos datos preparamos una prueba digital para que revises el diseño con calma, y nada se produce hasta que la apruebas. Puedes pedirlos en línea o por WhatsApp.",
          "Si todavía comparas formatos, revisa la guía de [cajas, bolsas o vasos](/blog/cajas-bolsas-o-vasos-dulceros-cual-elegir). Para otras dudas, consulta las [preguntas frecuentes](/preguntas-frecuentes), la [política de devoluciones](/politica-de-devoluciones) o la [página de contacto](/contacto).",
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "ideas-de-dulceros-para-fiesta-infantil", "dulceros-para-graduacion", "dulceros-personalizados-guadalajara", "cajas-bolsas-o-vasos-dulceros-cual-elegir"],
    faq: [
      {
        q: "¿Cuándo es el Día del Niño en México?",
        a: "El Día del Niño en México es el 30 de abril.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El relleno lo eliges y lo pones tú.",
      },
      {
        q: "¿Puedo poner el nombre de cada alumno?",
        a: "Sí. Coméntanos al cotizar si quieres el nombre de cada alumno en su dulcero y revisamos contigo cómo organizar la lista.",
      },
      {
        q: "¿Se puede agregar el logo de la escuela?",
        a: "Sí. La personalización puede incluir el logo junto con el nombre y la temática que elijas.",
      },
      {
        q: "¿Cómo se paga el pedido?",
        a: "En la compra en línea se cobra el total. En pedidos por WhatsApp, la producción empieza con un anticipo del 50%.",
      },
      {
        q: "¿Qué pasa si un dulcero llega con defecto de fábrica?",
        a: "Se hace cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; ese envío lo pagas tú.",
      },
    ],
    sources: [
      {
        label: "Zeta Tijuana: Sheinbaum y SEP mantienen veto a golosinas en escuelas",
        url: "https://zetatijuana.com/2025/07/sheinbaum-y-sep-defienden-chocolate-con-sellos-pero-mantienen-veto-a-golosinas-en-escuelas/",
      },
      {
        label: "Asociación Española de Pediatría: prevención del atragantamiento",
        url: "https://aeped.es/sites/default/files/atragantamiento_csvaep_final.pdf",
      },
    ],
  },
  {
    slug: "dulceros-para-graduacion",
    title: "Dulceros para graduación de kínder, primaria y secundaria",
    metaTitle: "Dulceros para graduación de kínder y primaria",
    description:
      "Dulceros para graduación de kínder, primaria y secundaria: diseño con nombre y generación, qué poner dentro, precio y cuándo hacer el pedido.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-11-30",
    intro:
      "Una graduación suma togas, birretes, paquetes fotográficos, cenas y salones, y en medio de todo eso el dulcero es el detalle que se queda en la mano de cada invitado. Bien pensado, cierra el ciclo escolar con un recuerdo de la generación. Esta guía explica qué dulcero conviene, cómo cambia el diseño entre kínder, primaria y secundaria, qué poner dentro, cuánto cuesta y cuándo pedirlo según el calendario escolar 2026-2027, tanto si lo organizas como mamá o papá como si coordinas el evento.",
    sections: [
      {
        heading: "Dulceros para graduación: cuál conviene",
        body: [
          "Para una graduación conviene un dulcero con el nombre del graduado o de la generación, los colores de la escuela y la fecha de la ceremonia. El nuestro es una caja tipo lunch box, con asa, y su diseño se adapta a kínder, primaria o secundaria con el nombre y la temática que elijas.",
          `En la ficha del [dulcero personalizado](/productos/${DULCERO}) eliges la cantidad. Si todavía estás decidiendo el formato, revisa la comparación de [cajas, bolsas o vasos](/blog/cajas-bolsas-o-vasos-dulceros-cual-elegir) antes de definir el diseño.`,
        ],
      },
      {
        heading: "Ideas de diseño por nivel",
        body: [
          "El diseño cambia con la edad: en kínder funciona un estilo alegre con birrete, el nombre del niño y la frase Me gradué. En primaria y secundaria se sienten más formales los colores de la escuela con el nombre de la generación y el escudo o la mascota del colegio.",
          "El nombre de la generación puede llevar sus años, por ejemplo Generación 2021-2027. Si los más pequeños celebran con una fiesta aparte, estas [ideas para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil) te ayudan a elegir la temática.",
        ],
      },
      {
        heading: "Un graduado o todo el grupo: cómo cambia el pedido",
        body: [
          "Para un solo festejado, el dulcero lleva su nombre y funciona como detalle personal. Para un grupo, un solo diseño con la generación y la fecha ordena el pedido y se ve parejo. En ambos casos el pedido mínimo es de 10 piezas y solo cambia la cantidad.",
          "Si quieres un nombre distinto por dulcero, coméntalo al cotizar por WhatsApp. Si el grupo cierra el año con un convivio, también te pueden servir estas ideas de [dulceros de fin de ciclo](/blog/dulceros-detalles-fin-de-ano-escolar).",
        ],
      },
      {
        heading: "Qué poner dentro de un dulcero de graduación",
        body: [
          "Para un dulcero de graduación funcionan chocolates, gomitas, galletas y dulces tradicionales mexicanos, más un detalle que no sea dulce, como stickers con el nombre de la generación. El relleno lo decides tú, así que puedes ajustarlo a la edad de los graduados y al estilo de la celebración.",
          "En kínder, evita dulces duros, cacahuates enteros y juguetes con piezas pequeñas que se puedan tragar; mejor gomitas suaves, galletas o chocolates pequeños. En primaria y secundaria puedes sumar paletas, dulces enchilados, mazapanes y botanas.",
          `Pregunta a la escuela o a los papás por alergias antes de comprar. Para una lista por tipo de dulce y edad, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). Si quieres un detalle extra, también hacemos [stickers de vinil](/productos/stickers-vinil-impermeable) resistentes al agua con el nombre o el escudo de la generación.`,
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cuánto cuestan",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero personalizado. Pide tantos como graduados o invitados vayan a recibir uno: como referencia, 20 dulceros son $${dulceroTotal(20)} y 40 son $${dulceroTotal(40)}. Arriba de 100 piezas es precio mayoreo: escríbenos por WhatsApp y cotizamos para tu grupo.`,
          "En la tabla tienes otros totales de ejemplo para calcular el presupuesto de tu festejo o de todo el grupo.",
        ],
        table: {
          headers: ["Cantidad", "Total"],
          rows: [
            ["10 dulceros", `$${dulceroTotal(10)} MXN`],
            ["30 dulceros", `$${dulceroTotal(30)} MXN`],
            ["60 dulceros", `$${dulceroTotal(60)} MXN`],
            ["100 dulceros", `$${dulceroTotal(100)} MXN`],
          ],
        },
      },
      {
        heading: "Cuándo pedirlos según el calendario escolar 2026-2027",
        body: [
          `Para el ciclo 2026-2027, que termina el 9 de julio de 2027, conviene cerrar el diseño antes de mayo. La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. ${EVENT_LEAD.es}`,
          "Según el calendario publicado por la SEP, el ciclo de educación básica empieza el 31 de agosto de 2026 y tiene un receso de invierno desde el 21 de diciembre de 2026 y uno de Semana Santa desde el 22 de marzo de 2027. Esas pausas dejan menos días hábiles en la escuela para aprobar nombres y diseño.",
          "La fecha de la ceremonia la decide cada escuela, así que confírmala con la tuya antes de contar tiempos. Si la aprobación del diseño pasa por varias personas del comité o de la escuela, empieza todavía antes.",
        ],
      },
      {
        heading: "Entrega de dulceros para graduación: envío y Guadalajara",
        body: [
          `El envío nacional es gratis desde $${FREE_SHIPPING_THRESHOLD} de compra. Si estás en la zona metropolitana de Guadalajara, también puedes recoger tus dulceros por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca, una opción útil si prefieres pasar por tu pedido en lugar de esperarlo en casa.`,
          "Para pedidos locales, consulta la guía de [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Para planners, comités y escuelas",
        body: [
          "Si coordinas la graduación como planner, comité o escuela, te atendemos por WhatsApp con diseño y prueba digital antes de producir. Una sola persona puede reunir la lista de nombres, la temática y la cantidad, y aprobar la prueba por todos. Así el pedido avanza con una sola conversación.",
          "Escríbenos con el nivel, la fecha de la ceremonia y el número aproximado de graduados, y armamos la cotización contigo. Si organizas eventos con frecuencia, revisa la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados).",
        ],
      },
      {
        heading: "Cómo hacer el pedido paso a paso",
        body: [
          "Para hacer tu pedido, eliges la cantidad en la tienda en línea o cotizas por WhatsApp, nos das el nombre y la temática, revisas la prueba digital que te enviamos y, cuando la apruebas, empieza la producción de tus dulceros de graduación.",
        ],
      },
      {
        heading: "Qué revisar en la prueba digital antes de aprobar",
        body: [
          "Antes de aprobar la prueba digital revisa con calma la ortografía de cada nombre, el año de la generación, la fecha de la ceremonia y los colores de la escuela. Es el último paso antes de producir: nada se fabrica sin tu aprobación, así que es el momento para pedir correcciones.",
          "Si el comité de graduación organiza el pedido, confirma la lista final de alumnos antes de dar el visto bueno.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Los dulceros de graduación incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Cuánto mide el dulcero y de qué material es?",
        a: "Es de cartulina opalina y mide 15.7 × 11.7 × 9.9 cm.",
      },
      {
        q: "¿Puedo poner el escudo del colegio en el dulcero?",
        a: "Sí. Mándanos el escudo, el logo o una foto del uniforme junto con la invitación a la ceremonia y adaptamos el diseño a esos colores.",
      },
      {
        q: "¿Qué formas de pago aceptan?",
        a: "Puedes pagar con tarjeta, OXXO o SPEI.",
      },
      {
        q: "¿Puedo platicar el diseño antes de pagar?",
        a: "Sí. Escríbenos por WhatsApp y cuéntanos tu idea antes de hacer el pago.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Si tu escuela o comité la necesita, escríbenos antes de pedir.",
      },
    ],
    sources: [
      { label: "Crónica: calendario escolar SEP 2026-2027, fechas oficiales", url: "https://www.cronica.com.mx/nacional/2026/07/15/calendario-escolar-sep-2026-2027-estas-son-las-fechas-oficiales-de-regreso-a-clases-puentes-vacaciones-y-fin-de-ciclo/" },
      { label: "Plano Informativo: el negocio de las graduaciones", url: "https://planoinformativo.com/1152385/el-negocio-de-las-graduaciones" },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-detalles-fin-de-ano-escolar", "dulceros-para-dia-del-nino", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "ideas-de-dulceros-para-fiesta-infantil", "cajas-bolsas-o-vasos-dulceros-cual-elegir"],
  },
  {
    slug: "dulceros-para-bautizo-y-primera-comunion",
    title: "Qué regalar a los invitados de un bautizo: dulceros",
    description:
      "Qué regalar a los invitados de un bautizo: dulceros y detalles personalizados, cómo elegir según el invitado, cuántos pedir, precio y fechas.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-11-30",
    intro:
      "Si te preguntas qué regalar a los invitados de un bautizo, aquí tienes un criterio para elegir y la forma de convertir un dulcero personalizado en el recuerdo. Esta guía de dulceros para bautizo y primera comunión cubre diseño, relleno, cantidad, precio y fechas, para familias en Guadalajara y todo México, y para planners que coordinan el detalle de sus clientes.",
    sections: [
      {
        heading: "Qué regalar a los invitados de un bautizo: cómo decidir",
        body: [
          "Lo que conviene regalar a los invitados de un bautizo es un detalle que se pueda comer o guardar, con el nombre del niño o la niña y la fecha. Un dulcero personalizado cumple las dos cosas: lleva los dulces que elijas y la caja queda como recuerdo.",
          "Pregúntate tres cosas: quién lo recibe, si se va a comer o a guardar y si combina con la invitación. Además del dulcero, otras ideas de recuerdo son un marco de fotos, bolsitas de tul con dulces o una vela personalizada con la fecha y el nombre del bebé.",
        ],
      },
      {
        heading: "Familia cercana, invitados generales y padrinos: qué dar a cada uno",
        body: [
          "Para invitados generales basta un recuerdo común con el nombre del niño o la niña y la fecha. Para padrinos, abuelos y familia cercana puedes pensar en un dulcero distinto, con su nombre. Define esos grupos antes de contar piezas, porque cada uno puede llevar su diseño y cantidad.",
          "Cuéntanos por WhatsApp qué grupos quieres con un diseño distinto y lo platicamos antes de producir.",
        ],
      },
      {
        heading: "Dulceros para primera comunión Guadalajara: qué pedir y cuándo",
        body: [
          "Para una primera comunión o un bautizo en Guadalajara conviene un dulcero con el nombre del niño o la niña, el tipo de celebración y la fecha, en la paleta de colores de la fiesta. Pídelo en cuanto tengas la fecha de la misa y la lista confirmada.",
          "Sirve tanto para entregarlo al salir de la iglesia como para ponerlo en la mesa de dulces del salón.",
        ],
      },
      {
        heading: "Diseños y datos que lleva el dulcero",
        body: [
          "El dulcero lleva como base el nombre del niño o la niña, el tipo de celebración (Mi bautizo o Mi primera comunión) y la fecha. Con esos tres datos el diseño está completo; padrinos, lugar o una frase corta son opcionales y los revisas en la prueba digital.",
          "Revisa bien la ortografía de los nombres y la fecha antes de aprobar la prueba: un error ahí se repite en todas las piezas. Nada se produce hasta que la apruebas.",
        ],
      },
      {
        heading: "Recuerdos de bautizo para niña, niño y primera comunión",
        body: [
          "Para una niña puedes elegir rosa, beige o el tono que prefiera la familia; para un niño, azul, neutro o el color de la invitación; y para primera comunión, blanco o los colores del evento. En los tres casos adaptamos la temática a la celebración que estás preparando.",
          "En bautizo puedes usar tonos pastel con una paloma, una cruz o angelitos. En primera comunión funcionan el blanco con dorado, un cáliz o una cruz sencilla y el nombre en letra elegante. Si tienes la invitación, mándanosla y adaptamos el diseño a esos tonos.",
        ],
      },
      {
        heading: "Qué poner dentro de un dulcero de bautizo",
        body: [
          "Dentro de un dulcero de bautizo puedes poner chocolates finos, almendras cubiertas, peladillas, mazapanes o galletas decoradas, solos o combinados según tu presupuesto. Si invitas a niños que no conoces bien, pregunta por alergias antes de comprar y define el relleno de acuerdo con quién lo recibe.",
          "Si quieres sumar algo que se guarde, agrega un rosario pequeño o una medallita. Para más opciones, revisa [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) y las ideas de [dulces para un dulcero](/blog/que-dulces-le-puedo-poner-a-un-dulcero).",
        ],
      },
      {
        heading: "Stickers con el nombre para completar el recuerdo",
        body: [
          "Los stickers personalizados del mismo diseño llevan el nombre y la fecha para que el dulcero y la mesa de dulces se vean como un solo conjunto. En vinil, el pedido mínimo es de 40 piezas y eliges tamaño, tipo de corte y acabado al pedir.",
          "Los [stickers de vinil](/productos/stickers-vinil-impermeable) vienen en tamaño chico (hasta 4 cm), mediano (de 5 a 6 cm) o grande (de 7 a 8 cm), con corte troquelado o semitroquelado y acabado mate, brillante u holográfico, este último con costo adicional por pieza. Antes de imprimir recibes una prueba digital.",
        ],
      },
      {
        heading: "Cuántos dulceros pedir según tus invitados confirmados",
        body: [
          "Pide tantos dulceros como personas confirmadas vayan a recibir uno, no según las invitaciones enviadas. Decide antes si les toca solo a niños, a niños y adultos, o también a padrinos y familia cercana. Con esa regla, el número de piezas sale directo; el mínimo es de 10.",
          "Si entregas uno por familia en lugar de uno por invitado, cuenta familias confirmadas. Si la lista cambia antes de aprobar la prueba digital, escríbenos por WhatsApp y ajustamos la cantidad. Para otros detalles del evento, revisa [cuántos souvenirs pedir](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
      },
      {
        heading: "Cuánto cuesta pedir dulceros para tu lista",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por [dulcero personalizado](/productos/${DULCERO}). Con ese precio, 30 dulceros son $${dulceroTotal(30)} MXN y 50 son $${dulceroTotal(50)} MXN. Multiplica el precio por pieza por tus invitados confirmados y tendrás tu presupuesto. Arriba de 100 piezas es precio mayoreo: escríbenos por WhatsApp y te cotizamos.`,
        ],
        table: {
          headers: ["Primeras 100 piezas", "Total"],
          rows: [
            ["10 dulceros", `$${dulceroTotal(10)} MXN`],
            ["30 dulceros", `$${dulceroTotal(30)} MXN`],
            ["50 dulceros", `$${dulceroTotal(50)} MXN`],
            ["100 dulceros", `$${dulceroTotal(100)} MXN`],
          ],
        },
      },
      {
        heading: "Cuándo cerrar el pedido para que lleguen a tiempo",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal de paquetería disponible en Guadalajara. Cuenta hacia atrás desde el día en que los necesitas. ${EVENT_LEAD.es}`,
          "Si entregas los dulceros al salir de la iglesia, ese día es el de la misa; si solo los pones en la mesa del salón, es el de la fiesta.",
          "Sobre la fecha del bautizo, el canon 867 del Código de Derecho Canónico dice que los padres deben procurar que los niños sean bautizados en las primeras semanas de vida.",
        ],
      },
      {
        heading: "Cómo pedir tus dulceros para bautizo y primera comunión",
        body: [
          `Puedes pedirlos en línea desde la página de [dulceros personalizados](/productos/${DULCERO}) eligiendo la cantidad, o cotizar primero por WhatsApp si quieres platicar el diseño antes de pagar. Comparte el nombre del niño o la niña, la fecha y los colores de la invitación para preparar tu prueba digital.`,
          "Para decidir la presentación, compara [cajas, bolsas o vasos](/blog/cajas-bolsas-o-vasos-dulceros-cual-elegir). Si estás en la zona, revisa los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara). Si coordinas el evento de un cliente, conoce la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners).",
          "Si también organizas una boda, XV años o baby shower, hay opciones en [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower) y en [recuerdos de baby shower](/blog/recuerdos-baby-shower-personalizados).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Los dulceros para bautizo y comunión incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o recuerdos que tú elijas.",
      },
      {
        q: "¿Qué forma tiene el dulcero?",
        a: "Es tipo lunch box, con asa.",
      },
      {
        q: "¿Hay envío gratis o recolección en Guadalajara?",
        a: `Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. En la zona metropolitana de Guadalajara puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería disponibles.`,
      },
      {
        q: "¿Cómo puedo pagar el pedido en línea?",
        a: "En la tienda en línea puedes pagar con tarjeta, OXXO o SPEI.",
      },
      {
        q: "¿Qué incluye la prueba digital del dulcero?",
        a: "Es la vista previa de tu dulcero con el nombre, la fecha y los colores que elegiste.",
      },
      {
        q: "¿Puedo cambiar la cantidad después de aprobar la prueba?",
        a: "Después de aprobarla, los cambios de cantidad dependen del paso en que va tu pedido: escríbenos por WhatsApp cuanto antes y te decimos qué es posible.",
      },
      {
        q: "¿Los stickers de vinil resisten el agua?",
        a: "Sí. Son de vinil premium con laminado BOPP, resistentes al agua, al sol y a rayones.",
      },
    ],
    sources: [
      {
        label: "Código de Derecho Canónico (Santa Sede): libro IV, canon 867 sobre el bautismo de los niños",
        url: "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann834-878_en.html",
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-para-eventos-sociales-boda-xv-baby-shower", "que-poner-en-un-dulcero", "dulceros-personalizados-guadalajara", "cajas-bolsas-o-vasos-dulceros-cual-elegir", "recuerdos-baby-shower-personalizados"],
  },
  {
    slug: "dulceros-para-eventos-empresariales",
    title: "Dulceros para eventos empresariales con el logo de tu marca",
    metaTitle: "Dulceros para eventos empresariales con tu logo",
    description:
      "Dulceros para eventos empresariales con el logo de tu empresa: ocasiones, diseño, cantidades, precio y tiempos de entrega para posadas y aniversarios.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-12-03",
    intro:
      "Los dulceros no son solo para fiestas infantiles. Con el logo y los colores de tu empresa, una cajita tipo lunch box es un detalle corporativo que se ve cuidado: para la posada de fin de año, el aniversario de la empresa, la bienvenida de nuevos colaboradores o un evento con clientes. Esta guía explica cómo pedir dulceros para eventos empresariales en Guadalajara o con envío a todo México: ocasiones, diseño, qué meter dentro, cantidades, precio y tiempos.",
    sections: [
      {
        heading: "Dulceros para eventos empresariales: cuándo tienen sentido",
        body: [
          "Los dulceros para eventos empresariales tienen sentido cuando quieres que cada persona se lleve un detalle con tu marca: una posada, un aniversario, la bienvenida de nuevos colaboradores, un lanzamiento o un evento con clientes. Cada caja puede llevar el logo y los colores de tu empresa, así el recuerdo continúa después del evento.",
          "Cada ocasión pide su propio tono. Puedes revisar ideas para la [posada de empresa](/blog/detalles-posada-empresa-personalizados), el [aniversario de la empresa](/blog/aniversario-empresa-detalles-personalizados), un [evento con clientes](/blog/detalles-evento-con-clientes-personalizados) o los [detalles de fin de año](/blog/detalles-fin-de-ano-clientes-colaboradores-personalizados). También funcionan para el Día del Niño con los hijos de los empleados y para stands en ferias o expos.",
          "A diferencia de una bolsa genérica, una caja con el nombre de tu empresa y un mensaje propio hace que el evento se vea planeado.",
        ],
      },
      {
        heading: "Cómo se ve el dulcero con el logo de tu empresa",
        body: [
          "El dulcero es una caja tipo lunch box con asa, personalizada con tu logo, los colores de tu identidad y, si quieres, un mensaje corto. Antes de producir recibes una prueba digital para revisar el diseño, y nada se produce hasta que la apruebas.",
          "El mensaje puede ser algo como Gracias por un gran año o Bienvenido al equipo. Para acompañar el detalle, también puedes pedir [stickers con logo](/productos/stickers-logo-personalizado) y usarlos para sellar bolsitas o decorar lo que va dentro.",
        ],
      },
      {
        heading: "Qué meter en un dulcero para un evento de empresa",
        body: [
          "En un dulcero para un evento de empresa puedes meter chocolates, galletas, dulces tradicionales mexicanos o botanas, y sumar algo que no se coma, como una tarjeta de agradecimiento o stickers de tu marca. Tú eliges la combinación según la ocasión, tu equipo o tus invitados.",
          "Para más ideas por tipo de dulce, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). El día del evento solo queda llenarlos y acomodarlos.",
        ],
      },
      {
        heading: "Cuántos dulceros pedir y cuánto cuestan",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas y sin paquetes cerrados, así que pides la cantidad exacta de asistentes confirmados. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis.`,
          "La tabla muestra el total de los dulceros para distintos tamaños de grupo, sin contar el envío. Puedes armar tu pedido en la página de [dulceros personalizados](/productos/dulceros-personalizados) y, para estimar cantidades, revisar la guía de [souvenirs por evento](/blog/cuantos-souvenirs-pedir-por-evento).",
        ],
        table: {
          headers: ["Dulceros", "Total en MXN"],
          rows: [
            ["10", `$${dulceroTotal(10)}`],
            ["18", `$${dulceroTotal(18)}`],
            ["40", `$${dulceroTotal(40)}`],
            ["60", `$${dulceroTotal(60)}`],
            ["100", `$${dulceroTotal(100)}`],
          ],
        },
      },
      {
        heading: "Cómo pedir dulceros con logo para tu empresa",
        body: [
          "Para pedir dulceros con logo, ten a la mano la fecha del evento, el número de asistentes, tu logo, los colores de la marca y el texto exacto del mensaje. Con eso preparamos el diseño, revisas la prueba digital con quien deba autorizarla y confirmas la cantidad final de tu pedido.",
          "Para pedidos grandes, escríbenos por WhatsApp antes de pagar y así confirmamos fechas y cualquier detalle de tu evento. También puedes visitar nuestra [página de contacto](/contacto).",
        ],
      },
      {
        heading: "Tiempos de entrega para un evento corporativo",
        body: [
          `La producción de tus dulceros toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital. Luego se suman ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. El tiempo de aprobación de tu equipo va aparte.`,
          `En el escenario más largo, producción y envío nacional suman ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles. Si tu evento es una posada con tema navideño, revisa la guía de [dulceros navideños](/blog/dulceros-navidenos-personalizados).`,
        ],
      },
      {
        heading: "Si organizas eventos para empresas: cómo trabajar con nosotros",
        body: [
          "Si organizas eventos para empresas, puedes pedir dulceros por evento: la cantidad exacta de cada uno y un diseño con la identidad de cada cliente. Revisa la prueba digital con tu cliente antes de autorizarla y haz el pedido con margen para el envío.",
          "Conoce más en la [guía para planners](/blog/guia-planners-proveedor-detalles-personalizados). Además de dulceros, cotizamos stickers con logo, [tatuajes temporales para eventos](/blog/tatuajes-temporales-personalizados-para-eventos) e [invitaciones personalizadas](/blog/como-pedir-invitaciones-personalizadas-para-eventos), para que todo el evento tenga un mismo estilo visual.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. Llegan armados y vacíos, listos para que los llenes con lo que elijas.",
      },
      {
        q: "¿Cuánto mide el dulcero y de qué es?",
        a: "Mide 15.7 × 11.7 × 9.9 cm y es de cartulina opalina.",
      },
      {
        q: "¿Con cuánta anticipación pido los dulceros para una posada?",
        a: `${EVENT_LEAD.es}`,
      },
      {
        q: "¿Cómo puedo pagar el pedido?",
        a: "Puedes pagar con tarjeta, OXXO o SPEI.",
      },
      {
        q: "¿Emiten factura?",
        a: "No emitimos factura (CFDI). Si tu empresa la necesita, escríbenos antes de pedir.",
      },
      {
        q: "¿Puedo recoger mi pedido en Guadalajara?",
        a: `Sí, en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca de la zona metropolitana. En pedidos menores a $${FREE_SHIPPING_THRESHOLD} la recolección cuesta $${CASABLANCA_PRICE}.`,
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-logo-personalizado"],
    relatedBlogSlugs: [
      "dulceros-navidenos-personalizados",
      "dulceros-para-eventos-sociales-boda-xv-baby-shower",
      "que-poner-en-un-dulcero",
      "como-pedir-invitaciones-personalizadas-para-eventos",
      "tatuajes-temporales-personalizados-para-eventos",
      "detalles-posada-empresa-personalizados",
      "aniversario-empresa-detalles-personalizados",
      "dulceros-personalizados-guadalajara",
      "detalles-evento-con-clientes-personalizados",
      "detalles-fin-de-ano-clientes-colaboradores-personalizados",
    ],
  },
  {
    slug: "dulceros-para-eventos-sociales-boda-xv-baby-shower",
    title: "Recuerdos para XV años personalizados: dulceros y detalles",
    metaTitle: "Recuerdos para XV años personalizados: dulceros y detalles",
    description:
      "Recuerdos para XV años personalizados: cuántos pedir, cómo combinar el dulcero con la mesa de dulces, tiempos y prueba digital.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-12-03",
    intro:
      "Los recuerdos para XV años personalizados se ven mejor cuando son pocos, tienen diseño cuidado y combinan con la fiesta. En bodas, XV años y baby showers, el dulcero puede ser parte de la mesa de dulces o el recuerdo que cada familia se lleva al final. Aquí tienes ideas por evento, cuántos recuerdos pedir, qué poner dentro y con cuánto tiempo hacerlo.",
    sections: [
      {
        heading: "Dulceros para eventos sociales: qué son y cuándo usarlos",
        body: [
          "Un dulcero es un contenedor tipo lunch box, con asa, que llega armado y vacío para que tú elijas el relleno. En una boda, unos XV años o un baby shower sirve como recuerdo o como parte de la mesa de dulces, personalizado para tu fiesta.",
          "Antes de producir te enviamos una prueba digital y nada se produce hasta que la apruebas. Puedes pedirlo desde la ficha del [dulcero personalizado](/productos/dulceros-personalizados).",
        ],
      },
      {
        heading: "Recuerdos para XV años personalizados: qué opciones hay",
        body: [
          "Para recuerdos de XV años personalizados, El Imparcial propone imanes con foto, llaveros, mini marcos, velas, bolsitas de dulces, abanicos y pulseras. El dulcero con el nombre de la quinceañera es otra opción, y es la que producimos en Yume; los demás detalles de esa lista los resuelves con otro proveedor.",
          "Si quieres sumar un detalle pequeño dentro del dulcero, puedes pedir [stickers personalizados de vinil](/productos/stickers-vinil-impermeable) con el mismo diseño. Para otra mirada sobre esta fiesta, revisa los [dulceros para XV años elegantes](/blog/dulceros-para-xv-anos-elegantes).",
        ],
      },
      {
        heading: "XV años: dulceros con el nombre de la quinceañera",
        body: [
          "Para XV años, el dulcero lleva el nombre de la quinceañera, la fecha y el color o la temática de su fiesta, ya sea elegante, floral o el tema que elija. Con esos datos preparamos un diseño propio para su celebración.",
          "El Imparcial aconseja pocas piezas bonitas y útiles antes que muchos detalles que nadie usará, y que el recuerdo represente a la quinceañera. También sugiere pedir una muestra antes cuando el recuerdo lleva foto.",
        ],
      },
      {
        heading: "Cuántos recuerdos pedir para tus invitados de XV años",
        body: [
          "No hace falta un recuerdo por persona: El Imparcial recomienda uno por familia o pareja, más algunos extras. En su ejemplo, para 100 invitados bastan entre 60 y 70 recuerdos. Es la referencia de un solo artículo, así que cuenta tu lista final por familias y parejas.",
          `Primeras 100 piezas: como ejemplo, 65 dulceros son $${dulceroTotal(65)} MXN. También puedes pedirlos solo para la corte y los chambelanes, según tu presupuesto.`,
        ],
      },
      {
        heading: "Boda: dulceros con los nombres de los novios",
        body: [
          "Para una boda, el dulcero lleva los nombres de los novios y la fecha, en los colores de la celebración. Puede ir en la mesa de dulces para que cada invitado llene el suyo, o entregarse ya lleno en cada lugar como recuerdo para los invitados.",
          "Para la mesa infantil puedes pedir una temática distinta, más divertida. Si estás calculando cantidades, revisa [cuántos dulceros para boda](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Baby shower y revelación de género",
        body: [
          "Para un baby shower, el dulcero lleva el nombre del bebé, o Baby y el apellido si todavía no tiene nombre, en tonos pastel. Para una revelación de género sirve un diseño neutro con la pregunta niño o niña, que funciona antes y después de la sorpresa.",
          "Si buscas más opciones para esta celebración, revisa los [recuerdos para baby shower](/blog/recuerdos-baby-shower-personalizados).",
        ],
      },
      {
        heading: "Cómo combinar el dulcero con la mesa de dulces y el tema de la fiesta",
        body: [
          "Para que el dulcero se vea parte de la fiesta, usa la misma paleta de la invitación y de la decoración. Mándanos una foto de cualquiera de las dos y adaptamos el diseño a esos colores, con el nombre y la temática que elijas.",
          "Si la celebración es una boda, puedes ver ideas para la [mesa de dulces](/blog/mesa-de-dulces-para-boda).",
        ],
      },
      {
        heading: "Qué poner dentro de un dulcero para tu evento",
        body: [
          "El relleno lo eliges tú: puedes combinar dulces tradicionales, galletas, chocolates y un detalle pequeño como stickers, según la ocasión y los gustos de quien celebra. Los dulces se compran aparte, porque lo que producimos es el dulcero personalizado, listo para que lo llenes.",
          "Si buscas más ideas por edad y tipo de evento, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero).",
        ],
      },
      {
        heading: "Si organizas eventos: cómo pedir dulceros para tus clientes",
        body: [
          "Si organizas eventos, define con tu cliente nombres, fecha, colores y cantidad antes de pedir. La prueba digital sirve para que tu cliente apruebe el diseño, y puedes tratar todo directo por WhatsApp. Cada evento se puede pedir por separado, con su propio diseño.",
          "Si tu cliente celebra otras ocasiones, revisa los [dulceros para bautizo](/blog/dulceros-para-bautizo-y-primera-comunion) y los [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales).",
        ],
      },
      {
        heading: "Cuánto cuestan los dulceros personalizados",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis, y en la tabla tienes totales de referencia para comparar.`,
          `Si estás en la zona metropolitana de Guadalajara, puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca. Para saber más sobre entregas en la ciudad, revisa los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).`,
        ],
        table: {
          headers: ["Cantidad", "Total (primeras 100 piezas)"],
          rows: [
            ["10 dulceros", `$${dulceroTotal(10)} MXN`],
            ["20 dulceros", `$${dulceroTotal(20)} MXN`],
            ["50 dulceros", `$${dulceroTotal(50)} MXN`],
            ["80 dulceros", `$${dulceroTotal(80)} MXN`],
            ["100 dulceros", `$${dulceroTotal(100)} MXN`],
          ],
        },
      },
      {
        heading: "Cuándo hacer el pedido para que lleguen a tiempo",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, y después se suman ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional. Para tu evento, el orden es diseño, prueba, aprobación, producción y entrega, y la fabricación es solo una parte de ese recorrido.`,
          `${EVENT_LEAD.es} El Imparcial también recomienda encargar los recuerdos de XV años con varias semanas de anticipación.`,
          `Si recoges en una sucursal Casa Blanca de Guadalajara, en lugar del envío nacional se suma ${PICKUP_EXTRA_DAYS} día hábil.`,
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-para-xv-anos-elegantes", "recuerdos-baby-shower-personalizados", "dulceros-para-bautizo-y-primera-comunion", "que-poner-en-un-dulcero", "dulceros-para-eventos-empresariales", "dulceros-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Puedo incluir el logo de mi empresa o marca en el dulcero?",
        a: "Sí. La personalización del dulcero puede incluir el logo de tu marca dentro de la temática que elijas.",
      },
      {
        q: "¿Puedo pedir una cantidad exacta de dulceros, como 37?",
        a: "Sí. En la ficha del producto puedes elegir una cantidad de la lista o escribir la tuya, siempre que respete el pedido mínimo.",
      },
      {
        q: "¿Cómo se paga un pedido de dulceros?",
        a: "Si pides por WhatsApp, la producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
      },
      {
        q: "¿Qué pasa si un dulcero llega con un defecto de fábrica?",
        a: "Se hace solo cambio, sin reembolso. Avisa dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso; ese envío lo paga el cliente.",
      },
      {
        q: "¿También hacen números de mesa para bodas?",
        a: "Sí, hacemos números de mesa. Escríbenos por WhatsApp para cotizarlos.",
      },
    ],
    sources: [
      {
        label: "El Imparcial: Recuerdos para 15 años, ideas originales con fotos",
        url: "https://www.elimparcial.com/locurioso/2026/05/14/recuerdos-para-15-anos-ideas-originales-con-fotos-que-las-quinceaneras-guardaran-para-siempre/",
      },
    ],
  },
  {
    slug: "que-poner-en-un-dulcero",
    title: "Qué poner en un dulcero según ocasión y edad",
    metaTitle: "Qué poner en un dulcero: dulces por edad y ocasión",
    description: "Qué poner en un dulcero: 8 a 12 piezas, mezcla por ocasión y edad, qué evitar con menores de 4 años y cómo revisar alérgenos en la etiqueta.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-12-03",
    intro:
      "Qué poner en un dulcero depende de dos cosas: la ocasión y la edad de quien lo recibe. Aquí tienes la mezcla de dulces, las piezas según el tamaño, opciones para boda, XV, bautizo y posadas, qué evitar con menores de 4 años y cómo revisar alérgenos, para que cada invitado se lleve un detalle bien pensado.",
    sections: [
      {
        heading: "Qué poner en un dulcero: la mezcla base",
        body: [
          "En un dulcero pon un chocolate, una gomita o paleta, un dulce enchilado o ácido, un dulce tradicional mexicano y una botana chica, más un detalle que no sea dulce. La cantidad de piezas depende del tamaño de la caja. Con menores de 4 años, cambia la mezcla.",
          `Si aún no tienes la caja, mira nuestros [dulceros personalizados](/productos/${DULCERO}) y elige tú qué llevan dentro.`,
        ],
      },
      {
        heading: "Cuántas piezas caben según el tamaño del dulcero",
        body: [
          "Como estimación de Yume, un dulcero chico lleva de 5 a 7 piezas, uno mediano de 8 a 12 y uno grande de 13 a 18. Son cifras de referencia, no una norma ni el dato de una fuente externa. El mediano corresponde a una caja lunch box de 15.7 × 11.7 × 9.9 cm.",
          "Con 30 invitados necesitas 30 dulceros: en el tamaño mediano son entre 240 y 360 piezas de dulce. Un ejemplo de 10 piezas: 2 chocolates, 3 gomitas, 2 dulces tradicionales, 2 enchilados o ácidos y 1 botana.",
        ],
        table: {
          headers: ["Tamaño", "Piezas de dulce (estimación de Yume)", "Tipos de dulce"],
          rows: [
            ["Chico", "5 a 7", "3 tipos, y un sticker si cabe"],
            ["Mediano (lunch box de 15.7 × 11.7 × 9.9 cm)", "8 a 12, más un detalle", "4 o 5 tipos"],
            ["Grande", "13 a 18, más un detalle", "5 tipos y una botana"],
          ],
        },
      },
      {
        heading: "Lista de dulces para dulcero por tipo",
        body: [
          "Combina familias de dulces en lugar de repetir una sola: chocolate, algo suave, algo enchilado o ácido, un clásico mexicano y un toque salado. Esta lista te sirve para elegir una o dos opciones de cada grupo y armar un relleno variado que se vea bien al abrir la caja.",
          "Chocolates: barritas pequeñas, bolitas o monedas de chocolate.",
          "Suaves: gomitas y malvaviscos de colores.",
          "Tradicionales mexicanos: mazapanes, cocadas, tamarindos, palanquetas y dulces de leche.",
          "Enchilados y ácidos: paletas con chile, gomitas enchiladas y dulces de tamarindo.",
          "Para llenar con poco volumen: paletas y chicles.",
          "Botanas saladas: papitas, palomitas o cacahuates japoneses.",
          "Detalle sin azúcar: [stickers de vinil](/productos/stickers-vinil-impermeable) con el nombre o el personaje de la fiesta, una pulsera, burbujas o una libreta chica.",
        ],
      },
      {
        heading: "Tipos de dulces para dulceros: postres y golosinas",
        body: [
          "Los tipos de dulces para dulceros se pueden agrupar en dos: postres consistentes, como brownies, tartaletas, macarons o cake pops, y golosinas, como regaliz, nubes, caramelos, paletas y gomitas. Mezclar ambos grupos y alternar texturas cremosas, crujientes y esponjosas da un relleno más variado y vistoso.",
        ],
        table: {
          headers: ["Grupo", "Ejemplos", "A quién le va mejor"],
          rows: [
            ["Postres consistentes", "Brownies, tartaletas, macarons, cake pops, merengues", "Invitados adultos, que prefieren opciones ligeras"],
            ["Golosinas", "Regaliz, nubes, caramelos, paletas, gomitas", "Niños, según su edad"],
          ],
        },
      },
      {
        heading: "Dulceros para boda, XV o bautizo: cómo elegir",
        body: [
          "Para una boda, XV años o bautizo, define quién va a comer y a qué hora es la fiesta. Con mayoría de adultos conviene priorizar opciones ligeras; con muchos niños, golosinas según su edad. Después lleva los colores de la mesa y la invitación al diseño del dulcero.",
          "Según una guía de Bodas.net, al mediodía el banquete es más contundente y se come menos dulce, mientras que en la cena se toma más. Los adultos prefieren cremas, bocaditos de fruta o tartaletas, y a los niños les va bien una bolsa individual de gominolas.",
          "En bodas y XV años también funcionan las almendras cubiertas o los chocolates finos. Mándanos los colores de la invitación y adaptamos el diseño para que el dulcero se vea parte de la mesa.",
          "Hay más ideas de [dulces para dulcero de boda](/blog/que-dulces-poner-en-dulcero-de-boda), [dulceros para XV años](/blog/dulceros-para-xv-anos-elegantes), [dulceros para bautizo](/blog/dulceros-para-bautizo-y-primera-comunion) y [recuerdos de baby shower](/blog/recuerdos-baby-shower-personalizados).",
        ],
      },
      {
        heading: "Qué poner en un dulcero según la edad del invitado",
        body: [
          "La edad cambia el relleno. Con menores de 4 años, prioriza la seguridad y usa un detalle no comestible sin piezas pequeñas en lugar de dulces de riesgo. De 6 a 12 años lucen los clásicos mexicanos. Para adolescentes y adultos, elige chocolates de mejor calidad, botanas y opciones gourmet.",
          "De 6 a 12 años: paletas, chicles, dulces enchilados, tamarindos, mazapanes, chocolates, papitas pequeñas y gomitas, con una pulsera o stickers del mismo personaje de la fiesta.",
          "Adolescentes y adultos: chocolates finos, botanas, dulces gourmet, mini botellitas de salsa, un llavero o, en un evento de empresa, un detalle con el logo.",
        ],
      },
      {
        heading: "Qué no poner en un dulcero para menores de 4 años",
        body: [
          "La Academia Americana de Pediatría incluye entre los alimentos con riesgo de atragantamiento los caramelos duros o pegajosos, la goma de mascar, los frutos secos, las semillas, las palomitas y los malvaviscos. Aconseja mantener los alimentos peligrosos fuera del alcance de menores de 4 años, según el desarrollo de cada niño.",
          "En la práctica, esos dulces quedan fuera del dulcero de los más pequeños. La misma fuente menciona monedas, canicas y juguetes con piezas pequeñas como objetos de riesgo, así que revisa también cualquier juguetito antes de incluirlo.",
        ],
      },
      {
        heading: "Alergias: cómo revisar la etiqueta de cada dulce",
        body: [
          "Antes de llenar el dulcero, revisa el empaque de cada dulce. El manual oficial de la NOM-051 incluye en el etiquetado la declaración de ingredientes o aditivos que causan hipersensibilidad, con la leyenda 'Contiene'. Si habrá invitados con alergias, conserva las envolturas originales para poder consultarlas.",
          "Pregunta por alergias a las familias antes de comprar y, si hay algún caso, prepara esos dulceros por separado y márcalos.",
        ],
      },
      {
        heading: "Qué poner en un dulcero de bolo navideño",
        body: [
          "Como sugerencia editorial, Milenio propone para un bolo navideño 10 piezas variadas: chocolates, paletas (al menos una de dulce y una con chile), tamarindos, gomitas, Duvalín o Nucita, mazapán, cacahuates, botanas y bombones. No es una norma: ajusta la lista según la edad y las alergias de tus invitados.",
          "Para la temporada, mira los [dulceros navideños](/blog/dulceros-navidenos-personalizados) y, si organizas el convivio de tu equipo, los [detalles para posada de empresa](/blog/detalles-posada-empresa-personalizados).",
        ],
      },
      {
        heading: "Cuántas variedades poner en una mesa de dulces",
        body: [
          "Una guía de Bodas.net sugiere, para un buffet de dulces de boda, entre 5 y 7 variedades de postres y unas 3 o 4 raciones por persona si no hay pastel, o unas 2 si lo hay. Son cifras aproximadas que cambian según la comida y el apetito de tus invitados.",
          "Si estás planeando esa parte de la fiesta, revisa las ideas de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda).",
        ],
      },
      {
        heading: "Qué poner en un dulcero para otras fiestas",
        body: [
          "La mezcla base se adapta a cada ocasión: en una fiesta infantil manda la edad, en una graduación o evento de empresa importa la coherencia con el nombre o los colores, y en fechas de temporada guía la temática. Elige tu caso y revisa ideas específicas antes de comprar los dulces.",
          "Tienes guías de [dulceros para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil), [dulceros para el Día del Niño](/blog/dulceros-para-dia-del-nino), [dulceros de Halloween](/blog/dulceros-de-halloween), [dulceros para graduación](/blog/dulceros-para-graduacion) y [dulceros para eventos empresariales](/blog/dulceros-para-eventos-empresariales).",
        ],
      },
      {
        heading: "Cuánto cuesta un dulcero personalizado y cómo pedirlo",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero personalizado, con pedido mínimo de 10 piezas. Arriba de 100 piezas es precio mayoreo y lo cotizamos por WhatsApp. La personalización incluye nombre y temática, y antes de producir apruebas una prueba digital de tu diseño.`,
          `Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Para decidir el formato, compara [cajas, bolsas o vasos](/blog/cajas-bolsas-o-vasos-dulceros-cual-elegir). Si estás en Guadalajara, mira los [dulceros en Guadalajara](/blog/dulceros-personalizados-guadalajara).`,
        ],
      },
    ],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Puedo poner el logo de mi empresa en el dulcero?",
        a: "Sí. La personalización puede llevar el nombre de tu empresa, la temática que elijas y el logo de tu marca.",
      },
      {
        q: "¿Cuántos dulces compro para 50 dulceros medianos?",
        a: "Como estimación de Yume, entre 400 y 600 piezas de dulce para llenar las 50 cajas.",
      },
      {
        q: "¿Puedo incluir globos en el dulcero?",
        a: "La Academia Americana de Pediatría advierte que los globos son un riesgo de asfixia hasta los 8 años. Si el dulcero es para niños de esas edades, déjalos fuera.",
      },
      {
        q: "¿Cuánto tardan en llegar los dulceros?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. ${EVENT_LEAD.es}`,
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-dulces-poner-en-dulcero-de-boda", "dulceros-para-xv-anos-elegantes", "dulceros-para-bautizo-y-primera-comunion", "ideas-de-dulceros-para-fiesta-infantil", "cajas-bolsas-o-vasos-dulceros-cual-elegir", "dulceros-personalizados-guadalajara", "mesa-de-dulces-para-boda", "dulceros-navidenos-personalizados"],
    sources: [
      { label: "Bodas.net: buffets de dulces para bodas", url: "https://www.bodas.net/articulos/buffets-de-dulces-para-bodas--c733" },
      { label: "HealthyChildren (Academia Americana de Pediatría): prevención del atragantamiento", url: "https://www.healthychildren.org/Spanish/health-issues/injuries-emergencies/Paginas/Choking-Prevention.aspx" },
      { label: "Manual de la NOM-051 (gob.mx)", url: "https://www.gob.mx/cms/uploads/attachment/file/653810/Manual_NOM-051_versio_n_final.pdf" },
      { label: "Milenio: dulces que no pueden faltar en fiestas navideñas", url: "https://www.milenio.com/estados/dulces-no-pueden-faltar-fiestas-navidenas-cuales-son" },
    ],
  },
  {
    slug: "dulceros-de-halloween",
    title: "Dulceros de Halloween personalizados para niños y fiestas",
    metaTitle: "Dulceros de Halloween personalizados para niños",
    description:
      "Dulceros de Halloween personalizados para fiesta, salón o pedir dulces: ideas de diseño, qué poner dentro, precio y cuánto tardan en llegar antes del 31 de octubre.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-11-30",
    intro:
      "Halloween es una de las fechas en las que más se buscan dulceros en México, junto con Navidad y el Día del Niño. Un dulcero personalizado con el nombre del niño sirve para la fiesta del salón, para repartir en una fiesta de disfraces o incluso para salir a pedir dulces. Aquí tienes ideas de diseño, qué poner dentro, cuánto cuesta y los tiempos reales para que llegue antes del 31 de octubre.",
    sections: [
      {
        heading: "Qué dulcero de Halloween conviene",
        body: [
          "Para Halloween conviene un dulcero con el nombre de quien lo recibe y una temática de la temporada, en naranja, morado y negro. Sirve para la fiesta del salón, un cumpleaños de disfraces o salir a pedir dulces, y llega armado y vacío para que tú elijas qué lleva dentro.",
          "Nuestro dulcero es tipo lunch box, con asa, y la personalización incluye nombre y temática. El asa lo hace fácil de cargar, sea en una fiesta o de casa en casa.",
        ],
      },
      {
        heading: "Ideas de diseño",
        body: [
          "Los clásicos son calabazas, fantasmas, murciélagos, gatos negros y telarañas en naranja, morado y negro. Para los más pequeños funciona mejor una versión tierna, como fantasmitas sonrientes o calabazas con cara, que una que dé miedo. Si el dulcero lleva el nombre del niño, además se vuelve su caja para pedir dulces.",
          "Si ya tienes el disfraz o la decoración de la fiesta, mándanos una foto y adaptamos los colores del diseño. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
        ],
      },
      {
        heading: "Para la fiesta del salón o de la oficina",
        body: [
          "Para el salón, un mismo diseño con el nombre del grupo o de la escuela; para una oficina o negocio, un diseño de Halloween con tu logo. Cada uno se personaliza con nombre y temática, y puedes pedir la cantidad exacta de alumnos o invitados desde 10 piezas, sin paquetes cerrados.",
          "Suma 1 o 2 dulceros extra por si llega un invitado de último momento o se echa a perder alguno al llenarlos.",
        ],
      },
      {
        heading: "Qué poner dentro de un dulcero de Halloween",
        body: [
          "El dulcero llega vacío, así que tú decides el relleno. Funcionan los dulces envueltos de la temporada, galletas, gomitas y un detalle pequeño, como stickers del mismo diseño. Para niños muy pequeños, la FDA recomienda quitar chicles, cacahuates, dulces duros y juguetes pequeños, que son riesgo de asfixia.",
          "La FDA también indica revisar la etiqueta de los dulces envueltos si el niño tiene alguna alergia alimentaria. Si no conoces bien a los invitados, pregunta a los papás antes de comprar y arma un dulcero de prueba para calcular cuántos dulces necesitas. Para más ideas por edad, revisa la guía de qué poner en un dulcero.",
        ],
      },
      {
        heading: "Precio y cuántos pedir",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas, así que pides exactamente el número de invitados o alumnos. 10 dulceros son $${dulceroTotal(10)}, 20 son $${dulceroTotal(20)} y 30 son $${dulceroTotal(30)}. Arriba de 100 piezas es precio mayoreo: escríbenos por WhatsApp y te cotizamos.`,
          `Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Si estás en la zona metropolitana de Guadalajara, puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
        ],
      },
      {
        heading: "Cuándo pedirlos para que lleguen a tiempo",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional (o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara). Sumando el máximo de ambos son ${PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max} días hábiles, así que un pedido de los últimos días de octubre puede no llegar al 31. ${EVENT_LEAD.es}`,
          "Si tu evento es después del 31, por ejemplo un festival escolar o un convivio de noviembre, todavía estás a tiempo: un diseño de temporada en naranja y morado también sirve para esas fechas. Para noviembre revisa la guía de dulceros para Día de Muertos, y si ya piensas en posadas, la de dulceros navideños.",
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "ideas-de-dulceros-para-fiesta-infantil", "dulceros-dia-de-muertos-noviembre", "dulceros-navidenos-personalizados", "dulceros-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Los dulceros de Halloween incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Cuánto cuesta un dulcero de Halloween personalizado?",
        a: `Primeras 100 piezas: $${dulceroUnit} MXN por pieza, con pedido mínimo de 10. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Desde $${FREE_SHIPPING_THRESHOLD} el envío nacional es gratis.`,
      },
      {
        q: "¿Qué incluye la personalización?",
        a: "El nombre (del niño, del grupo o de tu empresa) y la temática que elijas, incluido el logo de tu marca. Te mandamos una prueba digital antes de producir.",
      },
      {
        q: "¿Cuánto tardan en llegar?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Qué no debo poner en el dulcero de un niño muy pequeño?",
        a: "La FDA recomienda quitar chicles, cacahuates, dulces duros y juguetes pequeños de la bolsa de los niños muy pequeños, porque son riesgo de asfixia.",
      },
      {
        q: "¿Qué hago si un niño tiene alergias?",
        a: "Según la FDA, si un niño tiene alergia alimentaria hay que revisar la etiqueta para confirmar que el alérgeno no esté presente. Pregunta a los papás antes de armar los dulceros.",
      },
    ],
    sources: [
      {
        label: "FDA: Halloween Food Safety Tips for Parents",
        url: "https://www.fda.gov/food/buy-store-serve-safe-food/halloween-food-safety-tips-parents",
      },
    ],
  },
  {
    slug: "cajas-bolsas-o-vasos-dulceros-cual-elegir",
    title: "Cajas, bolsas o vasos dulceros: cuál conviene para tu fiesta",
    metaTitle: "Cajas, bolsas o vasos dulceros: cuál elegir",
    description:
      "Cajas, bolsas o vasos dulceros: compara presentación, personalización, precio y tiempos para elegir el dulcero que mejor va con tu fiesta o evento.",
    category: "Guías",
    publishedAt: PUBLISHED,
    modifiedAt: "2026-12-03",
    intro:
      "Cuando buscas dulceros aparecen muchas opciones: bolsas, vasos dulceros, morralitos de tela y cajitas de cartón. Ninguna es mejor en todo; depende de la ocasión, la edad de los invitados y qué tanto quieres que el dulcero se vea como parte de la decoración. Esta comparación de cajas, bolsas o vasos dulceros te ayuda a decidir, con el precio, las medidas y los tiempos de nuestra caja personalizada para que compares con datos reales.",
    sections: [
      {
        heading: "Cajas, bolsas o vasos dulceros: qué comparar antes de decidir",
        body: [
          "Compara cuatro cosas: si se sostiene sola en la mesa, cuánta superficie tienes para personalizar, si llega lista para llenar y cuántas piezas necesitas. Una bolsa o un vaso resuelven la cantidad; una caja resuelve además la presentación. Define primero la ocasión y el número de invitados, y después el formato.",
          "Si el evento tiene mesa de dulces, fotos o una paleta de colores definida, la presentación pesa más. Si el dulcero se entrega en la puerta y se va directo al coche, pesa más que sea sencillo. Con niños pequeños, piensa también en que puedan cargarlo solos.",
        ],
        table: {
          headers: ["Formato", "Cuándo tiene sentido", "Personalización", "Punto a considerar"],
          rows: [
            ["Bolsa", "Fiestas muy grandes o relleno de otro dulcero", "Casi siempre con etiqueta o sticker al frente", "No se sostiene sola en la mesa"],
            ["Vaso dulcero de plástico", "Cuando buscas que se reutilice", "Difícil de personalizar con nombre", "Ocupa espacio"],
            ["Morralito de tela", "Cuando el segundo uso importa más", "Ponerle nombre encarece cada pieza", "Cuesta más"],
            ["Caja tipo lunch box", "Mesa de dulces y eventos con temática", "Nombre y temática en todo el diseño", "Pedido mínimo de 10 piezas en Yume"],
          ],
        },
      },
      {
        heading: "Bolsas para dulceros: cuándo sí funcionan",
        body: [
          "Las bolsas para dulceros son la opción más fácil de conseguir, pero no se sostienen solas en la mesa y casi siempre se personalizan solo con una etiqueta o un sticker al frente. Funcionan para fiestas muy grandes o como relleno dentro de otro dulcero.",
          "Si te quedas con bolsas, un sticker con el nombre y la temática ayuda a que se vean más cuidadas. Nuestros [stickers de vinil impermeable](/productos/stickers-vinil-impermeable) se piden desde 40 piezas, en tamaño chico (hasta 4 cm), mediano (de 5 a 6 cm) o grande (de 7 a 8 cm).",
          "Al pedirlos eliges corte troquelado o semitroquelado y acabado mate, brillante u holográfico. Si dudas entre los dos cortes, revisa la comparación de [troquelado y semitroquelado](/blog/troquelado-vs-semitroquelado-stickers).",
        ],
      },
      {
        heading: "Vasos dulceros y morralitos: reutilizables, con límites",
        body: [
          "Los vasos dulceros de plástico se reutilizan, pero ocupan espacio, son difíciles de personalizar con nombre y su temática suele ser genérica. Los morralitos de tela se ven bien y se vuelven a usar, aunque cuestan más y ponerles nombre encarece cada pieza. Tiene sentido elegirlos cuando el segundo uso importa más que la presentación.",
          "El punto a vigilar es la mesa: un vaso o un morralito no cubre un diseño completo con el nombre y la temática, así que el resultado depende más de lo que pongas alrededor.",
        ],
      },
      {
        heading: "Cajas dulceras tipo lunch box personalizadas",
        body: [
          "La caja dulcera tipo lunch box se sostiene sola, se ve ordenada en la mesa de dulces y se personaliza completa: el nombre y la temática ocupan todo el diseño, no solo una etiqueta. Tiene asa para que los niños la carguen y espacio para dulces y un detalle.",
          "En Yume hacemos nuestros [dulceros personalizados](/productos/dulceros-personalizados) de cartulina opalina, de 15.7 × 11.7 × 9.9 cm, con el nombre y la temática que elijas. Te llegan armados y vacíos, sin dulces, listos para llenar.",
        ],
      },
      {
        heading: "Para bodas, baby showers, bautizos y otros eventos",
        body: [
          "Para una boda, un baby shower o un bautizo conviene la caja personalizada: el diseño toma los colores del evento y el nombre o la fecha, y se ve como parte de la mesa de dulces. Para planners, es un detalle por evento con prueba digital y trato directo por WhatsApp.",
          "Mándanos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Si es para una empresa, puedes sumar tu logo. Si tu evento pide algo distinto a lo que describimos aquí, escríbenos por WhatsApp y lo revisamos contigo antes de que decidas.",
          "Para más ideas por ocasión, revisa las guías de [dulceros para eventos sociales](/blog/dulceros-para-eventos-sociales-boda-xv-baby-shower), [dulceros para bautizo y primera comunión](/blog/dulceros-para-bautizo-y-primera-comunion) y [dulceros para graduación](/blog/dulceros-para-graduacion). Si es para una boda, también tienes las guías de [mesa de dulces para boda](/blog/mesa-de-dulces-para-boda) y de [cuántos dulceros pedir para una boda](/blog/cuantos-dulceros-pedir-para-una-boda).",
        ],
      },
      {
        heading: "Cómo pedir tu caja dulcera personalizada",
        body: [
          "Para pedir tu caja dulcera personalizada, elige la cantidad desde 10 piezas, comparte el nombre y la temática, y revisa la prueba digital antes de que produzcamos. Si pides por WhatsApp, la producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total.",
          "En caso de defecto de fábrica hay cambio, sin reembolso. Avísanos dentro de las 48 horas posteriores a la entrega con fotos o video y envía el artículo de regreso, con el envío a tu cargo. Los detalles están en la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
      {
        heading: "Precio de los dulceros y cuántos pedir",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas. 10 dulceros son $${dulceroTotal(10)}, 20 son $${dulceroTotal(20)} y 30 son $${dulceroTotal(30)}. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Pides el número exacto de invitados, sin paquetes cerrados.`,
          `Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Si estás en la zona metropolitana de Guadalajara, puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
        ],
      },
      {
        heading: "Cuándo pedir tus dulceros para que lleguen a tiempo",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional (o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara). Cuenta hacia atrás desde la fecha de tu evento y deja margen para revisar la prueba.`,
          `${EVENT_LEAD.es}`,
          "Para decidir el relleno, en la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero) hay una lista por edad. Si estás en Guadalajara, mira también los [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Cuál elegir: caja, bolsa, vaso o morralito",
        body: [
          "Elige bolsa si necesitas algo sencillo para muchos invitados, vaso o morralito si buscas algo reutilizable, y caja personalizada si quieres que el dulcero combine con la fiesta, lleve el nombre del festejado y se vea como parte de la decoración. Es la opción que más luce en la mesa.",
          "Si es una fiesta infantil, revisa las [ideas de dulceros para fiesta infantil](/blog/ideas-de-dulceros-para-fiesta-infantil) y, cuando estés listo, entra a los [dulceros personalizados](/productos/dulceros-personalizados) para elegir tu cantidad.",
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: [
      "ideas-de-dulceros-para-fiesta-infantil",
      "que-poner-en-un-dulcero",
      "dulceros-personalizados-guadalajara",
      "dulceros-para-eventos-sociales-boda-xv-baby-shower",
      "dulceros-para-bautizo-y-primera-comunion",
      "dulceros-para-graduacion",
      "cuantos-dulceros-pedir-para-una-boda",
      "mesa-de-dulces-para-boda",
    ],
    faq: [
      {
        q: "¿Qué es mejor para dulceros: caja, bolsa o vaso?",
        a: "Depende de la ocasión. La bolsa es sencilla para grupos grandes, el vaso y el morralito se reutilizan, y la caja personalizada se sostiene sola, lleva nombre y temática en todo el diseño y se ve como parte de la decoración.",
      },
      {
        q: "¿Cuánto cuesta un dulcero personalizado?",
        a: `Primeras 100 piezas: $${dulceroUnit} MXN por pieza, con pedido mínimo de 10. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp.`,
      },
      {
        q: "¿Qué medidas y material tiene la caja?",
        a: "Mide 15.7 × 11.7 × 9.9 cm, tiene asa y es de cartulina opalina. Llega armada.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. La caja llega armada y vacía, lista para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Qué incluye la personalización?",
        a: "El nombre (del festejado, del grupo o de tu empresa) y la temática que elijas, incluido tu logo si es para un negocio. Te enviamos una prueba digital antes de producir.",
      },
      {
        q: "¿Cuántos dulceros puedo pedir como mínimo?",
        a: "El pedido mínimo es de 10 piezas. Pides el número exacto de invitados, sin paquetes cerrados.",
      },
      {
        q: "¿Cuánto tardan en llegar?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional.`,
      },
      {
        q: "¿Puedo recoger mi pedido en Guadalajara?",
        a: `Sí. En la zona metropolitana de Guadalajara puedes recogerlo por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca, con ${PICKUP_EXTRA_DAYS} día hábil extra después de la producción.`,
      },
    ],
  },
  {
    slug: "cuantos-souvenirs-pedir-por-evento",
    title: "Cuántos souvenirs pedir por evento: guía por tipo de fiesta",
    metaTitle: "Cuántos souvenirs pedir por evento: guía por fiesta",
    description:
      "Cuántos souvenirs pedir por evento: cómo contar en bodas, XV años, bautizos y fiestas infantiles, qué margen usar y cuándo cerrar la cifra final.",
    category: "Guías",
    publishedAt: "2026-11-07",
    modifiedAt: "2026-12-03",
    intro:
      "Si organizas un evento, o varios a la vez, la pregunta de cuántos souvenirs pedir aparece siempre antes de cerrar el pedido. Pedir de menos deja a un invitado sin su recuerdo, y pedir de más sube el costo sin necesidad. Aquí tienes cómo contar según el tipo de fiesta, una fórmula para tu hoja de cálculo, ejemplos con total en dulceros y el momento de cerrar la cifra final.",
    sections: [
      {
        heading: "Cuántos souvenirs pedir por evento: la regla base",
        body: [
          "Parte de los invitados confirmados y súmale un margen pequeño. Como referencia general, en eventos de adultos calcula 1.1 souvenirs por invitado, es decir, 10% extra, para cubrir a un acompañante no anotado o una pieza que se rompe. En cumpleaños infantiles cuenta 1 por niño y suma dos o tres.",
          "Estas referencias cubren dos casos: eventos de adultos y cumpleaños infantiles. Para bodas, XV años, bautizos, baby showers y eventos de empresa no encontramos una regla verificable en fuentes abiertas, así que no te damos una cifra inventada. En esos casos la decisión es de tu evento: qué unidad cuentas y cuánto margen te da tranquilidad.",
          "El margen de 10% tiene una lógica fácil de entender: cubre a alguien que llega sin haber avisado o una pieza que no sale como esperabas. Si tu lista ya está cerrada y confirmada, el margen puede ser pequeño. Si todavía faltan respuestas, conviene tenerlas antes de calcular.",
        ],
      },
      {
        heading: "Invitados confirmados o invitados totales: cuál contar",
        body: [
          "Cuenta los invitados confirmados, no la lista total de invitaciones enviadas. La lista total incluye a quienes tal vez no asistan, y producir de más sube el costo sin necesidad. Guarda dos cifras separadas en tu hoja: invitados confirmados y piezas a producir, calculada a partir de la primera.",
          "Imagina una boda con 120 invitaciones enviadas y 90 confirmaciones. Tu punto de partida son los 90, no los 120. Con la referencia de 1.1 para adultos, 90 por 1.1 son 99 piezas. Si después llegan más confirmaciones, actualizas la primera cifra y recalculas la segunda, sin tocar el resto de tu hoja.",
          "Separar las dos cifras también ayuda a hablar con tu cliente. Él piensa en personas y tú piensas en piezas. Cuando ambos ven cuántos son los confirmados y cuántas son las piezas, es más fácil explicar por qué el pedido no coincide exactamente con la lista.",
        ],
      },
      {
        heading: "Tabla por tipo de fiesta: cómo contar en cada evento",
        body: [
          "La tabla indica qué unidad conviene contar en cada tipo de evento. Como referencia general, se indican cifras de margen para adultos y cumpleaños infantiles. En bodas, XV años, bautizos, baby showers y eventos de empresa, la unidad y el margen los acuerdas con tu cliente antes de producir.",
          "En un cumpleaños infantil la unidad es el niño. Con 25 niños confirmados, la referencia da 25 más dos o tres, es decir, entre 27 y 28 piezas.",
          "En una boda, un XV años o un bautizo suelen llegar familias completas. Por eso la pregunta no es solo cuántas personas asisten, sino si un recuerdo alcanza para toda la familia o cada persona recibirá el suyo. Esa decisión depende del estilo del evento y del presupuesto, y la tomas con tu cliente.",
          "Si tu evento es una boda, también tienes la guía de [dulceros para tu boda](/blog/cuantos-dulceros-pedir-para-una-boda) y la de [souvenirs de boda personalizados](/blog/souvenirs-de-boda-personalizados).",
        ],
        table: {
          headers: ["Tipo de fiesta", "Cómo contar", "Margen de referencia"],
          rows: [
            ["Boda", "Por invitado, pareja o familia, según lo acuerdes con tu cliente", "Sin regla verificable. Si cuentas por invitado adulto, referencia de 1.1"],
            ["XV años", "Por invitado, pareja o familia, según lo acuerdes con tu cliente", "Sin regla verificable. Si cuentas por invitado adulto, referencia de 1.1"],
            ["Bautizo", "Por invitado o por familia, según el evento", "Sin regla verificable. Si cuentas por invitado adulto, referencia de 1.1"],
            ["Baby shower", "Por invitado o por familia, según el evento", "Sin regla verificable. Si cuentas por invitado adulto, referencia de 1.1"],
            ["Cumpleaños infantil", "Por niño", "1 por niño y 2 o 3 extra a mano"],
            ["Evento de empresa", "Por asistente confirmado", "Sin regla verificable. Si cuentas por asistente adulto, referencia de 1.1"],
          ],
        },
      },
      {
        heading: "Fórmula para planners: de la lista confirmada a las piezas a producir",
        body: [
          "Piezas a producir es igual a las unidades confirmadas por el factor de margen. La unidad puede ser invitado, pareja, familia o niño. Con 80 invitados adultos confirmados y el factor de 1.1 salen 88 piezas. Usa una fila por evento en tu hoja, con su propio tipo de fiesta, unidad y factor.",
          "Así cada evento tiene su propia cifra y no arrastras el margen de uno a otro. Las columnas mínimas son cuatro: tipo de fiesta, unidad de conteo, confirmados y factor. La quinta, piezas a producir, se calcula sola.",
          "Para decidir qué lleva cada pieza, revisa la guía de [qué poner en un dulcero](/blog/que-poner-en-un-dulcero). Si tu cliente prefiere otro detalle, como [stickers de vinil personalizados](/productos/stickers-vinil-impermeable), la fórmula es la misma: cuenta primero y aplica el margen después. También puedes ver [dulceros personalizados en Guadalajara](/blog/dulceros-personalizados-guadalajara).",
        ],
      },
      {
        heading: "Qué acordar con tu cliente antes de producir",
        body: [
          "Acuerda por escrito tres cosas: qué unidad se cuenta (invitado, pareja, familia o niño), cuál es la fecha de cierre de la lista de confirmados y quién aprueba la prueba digital. Con esas tres decisiones, la cifra de piezas deja de cambiar y tu cliente sabe qué esperar.",
          "En un evento de empresa, define también si los asistentes incluyen a invitados de clientes y si habrá registro previo, porque de ahí sale la lista confirmada. En una boda o un XV años, aclara si el recuerdo es para cada persona o para cada familia.",
          "Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas. Si coordinas pedidos para tus clientes, revisa cómo funciona la [prueba digital para planners](/blog/prueba-digital-pedido-evento-planners) y el [checklist de pedido](/blog/checklist-planners-pedido-detalles-evento).",
        ],
      },
      {
        heading: "¿Cuándo cerrar la cifra final de piezas?",
        body: [
          "Cierra la cifra final cuando tu cliente tenga la lista de confirmados definitiva y apruebe la prueba digital, porque los días de producción se cuentan desde esa aprobación. Antes de eso, sigue ajustando tu hoja y confirma por WhatsApp cualquier duda.",
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. Con esos plazos, deja la lista de confirmados cerrada con margen antes de la fecha del evento. ${EVENT_LEAD.es}`,
          "Para bodas, puedes planear la fecha con la guía de [cuándo pedir souvenirs de boda](/blog/cuando-pedir-souvenirs-de-boda).",
        ],
      },
      {
        heading: "Precio de los dulceros según tu cantidad",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas, así que puedes pedir la cantidad que calculaste. Arriba de 100 piezas es precio mayoreo: escríbenos por WhatsApp y te cotizamos. Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis.`,
          `La tabla convierte varios ejemplos de conteo en un total, con la referencia de 1.1 para adultos y de 2 o 3 extra para niños. Puedes ver el detalle de los [dulceros personalizados](/productos/${DULCERO}) y elegir la cantidad exacta que salió de tu fórmula.`,
        ],
        table: {
          headers: ["Confirmados", "Piezas a producir", "Total en dulceros"],
          rows: [
            ["25 niños", "27 a 28", `$${dulceroTotal(27)} a $${dulceroTotal(28)} MXN`],
            ["30 adultos", "33", `$${dulceroTotal(33)} MXN`],
            ["50 adultos", "55", `$${dulceroTotal(55)} MXN`],
            ["80 adultos", "88", `$${dulceroTotal(88)} MXN`],
            ["90 adultos", "99", `$${dulceroTotal(99)} MXN`],
          ],
        },
      },
      {
        heading: "Cómo pedir tus souvenirs: prueba, pago y entrega",
        body: [
          "Para pedir, elige la cantidad que calculaste y revisa la prueba digital antes de que se produzca. Si pides por WhatsApp, la producción empieza con un anticipo del 50%. Si compras en línea, se cobra el total. La personalización del dulcero incluye el nombre y la temática que elijas.",
          `El dulcero es tipo lunch box, con asa. Si estás en la zona metropolitana de Guadalajara, puedes recoger tu pedido por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca.`,
          "En caso de un defecto de fábrica, solo hay cambio, sin reembolso. Avisa dentro de las 48 horas de la entrega con fotos o video y envía el artículo de regreso, con el envío a tu cargo. Consulta la [política de devoluciones](/politica-de-devoluciones).",
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["que-poner-en-un-dulcero", "cuantos-dulceros-pedir-para-una-boda", "cuando-pedir-souvenirs-de-boda", "dulceros-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Cuántos souvenirs pido para 60 invitados adultos confirmados?",
        a: "Con la referencia general de 1.1 por invitado adulto, 60 confirmados dan 66 piezas.",
      },
      {
        q: "¿Cuántos souvenirs pido para una fiesta de 15 niños?",
        a: "Con la referencia de 1 por niño y 2 o 3 extra, salen entre 17 y 18 piezas.",
      },
      {
        q: "¿Puedo pedir una cantidad de dulceros como 33 o 66?",
        a: "Sí. A partir del pedido mínimo puedes escribir cualquier número entero de piezas, sin ajustarlo a paquetes cerrados.",
      },
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Puedo poner el logo de mi empresa en los dulceros?",
        a: "Sí. Para un evento de empresa, la personalización puede llevar el nombre de tu negocio y tu logo.",
      },
      {
        q: "¿Los stickers de vinil sirven si prefiero otro recuerdo?",
        a: "Puedes pedirlos con tu diseño, personaje o foto. El mínimo es de 40 piezas y el precio depende del tamaño.",
      },
    ],
  },
  {
    slug: "dulceros-dia-de-muertos-noviembre",
    title: "Dulceros para Día de Muertos y noviembre: ideas para el salón y la fiesta",
    metaTitle: "Dulceros para Día de Muertos y noviembre: ideas",
    description:
      "Ideas de dulceros personalizados para Día de Muertos y noviembre: diseños para el salón y la fiesta, qué poner dentro, cuántos pedir y cuándo hacerlo.",
    category: "Guías",
    publishedAt: "2026-10-28",
    intro:
      "Noviembre abre con Día de Muertos y sigue con festivales escolares, cumpleaños y convivios antes de que empiece la temporada de posadas. Un dulcero con nombre y una temática de la temporada convierte los dulces de siempre en un detalle que se ve pensado. Aquí tienes ideas de diseño para el salón y la fiesta, qué poner dentro, cuánto cuesta y, sobre todo, con cuánto tiempo pedirlos.",
    sections: [
      {
        heading: "Qué dulcero conviene para Día de Muertos y noviembre",
        body: [
          "Para Día de Muertos y noviembre conviene un dulcero con el nombre de quien lo recibe y una temática de la temporada, como flores, recortes de papel o calaveritas, en tonos naranja, morado y rosa. Sirve igual para el salón, la fiesta familiar o el convivio de la oficina, y llega armado y vacío para que tú elijas qué lleva dentro.",
          "Si lo vas a dar en un negocio o en la escuela, puedes sumar el nombre del grupo, el de la escuela o tu logo. Nuestro dulcero es tipo lunch box, con asa, y la personalización incluye nombre y temática.",
        ],
      },
      {
        heading: "Una fecha con tradición: qué dice la UNESCO",
        body: [
          "La UNESCO inscribió en 2008 la festividad indígena dedicada a los muertos en México en la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad. Según su ficha, se celebra cada año de finales de octubre a principios de noviembre, y las familias preparan los platillos favoritos de sus difuntos y adornan con flores y recortes de papel.",
          "Por eso conviene pensar el diseño con respeto: colores cálidos, flores, papel recortado y el nombre bien visible funcionan mejor que una imagen de miedo. Si el dulcero es para un festival escolar, un diseño amable y colorido es lo más fácil de acertar con niños de todas las edades.",
        ],
      },
      {
        heading: "Ideas de diseño para el salón y la fiesta",
        body: [
          "Para el salón, lo más práctico es un solo diseño para todo el grupo con el nombre de la escuela o del salón y una temática de Día de Muertos en colores vivos. Para una fiesta familiar o un cumpleaños en noviembre, el mismo diseño con el nombre del festejado se siente más personal.",
          "Para el convivio de una oficina o un negocio, usa los colores de tu marca con un detalle de temporada y tu logo, así se ve festivo sin perder tu imagen. Si quieres que el dulcero siga siendo útil después de noviembre, un diseño solo con colores y nombre también sirve para otras fiestas.",
          "Mándanos una foto de la invitación o de la decoración y adaptamos el diseño a esos colores. Antes de producir te enviamos una prueba digital, y nada se produce hasta que la apruebas.",
        ],
      },
      {
        heading: "Qué poner dentro de un dulcero de noviembre",
        body: [
          "El dulcero llega vacío, sin dulces, así que tú decides el relleno. Para esta temporada funcionan las calaveritas de azúcar o de chocolate, los dulces tradicionales mexicanos, las galletas, las gomitas y un detalle pequeño como stickers del mismo diseño.",
          "Para preescolar, evita dulces duros y piezas pequeñas que se puedan tragar. Pregunta por alergias antes de comprar (cacahuate y chocolate son las más comunes) y arma uno de prueba para calcular cuánto necesitas. Si buscas más ideas por edad, revisa la guía de qué poner en un dulcero.",
        ],
      },
      {
        heading: "Precio y cuántos pedir",
        body: [
          `Primeras 100 piezas: $${dulceroUnit} MXN por dulcero, con pedido mínimo de 10 piezas, así que pides exactamente el número de invitados o alumnos. 10 dulceros son $${dulceroTotal(10)}, 20 son $${dulceroTotal(20)} y 30 son $${dulceroTotal(30)}. Arriba de 100 piezas es precio mayoreo: escríbenos por WhatsApp y te cotizamos.`,
          `Desde $${FREE_SHIPPING_THRESHOLD} de compra el envío nacional es gratis. Si estás en la zona metropolitana de Guadalajara, puedes recogerlos por $${CASABLANCA_PRICE} en cualquiera de las ${CASABLANCA_BRANCHES.length} sucursales de paquetería Casa Blanca. Suma 1 o 2 extra por si llega un invitado de último momento.`,
        ],
      },
      {
        heading: "Cuándo pedirlos para que lleguen a tiempo",
        body: [
          `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba digital, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional (o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara). Con esos tiempos, un pedido hecho a finales de octubre ya no llega para el 1 y 2 de noviembre. ${EVENT_LEAD.es}`,
          "Si tu evento es en las semanas siguientes, como un festival escolar, un cumpleaños o un convivio de fin de mes, pídelos cuanto antes. Y si ya estás pensando en posadas, el mismo pedido puede cubrir ambas fechas con un diseño de colores neutros; para uno navideño revisa la guía de dulceros navideños.",
        ],
      },
    ],
    relatedProductSlugs: [DULCERO, "stickers-vinil-impermeable"],
    relatedBlogSlugs: ["dulceros-de-halloween", "que-poner-en-un-dulcero", "dulceros-navidenos-personalizados", "dulceros-personalizados-guadalajara"],
    faq: [
      {
        q: "¿Los dulceros incluyen dulces?",
        a: "No. El dulcero llega armado y vacío, listo para llenar con los dulces o detalles que tú elijas.",
      },
      {
        q: "¿Cuánto cuesta un dulcero personalizado?",
        a: `Primeras 100 piezas: $${dulceroUnit} MXN por pieza, con pedido mínimo de 10. Arriba de 100 piezas es precio mayoreo y se cotiza por WhatsApp. Desde $${FREE_SHIPPING_THRESHOLD} el envío nacional es gratis.`,
      },
      {
        q: "¿Qué incluye la personalización?",
        a: "El nombre (del festejado, del grupo o de tu empresa) y la temática que elijas, incluido el logo de tu marca. Te mandamos una prueba digital antes de producir.",
      },
      {
        q: "¿Cuánto tardan en llegar?",
        a: `La producción toma de ${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días hábiles después de aprobar la prueba, más ${NATIONAL_TRANSIT_DAYS.min} a ${NATIONAL_TRANSIT_DAYS.max} días de envío nacional, o ${PICKUP_EXTRA_DAYS} día hábil si recoges en una sucursal Casa Blanca de Guadalajara. ${EVENT_LEAD.es}`,
      },
      {
        q: "¿Cuándo se celebra el Día de Muertos?",
        a: "Según la ficha de la UNESCO, la festividad indígena dedicada a los muertos se celebra cada año de finales de octubre a principios de noviembre.",
      },
    ],
    sources: [
      {
        label: "UNESCO: Fiesta indígena dedicada a los muertos (Lista Representativa del Patrimonio Cultural Inmaterial, 2008)",
        url: "https://ich.unesco.org/en/RL/indigenous-festivity-dedicated-to-the-dead-00054",
      },
    ],
  },
];
