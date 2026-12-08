import {
  Mail,
  MapPin,
  Phone,
  PlaySquare,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import BusinessHours from "@/components/landing/BusinessHours";
import InquiryForm from "@/components/landing/InquiryForm";
import {
  getContactEmailHref,
  getContactPhoneHref,
  normalizeWebContactHref,
} from "@/components/landing/contact-links";
import type { SiteConfig, SiteContactDetail } from "@/types/site";

type ContactProps = {
  content: SiteConfig["contact"];
  formConfig: SiteConfig["inquiryForm"];
  services: string[];
};

type ContactDetailRowProps = {
  detail?: SiteContactDetail;
  icon: LucideIcon;
  href?: string;
  address?: boolean;
};

function ContactDetailRow({
  detail,
  icon: Icon,
  href,
  address = false,
}: ContactDetailRowProps) {
  if (!detail?.label.trim() || !detail.value.trim()) {
    return null;
  }

  const content = address ? (
    <address className="mt-1 not-italic text-body text-background/85">
      {href ? (
        <a
          className="underline-offset-4 hover:underline"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Search Google Maps for ${detail.value} (opens in a new tab)`}
          title="Open in Google Maps"
        >
          {detail.value}
        </a>
      ) : (
        detail.value
      )}
    </address>
  ) : href ? (
    <a
      className="mt-1 text-body text-background/85 underline-offset-4 hover:underline"
      href={href}
    >
      {detail.value}
    </a>
  ) : (
    <p className="mt-1 text-body text-background/85">{detail.value}</p>
  );

  return (
    <div className="flex items-start gap-4 border-t border-background/20 pt-6">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
        <Icon aria-hidden="true" className="size-5" focusable="false" />
      </span>
      <div>
        <p className="text-sm font-semibold text-white">{detail.label}</p>
        {content}
      </div>
    </div>
  );
}

export default function Contact({
  content,
  formConfig,
  services,
}: ContactProps) {
  const hasContactDetails = [
    content.location,
    content.phone,
    content.email,
  ].some((detail) => detail?.label.trim() && detail.value.trim());
  const socialLinks =
    content.socialLinks?.flatMap(({ label, href, icon }) => {
      const normalizedLabel = label.trim();
      const normalizedHref = normalizeWebContactHref(href);
      return normalizedLabel && normalizedHref
        ? [{ label: normalizedLabel, href: normalizedHref, icon }]
        : [];
    }) ?? [];

  return (
    <section
      id="contact"
      className="section-padding bg-primary text-background"
      aria-labelledby="contact-heading"
    >
      <div className="site-container grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-background">
            {content.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="max-w-[18ch] text-heading font-semibold text-white"
          >
            {content.heading}
          </h2>
          <p className="mt-5 max-w-reading text-body text-background/85">
            {content.description}
          </p>

          {hasContactDetails && (
            <div className="mt-10 space-y-4">
              <ContactDetailRow
                address
                detail={content.location}
                href={normalizeWebContactHref(content.location?.href)}
                icon={MapPin}
              />
              <ContactDetailRow
                detail={content.phone}
                href={getContactPhoneHref(content.phone)}
                icon={Phone}
              />
              <ContactDetailRow
                detail={content.email}
                href={getContactEmailHref(content.email)}
                icon={Mail}
              />
            </div>
          )}

          {content.businessHours && (
            <BusinessHours schedule={content.businessHours} />
          )}

          {socialLinks.length > 0 && (
            <nav aria-label="Social media" className="mt-6">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map(({ label, href, icon }) => {
                  const Icon =
                    icon === "youtube"
                      ? PlaySquare
                      : icon === "facebook"
                        ? UsersRound
                        : undefined;

                  return (
                    <li key={href}>
                      <a
                        className={`text-sm font-medium text-background underline-offset-4 hover:underline ${
                          Icon ? "inline-flex items-center gap-2" : ""
                        }`}
                        href={href}
                        target={Icon ? "_blank" : undefined}
                        rel={Icon ? "noopener noreferrer" : undefined}
                        aria-label={
                          Icon ? `${label} (opens in a new tab)` : undefined
                        }
                        title={Icon ? label : undefined}
                      >
                        {Icon ? (
                          <Icon
                            aria-hidden="true"
                            className="size-4"
                            focusable="false"
                          />
                        ) : (
                          label
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>

        <InquiryForm services={services} config={formConfig} />
      </div>
    </section>
  );
}
