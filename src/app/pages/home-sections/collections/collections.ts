import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LocaleService } from "../../../core/locale.service";
import { Icon } from "../../../shared/icon/icon";
import { categories } from "../../../data/products";
@Component({
  selector: "g-collections",
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: "./collections.html",
  styleUrl: "./collections.scss",
})
export class CollectionsSection {
  readonly l = inject(LocaleService);
  readonly homeCategories = categories.slice(0, 4);
}
