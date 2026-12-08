export const WHATSAPP_NUMBER = "201226059399";
export type Price = number | { min: number; max: number };
export interface QuoteLine {
  code: string;
  name: string;
  quantity: number;
  price: Price;
  material?: string;
}
export function normalizeQuantity(value: number): number {
  return Number.isFinite(value)
    ? Math.max(1, Math.min(99, Math.trunc(value)))
    : 1;
}
export function priceLabel(price: Price, ar = false): string {
  const fmt = (n: number) => n.toLocaleString(ar ? "ar-EG" : "en-EG");
  return (
    (typeof price === "number"
      ? fmt(price)
      : fmt(price.min) + " – " + fmt(price.max)) +
    " " +
    (ar ? "ج.م" : "EGP")
  );
}
export function buildQuoteMessage(
  lines: readonly QuoteLine[],
  ar = false,
  note = "",
): string {
  if (!lines.length) return "";
  const fixed = lines.reduce(
    (n, p) =>
      n +
      (typeof p.price === "number"
        ? p.price * normalizeQuantity(p.quantity)
        : 0),
    0,
  );
  return [
    ar
      ? "أهلًا GRANOVA، دي اختياراتي من سلة المشتريات:"
      : "Hello GRANOVA, here are the items in my cart:",
    "",
    ...lines.map(
      (p, i) =>
        `${i + 1}. ${p.code} | ${p.name}${p.material ? " | " + p.material : ""} | ${ar ? "الكمية" : "Qty"}: ${normalizeQuantity(p.quantity)} | ${ar ? "سعر الوحدة" : "Unit price"}: ${priceLabel(p.price, ar)} | ${typeof p.price === "number" ? priceLabel(p.price * normalizeQuantity(p.quantity), ar) : ar ? "السعر النهائي حسب القطع المختارة" : "Final price depends on selected pieces"}`,
    ),
    "",
    `${ar ? "إجمالي الأسعار الثابتة" : "Fixed-price subtotal"}: ${priceLabel(fixed, ar)}`,
    ...(lines.some((p) => typeof p.price !== "number")
      ? [
          ar
            ? "الأطقم ذات نطاق السعر غير مدرجة في الإجمالي."
            : "Price-range collections are excluded from the subtotal.",
        ]
      : []),
    ...(note.trim()
      ? ["", `${ar ? "ملاحظات" : "Notes"}: ${note.trim().slice(0, 1000)}`]
      : []),
    "",
    ar
      ? "برجاء تأكيد التفاصيل والسعر النهائي والتوصيل."
      : "Please confirm details, final pricing and delivery.",
  ].join("\n");
}
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
