# Magic Memory Craft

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

The navbar links to existing landing sections and includes a mobile menu with Escape-to-close, a skip link, and visible keyboard focus. Storefront calls to action open the quote builder, with product-specific shortcuts in the keepsake collection.

## Current scope

The quote builder prepares an email draft addressed to the existing Magic Memory Craft contact inbox. Visitors send the draft themselves and can attach photos in their email app. Customer photo attachments are handled by the visitor’s email app. Orders and payments are outside the current scope.

## Homepage image admin

Open `/admin` to sign in and manage the hero photo stack, Keepsake collection strip, and the homepage Gallery. The Gallery shows the first five photos in a bento layout and links to the full lightbox gallery at `/gallery`. The starter images are imported into the library in their original order. Blob stores newly uploaded public images, and PostgreSQL stores their placement, publishing state, captions, and alt text.

1. Create a public Vercel Blob store and a PostgreSQL database. Use separate storage and database credentials for production and previews.
2. Set these variables in Vercel for the target environment and in `.env.local` for local development.

   | Variable | Value |
   | --- | --- |
   | `DATABASE_URL` | PostgreSQL connection URL |
   | `BLOB_READ_WRITE_TOKEN` | Token for the public Blob store |
   | `CMS_BLOB_HOSTNAME` | The store’s public hostname, without `https://` |
   | `ADMIN_PASSWORD_HASH` | Output from `bun run cms:hash-password`, using your shared password as stdin |
   | `ADMIN_SESSION_SECRET` | Independent random secret, generated with `openssl rand -hex 32` |

   To generate the password hash from a terminal, run `bun run cms:hash-password`, enter the password, press Return, and then press Ctrl-D. The terminal may display typed input. To use a hidden prompt in zsh, run:

   ```zsh
   read -rs "cms_password?Admin password: "
   printf '%s' "$cms_password" | bun run cms:hash-password
   unset cms_password
   ```

3. Run `bun run cms:setup` against the target database before starting or building the app with its `DATABASE_URL`. The command can be run again and preserves existing changes.
4. Deploy or restart the app, then sign in at `/admin`. Use an HTTPS deployment to verify production cookies.

The storefront uses the bundled photos when `DATABASE_URL` is unset. Sign-in requires the database and both admin secrets. Sessions last eight hours. Updating either admin secret and redeploying invalidates existing sessions. After twelve sign-in attempts in a five-minute window, further attempts are throttled until the next window.


## Gallery lightbox license

The gallery uses lightGallery with its thumbnail and zoom plugins. Set `LIGHTGALLERY_LICENSE_KEY` to your commercial key for the deployed storefront. Local evaluation uses lightGallery’s documented temporary key when the variable is unset, which logs a license warning. [lightGallery licensing](https://www.lightgalleryjs.com/docs/license/)

## Search metadata

Canonical URLs use `https://magicmemorycraft.vercel.app`. Set `SITE_URL` to override it if the production domain changes. In production, `/robots.txt` points to `/sitemap.xml`, which lists the homepage, gallery, and quote form. Vercel previews and admin pages use `noindex`.
