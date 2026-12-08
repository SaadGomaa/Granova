import { Component, computed, inject, signal } from "@angular/core";
import { Location } from "@angular/common";
import { ActivatedRoute, Router } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { CatalogService } from "../../core/catalog.service";
import { LocaleService } from "../../core/locale.service";
import { categories } from "../../data/products";
import { ProductCard } from "../../shared/product-card/product-card";
import { Icon } from "../../shared/icon/icon";
@Component({
  standalone: true,
  imports: [ProductCard, Icon],
  templateUrl: "./products.html",
  styleUrl: "./products.scss",
})
export class ProductsPage {
  readonly l = inject(LocaleService);
  readonly categories = categories;
  readonly category = signal("all");
  readonly search = signal("");
  readonly space = signal("all");
  readonly spaces = [
    { id: "all", en: "All furniture", ar: "كل الأثاث" },
    { id: "indoor", en: "Indoor", ar: "داخلي" },
    { id: "outdoor", en: "Outdoor", ar: "خارجي" },
  ];
  private location = inject(Location);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private catalog = inject(CatalogService);
  readonly filtered = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.catalog.products.filter(
      (p) =>
        (this.space() === "all" || p.space === this.space()) &&
        (this.category() === "all" || p.category === this.category()) &&
        (!query ||
          [p.name, p.nameAr, p.id].some((s) =>
            s.toLowerCase().includes(query),
          )),
    );
  });
  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const c = params.get("category");
      const sp = params.get("space");
      this.space.set(sp === "indoor" || sp === "outdoor" ? sp : "all");
      this.category.set(categories.some((item) => item.id === c) ? c! : "all");
      if (params.has("q")) this.search.set(params.get("q") || "");
    });
  }
  setSpace(space: string) {
    this.space.set(space);
    this.category.set("all");
    this.updateFilterUrl();
  }

  setCategory(category: string) {
    this.category.set(category);
    this.updateFilterUrl();
  }

  reset() {
    this.space.set("all");
    this.category.set("all");
    this.search.set("");
    this.updateFilterUrl();
  }

  private updateFilterUrl() {
    const tree = this.router.createUrlTree([], {
      relativeTo: this.route,
      queryParams: {
        space: this.space() === "all" ? null : this.space(),
        category: this.category() === "all" ? null : this.category(),
        q: this.search() || null,
      },
      queryParamsHandling: "merge",
    });
    this.location.replaceState(this.router.serializeUrl(tree), "", this.location.getState());
  }
}
