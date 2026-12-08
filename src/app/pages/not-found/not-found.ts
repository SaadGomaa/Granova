import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../core/locale.service";
@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./not-found.html",
  styleUrl: "./not-found.scss",
})
export class NotFoundPage {
  readonly l = inject(LocaleService);
}
