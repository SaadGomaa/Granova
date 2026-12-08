import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../core/locale.service";
import { Icon } from "../../shared/icon/icon";
import { whatsappLink } from "../../core/quote";
@Component({
  selector: "g-floating-contact",
  standalone: true,
  imports: [Icon],
  templateUrl: "./floating-contact.html",
  styleUrl: "./floating-contact.scss",
})
export class FloatingContact {
  readonly l = inject(LocaleService);
  contactUrl() {
    return whatsappLink(
      this.l.t(
        "Hello GRANOVA, I would like to enquire about furniture.",
        "أهلًا GRANOVA، أود الاستفسار عن الأثاث.",
      ),
    );
  }
}
