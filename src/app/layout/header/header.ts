import { Component, inject, afterNextRender, DestroyRef } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../core/locale.service";
import { Icon } from "../../shared/icon/icon";
import { signal } from "@angular/core";
import { Router, RouterLinkActive, NavigationEnd } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { CartService } from "../../core/cart.service";
@Component({
  selector: "g-header",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, Icon],
  host: { "[class.over-hero]": "overHero()" },
  templateUrl: "./header.html",
  styleUrl: "./header.scss",
})
export class Header {
  readonly l = inject(LocaleService);
  readonly cart = inject(CartService);
  readonly menu = signal(false);
  readonly overHero = signal(false);
  constructor() {
    const router = inject(Router);
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      let frame = 0;
      const sync = () => {
        const home = router.url.split(/[?#]/)[0] === "/";
        const hero = home && document.querySelector("g-hero .hero");
        this.overHero.set(!!hero && hero.getBoundingClientRect().bottom > 0);
      };
      const refresh = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(sync);
      };
      sync();
      const subscription = router.events.subscribe(event => {
        if (event instanceof NavigationEnd) refresh();
      });
      window.addEventListener("scroll", refresh, { passive: true });
      window.addEventListener("resize", refresh);
      destroy.onDestroy(() => {
        subscription.unsubscribe();
        window.removeEventListener("scroll", refresh);
        window.removeEventListener("resize", refresh);
        cancelAnimationFrame(frame);
      });
    });
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((e) => {
        if (e instanceof NavigationEnd) this.menu.set(false);
      });
  }
}
