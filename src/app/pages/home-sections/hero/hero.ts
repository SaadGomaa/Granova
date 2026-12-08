import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../../core/locale.service";
import { Icon } from "../../../shared/icon/icon";
import { signal, afterNextRender, DestroyRef } from "@angular/core";
@Component({
  selector: "g-hero",
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: "./hero.html",
  styleUrl: "./hero.scss",
})
export class HeroSection {
  readonly l = inject(LocaleService);
  readonly images = [
    "images/hero-1.webp",
    "images/hero-2.webp",
    "images/hero-3.webp",
    "images/hero-4.webp",
  ];
  readonly slide = signal(0);
  readonly paused = signal(false);
  private timer: ReturnType<typeof setInterval> | undefined;
  constructor() {
    afterNextRender(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        this.paused.set(true);
      this.start();
    });
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }
  private start() {
    clearInterval(this.timer);
    if (!this.paused())
      this.timer = setInterval(
        () => this.slide.update((i) => (i + 1) % this.images.length),
        3000,
      );
  }
  select(i: number) {
    this.slide.set(i);
    this.start();
  }
  move(d: number) {
    this.select((this.slide() + d + this.images.length) % this.images.length);
  }
  toggle() {
    this.paused.update((v) => !v);
    this.start();
  }
}
