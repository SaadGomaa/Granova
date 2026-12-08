import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  signal,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { CartService } from "../../core/cart.service";
import { LocaleService } from "../../core/locale.service";
import { priceLabel } from "../../core/quote";
import { Icon } from "../icon/icon";
@Component({
  selector: "g-cart-drawer",
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: "./cart-drawer.html",
  styleUrl: "./cart-drawer.scss",
})
export class CartDrawer implements AfterViewInit {
  readonly priceLabel = priceLabel;
  readonly cart = inject(CartService);
  readonly l = inject(LocaleService);
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly note = this.cart.note;
  readonly copied = signal(false);
  readonly copyFailed = signal(false);
  ngAfterViewInit() {
    this.el.nativeElement
      .querySelector<HTMLButtonElement>(".drawer-close")
      ?.focus();
  }
  trap(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      this.cart.close();
    }
    if (event.key !== "Tab") return;
    const elements = [
      ...this.el.nativeElement.querySelectorAll<HTMLElement>(
        "a[href],button:not([disabled]),textarea,input",
      ),
    ];
    const first = elements[0],
      last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
  async copy() {
    try {
      await navigator.clipboard.writeText(
        this.cart.message(this.l.language() === "ar", this.note()),
      );
      this.copied.set(true);
      this.copyFailed.set(false);
    } catch {
      this.copyFailed.set(true);
    }
  }
}
