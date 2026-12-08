import { Component, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { NgOptimizedImage } from "@angular/common";
import { Product } from "../../data/products";
import { LocaleService } from "../../core/locale.service";
import { CartService } from "../../core/cart.service";
import { priceLabel } from "../../core/quote";
import { Icon } from "../icon/icon";
@Component({
  selector: "g-product-card",
  standalone: true,
  imports: [RouterLink, NgOptimizedImage, Icon],
  templateUrl: "./product-card.html",
  styleUrl: "./product-card.scss",
})
export class ProductCard {
  readonly priceLabel = priceLabel;
  readonly product = input.required<Product>();
  readonly l = inject(LocaleService);
  readonly cart = inject(CartService);
}
