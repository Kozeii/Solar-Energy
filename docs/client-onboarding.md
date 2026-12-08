# Client Website Onboarding

This guide covers the path from an approved prospect through research, configuration, QA, deployment, and handoff. It applies to the shared Solar-Energy repository; it does not authorize publishing claims, using assets, creating Vercel projects, or contacting a prospect without the appropriate approval.

For framework setup and the complete `SiteConfig` reference, see the [README](../README.md). The source of truth for the configuration shape is [`types/site.ts`](../types/site.ts); the current examples are [`config/site.ts`](../config/site.ts), [`config/amgarcia.ts`](../config/amgarcia.ts), [`config/rta.ts`](../config/rta.ts), [`config/suncrest.ts`](../config/suncrest.ts), [`config/securedtek.ts`](../config/securedtek.ts), and [`config/tri-silver.ts`](../config/tri-silver.ts). Suncrest is a fictional demo, not a prospect or client. Securedtek and Tri-Silver are unofficial concepts, not authorized company websites.

## What is automated

The GitHub Actions workflow at [`.github/workflows/site-validation.yml`](../.github/workflows/site-validation.yml) runs on pull requests to `main` and pushes to `main`. For `bella`, `amgarcia`, `rta`, `suncrest`, `securedtek`, and `tri-silver`, it runs TypeScript, lint, a production build, and the [homepage identity checker](../scripts/check-homepage-identity.mjs). These checks catch type/build errors and a mismatch between the selected variant and generated homepage identity.

The workflow does **not** verify research, business claims, consent or image rights, responsive appearance, accessibility in a browser, Vercel settings/domains, deployment identity at a live URL, or client approval. Those remain review tasks.

| Area | Automated | Manual |
| --- | --- | --- |
| Build quality | TypeScript, lint, and production build for all registered CI variants | Review the implementation and CI results |
| Identity | Check generated title and markup against the expected variant name | Inspect the live Preview, project, branch, and commit |
| Content and assets | Nothing; the `SiteConfig` type checks shape, not truth or permission | Research, verify with an authorized contact, and approve usage |
| UX and release | Nothing; CI does not deploy | Responsive/accessibility QA, Vercel configuration, deployment approval, handoff, and outreach |

The registry fails for missing or unsupported values. CI currently builds only the supported variants; check fail-closed behavior during onboarding or when changing the selector.

## 1. Qualify and research the prospect

- Confirm who requested the site and who can approve business information, branding, assets, and publication.
- Record the intended audience, service area, primary consultation/contact goal, preferred language, and any required accessibility or legal constraints.
- Research only what is needed to prepare questions and a draft. Prefer the business's own materials and other attributable sources; record source URLs and the date checked.
- Mark each item as **confirmed**, **unconfirmed**, or **not provided**. Publicly available information is a lead for verification, not automatic permission to publish it.
- Do not infer services, credentials, licenses, years in business, prices, capacity, customer results, testimonials, project ownership, or guarantees.

**Research record**

- Prospect/business name and authorized contact:
- Intended audience and consultation goal:
- Service area and language:
- Candidate services and source links:
- Questions requiring confirmation:
- Researcher and date:

## 2. Verify business information

Get clear approval from an authorized business contact for information that will appear on the website. Retain the source or approval record according to the team's normal process; do not put private correspondence or personal data in the repository.

- [ ] Legal/display name, spelling, and preferred wordmark.
- [ ] Services and descriptions; distinguish current offerings from planned or unavailable services.
- [ ] Service area, location, hours, and response expectations, if they will be published.
- [ ] Contact details and preferred inquiry channel; test phone, email, and social links.
- [ ] Technical specifications, package contents, prices, warranties, and financing terms, if applicable.
- [ ] Credentials, licenses, certifications, project examples, reviews, statistics, and guarantees, if proposed.
- [ ] Privacy notice, form handling, required disclosures, and any other client-approved legal content.
- [ ] SEO title, description, canonical URL, and language.

Omit unverified optional details. Do not present the current preview-only inquiry form as a working lead submission service. A real submission flow needs separately approved requirements, privacy handling, and implementation.

## 3. Collect brand identity and assets

- Obtain the approved logo files, brand colors, typography guidance, and any usage rules.
- Confirm the business owns or has permission to use every submitted photo, illustration, icon, logo, and font. Attribution alone does not grant usage rights.
- Keep client assets separate, for example in `public/clients/<client-slug>/images/`. Do not reuse another client's photography or marks. The unofficial Tri-Silver concept's downloaded assets and original URLs are recorded in [`docs/tri-silver-assets.md`](./tri-silver-assets.md).
- Reference a local file from `SiteImage.src` using its public URL path, for example `/clients/<client-slug>/images/logo-or-photo.webp` (omit the leading `public` directory name).
- Record the asset source, license/permission, attribution requirements, and approval. Add descriptive alt text; use an empty alt only for decorative imagery.
- Optimize image dimensions and formats for the intended layout. Do not add an image dependency without a demonstrated need.
- If an asset or brand value is missing, use a neutral fallback or omit the optional item; do not fabricate one.

**Asset approval record**

| Asset/file | Owner or source | Usage permission verified | Required credit | Approved by |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## 4. Create and register the site configuration

Use a unique, lowercase `SITE_VARIANT` such as `client-slug`; first check that it is not already in [`config/site-registry.ts`](../config/site-registry.ts). Do not change the existing Bella, RTA, or Suncrest configurations to onboard another client.

1. Create `config/<client-slug>.ts` and export a data-only object that `satisfies SiteConfig`. Import the type from `@/types/site`. Start from the closest existing configuration, then replace every business-specific value with verified, approved material.
2. Fill the required `SiteConfig` sections: `identity`, `theme`, `navigation`, `hero`, `about`, `services`, `customerJourney`, `contact`, `inquiryForm`, `footer`, and `seo`. `solarPackages`, `projects`, images, contact channels, logo, and `siteUrl` are optional where the type permits.
3. Use `identity.navbar` only when a distinct wordmark, subtitle, or compact layout is needed. Use optional `theme.designTokens` only for real presentation differences; omitted values keep shared defaults.
4. Register the imported config under its unique variant key in `config/site-registry.ts`. The registry keys define the supported `SiteVariant`; `config/active-site.ts` should continue to read and validate `SITE_VARIANT`, not gain a client-specific conditional.
5. Add the variant to the matrix in [`.github/workflows/site-validation.yml`](../.github/workflows/site-validation.yml) and add its expected business name to [`scripts/check-homepage-identity.mjs`](../scripts/check-homepage-identity.mjs). These expected values intentionally make the CI identity assertion explicit.
6. Do not add React components, functions, or generated Tailwind class names to configuration data. Keep client copy and brand decisions out of shared components.

### Select and reuse sections

[`app/page.tsx`](../app/page.tsx) composes the shared Navbar, Hero, Services, About, customer journey, Contact, and Footer. `homepageSectionOrder` and optional client logos allow a config to reorder homepage sections without embedding a business-specific branch. Solar packages, client logos, and project-gallery content are optional; the shared components handle their absence. The shared project gallery shows at most six homepage entries and provides a `/projects` listing when `projects.listingPath` is configured and there are additional entries. Keep navigation and CTA anchors aligned with rendered section IDs.

Configure existing sections first. Set `projects.listingPath` only when the variant should expose the shared `/projects` route. If a verified requirement cannot be represented by the current schema, add the smallest reusable type/component change without hardcoding the client's name or identity. A structural shared-component change can affect every site, so validate all registered variants and review their previews.

## 5. Implement responsively and accessibly

- Use the configured brand tokens and existing shared layout/button classes. Do not copy a client's theme into global CSS or alter another client's assets.
- Check layout at **375px, 768px, 1024px, and 1440px**. Confirm there is no horizontal overflow, clipped content, or wrapped desktop navigation; exercise the mobile menu.
- Keyboard-test navigation, calls to action, form controls, and visible focus states. Use semantic headings/landmarks and meaningful image alternatives.
- Check color contrast for text and controls, responsive text wrapping, reduced-motion behavior, and touch target sizing.
- Verify every internal anchor, phone/email link, asset load, and configured social URL.
- Test forms honestly: the current form is preview-only and does not send or store inquiries.

## 6. Run checks and review the site

Set the new variant before **each** check. PowerShell:

```powershell
$env:SITE_VARIANT = "client-slug"
npx tsc --noEmit
npm run lint
npm run build
npm run check:identity
```

Unix-like shells:

```bash
export SITE_VARIANT=client-slug
npx tsc --noEmit
npm run lint
npm run build
npm run check:identity
```

Run the production server with the same environment after the build if browser review is needed. Missing or unsupported variants must fail; never work around that guard by adding a default client.

Before requesting review:

- [ ] Confirm the generated title and visible page identity match the new variant.
- [ ] Review the page at the four viewport widths and complete the accessibility/functional checks above.
- [ ] Confirm assets are approved and paths are client-scoped.
- [ ] Search for unverified claims, leftover placeholder text, another client's name, credentials, secrets, and local environment files.
- [ ] Review `git status --short`, `git diff --stat`, `git diff`, and untracked files; run `git diff --check`.
- [ ] Confirm the CI matrix passes for all variants; shared code changes require all variants to be reviewed.

Start from an up-to-date `main` branch on a client-specific feature branch. Review before staging:

```bash
git status --short
git diff --stat
git diff
git ls-files --others --exclude-standard
git diff --check
```

Stage only reviewed, intended paths (not `git add .`), review the staged diff, then commit with a descriptive message such as `feat: add <client> site`. Push the feature branch and open a pull request to `main`; wait for the full variant matrix and human review before merging. Do not commit secrets, private research records, or unapproved assets.

## 7. Create an independent Vercel project

The confirmed production projects are Bella and RTA. The `securedtek` and `tri-silver` variants are unofficial concepts; this repository does not establish Vercel projects or production deployments for them. A future client should receive a **separate Vercel project** connected to the shared GitHub repository; do not reuse another client's project or change its domains.

With the project owner:

1. Create/connect the new project to the intended repository and production branch (`main` unless the owner approves otherwise). Confirm the repository root and Next.js build settings.
2. Set project-level `SITE_VARIANT=client-slug` for both **Production** and **Preview**. Set Development too if that Vercel environment will be used. Do not use a shared team-level selector or rename it `NEXT_PUBLIC_SITE_VARIANT`.
3. Confirm the Vercel Node.js version meets the repository's Node.js 20.9+ requirement; CI currently uses Node.js 22.
4. Review the project's domain assignment with its owner. Do not add, remove, or transfer domains as part of onboarding without explicit authorization.
5. No other environment variables are currently required. If a future integration needs secrets, scope them to the intended project/environment and never commit them or expose them through a `NEXT_PUBLIC_` variable unless they are deliberately public.

The repository does not contain Vercel project IDs/settings, and this workflow cannot verify dashboard values. The project owner must confirm these settings directly in Vercel.

## 8. Preview, deploy, and verify

- Deploy a Preview from the reviewed commit in the new client's Vercel project.
- In Vercel, confirm the project, branch, commit, and Preview URL. In a browser, confirm the title, wordmark/logo, hero, contact details, links, images, and responsive layout identify only the intended client.
- Ask the authorized client contact to approve the Preview and content before production.
- Promote through the same client's project and verify the resulting Production URL and deployment commit. Record the URL, commit, selected variant, and approver in the normal project handoff record.
- If the wrong identity appears, stop promotion. Check the project's Production/Preview `SITE_VARIANT` and redeploy after correcting it; do not point another client's domain at the deployment.

After a shared-code change, each connected Vercel project may build the same commit independently using its own project-scoped variant. The CI matrix catches configuration build and identity regressions for all six registered variants, but it does not replace a Preview review in each affected project.

## 9. Client handoff and initial outreach

### Handoff checklist

- [ ] Client-approved Production URL and project/owner contact.
- [ ] Deployed commit and `SITE_VARIANT` recorded; Preview and Production identities checked.
- [ ] Business information, contact routing, asset permissions, and outstanding approvals documented.
- [ ] Limitations explained, especially whether the inquiry form sends data. Do not claim lead capture if it remains preview-only.
- [ ] Any follow-up work, content owner, and support expectations agreed.
- [ ] Credentials, if any, transferred through the client's approved password manager; never send them in source control or this repository.

Only begin outreach after the client authorizes publication and approves the message and URL. Identify the site accurately, make no unsupported performance or business claims, and provide a working contact route. If the site is still a preview or the form is not connected, say so plainly. Record who approved outreach and when.
