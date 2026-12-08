import { Component, computed, inject, signal } from "@angular/core";
import { NgOptimizedImage } from "@angular/common";
import { LocaleService } from "../../core/locale.service";
import { whatsappLink } from "../../core/quote";
import { Icon } from "../../shared/icon/icon";
@Component({
  standalone: true,
  imports: [NgOptimizedImage, Icon],
  templateUrl: "./custom.html",
  styleUrl: "./custom.scss",
})
export class CustomPage {
  readonly l = inject(LocaleService);
  readonly kind = signal("");
  readonly quantity = signal("1");
  readonly dimensions = signal("");
  readonly finish = signal("");
  readonly description = signal("");
  readonly message = computed(() => {
    const ar = this.l.language() === "ar";
    const kinds: Record<string, [string, string]> = {
      chairs: ["Chairs & stools", "كراسي ومقاعد"],
      tables: ["Tables", "ترابيزات"],
      shelving: ["Shelving & display", "رفوف ووحدات عرض"],
      beds: ["Beds & daybeds", "سراير وشيزلونج"],
      fitout: ["Furniture for a business", "تجهيز أثاث لنشاط تجاري"],
      other: ["Something else", "فكرة أخرى"],
    };
    const type = kinds[this.kind()];
    return [
      this.l.t(
        "Hello GRANOVA, I have a custom wood and metal furniture enquiry:",
        "أهلًا GRANOVA، عندي استفسار تصنيع أثاث خشبي ومعدني حسب الطلب:",
      ),
      "",
      `${this.l.t("Type", "النوع")}: ${type ? type[ar ? 1 : 0] : ""}`,
      `${this.l.t("Quantity", "الكمية")}: ${this.quantity() || this.l.t("To discuss", "للمناقشة")}`,
      ...(this.dimensions().trim()
        ? [`${this.l.t("Dimensions", "المقاسات")}: ${this.dimensions().trim()}`]
        : []),
      ...(this.finish().trim()
        ? [
            `${this.l.t("Colours / materials", "الألوان والخامات")}: ${this.finish().trim()}`,
          ]
        : []),
      `${this.l.t("Brief", "الفكرة")}: ${this.description().trim()}`,
      "",
      this.l.t(
        "Please advise on feasibility, specifications, pricing and lead time.",
        "برجاء إفادتي بإمكانية التنفيذ والمواصفات والسعر ومدة التنفيذ.",
      ),
    ].join("\n");
  });
  submit(event: Event) {
    event.preventDefault();
    if (!this.kind() || !this.description().trim()) return;
    window.open(whatsappLink(this.message()), "_blank", "noopener,noreferrer");
  }
}
