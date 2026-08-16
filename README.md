# Beviamo Menu

A digital menu built for the Beviamo launch event — not the official store
site. It gave guests at the event an easy way to see which beers were
available and order them on the spot. It renders a product grid and
per-beer detail pages backed by a Shopify Storefront API, with cart
management via Shopify's Hydrogen React SDK.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [@shopify/hydrogen-react](https://shopify.dev/docs/api/hydrogen-react) — Storefront API client, `ShopifyProvider`/`CartProvider`, cart hooks
- [MUI](https://mui.com/) (`@mui/material`, `@mui/icons-material`) + [Emotion](https://emotion.sh/)
- [Tailwind CSS](https://tailwindcss.com/)

## Getting started

Install dependencies (this repo uses `pnpm`, based on `pnpm-lock.yaml`):

```bash
pnpm install
```

Run the dev server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the product grid.

Other scripts:

```bash
pnpm build   # production build
pnpm start   # run the production build
pnpm lint    # lint with eslint-config-next
```

## Project structure

```
src/
  app/
    api/graphql/route.js     # Server-side proxy that forwards GraphQL queries to Shopify
    cervejas/[slug]/page.js  # Beer detail page (gallery, rating, description)
    layout.js                # Root layout, wraps the app in the Shopify context
    page.js                  # Home page: fetches and renders the product grid
  clients/
    shopify.js                # Hydrogen React Storefront API client config
  components/
    Cart.js, CartLine.js      # Cart drawer and line-item UI
    ProductCard.js            # Product grid card
    CheckoutForm.js           # Stripe payment form (not yet wired up)
    ui/SectionTitle.js        # Reusable section heading
  context/
    shopify.js                 # ShopifyProvider + CartProvider wrapper with cart drawer
  queries/
    productCard.js, productDetails.js, productDetailsMany.js,
    productsByVendor.js, partnerProducts.js  # Raw GraphQL query strings
```

## How data flows

1. Client components (e.g. `src/app/page.js`) build a GraphQL query and POST
   it to the internal `/api/graphql` route, along with the Storefront API
   URL and headers from `src/clients/shopify.js`.
2. The API route (`src/app/api/graphql/route.js`) forwards the request to
   Shopify's Storefront API server-side and returns the JSON response.
3. Product data includes custom metafields (`abv`, `ibu`, `nota_untappd`,
   `pasteurizada`, `validade`, `volume`) used to render beer-specific details
   like ABV, IBU, and Untappd rating.

Cart state is managed client-side by Hydrogen React's `CartProvider`
(`src/context/shopify.js`), which opens a MUI `Drawer` showing `Cart.js`
whenever a line item is added.

## Known gaps

- `CheckoutForm.js` depends on `@stripe/react-stripe-js`, which isn't yet a
  project dependency — checkout isn't wired up to any page yet.
- The storefront API tokens in `src/clients/shopify.js` and
  `src/app/api/graphql/route.js` are currently hardcoded rather than read
  from environment variables.
