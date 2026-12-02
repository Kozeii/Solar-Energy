# Bella Energy Solar

A responsive landing page concept for Bella Energy Solar, a solar engineering
and energy solutions business based in Santa Maria, Bulacan, Philippines. The
page presents the advertised services and provides an inquiry-form preview.

## Technologies

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Lucide React
- Geist fonts via `next/font`

## Requirements

- Node.js 20.9.0 or later
- npm

## Installation

Install the project dependencies from the lockfile:

```bash
npm ci
```

## Local development

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and production build

Run the linter and create an optimized production build:

```bash
npm run lint
npm run build
```

After building, start the production server locally with:

```bash
npm run start
```

## Deploying to Vercel

Vercel can auto-detect this Next.js App Router project; no `vercel.json` or
environment variables are currently required.

1. Review the working tree, commit the intended project files, and push the
   branch to a GitHub repository. This local repository currently has no GitHub
   remote configured.
2. In Vercel, choose **Add New → Project** and import that GitHub repository.
3. Keep the detected **Next.js** framework and default output settings. Use
   `npm run build` as the build command if Vercel does not populate it
   automatically.
4. Deploy the preview and verify the page and preview-only inquiry form before
   promoting it to production.

## Project structure

- `app/` contains the App Router page, root layout, metadata, and global styles.
- `components/landing/` contains the reusable landing-page sections.

## Current limitations

- The inquiry form only performs browser-side required-field validation. It
  does not submit or transmit information; no backend or submission service is
  configured.
- The Projects section is a placeholder until approved project materials are
  available.
- Solar illustrations are conceptual, not photographs of Bella Energy Solar
  installations.
- The four-step customer journey is presented as proposed, not as a confirmed
  company procedure.
