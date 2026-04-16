## Code Style
- TypeScript strict mode, no `any` types
- No custom CSS files, Tailwind utility classes only.
- No hardcoded Tailwind values (like px or colors), always create classes for colors or use responsive units (rem, tailwind built-in utilities)
- Responsive design with media queries and responsive unit types, no hardcoded px values

## Commands

```bash
# Development
pnpm run dev          # Start local dev server (with GraphQL codegen watch)

# Build & Preview
pnpm run build        # Production build (includes GraphQL codegen)
pnpm run preview      # Preview production build locally via mini-Oxygen

# Code Quality
pnpm run lint         # ESLint (flat config, ESLint 9.x)
pnpm run typecheck    # Run react-router typegen + tsc --noEmit

# Code Generation
pnpm run codegen      # Regenerate GraphQL types + React Router route types
```

GraphQL type generation runs automatically on `dev` and `build`. Run `codegen` manually if schemas or queries change without a full build.

## Architecture

**chariot-store** is a Shopify Hydrogen headless storefront using React Router 7 with file-based routing, deployed to Shopify Oxygen (Cloudflare Workers edge runtime).

### Request Lifecycle

1. `server.ts` — Cloudflare Worker fetch handler; creates Hydrogen context (Storefront API client, cart, session) and hands off to React Router
2. `app/root.tsx` — Root layout with a loader that fetches header/cart data critical to all pages
3. `app/routes/` — File-based routes; each exports a `loader()` (server data fetching) and default React component
4. `app/entry.server.tsx` — Streams HTML to the client with CSP headers
5. `app/entry.client.tsx` — Hydrates the React tree on the client

### Routing Conventions (React Router 7)

- `$param` in filenames → dynamic route segment (`products.$handle.tsx` = `/products/:handle`)
- Dot notation for nested layouts (`account.orders._index.tsx`)
- `[filename].tsx` for static-named files served as routes (e.g., `[robots.txt].tsx`)
- `$.tsx` as a splat/catch-all route

### Data Fetching

- **Storefront API**: GraphQL via `context.storefront.query()` — used for products, collections, cart, search
- **Customer Account API**: Separate GraphQL API in `app/graphql/customer-account/` for authenticated features
- **Deferred data**: Route loaders split data into awaited (critical/above-fold) and `defer()`-ed (streamed) portions
- Reusable GraphQL fragments live in `app/lib/fragments.ts`

### Key Directories

| Path | Purpose |
|------|---------|
| `server.ts` | Edge server entry; Hydrogen context creation |
| `app/routes/` | All page routes (file-based) |
| `app/components/` | Shared UI components (Header, Cart, ProductForm, Search) |
| `app/lib/` | Utilities: context setup, session, GraphQL fragments, search helpers, variant logic |
| `app/graphql/customer-account/` | Customer Account API query/mutation definitions |
| `app/styles/` | Tailwind CSS entry (`tailwind.css`), app styles, CSS reset |
| `.react-router/` | Auto-generated route types — do not edit manually |

### Import Alias

`~/*` maps to `app/*`. Use this alias for all imports within the `app/` directory.

### Type Generation

Two GraphQL projects are configured in `.graphqlrc.ts`:
- `default` — Shopify Storefront API
- `customer` — Customer Account API

TypeScript types for queries are auto-generated into `*.graphql.ts` files (gitignored). Route types are generated into `.react-router/types/`.

### Tech Stack

- **Hydrogen 2026.4.0** + **React Router 7** — framework
- **Vite 6** — build tool (with `@tailwindcss/vite` plugin)
- **Tailwind CSS v4** — styling (no `tailwind.config.*`; configured via CSS)
- **TypeScript 5** — strict mode, ES2022 target
- **ESLint 9** — flat config (`eslint.config.js`); `.server.*` files are exempt from React hooks rules
