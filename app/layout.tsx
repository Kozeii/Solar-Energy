import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { existsSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import { activeSiteConfig } from "@/config/active-site";
import "./globals.css";

const siteConfig = activeSiteConfig;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function getHttpUrl(value?: string): URL | undefined {
  const normalizedValue = value?.trim();
  if (!normalizedValue) {
    return undefined;
  }

  try {
    const url = new URL(normalizedValue);
    if (
      (url.protocol === "http:" || url.protocol === "https:") &&
      !url.username &&
      !url.password
    ) {
      return url;
    }
  } catch (error) {
    if (!(error instanceof TypeError)) {
      throw error;
    }
  }

  return undefined;
}

function getIconHref(src?: string): string {
  const normalizedSrc = src?.trim();
  if (!normalizedSrc) {
    return "/icon.svg";
  }

  if (normalizedSrc.startsWith("/") && !normalizedSrc.startsWith("//")) {
    const publicDirectory = path.resolve(process.cwd(), "public");
    const iconPath = path.resolve(publicDirectory, normalizedSrc.slice(1));
    if (
      iconPath.startsWith(`${publicDirectory}${path.sep}`) &&
      existsSync(iconPath)
    ) {
      return normalizedSrc;
    }

    return "/icon.svg";
  }

  return getHttpUrl(normalizedSrc)?.toString() ?? "/icon.svg";
}

const siteUrl = getHttpUrl(siteConfig.seo.siteUrl);

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: siteConfig.identity.name,
    type: "website",
    ...(siteUrl ? { url: "/" } : {}),
  },
  icons: {
    icon: getIconHref(siteConfig.identity.logo?.src),
  },
  ...(siteUrl
    ? {
        metadataBase: siteUrl,
        alternates: { canonical: "/" },
      }
    : {}),
};

type SiteThemeStyle = CSSProperties & {
  "--site-primary": string;
  "--site-secondary": string;
  "--site-accent": string;
  "--site-background": string;
  "--site-surface": string;
  "--site-foreground": string;
  "--site-white": string;
  "--site-color-scheme": "light" | "dark";
  "--site-page-gutter"?: string;
  "--site-content-width"?: string;
  "--site-reading-width"?: string;
  "--site-section-spacing"?: string;
  "--site-hero-content-width"?: string;
  "--site-text-display"?: string;
  "--site-text-heading"?: string;
  "--site-text-title"?: string;
  "--site-text-body"?: string;
  "--site-text-small"?: string;
  "--site-line-height-display"?: string | number;
  "--site-line-height-heading"?: string | number;
  "--site-line-height-title"?: string | number;
  "--site-line-height-body"?: string | number;
  "--site-line-height-small"?: string | number;
  "--site-font-weight-normal"?: number;
  "--site-font-weight-medium"?: number;
  "--site-font-weight-semibold"?: number;
  "--site-font-weight-bold"?: number;
  "--site-font-weight-extrabold"?: number;
  "--site-radius-sm"?: string;
  "--site-radius-md"?: string;
  "--site-radius-lg"?: string;
  "--site-radius-xl"?: string;
  "--site-radius-2xl"?: string;
  "--site-radius-3xl"?: string;
  "--site-radius-button"?: string;
  "--site-shadow-soft"?: string;
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const theme = siteConfig.theme;
  const { colors } = theme;
  const designTokens = theme.designTokens;
  const themeStyle: SiteThemeStyle = {
    "--site-primary": colors.primary,
    "--site-secondary": colors.secondary ?? colors.accent,
    "--site-accent": colors.accent,
    "--site-background": colors.background,
    "--site-surface": colors.surface ?? colors.white,
    "--site-foreground": colors.foreground,
    "--site-white": colors.white,
    "--site-color-scheme": theme.colorScheme,
    "--site-page-gutter": designTokens?.layout?.pageGutter,
    "--site-content-width": designTokens?.layout?.contentWidth,
    "--site-reading-width": designTokens?.layout?.readingWidth,
    "--site-section-spacing": designTokens?.layout?.sectionSpacing,
    "--site-hero-content-width": designTokens?.layout?.heroContentWidth,
    "--site-text-display": designTokens?.typography?.sizes?.display,
    "--site-text-heading": designTokens?.typography?.sizes?.heading,
    "--site-text-title": designTokens?.typography?.sizes?.title,
    "--site-text-body": designTokens?.typography?.sizes?.body,
    "--site-text-small": designTokens?.typography?.sizes?.small,
    "--site-line-height-display":
      designTokens?.typography?.lineHeights?.display,
    "--site-line-height-heading":
      designTokens?.typography?.lineHeights?.heading,
    "--site-line-height-title": designTokens?.typography?.lineHeights?.title,
    "--site-line-height-body": designTokens?.typography?.lineHeights?.body,
    "--site-line-height-small": designTokens?.typography?.lineHeights?.small,
    "--site-font-weight-normal": designTokens?.typography?.weights?.normal,
    "--site-font-weight-medium": designTokens?.typography?.weights?.medium,
    "--site-font-weight-semibold": designTokens?.typography?.weights?.semibold,
    "--site-font-weight-bold": designTokens?.typography?.weights?.bold,
    "--site-font-weight-extrabold":
      designTokens?.typography?.weights?.extrabold,
    "--site-radius-sm": designTokens?.radii?.sm,
    "--site-radius-md": designTokens?.radii?.md,
    "--site-radius-lg": designTokens?.radii?.lg,
    "--site-radius-xl": designTokens?.radii?.xl,
    "--site-radius-2xl": designTokens?.radii?.["2xl"],
    "--site-radius-3xl": designTokens?.radii?.["3xl"],
    "--site-radius-button": designTokens?.radii?.button,
    "--site-shadow-soft": designTokens?.effects?.softShadow,
  };

  return (
    <html
      lang={siteConfig.seo.language}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-site-variant={process.env.SITE_VARIANT}
      style={themeStyle}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
