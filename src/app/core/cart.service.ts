import { Injectable, afterNextRender, computed, signal } from "@angular/core";
import { PRODUCTS, Product, MaterialOption } from "../data/products";
import { buildQuoteMessage, normalizeQuantity, whatsappLink } from "./quote";
export interface CartItem {
  key: string;
  product: Product;
  variant?: MaterialOption;
  quantity: number;
}
@Injectable({ providedIn: "root" })
export class CartService {
  readonly items = signal<CartItem[]>([]);
  readonly open = signal(false);
  readonly notice = signal("");
  readonly note = signal("");
  readonly count = computed(() =>
    this.items().reduce((s, i) => s + i.quantity, 0),
  );
  readonly subtotal = computed(() =>
    this.items().reduce((s, i) => {
      const p = i.variant?.price ?? i.product.price;
      return s + (typeof p === "number" ? p * i.quantity : 0);
    }, 0),
  );
  readonly hasRange = computed(() =>
    this.items().some(
      (i) => typeof (i.variant?.price ?? i.product.price) !== "number",
    ),
  );
  private lastFocus: HTMLElement | null = null;
  constructor() {
    afterNextRender(() => {
      try {
        this.note.set(
          (localStorage.getItem("granova-quote-note") || "").slice(0, 1000),
        );
        const saved = JSON.parse(
          localStorage.getItem("granova-cart-v2") || "[]",
        );
        if (Array.isArray(saved)) {
          const entries = new Map<string, CartItem>();
          for (const raw of saved) {
            if (!raw || typeof raw !== "object") continue;
            const product = PRODUCTS.find((p) => p.id === raw.id);
            if (
              !product ||
              typeof raw.quantity !== "number" ||
              raw.quantity <= 0 ||
              !Number.isFinite(raw.quantity)
            )
              continue;
            const variant =
              product.variants?.find((v) => v.id === raw.variant) ||
              product.variants?.[0];
            const key = product.id + ":" + (variant?.id ?? "");
            entries.set(key, {
              key,
              product,
              variant,
              quantity: normalizeQuantity(raw.quantity),
            });
          }
          this.items.set([...entries.values()]);
        }
      } catch {}
    });
  }
  show() {
    if (typeof document !== "undefined" && !this.open())
      this.lastFocus = document.activeElement as HTMLElement;
    this.open.set(true);
  }
  close() {
    this.open.set(false);
    if (typeof requestAnimationFrame !== "undefined")
      requestAnimationFrame(() => this.lastFocus?.focus());
  }
  add(product: Product, quantity = 1, variantId?: string) {
    const variant =
      product.variants?.find((v) => v.id === variantId) ??
      product.variants?.[0];
    const key = product.id + ":" + (variant?.id ?? "");
    this.items.update((items) =>
      items.some((i) => i.key === key)
        ? items.map((i) =>
            i.key === key
              ? { ...i, quantity: normalizeQuantity(i.quantity + quantity) }
              : i,
          )
        : [
            ...items,
            { key, product, variant, quantity: normalizeQuantity(quantity) },
          ],
    );
    this.save();
    this.show();
  }
  update(key: string, quantity: number) {
    this.items.update((items) =>
      items.map((i) =>
        i.key === key ? { ...i, quantity: normalizeQuantity(quantity) } : i,
      ),
    );
    this.save();
  }
  remove(key: string) {
    this.items.update((items) => items.filter((i) => i.key !== key));
    this.save();
  }
  clear() {
    this.items.set([]);
    this.setNote("");
    this.save();
  }
  setNote(note: string) {
    this.note.set(note.slice(0, 1000));
    try {
      localStorage.setItem("granova-quote-note", this.note());
    } catch {
      this.notice.set("storage");
    }
  }
  message(ar: boolean, note = "") {
    return buildQuoteMessage(
      this.items().map((i) => ({
        code: i.product.id,
        name: ar ? i.product.nameAr : i.product.name,
        quantity: i.quantity,
        price: i.variant?.price ?? i.product.price,
        material: i.variant ? (ar ? i.variant.ar : i.variant.en) : undefined,
      })),
      ar,
      note,
    );
  }
  url(ar: boolean, note = "") {
    return whatsappLink(this.message(ar, note));
  }
  private save() {
    try {
      localStorage.setItem(
        "granova-cart-v2",
        JSON.stringify(
          this.items().map((i) => ({
            id: i.product.id,
            variant: i.variant?.id,
            quantity: i.quantity,
          })),
        ),
      );
    } catch {
      this.notice.set("storage");
    }
  }
}
