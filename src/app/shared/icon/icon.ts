import { Component, input } from "@angular/core";
@Component({
  selector: "g-icon",
  standalone: true,
  templateUrl: "./icon.html",
  styleUrl: "./icon.scss",
})
export class Icon {
  readonly name = input("arrow");
}
