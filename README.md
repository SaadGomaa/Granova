# GRANOVA — Metal & Living
Angular 20 bilingual furniture catalogue and WhatsApp quotation flow.

## Run locally
Requirements: Node.js 20.19+ (or a supported newer LTS), npm.

```bash
npm ci
npm start
```

Open http://localhost:4200. To verify:

```bash
npm run check
npm test
npm run build
```

The production build generates static pages under `dist/granova/browser`, including all product routes. For static deployment, configure clean URL support and the hosting provider's SPA fallback if needed.

## Project structure
- `src/app/data/products.ts`: collection, categories, prices, variants, dimensions and image paths.
- `src/app/pages/`: routed pages, with separate templates and styles.
- `src/app/pages/home-sections/`: independently editable homepage sections.
- `src/app/layout/`: header, footer, floating WhatsApp action.
- `src/app/shared/`: shared product card, gallery, basket and icons.
- `src/app/core/`: language, catalogue, basket, and quotation logic.
- `public/images/`: supplied product and hero photographs.
- `src/styles.css`: shared design tokens, typography, layout and controls.

Add products by inserting a new unique ID/slug and image paths in the catalogue. Use `dimensions` only when confirmed; leave it absent otherwise. Use a price range for collections with multiple possible configurations and a `variants` array for separately priced material options. The default is the first variant. The basket keeps different material variants separate, stores selections locally, and excludes range-priced collections from the fixed-price subtotal. Orders and payment are agreed directly on WhatsApp; no online payment or server-side storage.

WhatsApp number is configured in `src/app/core/quote.ts`.
