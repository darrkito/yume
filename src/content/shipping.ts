// Real local pickup option for Guadalajara-area customers via Casa Blanca,
// a small ZMG parcel network with branch-to-branch drop-off/pickup — not a
// courier Yume has an API integration with. Real price ($20 MXN) and real
// branch addresses/hours, verified against cbpaqueteria.com in 2026-09.
export const CASABLANCA_PRICE = 20;

// National paquetería shipping — a flat estimate (actual carrier cost varies
// by destination/weight), charged at checkout same as the Casa Blanca
// surcharge rather than left as an after-the-fact WhatsApp negotiation.
export const NATIONAL_SHIPPING_PRICE = 199;

// Free national shipping above this cart subtotal (items only, before any
// delivery surcharge). Derived from real margin math, not a round guess:
// at ~40% gross margin (materials only, not labor), $750 leaves ~$101
// profit even after absorbing the real $199 shipping cost, still above
// the ~$498 pure break-even point (0.40 x 497.5 = 199). Since 2026-10-06 the
// same threshold also makes Casa Blanca pickup ($20 below it) free (owner decision).
export const FREE_SHIPPING_THRESHOLD = 750;

export interface CasablancaBranch {
  id: string;
  name: string;
  address: string;
  hours: string;
}

export const CASABLANCA_BRANCHES: CasablancaBranch[] = [
  { id: "juarez", name: "Juárez (matriz)", address: "Pedro Moreno 776 int. B, Col. Centro (frente al Parque Rojo)", hours: "L-V 11:00-20:00 · Sáb 10:00-17:00 · Dom 11:00-15:00" },
  { id: "aviacion", name: "Aviación", address: "Av. Base Aérea #980, Col. Nuevo México, Zapopan", hours: "L-V 11:00-19:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "periferico-norte", name: "Periférico Norte", address: "Calzada Federalismo #690 (detrás de la estación Periférico Norte)", hours: "L-V 11:00-20:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "sur", name: "Sur", address: "Av. Cristóbal Colón 6030, Local 6, Santa María Tequepexpan", hours: "L-V 11:00-19:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "oblatos", name: "Oblatos", address: "Av. Artesanos 1135 L1 (zona Circunvalación Oblatos)", hours: "L-V 11:00-19:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "tetlan", name: "Tetlán", address: "Av. Presa Laurel #118 Local 4, Plaza Victoria", hours: "L-V 11:00-18:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "tonala", name: "Tonalá", address: "Calle Nicolás Bravo #40 D, Tonalá Centro", hours: "L-V 11:00-18:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "tlaquepaque-parian", name: "Tlaquepaque-Parían", address: "Av. Río Nilo #2329, Local 2 PB, Plaza Cumbres", hours: "L-V 11:00-18:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "tlajomulco", name: "Tlajomulco", address: "C.C. San Sebastián #1915-1 Local F2 (arriba de Coppel)", hours: "L-V 11:00-18:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "tesistan", name: "Tesistán", address: "Av. Palmas #3420, Palermo, Zapopan (esq. Carretera Colotlán)", hours: "L-V 11:00-19:00 · Sáb 11:00-17:00 · Dom cerrado" },
  { id: "zapopan-centro", name: "Zapopan Centro", address: "Av. Hidalgo #241, Zapopan", hours: "L-V 11:00-19:00 · Sáb 11:00-17:00 · Dom cerrado" },
];

export const getCasablancaBranch = (id: string) => CASABLANCA_BRANCHES.find((b) => b.id === id);

export type DeliveryMethod = "envio_nacional" | "recoleccion_casablanca";

// Pure lookup, safe to import from client components (e.g. to show the
// surcharge in the order summary) — kept out of orders.ts, which imports
// the server-only Supabase client and must never reach a client bundle.
// `subtotal` is the cart's items total (before any delivery surcharge).
export function deliverySurcharge(method: DeliveryMethod, subtotal: number): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0; // free for home delivery and Casa Blanca pickup alike
  return method === "recoleccion_casablanca" ? CASABLANCA_PRICE : NATIONAL_SHIPPING_PRICE;
}

// Business-day math for the "if you approve today" delivery estimate: the
// same 3-5 day production + 2-5 day national shipping already promised in
// the copy (UI.factTiming). Weekends are skipped; national holidays are not,
// which is why the UI words it as an estimate.
export const EVENT_LEAD_WEEKS = { min: 3, max: 4 };
export const WHATSAPP_DEPOSIT_PCT = 50;
export const EVENT_LEAD = { es: `Para pedidos de evento, pide con al menos ${EVENT_LEAD_WEEKS.min} a ${EVENT_LEAD_WEEKS.max} semanas de anticipación para alcanzar a producirlos.`, en: `For event orders, order at least ${EVENT_LEAD_WEEKS.min} to ${EVENT_LEAD_WEEKS.max} weeks ahead so we have time to produce them.` };

export const PRODUCTION_DAYS = { min: 3, max: 5 };
export const NATIONAL_TRANSIT_DAYS = { min: 2, max: 5 };

export function addBusinessDays(from: Date, days: number): Date {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) left--;
  }
  return d;
}

export function estimateNationalDelivery(from: Date): { from: Date; to: Date } {
  return {
    from: addBusinessDays(from, PRODUCTION_DAYS.min + NATIONAL_TRANSIT_DAYS.min),
    to: addBusinessDays(from, PRODUCTION_DAYS.max + NATIONAL_TRANSIT_DAYS.max),
  };
}

// Casa Blanca pickup: production plus one business day to reach the branch
// (owner-confirmed 2026-09-30).
export const PICKUP_EXTRA_DAYS = 1;

export function estimateCasablancaPickup(from: Date): { from: Date; to: Date } {
  return {
    from: addBusinessDays(from, PRODUCTION_DAYS.min + PICKUP_EXTRA_DAYS),
    to: addBusinessDays(from, PRODUCTION_DAYS.max + PICKUP_EXTRA_DAYS),
  };
}
