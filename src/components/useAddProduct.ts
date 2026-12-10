"use client";

import { useCart, type CartItem } from "@/components/CartContext";
import { cartItemLabel, getProduct, MAX_PIECES, optionSuffix, pieceCount, resolvePrice, withPieces, type Product } from "@/content/products";
import { cartItemLabelEn } from "@/content/products.en";
import type { Lang } from "@/lib/i18n";

/** The cart line for a product + option, labeled in the page's language. */
export function cartLine(product: Product, variantId: string | undefined, lang: Lang) {
  return {
    slug: product.slug,
    name: lang === "en" ? cartItemLabelEn(product, variantId) : cartItemLabel(product, variantId),
    price: resolvePrice(product, variantId),
    variantId,
  };
}

/** A saved cart line's name in the language of the page showing it. The name
 * stored at add time is in whatever language the shopper was browsing then,
 * so switching ES/EN would otherwise leave lines in the wrong language. */
export function itemName(item: CartItem, lang: Lang): string {
  const product = getProduct(item.slug);
  if (!product) return item.name;
  return lang === "en" ? cartItemLabelEn(product, item.variantId) : cartItemLabel(product, item.variantId);
}

// Per-piece products (stickers) keep ONE cart line whose piece count grows:
// adding 300 twice gives "600 piezas" priced on the graduated per-piece brackets, not two
// separate 300-piece lines. Everything else adds `units` of the option.
export function useAddProduct(lang: Lang) {
  const { items, addItem, replaceLine } = useCart();

  return (product: Product, variantId: string | undefined, units = 1) => {
    const pieces = pieceCount(product, variantId);
    // Same cut and finish merge into one growing line; a different one is its own line.
    const existing = pieces === null ? undefined : items.find((i) => i.slug === product.slug && optionSuffix(i.variantId) === optionSuffix(variantId));
    if (pieces === null || !existing) {
      addItem(cartLine(product, variantId, lang), units);
      return;
    }
    const had = (pieceCount(product, existing.variantId) ?? 0) * existing.qty;
    const total = Math.min(MAX_PIECES, had + pieces * units);
    replaceLine(existing, cartLine(product, withPieces(variantId, total), lang), 1, true);
  };
}
