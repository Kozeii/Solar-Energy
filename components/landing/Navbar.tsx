"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { MouseEvent, MouseEventHandler } from "react";
import type { SiteConfig, SiteCta, SiteNavigationItem } from "@/types/site";

function NavigationLinks({
  className,
  onNavigate,
  items,
}: {
  className: string;
  onNavigate?: MouseEventHandler<HTMLAnchorElement>;
  items: SiteNavigationItem[];
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            className="block rounded px-2 py-2 text-sm font-medium text-charcoal underline-offset-4 hover:text-forest-green hover:underline"
            href={item.href}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.closest("details")?.removeAttribute("open");
}

type NavbarProps = {
  identity: SiteConfig["identity"];
  navigation: SiteNavigationItem[];
  cta?: SiteCta;
};

export default function Navbar({ identity, navigation, cta }: NavbarProps) {
  const logo = identity.logo?.src.trim() ? identity.logo : undefined;

  return (
    <header className="relative z-30 border-b border-forest-green/10 bg-off-white">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:text-charcoal"
        href="#main-content"
      >
        Skip to content
      </a>
      <div className="site-container flex min-h-20 items-center justify-between gap-4">
        <Link
          className="shrink-0 text-lg font-semibold tracking-tight text-forest-green"
          href="#home"
          aria-label={`${identity.name} home`}
        >
          {logo ? (
            <Image
              alt={logo.alt || identity.name}
              className="h-10 w-auto object-contain"
              height={48}
              loading="eager"
              src={logo.src}
              width={160}
            />
          ) : (
            identity.name
          )}
        </Link>

        <div className="hidden items-center gap-4 lg:flex">
          <nav aria-label="Primary navigation">
            <NavigationLinks
              className="flex items-center gap-3 xl:gap-5"
              items={navigation}
            />
          </nav>
          {cta && (
            <Link className="button button-primary" href={cta.href}>
              {cta.label}
            </Link>
          )}
        </div>

        <details className="group relative lg:hidden">
          <summary className="button button-secondary min-h-11 list-none gap-2">
            <Menu
              aria-hidden="true"
              className="size-4 group-open:hidden"
              focusable="false"
            />
            <X
              aria-hidden="true"
              className="hidden size-4 group-open:block"
              focusable="false"
            />
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <nav
            className="absolute right-0 top-full mt-3 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-forest-green/10 bg-surface p-3 shadow-xl"
            aria-label="Mobile navigation"
          >
            <NavigationLinks
              className="flex flex-col gap-1"
              items={navigation}
              onNavigate={closeMobileMenu}
            />
            {cta && (
              <Link
                className="button button-primary mt-2 w-full"
                href={cta.href}
                onClick={closeMobileMenu}
              >
                {cta.label}
              </Link>
            )}
          </nav>
        </details>
      </div>
    </header>
  );
}
