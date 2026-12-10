// Run: npx tsx scripts/check-pricing.ts
// Guards the per-piece pricing that product pages, the cart and checkout
// all share: presets, typed counts, and the server-side validation.
import assert from "node:assert";
import { getProduct, isValidVariant, resolvePrice, tieredPrice } from "../src/content/products";
import { validateCartItems } from "../src/lib/mercadopago";

const vinyl = getProduct("stickers-vinil-impermeable")!;
const logo = getProduct("stickers-logo-personalizado")!;
// Sticker variants carry cut + finish since lineOptions ("437|troquelado|mate").
const S = (pieces: string, finish = "mate") => `${pieces}|troquelado|${finish}`;

assert.equal(resolvePrice(vinyl, S("40")), 220);
assert.equal(resolvePrice(vinyl, S("100")), 508);
assert.equal(resolvePrice(vinyl, "100|troquelado|mate|mediano"), 737);
assert.equal(resolvePrice(vinyl, "600|troquelado|mate|grande"), 5125.80);
assert.equal(resolvePrice(logo, S("50")), 250);
assert.equal(resolvePrice(logo, S("100")), 458);
assert.equal(resolvePrice(logo, "100|troquelado|mate|mediano"), 687);
assert.equal(resolvePrice(vinyl, S("437")), 1687.5);
for (const product of [vinyl, logo]) {
  for (const tiers of Object.values(product.sizeTiers!)) {
    for (const n of [79, 80, 81, 499, 500, 501]) {
      const rate = tiers.brackets.filter((bracket) => bracket.from <= n).at(-1)!.rate;
      assert.equal(Math.round((tieredPrice(tiers, n) - tieredPrice(tiers, n - 1)) * 100), Math.round(rate * 100));
    }
    for (let n = tiers.baseQty; n <= 1000; n++) assert.ok(tieredPrice(tiers, n + 1) > tieredPrice(tiers, n));
  }
}
assert.equal(isValidVariant(vinyl, S("39")), false); // below minimum
assert.equal(isValidVariant(vinyl, "12.5"), false);
assert.equal(isValidVariant(vinyl, "100"), false); // bare count without cut/finish is rejected
assert.equal(resolvePrice(vinyl, S("100", "holografico")), 558); // holographic +$0.50 per piece
assert.equal(isValidVariant(vinyl, "10001"), false);
assert.equal(isValidVariant(getProduct("recetario-medico-personalizado")!, "500"), false);

const [line] = validateCartItems([{ slug: vinyl.slug, qty: 1, variantId: S("437"), price: 1 }]);
assert.equal(line.price, 1687.5); // server ignores the client's price
assert.throws(() => validateCartItems([{ slug: vinyl.slug, qty: 1, variantId: S("20") }]));
assert.throws(() => validateCartItems([{ slug: vinyl.slug, qty: 5000, variantId: S("40") }]));

// Dulceros: flat $75 per piece, minimum 10, no wholesale step.
const dulcero = getProduct("dulceros-personalizados")!;
assert.equal(dulcero.price, 750); // 10 pieces, the "Desde" price
assert.equal(resolvePrice(dulcero, "10"), 750);
assert.equal(resolvePrice(dulcero, "13"), 975);
assert.equal(resolvePrice(dulcero, "200"), 15000);
assert.equal(dulcero.variants!.length, 20); // presets 10..200 by 10
assert.equal(dulcero.variants!.at(-1)!.id, "200");
assert.equal(resolvePrice(dulcero, "13"), 975); // custom counts stay valid
assert.equal(isValidVariant(dulcero, "9"), false);
const [dLine] = validateCartItems([{ slug: dulcero.slug, qty: 1, variantId: "12", price: 1 }], {
  personalization: { [dulcero.slug]: { name: "Sofía", theme: "Unicornios" } }, // required for dulceros
});
assert.equal(dLine.price, 900);

console.log("pricing checks OK");

const tattoo = getProduct("tatuajes-temporales-personalizados")!;
for (const [qty, price] of [[40, 300], [100, 750], [200, 1498.7], [1000, 6458], [1500, 9207.5]]) {
  assert.equal(resolvePrice(tattoo, String(qty)), price);
}
assert.equal(isValidVariant(tattoo, "39"), false);
assert.equal(tattoo.requiresImage, true);
for (let n = 40; n <= 4000; n++) assert.ok(tieredPrice(tattoo.tiers!, n + 1) > tieredPrice(tattoo.tiers!, n));
const [tattooLine] = validateCartItems([{ slug: tattoo.slug, qty: 1, variantId: "200", price: 1 }]);
assert.equal(tattooLine.price, 1498.7);
