import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import BrandMark from "@/components/landing/BrandMark";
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
  const socialLinks =
    contact.socialLinks?.filter(
      ({ label, href }) => label.trim() && href.trim(),
    ) ?? [];
  const hasContactInfo = Boolean(
    location || phone || email || socialLinks.length,
  );
  const phoneHref =
    phone?.href?.trim() ||
    (phone ? `tel:${phone.value.replace(/[^\d+]/g, "")}` : undefined);
  const emailHref =
    email?.href?.trim() || (email ? `mailto:${email.value}` : undefined);
  const formattedLocation = location
    ? /[.!?]$/.test(location.value)
      ? location.value
      : `${location.value}.`
    : undefined;

  return (
    <footer className="bg-forest-green text-white">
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
                    className="mt-0.5 size-4 shrink-0 text-solar-gold"
                  />
                  <span>{formattedLocation}</span>
                </p>
              )}
              {phone && (
                <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/75">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-solar-gold"
                  />
                  <span>
                    <span className="block text-white">{phone.label}</span>
                    <a
                      className="underline-offset-4 hover:underline"
                      href={phoneHref}
                    >
                      {phone.value}
                    </a>
                  </span>
                </p>
              )}
              {email && (
                <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/75">
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-solar-gold"
                  />
                  <span>
                    <span className="block text-white">{email.label}</span>
                    <a
                      className="underline-offset-4 hover:underline"
                      href={emailHref}
                    >
                      {email.value}
                    </a>
                  </span>
                </p>
              )}
              {socialLinks.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {socialLinks.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        className="text-white/75 underline-offset-4 hover:text-white hover:underline"
                        href={href}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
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
