import Image from "next/image";
import type { SiteClientLogo } from "@/types/site";

type ClientLogosProps = {
  logos: SiteClientLogo[];
};

function LogoItem({
  logo,
  duplicate = false,
}: {
  logo: SiteClientLogo;
  duplicate?: boolean;
}) {
  return (
    <li
      aria-hidden={duplicate || undefined}
      className="client-logo-item flex h-24 items-center justify-center rounded-lg border border-primary/10 bg-white px-6 py-4"
    >
      <Image
        src={logo.image.src}
        alt={duplicate ? "" : logo.image.alt}
        width={logo.image.width ?? 240}
        height={logo.image.height ?? 120}
        sizes="192px"
        className="h-full max-h-14 w-full max-w-40 object-contain"
      />
    </li>
  );
}

export default function ClientLogos({ logos }: ClientLogosProps) {
  if (logos.length === 0) {
    return null;
  }

  return (
    <section
      id="client-logos"
      className="section-padding overflow-hidden bg-surface"
      aria-labelledby="client-logos-heading"
    >
      <div className="site-container">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
          Client list
        </p>
        <h2
          id="client-logos-heading"
          className="text-heading font-semibold text-foreground"
        >
          Organizations shown on Tri-Silver&apos;s website
        </h2>
        <p className="mt-4 max-w-reading text-body text-foreground/75">
          These logos appear in the client section of Tri-Silver&apos;s public
          website. Their inclusion here reflects that published list and does
          not independently verify project histories.
        </p>
        <div
          className="client-logo-carousel mt-8"
          role="region"
          aria-label="Client logos shown on Tri-Silver's public website"
          tabIndex={0}
        >
          <ul className="client-logo-track m-0 list-none p-0">
            {logos.map((logo) => (
              <LogoItem key={logo.name} logo={logo} />
            ))}
            {logos.map((logo) => (
              <LogoItem
                key={`${logo.name}-duplicate`}
                logo={logo}
                duplicate
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
