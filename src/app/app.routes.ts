import { Routes } from "@angular/router";
export const routes: Routes = [
  {
    path: "",
    loadComponent: () => import("./pages/home/home").then((m) => m.HomePage),
    title: "GRANOVA — Wood and metal furniture, made for your space",
  },
  {
    path: "products",
    loadComponent: () => import("./pages/products/products").then((m) => m.ProductsPage),
    title: "Wood and metal furniture collection — GRANOVA",
  },
  {
    path: "products/:slug",
    loadComponent: () => import("./pages/product/product").then((m) => m.ProductPage),
  },
  {
    path: "custom",
    loadComponent: () => import("./pages/custom/custom").then((m) => m.CustomPage),
    title: "Custom wood and metal furniture — GRANOVA",
  },
  {
    path: "about",
    loadComponent: () => import("./pages/about/about").then((m) => m.AboutPage),
    title: "Our story, since 2019 — GRANOVA",
  },
  {
    path: "contact",
    loadComponent: () => import("./pages/contact/contact").then((m) => m.ContactPage),
    title: "Contact GRANOVA — Cairo, Egypt",
  },
  {
    path: "**",
    loadComponent: () =>
      import("./pages/not-found/not-found").then((m) => m.NotFoundPage),
    title: "Page not found — GRANOVA",
  },
];
