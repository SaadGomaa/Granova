import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../../core/locale.service";
import { Icon } from "../../../shared/icon/icon";

@Component({
  selector: "g-process",
  standalone: true,
  imports: [],
  templateUrl: "./process.html",
  styleUrl: "./process.scss",
})
export class ProcessSection {
  readonly l = inject(LocaleService);
}
