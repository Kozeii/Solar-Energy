import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import BrandMark from "@/components/landing/BrandMark";
import SocialBrandIcon from "@/components/landing/SocialBrandIcon";
import {
  getContactEmailHref,
  getContactPhoneHref,
  normalizeWebContactHref,
} from "@/components/landing/contact-links";
import type { SiteConfig, SiteNavigationItem } from "@/types/site";

async function CurrentYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

type FooterProps = {
  identity: SiteConfig["identity"];
  content: SiteConfig["footer"];
  contact: SiteConfig["contact"];
  navigation: SiteNavigationItem[];
};

function hasContactDetail(
  detail: SiteConfig["contact"]["location"],
): detail is NonNullable<SiteConfig["contact"]["location"]> {
  return Boolean(detail?.label.trim() && detail.value.trim());
}

export default function Footer({
  identity,
  content,
  contact,
  navigation,
}: FooterProps) {
  const location = hasContactDetail(contact.location)
    ? contact.location
    : undefined;
  const phone = hasContactDetail(contact.phone) ? contact.phone : undefined;
  const email = hasContactDetail(contact.email) ? contact.email : undefined;
  const locationHref = normalizeWebContactHref(location?.href);
  const socialLinks =
    contact.socialLinks?.flatMap(({ label, href, icon }) => {
      const normalizedLabel = label.trim();
      const normalizedHref = normalizeWebContactHref(href);
      return normalizedLabel && normalizedHref
        ? [{ label: normalizedLabel, href: normalizedHref, icon }]
        : [];
    }) ?? [];
  const hasIconSocialLinks = socialLinks.some(({ icon }) => Boolean(icon));
  const hasContactInfo = Boolean(
    location || phone || email || socialLinks.length,
  );
  const phoneHref = getContactPhoneHref(phone);
  const emailHref = getContactEmailHref(email);
  const formattedLocation = location
    ? /[.!?]$/.test(location.value)
      ? location.value
      : `${location.value}.`
    : undefined;

  return (
    <footer className="bg-primary text-white">
      <div className="site-container py-12 sm:py-14">
        <div
          className={`grid gap-9 sm:grid-cols-2 lg:gap-12 ${
            hasContactInfo
              ? "lg:grid-cols-[1.4fr_0.8fr_1fr]"
              : "lg:grid-cols-2"
          }`}
        >
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              <Link
                className="rounded-sm underline-offset-4 hover:underline"
                href="#home"
              >
                <BrandMark
                  identity={identity}
                  imageClassName="h-12 w-auto max-w-[16rem] object-contain"
                />
              </Link>
            </h2>
            <p className="mt-3 max-w-[24rem] text-sm leading-6 text-white/75">
              {identity.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
              {content.navigationHeading}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-1">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    className="text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {hasContactInfo && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
                {location?.label ?? content.contactHeading}
              </h2>
              {location && (
                <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/75">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  {locationHref ? (
                    <a
                      className="underline-offset-4 hover:underline"
                      href={locationHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Search Google Maps for ${location.value} (opens in a new tab)`}
                      title="Open in Google Maps"
                    >
                      {formattedLocation}
                    </a>
                  ) : (
                    <span>{formattedLocation}</span>
                  )}
                </p>
              )}
              {phone && (
                <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/75">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  <span>
                    <span className="block text-white">{phone.label}</span>
                    {phoneHref ? (
                      <a
                        className="underline-offset-4 hover:underline"
                        href={phoneHref}
                      >
                        {phone.value}
                      </a>
                    ) : (
                      <span>{phone.value}</span>
                    )}
                  </span>
                </p>
              )}
              {email && (
                <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/75">
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  <span>
                    <span className="block text-white">{email.label}</span>
                    {emailHref ? (
                      <a
                        className="underline-offset-4 hover:underline"
                        href={emailHref}
                      >
                        {email.value}
                      </a>
                    ) : (
                      <span>{email.value}</span>
                    )}
                  </span>
                </p>
              )}
              {socialLinks.length > 0 && (
                <ul
                  className={
                    hasIconSocialLinks
                      ? "mt-4 flex flex-wrap gap-3"
                      : "mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm"
                  }
                >
                  {socialLinks.map(({ label, href, icon }) => {
                    return (
                      <li key={href}>
                        <a
                          className={
                            icon
                              ? "flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                              : "text-white/75 underline-offset-4 hover:text-white hover:underline"
                          }
                          href={href}
                          target={icon ? "_blank" : undefined}
                          rel={icon ? "noopener noreferrer" : undefined}
                          aria-label={
                            icon ? `${label} (opens in a new tab)` : undefined
                          }
                          title={icon ? label : undefined}
                        >
                          {icon ? (
                            <SocialBrandIcon icon={icon} />
                          ) : (
                            label
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-white/20 pt-5 text-sm text-white/65">
          <p>
            &copy;{" "}
            <span className="inline-block min-w-[2.5ch] text-center">
              <Suspense fallback={<span aria-hidden="true">&nbsp;</span>}>
                <CurrentYear />
              </Suspense>
            </span>{" "}
            {identity.name}. {content.copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
}
