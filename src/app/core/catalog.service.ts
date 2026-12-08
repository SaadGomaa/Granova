import { Injectable } from "@angular/core";
import { PRODUCTS } from "../data/products";
@Injectable({ providedIn: "root" })
export class CatalogService {
  readonly products = PRODUCTS;
  find(slug: string) {
    return this.products.find((p) => p.slug === slug);
  }
}
