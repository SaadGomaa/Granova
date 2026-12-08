import { RenderMode, ServerRoute } from "@angular/ssr";
import { PRODUCTS } from "./data/products";
export const serverRoutes: ServerRoute[] = [
  {
    path: "products/:slug",
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return PRODUCTS.map((p) => ({ slug: p.slug }));
    },
  },
  { path: "**", renderMode: RenderMode.Prerender },
];
