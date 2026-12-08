import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../../core/locale.service";
import { Icon } from "../../../shared/icon/icon";
import { CatalogService } from "../../../core/catalog.service";
import { ProductCard } from "../../../shared/product-card/product-card";
@Component({
  selector: "g-featured",
  standalone: true,
  imports: [ProductCard],
  templateUrl: "./featured.html",
  styleUrl: "./featured.scss",
})
export class FeaturedSection {
  readonly l = inject(LocaleService);
  readonly featured = inject(CatalogService).products.filter((p) => p.featured);
}
