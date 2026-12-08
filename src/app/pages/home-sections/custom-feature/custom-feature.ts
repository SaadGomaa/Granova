import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../../core/locale.service";
import { Icon } from "../../../shared/icon/icon";

@Component({
  selector: "g-custom-feature",
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: "./custom-feature.html",
  styleUrl: "./custom-feature.scss",
})
export class CustomFeatureSection {
  readonly l = inject(LocaleService);
}
