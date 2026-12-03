# Solar Energy Business Landing Page Template

A responsive, single-page website template for solar businesses. Business identity, page copy, services, contact information, brand colors, navigation, and SEO metadata are managed through a typed site configuration.

The repository includes Bella Energy Solar, its main prospect configuration, plus a fictional Suncrest template demo and a separate RTA Solar prospect configuration. Every build requires `SITE_VARIANT` to select `bella`, `rta`, or `suncrest`. Missing or unsupported values stop the build instead of silently selecting the wrong business.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Lucide React icons

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- npm

### Install and run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The development server reloads as files change.

### Lint and production build

```bash
npm run lint
npm run build
npm run start
```

Run `npm run start` after a successful production build to serve that build locally. The available npm scripts are defined in `package.json`.

## Customizing a business

The configuration structure is defined by `SiteConfig` in [`types/site.ts`](./types/site.ts). The page and root layout both use the same selected configuration from [`config/active-site.ts`](./config/active-site.ts), selected by the build-time `SITE_VARIANT` environment variable. Supported values are exactly `"bella"`, `"rta"`, and `"suncrest"`; there is no default. The Bella configuration is in [`config/site.ts`](./config/site.ts); the fictional Suncrest test configuration is in [`config/suncrest.ts`](./config/suncrest.ts); the RTA prospect configuration is in [`config/rta.ts`](./config/rta.ts).

Edit business content in that business's configuration file, not in the shared landing components. Keep the selected object typed as `SiteConfig`; the configuration uses `satisfies SiteConfig` so TypeScript checks required fields and supported icon keys without duplicating the type.

### Build-time site selection and Vercel projects

Set `SITE_VARIANT` before running the app locally. In PowerShell, for example:

```powershell
$env:SITE_VARIANT = "bella"
npm run dev
```

Use `"rta"` or `"suncrest"` for the other configurations. In Bash, set it for a command with `SITE_VARIANT=bella npm run dev`. The same value must be present when running `npm run build`; changing it after a build does not switch the already-built website.

Each existing Vercel project needs its own project-level environment variable, even when multiple projects use this same GitHub repository. In each project's **Settings → Environment Variables**, set `SITE_VARIANT` for the deployment environments that project uses:

| Vercel project | `SITE_VARIANT` |
| --- | --- |
| Bella Energy | `bella` |
| RTA Solar | `rta` |
| Suncrest | `suncrest` |

Keep the values scoped to their respective projects; do not share one site's value across the projects. After changing a value, trigger a new deployment so the site is built with it. An unset or unsupported value intentionally fails with an explicit error.

### Identity and wordmark

Set `identity.name` and `identity.tagline` for the business name and supporting text. The name is used as the text wordmark when no logo is configured or its image fails to load. To add a logo, set the optional `identity.logo` image object with a valid `src` and descriptive `alt` text. The RTA configuration points to the included `public/images/rta-logo.png`; replace it with an approved logo when needed. The configured logo is also used for the favicon when its local file exists; otherwise the neutral [`public/icon.svg`](./public/icon.svg) is used.

### Brand colors and appearance

Update `theme.colorScheme` and `theme.colors` in the selected business configuration file. The required colors are `primary`, `accent`, `background`, `foreground`, and `white`; `secondary` and `surface` are optional. `secondary` falls back to `accent`, and `surface` falls back to `white`. Colors are supplied to global CSS as custom properties and mapped to Tailwind CSS 4 theme tokens. Components should use the existing semantic tokens rather than hardcoding a business palette.

### Page sections and customer journey

Update the corresponding configuration fields to change each section:

- `hero`: heading, description, location, calls to action, and optional image.
- `about`: eyebrow, heading, description, focus areas, call to action, and optional image.
- `services`: heading, introduction, service descriptions, supported icon keys, and call to action. The inquiry form gets choices from this list and, when configured, the solar package sizes.
- `solarPackages`: optional package specifications, advertised inclusions, and a technical verification notice. No prices are required.
- `projects`: optional project gallery content and cards. Each card can omit its image. Set `presentation` to `illustrative` when examples are not verified client work; this mode requires a disclaimer. Use `verified` only for confirmed projects.
- `customerJourney`: the section label, introduction, ordered steps, supported icons, and call to action. The example journey is explicitly proposed; confirm that any replacement process accurately describes the business.

Hero and About images are optional. If an optional image is absent or has a blank path, the component omits it instead of displaying a broken image.

### Contact, inquiry form, navigation, and footer

- `contact` controls the section copy and optional location, phone, email, and social links. Omit details that are not verified; absent optional details are not rendered.
- `inquiryForm` controls the form labels, required fields, property-type choices, service placeholder, validation message, submit label, and preview-only disclosure. The form currently only performs browser-side validation and shows a preview message; it does not send or store information.
- `navigation.primary` controls the main navigation, and `navigation.headerCta` controls its call to action. Use anchor destinations that match rendered section IDs, such as `#services` or `#contact`. The header navigation filters links to sections that exist; its Projects link is included only when the optional `projects` configuration is present. Keep other section CTA destinations aligned with the sections rendered on the page.
- `footer` controls footer headings and copyright text. The footer reuses the configured identity, navigation, and contact details.

### SEO, site URL, and language

Set `seo.title`, `seo.description`, and `seo.language` in `config/site.ts`. Set `seo.siteUrl` only to the real, public HTTP or HTTPS URL for the deployed site. When a valid URL is configured, the layout can emit canonical and Open Graph URL metadata; when it is omitted or invalid, those URL fields are left out rather than using a placeholder.

### Images and image credits

Image configuration uses a `SiteImage` object with a `src` and meaningful `alt` text. A `caption` and `credit` are optional; when applicable, preserve the photographer, source platform, and source URL in the credit. Use paths relative to `public/`, beginning with `/`, for local assets.

Current Bella-specific images are stored in [`public/clients/bella-energy-solar/images/`](./public/clients/bella-energy-solar/images/) and referenced from `config/site.ts`. Keep another client's assets in its own folder, for example `public/clients/example-business/images/`; do not place client photography in a shared folder or automatically reuse it for another client. The neutral `public/icon.svg` is the current shared fallback asset; there is no shared photography library.

Attribution does not by itself establish permission to use an image. Verify each asset's license, redistribution rights, and attribution requirements before publishing. Do not assume that an image found on a stock-photo platform is licensed for every use or for another client.

## Configuration reference

`SiteConfig` is the serializable shape for the active business: identity, theme, navigation, page sections, contact and inquiry form, footer, and SEO. Keep configuration values as data; do not put React components, functions, or generated Tailwind class names in the config.

The `projects` gallery, identity logo, Hero and About images, project-card images, contact details, social links, theme surface color, and site URL are optional. Omitting `projects` removes that section, and navigation to `#projects` is filtered out. Omitting other optional values removes the corresponding image, logo, or contact detail; the theme surface and favicon have safe fallbacks.

The app is currently composed in [`app/page.tsx`](./app/page.tsx), global styles are in [`app/globals.css`](./app/globals.css), and metadata, theme variables, language, and favicon selection are handled in [`app/layout.tsx`](./app/layout.tsx).

## Important limitations

- The inquiry form is preview-only. It does not submit leads, send email, or transmit form data.
- No backend or database is connected.
- Illustrative project cards and images are examples, not evidence of completed client work. Keep the disclaimer visible and do not describe them as verified projects.
- Verify all business claims, services, contact details, credentials, licenses, and project information with the business before publishing.

## Deployment

1. Review the site configuration, assets, and production build.
2. Push the project to a GitHub repository using your normal branch and review workflow.
3. In each existing Vercel project, confirm the GitHub repository connection and its project-specific `SITE_VARIANT` value.
4. Deploy a preview, check the page and metadata, then promote or merge the approved change to the production branch.
5. Vercel can build and deploy subsequent pushes to the connected branches using each project's own value.

`SITE_VARIANT` is required at build time. No other environment variables are currently required by this project. Keep local `.env` files and any future integration secrets out of the repository.
