import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../core/locale.service";
import { whatsappLink } from "../../core/quote";
import { Icon } from "../../shared/icon/icon";
@Component({
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: "./contact.html",
  styleUrl: "./contact.scss",
})
export class ContactPage {
  readonly l = inject(LocaleService);
  url() {
    return whatsappLink(
      this.l.t(
        "Hello GRANOVA, I would like to discuss furniture for my space.",
        "أهلًا GRANOVA، حابب أتكلم معاكم عن أثاث لمساحتي.",
      ),
    );
  }
}
