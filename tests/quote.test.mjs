import test from "node:test";
import assert from "node:assert/strict";
import {
  buildQuoteMessage,
  normalizeQuantity,
  whatsappLink,
  priceLabel,
} from "../src/app/core/quote.ts";
import { PRODUCTS, categories } from "../src/app/data/products.ts";
import { existsSync, readFileSync } from "node:fs";
test("exact product, material, price, quantity and subtotal are encoded", () => {
  const lines = [
    {
      code: "GR-001",
      name: "Arco Dining Chair",
      material: "Teak",
      price: 12500,
      quantity: 2,
    },
    {
      code: "GR-007",
      name: "Onyx Outdoor Collection",
      price: { min: 12000, max: 65000 },
      quantity: 1,
    },
  ];
  const msg = buildQuoteMessage(lines, false, "For a café & restaurant");
  assert.match(msg, /GR-001 \| Arco Dining Chair \| Teak \| Qty: 2/);
  assert.match(msg, /25,000 EGP/);
  assert.match(msg, /12,000 – 65,000 EGP/);
  assert.match(msg, /excluded from the subtotal/);
  assert.equal(new URL(whatsappLink(msg)).searchParams.get("text"), msg);
  assert.equal(new URL(whatsappLink(msg)).pathname, "/201226059399");
});
test("Arabic quotation and material survive URL encoding", () => {
  const msg = buildQuoteMessage(
    [
      {
        code: "GR-012",
        name: "كرسي سولينو",
        material: "زان",
        price: 10400,
        quantity: 2,
      },
    ],
    true,
    "لون أبيض + خشب & مقاس خاص؟",
  );
  assert.match(msg, /كرسي سولينو \| زان \| الكمية: 2/);
  assert.equal(new URL(whatsappLink(msg)).searchParams.get("text"), msg);
});
test("invalid quantities are bounded and an empty cart has no quotation", () => {
  assert.equal(normalizeQuantity(-5), 1);
  assert.equal(normalizeQuantity(Infinity), 1);
  assert.equal(normalizeQuantity(2.9), 2);
  assert.equal(normalizeQuantity(300), 99);
  assert.equal(buildQuoteMessage([]), "");
});
test("18 products, exact prices, no invented dimensions and all local images", () => {
  assert.equal(PRODUCTS.length, 18);
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, 18);
  assert.deepEqual(
    PRODUCTS.map((p) => p.price),
    [
      9400,
      8400,
      17500,
      { min: 13500, max: 74000 },
      21700,
      9500,
      { min: 12000, max: 65000 },
      7500,
      8400,
      12500,
      7400,
      10400,
      7500,
      9500,
      9700,
      8600,
      9500,
      9300,
    ],
  );
  assert.equal(PRODUCTS.filter((p) => p.dimensions).length, 6);
  assert.equal(PRODUCTS[0].variants[1].price, 12500);
  assert.equal(PRODUCTS[11].variants[1].price, 16500);
  for (const p of PRODUCTS) {
    assert.ok(categories.some((c) => c.id === p.category));
    assert.ok(p.nameAr && p.descriptionAr);
    assert.equal(p.image, p.gallery[0]);
    for (const image of p.gallery) {
      const f = new URL("../public/" + image, import.meta.url);
      assert.ok(existsSync(f), image);
      assert.equal(readFileSync(f).toString("ascii", 0, 4), "RIFF");
    }
  }
  assert.equal(
    PRODUCTS.reduce((s, p) => s + p.gallery.length, 0),
    52,
  );
});
