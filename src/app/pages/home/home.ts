import { Component } from "@angular/core";
import { HeroSection } from "../home-sections/hero/hero";
import { IntroSection } from "../home-sections/intro/intro";
import { CollectionsSection } from "../home-sections/collections/collections";
import { FeaturedSection } from "../home-sections/featured/featured";
import { CustomFeatureSection } from "../home-sections/custom-feature/custom-feature";
import { ProcessSection } from "../home-sections/process/process";
import { ClosingSection } from "../home-sections/closing/closing";
@Component({
  standalone: true,
  imports: [
    HeroSection,
    IntroSection,
    CollectionsSection,
    FeaturedSection,
    CustomFeatureSection,
    ProcessSection,
    ClosingSection,
  ],
  templateUrl: "./home.html",
  styleUrl: "./home.scss",
})
export class HomePage {}
