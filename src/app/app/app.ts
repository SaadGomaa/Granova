import { DOCUMENT } from "@angular/common";
import { Meta, Title } from "@angular/platform-browser";
import { Component, effect, inject, signal } from "@angular/core";
import {
  RouterOutlet,
  Router,
  NavigationEnd,
} from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { LocaleService } from "../core/locale.service";
import { CartService } from "../core/cart.service";
import { Header } from "../layout/header/header";
import { Footer } from "../layout/footer/footer";
import { FloatingContact } from "../layout/floating-contact/floating-contact";
import { CartDrawer } from "../shared/cart-drawer/cart-drawer";
@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, CartDrawer, Header, Footer, FloatingContact],
  templateUrl: "./app.html",
  styleUrl: "./app.scss",
})
export class App {
  readonly l = inject(LocaleService);
  readonly cart = inject(CartService);
  private doc = inject(DOCUMENT);
  private meta = inject(Meta);
  private title = inject(Title);
  private currentPath = signal("/");
  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationEnd) {
          this.currentPath.set(event.urlAfterRedirects.split("?")[0]);
        }
      });
    effect(() => {
      this.doc.body.style.overflow = this.cart.open() ? "hidden" : "";
    });
    effect(() => {
      const path = this.currentPath();
      const pages: Record<string, [string, string, string, string]> = {
        "/": [
          "GRANOVA — Wood and metal furniture, made for your space",
          "GRANOVA — أثاث خشبي ومعدني على ذوقك",
          "Wood and metal furniture for cafés, restaurants, businesses and homes. Cairo, Egypt. Since 2019. Send your cart on WhatsApp.",
          "أثاث خشبي ومعدني للكافيهات والمطاعم والشركات والبيوت. القاهرة، مصر. منذ ٢٠١٩. ابعت السلة على واتساب.",
        ],
        "/products": [
          "Wood and metal furniture collection — GRANOVA",
          "منتجات الأثاث الخشبي والمعدني — GRANOVA",
          "Explore indoor and outdoor furniture. Browse the GRANOVA collection and add your favourites to the cart.",
          "اكتشف الأثاث الداخلي والخارجي وتصفح المجموعة وأضف اختياراتك للسلة.",
        ],
        "/custom": [
          "Custom wood and metal furniture — GRANOVA",
          "تصنيع أثاث خشبي ومعدني حسب الطلب — GRANOVA",
          "Share your custom wood and metal furniture brief with GRANOVA. Discuss quantities, dimensions and finishes on WhatsApp.",
          "شارك GRANOVA فكرتك لتصنيع أثاث خشبي ومعدني حسب الطلب. ناقش الكميات والمقاسات والتشطيبات على واتساب.",
        ],
        "/about": [
          "Our story, since 2019 — GRANOVA",
          "حكايتنا منذ ٢٠١٩ — GRANOVA",
          "Meet GRANOVA, a Cairo-based wood and metal furniture business working since 2019.",
          "تعرف على GRANOVA، نشاط لتصنيع الأثاث الخشبي والمعدني من القاهرة منذ ٢٠١٩.",
        ],
        "/contact": [
          "Contact GRANOVA — Cairo, Egypt",
          "تواصل مع GRANOVA — القاهرة، مصر",
          "Contact GRANOVA customer service on WhatsApp at +20 1226059399 for cart details and custom furniture enquiries.",
          "تواصل مع خدمة عملاء GRANOVA على واتساب 01226059399 لطلبات السلة واستفسارات التصنيع الخاص.",
        ],
      };
      const page = pages[path];
      if (page) {
        this.title.setTitle(this.l.t(page[0], page[1]));
        this.meta.updateTag({
          name: "description",
          content: this.l.t(page[2], page[3]),
        });
      }
    });
  }
}
