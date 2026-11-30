import { EVENT_LEAD } from "@/content/shipping";
import type { Metadata } from "next";
import { Mail, MapPin, AtSign, Phone } from "lucide-react";
import { SITE, waLink } from "@/content/site";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ShopCta } from "@/components/ShopCta";

export const metadata: Metadata = pageMetadata({
  title: "Contacto: Cotiza tu Papelería Personalizada",
  description: "Contacta a Yume por WhatsApp, correo o Instagram para cotizar tu papelería o artículos personalizados. Envíos a todo México desde Guadalajara.",
  path: "/contacto",
});

export default function ContactoPage() {
  const breadcrumb = breadcrumbSchema("/contacto", [{ name: "Inicio", url: "/" }, { name: "Contacto" }]);
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="animate-fade-up font-display text-4xl text-ink sm:text-5xl">Cotiza tu producto personalizado</h1>
      <p className="animate-fade-up animate-fade-up-2 mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">
        La forma más rápida de cotizar es por WhatsApp: cuéntanos qué necesitas (recetario, etiquetas, stickers, cantidad, diseño) y te respondemos con precio y siguientes pasos.
      </p>

      <div className="mt-12 space-y-6">
        <a
          href={waLink("Hola, quiero cotizar un producto de Yume.\n\nProducto:\nCantidad:\n¿Ya tengo diseño? (sí / no):")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-soft btn-soft-solid gap-2"
        >
          <WhatsAppIcon size={20} />
          Cotizar por WhatsApp
        </a>
        <a
          href={`tel:+${SITE.whatsappNumber}`}
          className="flex min-h-11 items-center gap-2 text-sm text-ink-soft transition-colors hover:text-brand"
        >
          <Phone size={18} aria-hidden="true" />
          {SITE.phoneDisplay}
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
          {SITE.city}, {SITE.state}, México. Envíos a todo el país, recolección en punto Casa Blanca (Guadalajara).
        </p>
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <h2 className="font-display text-xl text-ink">Sobre los tiempos de entrega</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Cada pieza se produce sobre pedido: normalmente 3-5 días de producción después de que apruebas tu prueba digital, más 2-5 días de envío (o recoges en Casa Blanca, Guadalajara). {EVENT_LEAD.es} Si tienes una fecha límite, escríbenos por WhatsApp y te confirmamos si llegamos. Excepción: las placas y stands NFC para reseñas de Google se hacen sobre pedido y están sujetos a disponibilidad; por la alta demanda pueden tardar de 2 a 3 semanas de producción, así que conviene preguntar disponibilidad.
        </p>
      </div>
      <ShopCta lang="es" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </section>
  );
}
