import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../core/locale.service";
import { Icon } from "../../shared/icon/icon";
import { whatsappLink } from "../../core/quote";
@Component({
  selector: "g-footer",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./footer.html",
  styleUrl: "./footer.scss",
})
export class Footer {
  readonly l = inject(LocaleService);
  readonly year = new Date().getFullYear();
  contactUrl() {
    return whatsappLink(
      this.l.t(
        "Hello GRANOVA, I would like to enquire about furniture.",
        "أهلًا GRANOVA، أود الاستفسار عن الأثاث.",
      ),
    );
  }
}
