import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../../core/locale.service";
import { Icon } from "../../../shared/icon/icon";

@Component({
  selector: "g-intro",
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: "./intro.html",
  styleUrl: "./intro.scss",
})
export class IntroSection {
  readonly l = inject(LocaleService);
}
