import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from "@angular/core";
import { Product } from "../../data/products";
import { LocaleService } from "../../core/locale.service";
@Component({
  selector: "g-gallery",
  standalone: true,
  templateUrl: "./gallery.html",
  styleUrl: "./gallery.scss",
})
export class Gallery {
  readonly product = input.required<Product>();
  readonly l = inject(LocaleService);
  readonly current = signal(0);
  readonly active = computed(
    () => this.product().gallery[this.current()] ?? this.product().image,
  );
  constructor() {
    effect(() => {
      this.product();
      this.current.set(0);
    });
  }
  move(d: number) {
    const n = this.product().gallery.length;
    this.current.update((i) => (i + d + n) % n);
  }
}
