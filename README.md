# Multi-Site Business Landing Pages

A set of responsive business websites sharing one Next.js application. Business identity, page copy, services, contact information, brand colors, navigation, section order, and SEO metadata are managed through typed site configurations.

The repository includes Bella Energy Solar, AMGarcia Architectural Design Studio, a separate RTA Solar prospect configuration, a fictional Suncrest template demo, and unofficial Securedtek Solar PH and Tri-Silver Builders Inc. concepts. Every build requires `SITE_VARIANT` to select `bella`, `amgarcia`, `rta`, `suncrest`, `securedtek`, or `tri-silver`. Missing or unsupported values stop the build instead of silently selecting the wrong business.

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

Set `SITE_VARIANT` before starting the development server. Choose exactly one of `bella`, `amgarcia`, `rta`, `suncrest`, `securedtek`, or `tri-silver`; an unset or unsupported value stops the app with an error.

Install dependencies:

```bash
npm ci
```

Start the server in PowerShell:

```powershell
$env:SITE_VARIANT = "bella"
npm run dev
```

Start the server in a Unix-like terminal:

```bash
SITE_VARIANT=bella npm run dev
```

Replace `bella` with `amgarcia`, `rta`, `suncrest`, `securedtek`, or `tri-silver` to run the other configurations. Securedtek and Tri-Silver are unofficial concepts, not authorized company websites.

Open [http://localhost:3000](http://localhost:3000) to view the site. The development server reloads as files change.

### Lint and production build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run check:identity
npm run start
```

Run these checks with the same `SITE_VARIANT` used for the build. `npm run check:identity` verifies the generated homepage title. Run `npm run start` after a successful production build to serve that build locally. The available npm scripts are defined in `package.json`.

## Customizing a business

The configuration structure is defined by `SiteConfig` in [`types/site.ts`](./types/site.ts). The central registry in [`config/site-registry.ts`](./config/site-registry.ts) maps each `SITE_VARIANT` to its configuration. [`config/active-site.ts`](./config/active-site.ts) validates the build-time value and exports `activeSiteConfig`; both the page and root layout use that same export. The supported variant type is inferred from the registry keys, so adding a registry entry also extends the accepted variants. The Bella configuration is in [`config/site.ts`](./config/site.ts); AMGarcia Architectural Design Studio is in [`config/amgarcia.ts`](./config/amgarcia.ts); the fictional Suncrest test configuration is in [`config/suncrest.ts`](./config/suncrest.ts); the RTA prospect configuration is in [`config/rta.ts`](./config/rta.ts); the Securedtek prospect concept is in [`config/securedtek.ts`](./config/securedtek.ts); the unofficial Tri-Silver concept is in [`config/tri-silver.ts`](./config/tri-silver.ts).

Edit business content in that business's configuration file, not in the shared landing components. Keep the selected object typed as `SiteConfig`; the configuration uses `satisfies SiteConfig` so TypeScript checks required fields and supported icon keys without duplicating the type.

For the complete prospect-to-handoff process and reusable verification, QA, deployment, and handoff checklists, see the [Client Website Onboarding guide](./docs/client-onboarding.md).

### Adding a future client

Follow the [Client Website Onboarding guide](./docs/client-onboarding.md) for the complete process and reusable checklists. At code level, add a typed client config, register a unique `SITE_VARIANT`, update the CI matrix and identity expectation, then run the checks for every variant. Keep Vercel selection project-scoped; do not add client-specific selection logic to shared components or `config/active-site.ts`.

### Build-time site selection and Vercel projects

Set `SITE_VARIANT` before running the app locally. In PowerShell, for example:

```powershell
$env:SITE_VARIANT = "bella"
npm run dev
```

Use `"amgarcia"`, `"rta"`, `"suncrest"`, `"securedtek"`, or `"tri-silver"` for the other configurations. Securedtek and Tri-Silver are unofficial concepts; this repository does not establish Vercel projects or production deployments for them. In Bash, set it for a command with `SITE_VARIANT=bella npm run dev`. The same value must be present when running `npm run build`; changing it after a build does not switch the already-built website.

Each Vercel project needs its own project-level environment variable, even when multiple projects use this same GitHub repository. In each project's **Settings → Environment Variables**, set `SITE_VARIANT` separately for both **Production** and **Preview** deployments:

| Vercel project | Production `SITE_VARIANT` | Preview `SITE_VARIANT` |
| --- | --- | --- |
| Bella Energy | `bella` | `bella` |
| RTA Solar | `rta` | `rta` |

This table lists confirmed project settings only. The Securedtek variant has no Vercel project or production deployment established by this repository.

Set the same value for **Development** if that Vercel environment is used. Keep each value scoped to its project; do not use a shared team-level value to select a business, and do not rename this to `NEXT_PUBLIC_SITE_VARIANT`. `SITE_VARIANT` is read by server-side configuration code and is not exposed as a browser environment variable. After changing a value, create a new deployment so the site is rebuilt with it. An unset or unsupported value intentionally fails with an explicit error.

Run `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `npm run check:identity` for each project value. For shared changes, repeat the checks for all six variants: `bella`, `amgarcia`, `rta`, `suncrest`, `securedtek`, and `tri-silver`.

Suncrest remains a demo/template variant and is included in local and CI build validation. This repository does not assume that a Suncrest Vercel project or production domain exists; configure one only if the project owner intends to host the demo.

### Identity and wordmark

Set `identity.name` and `identity.tagline` for the business name and supporting text. By default, `identity.name` is the text wordmark when no logo is configured or its image fails to load. To add a logo, set the optional `identity.logo` image object with a valid `src` and descriptive `alt` text. Optional `identity.navbar` settings override the navbar wordmark, configure a subtitle, and select a `standard` or `compact` layout; this text remains visible when the logo is missing. The RTA configuration uses this option for its compact RTA lockup. It points to the included `public/images/rta-logo.png`; replace it with an approved logo when needed. The configured logo is also used for the favicon when its local file exists; otherwise the neutral [`public/icon.svg`](./public/icon.svg) is used.

### Brand colors and appearance

Update `theme.colorScheme` and `theme.colors` in the selected business configuration file. The required colors are `primary`, `accent`, `background`, `foreground`, and `white`; `secondary` and `surface` are optional. `secondary` falls back to `accent`, and `surface` falls back to `white`. Colors are supplied to global CSS as custom properties and mapped to Tailwind CSS 4 theme tokens. Components should use the existing semantic tokens rather than hardcoding a business palette.

Optional `theme.designTokens` can tune shared presentation without changing section content:

- `layout`: `pageGutter`, `contentWidth`, `readingWidth`, `sectionSpacing`, and `heroContentWidth` (which defaults to the current wider Hero cap).
- `typography`: responsive `sizes` and `lineHeights` for display, heading, title, body, and small text, plus `weights` for normal, medium, semibold, bold, and extrabold.
- `radii`: Tailwind radius values (`sm` through `3xl`) and the shared button radius.
- `effects.softShadow`: a CSS `box-shadow` value for elements using the shared soft-shadow utility.

All of these values are optional; unset values retain the current design defaults. Geist remains the shared, self-hosted font loaded with `next/font`; choosing another font family requires a deliberate static font integration rather than a runtime config string. The `.button` classes continue to provide common button structure and use the selected site's colors. Card layouts remain component-specific where their content and structure differ. The existing Bella, RTA, and Suncrest configs omit `designTokens`, preserving their current layouts.

### Page sections and customer journey

Update the corresponding configuration fields to change each section:

- `hero`: heading, description, location, calls to action, and optional image.
- `about`: eyebrow, heading, description, focus areas, call to action, and optional image.
- `services`: heading, introduction, service descriptions, supported icon keys, and call to action. The inquiry form gets choices from this list and, when configured, the solar package sizes.
- `solarPackages`: optional package specifications, advertised inclusions, and a technical verification notice. No prices are required.
- `projects`: optional project gallery content and cards. Each card can omit its image. Set `presentation` to `illustrative` when examples are not verified client work; this mode requires a disclaimer. Use `verified` only for confirmed projects.
- `clientLogos`: optional client-logo entries. The section is hidden when no logos are configured; use only genuine logos publicly displayed or approved for use.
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

The homepage is composed in [`app/page.tsx`](./app/page.tsx); optional `homepageSectionOrder` can reorder configured sections without adding variant-specific route logic. The shared project gallery limits the homepage to six items and links to `/projects` when additional entries exist and `projects.listingPath` is configured. The `/projects` listing route is defined in [`app/projects/page.tsx`](./app/projects/page.tsx). Global styles are in [`app/globals.css`](./app/globals.css), and metadata, theme variables, language, and favicon selection are handled in [`app/layout.tsx`](./app/layout.tsx).

## Important limitations

- The inquiry form is preview-only. It does not submit leads, send email, or transmit form data.
- No backend or database is connected.
- Illustrative project cards and images are examples, not evidence of completed client work. Keep the disclaimer visible and do not describe them as verified projects.
- Verify all business claims, services, contact details, credentials, licenses, and project information with the business before publishing.

### Automated variant validation

The GitHub Actions workflow at [`.github/workflows/site-validation.yml`](./.github/workflows/site-validation.yml) runs for pull requests targeting `main` and pushes to `main`. It independently type-checks, lints, builds, and verifies the generated homepage identity for `bella`, `amgarcia`, `rta`, `suncrest`, `securedtek`, and `tri-silver`. The workflow validates repository code only; it does not deploy or inspect Vercel project settings.

## Deployment and safe redeployment

Follow the [Client Website Onboarding guide](./docs/client-onboarding.md) for project setup, Preview review, Production verification, handoff, and outreach. Do not deploy from the CI workflow; confirm the target project's settings and deployment identity with its owner.

All client projects may build the same shared commit independently. Each build uses its own project-scoped `SITE_VARIANT`, so shared code updates can affect all clients' presentation or functionality without changing which client configuration each build selects. The GitHub Actions matrix checks all six configurations, but it does not verify Vercel settings or replace a Preview check in each affected project.

`SITE_VARIANT` is required at build time. No other environment variables are currently required by this project. Keep local `.env` files and any future integration secrets out of the repository.
