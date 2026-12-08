import { DOCUMENT } from "@angular/common";
import { Injectable, afterNextRender, inject, signal } from "@angular/core";
@Injectable({ providedIn: "root" })
export class LocaleService {
  private doc = inject(DOCUMENT);
  readonly language = signal<"en" | "ar">("en");
  constructor() {
    afterNextRender(() => {
      try {
        if (localStorage.getItem("granova-language") === "ar") this.set("ar");
      } catch {}
    });
  }
  t(en: string, ar: string): string {
    return this.language() === "ar" ? ar : en;
  }
  set(lang: "en" | "ar") {
    this.language.set(lang);
    this.doc.documentElement.lang = lang;
    this.doc.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("granova-language", lang);
    } catch {}
  }
  toggle() {
    this.set(this.language() === "en" ? "ar" : "en");
  }
}
