// Run: npx tsx scripts/check-blog-tables.ts
// Blog tables must come from the catalog (never typed by hand) and every
// post with a table must carry a modifiedAt.
import assert from "node:assert";
import { blogPosts } from "../src/content/blog";
import { blogPostsEn } from "../src/content/blog.en";
import { getProduct, tieredPrice } from "../src/content/products";

for (const [lang, posts] of [["es", blogPosts], ["en", blogPostsEn]] as const) {
  const where = posts.find((p) => p.sections.some((s) => s.table?.headers.length === 5 && s.table.rows.some((row) => row[0] === (lang === "es" ? "Etiquetas con tu logo" : "Logo labels"))));
  assert.ok(where, `${lang}: price table post present`);
  assert.ok(where.modifiedAt, `${lang}: modifiedAt set`);
  const table = where.sections.find((s) => s.table?.headers.length === 5 && s.table.rows.some((row) => row[0] === (lang === "es" ? "Etiquetas con tu logo" : "Logo labels")))!.table!;
  for (const row of table.rows) {
    const slug = row[0] === (lang === "es" ? "Etiquetas con tu logo" : "Logo labels") ? "stickers-logo-personalizado" : "stickers-vinil-impermeable";
    const product = getProduct(slug)!;
    const q = Number(row[1].split(" ")[0]);
    for (const [i, size] of ["chico", "mediano", "grande"].entries()) {
      const expected = tieredPrice(product.sizeTiers![size], q).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      assert.ok(row[i + 2].startsWith(`$${expected}`), `${lang}: ${slug} ${size} ${q}`);
    }
  }
  for (const p of posts) if (p.sections.some((s) => s.table)) assert.ok(p.modifiedAt || p.publishedAt >= "2026-10-06", `${lang}/${p.slug}: older table post needs modifiedAt`);
}
console.log("check-blog-tables: ok");
