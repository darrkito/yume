import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { TattooPage } from "@/components/TattooPage";

export const metadata: Metadata = pageMetadata({
  title: "Custom Temporary Tattoos in Guadalajara",
  description:
    "Temporary tattoos with your logo or design, in 5 x 5 cm. Skin-safe inks, 2-3 business day production after proof approval. From $7.50 each, buy online.",
  path: "/en/products/custom-temporary-tattoos",
  lang: "en",
});

export default function Page() {
  return <TattooPage lang="en" />;
}
