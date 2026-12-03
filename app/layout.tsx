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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const theme = siteConfig.theme;
  const { colors } = theme;
  const themeStyle: SiteThemeStyle = {
    "--site-primary": colors.primary,
    "--site-secondary": colors.secondary ?? colors.accent,
    "--site-accent": colors.accent,
    "--site-background": colors.background,
    "--site-surface": colors.surface ?? colors.white,
    "--site-foreground": colors.foreground,
    "--site-white": colors.white,
    "--site-color-scheme": theme.colorScheme,
  };

  return (
    <html
      lang={siteConfig.seo.language}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={themeStyle}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
