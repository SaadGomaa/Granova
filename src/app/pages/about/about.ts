import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { NgOptimizedImage } from "@angular/common";
import { LocaleService } from "../../core/locale.service";
import { Icon } from "../../shared/icon/icon";
@Component({
  standalone: true,
  imports: [RouterLink, NgOptimizedImage, Icon],
  templateUrl: "./about.html",
  styleUrl: "./about.scss",
})
export class AboutPage {
  readonly l = inject(LocaleService);
}
