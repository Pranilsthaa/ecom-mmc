# Magic Memory Crafts

Next.js App Router foundation for the company branding and ecommerce website. The storefront at `/` showcases photo frames and flower keepsakes using the supplied product examples.

## Run locally

Use Node.js 20.9+ and Bun (the repository uses Bun 1.2.15).

```sh
bun install
bun dev
```

Open http://localhost:3000.

```sh
bun run lint
bun run typecheck
bun run build
bun start
```

`bun start` serves the production build. Next.js downloads and self-hosts the existing Geist fonts during builds, so the first build needs access to Google Fonts.

## Structure

```text
app/
  layout.tsx                 Shared navigation, footer, metadata, and providers
  page.tsx                   Landing page composition
  order/                     Quote builder and draft preparation
  globals.css                Tailwind, theme tokens, and global accessibility styles
  favicon.ico
components/
  home/                      Hero, keepsake ideas, process, gallery, and CTA
  layout/                    Navbar and footer
  providers/                 Reduced-motion configuration
  theme/                     Theme toggle and preference synchronization
public/
  images/                    Supplied keepsake photographs
```

Keep route entry points in `app/`, reusable UI in `components/`, and static assets in `public/`. The quote builder lives at `/order`.

## Themes and navigation

The theme follows the visitor's system preference until they use the navbar toggle. The choice persists in local storage and syncs across tabs. A small initialization script applies the preference before paint. Color tokens live in `app/globals.css`; component-specific adjustments use Tailwind's `dark:` variant.

The navbar links to existing landing sections and includes a mobile menu with Escape-to-close, a skip link, and visible keyboard focus. Storefront calls to action open the quote builder, with product-specific shortcuts in the gallery.

## Current scope

The quote builder prepares an email draft addressed to the existing Magic Memory Crafts contact inbox. Visitors send the draft themselves and can attach photos in their email app. The site does not store orders, upload photos to storage, send email, or collect payments.
