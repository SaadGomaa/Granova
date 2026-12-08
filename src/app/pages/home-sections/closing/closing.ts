import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../../core/locale.service";
import { Icon } from "../../../shared/icon/icon";

@Component({
  selector: "g-closing",
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: "./closing.html",
  styleUrl: "./closing.scss",
})
export class ClosingSection {
  readonly l = inject(LocaleService);
}
