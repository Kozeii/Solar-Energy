"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, type MouseEvent, type MouseEventHandler } from "react";
import type { SiteConfig, SiteCta, SiteNavigationItem } from "@/types/site";
import BrandMark from "@/components/landing/BrandMark";

function NavigationLinks({
  className,
  onNavigate,
  items,
  preventWrap = false,
}: {
  className: string;
  onNavigate?: MouseEventHandler<HTMLAnchorElement>;
  items: SiteNavigationItem[];
  preventWrap?: boolean;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li className={preventWrap ? "shrink-0" : undefined} key={item.href}>
          <Link
            className={
              preventWrap
                ? "block whitespace-nowrap rounded px-1 py-2 text-[0.8125rem] font-medium text-charcoal underline-offset-4 hover:text-forest-green hover:underline"
                : "block rounded px-2 py-2 text-sm font-medium text-charcoal underline-offset-4 hover:text-forest-green hover:underline"
            }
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

function RtaBranding({
  identity,
}: {
  identity: SiteConfig["identity"];
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const logoSrc = identity.logo?.src.trim();

  return (
    <span className="flex min-w-0 items-center gap-2 sm:gap-3">
      {logoSrc && !imageFailed && (
        <Image
          alt=""
          className="size-10 shrink-0 object-contain sm:size-11"
          height={72}
          onError={() => setImageFailed(true)}
          src={logoSrc}
          width={72}
        />
      )}
      <span className="flex min-w-0 flex-col text-primary">
        <span className="text-xl font-extrabold leading-none tracking-[0.07em] sm:text-2xl">
          RTA
        </span>
        <span className="mt-1 max-w-full text-[0.6rem] font-semibold leading-tight tracking-[0.07em] sm:text-[0.7rem]">
          AIRCON &amp; SOLAR ENERGY SERVICES
        </span>
      </span>
    </span>
  );
}

type NavbarProps = {
  identity: SiteConfig["identity"];
  navigation: SiteNavigationItem[];
  cta?: SiteCta;
};

export default function Navbar({ identity, navigation, cta }: NavbarProps) {
  const isRta = identity.name === "RTA Aircon & Solar Energy Services";
  const brandingClassName = isRta
    ? "min-w-0 flex-1 max-w-[16rem] text-primary xl:max-w-[13rem] xl:flex-none"
    : "min-w-0 flex-1 text-lg font-semibold tracking-tight text-forest-green lg:max-w-[18rem] lg:flex-none";
  const desktopNavigationClassName = isRta
    ? "hidden min-w-0 items-center gap-2 xl:flex"
    : "hidden items-center gap-4 lg:flex";
  const mobileMenuClassName = isRta
    ? "group relative xl:hidden"
    : "group relative lg:hidden";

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
          className={brandingClassName}
          href="#home"
          aria-label={`${identity.name} home`}
        >
          {isRta ? (
            <RtaBranding identity={identity} />
          ) : (
            <BrandMark
              identity={identity}
              imageClassName="h-10 w-auto max-w-full object-contain"
            />
          )}
        </Link>

        <div className={desktopNavigationClassName}>
          <nav aria-label="Primary navigation">
            <NavigationLinks
              className={
                isRta
                  ? "flex flex-nowrap items-center gap-1 xl:gap-2"
                  : "flex items-center gap-3 xl:gap-5"
              }
              items={navigation}
              preventWrap={isRta}
            />
          </nav>
          {cta && (
            <Link
              className={`button button-primary ${
                isRta ? "shrink-0 whitespace-nowrap px-4 text-sm" : ""
              }`}
              href={cta.href}
            >
              {cta.label}
            </Link>
          )}
        </div>

        <details className={mobileMenuClassName}>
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
