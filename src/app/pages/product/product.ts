import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { NgOptimizedImage } from "@angular/common";
import { Title, Meta } from "@angular/platform-browser";
import { CatalogService } from "../../core/catalog.service";
import { LocaleService } from "../../core/locale.service";
import { CartService } from "../../core/cart.service";
import { categories } from "../../data/products";
import { Icon } from "../../shared/icon/icon";
import { Gallery } from "../../shared/gallery/gallery";
import { priceLabel } from "../../core/quote";
import { ProductCard } from "../../shared/product-card/product-card";
@Component({
  standalone: true,
  imports: [RouterLink, Icon, ProductCard, Gallery],
  templateUrl: "./product.html",
  styleUrl: "./product.scss",
})
export class ProductPage {
  readonly slug = input.required<string>();
  readonly l = inject(LocaleService);
  readonly cart = inject(CartService);
  readonly quantity = signal(1);
  readonly variant = signal("beech");
  readonly priceLabel = priceLabel;
  private catalog = inject(CatalogService);
  private title = inject(Title);
  private meta = inject(Meta);
  readonly product = computed(() => this.catalog.find(this.slug()));
  readonly selectedPrice = computed(() => {
    const p = this.product();
    return (
      p?.variants?.find((v) => v.id === this.variant())?.price ?? p?.price ?? 0
    );
  });
  readonly isRange = computed(() => typeof this.selectedPrice() !== "number");
  readonly categoryName = computed(() => {
    const c = categories.find((c) => c.id === this.product()?.category);
    return c ? this.l.t(c.en, c.ar) : "";
  });
  readonly related = computed(() => {
    const p = this.product();
    if (!p) return [];
    return [
      ...this.catalog.products.filter(
        (x) => x.category === p.category && x.id !== p.id,
      ),
      ...this.catalog.products.filter((x) => x.category !== p.category),
    ].slice(0, 4);
  });
  constructor() {
    effect(() => {
      const p = this.product();
      this.quantity.set(1);
      this.variant.set(p?.variants?.[0]?.id ?? "");
    });
    effect(() => {
      const p = this.product();
      this.title.setTitle(
        p
          ? `${this.l.t(p.name, p.nameAr)} — GRANOVA`
          : "Product not found — GRANOVA",
      );
      if (p)
        this.meta.updateTag({
          name: "description",
          content: this.l.t(p.description, p.descriptionAr),
        });
    });
  }
}
