import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { SiteConfig, SiteImage } from "@/types/site";

type HeroProps = {
  content: SiteConfig["hero"];
};

function SolarPhoto({ image }: { image: SiteImage }) {
  return (
    <figure className="mx-auto w-full min-w-0">
      <div className="overflow-hidden rounded-[1.75rem] border border-primary/10 bg-surface p-2 shadow-theme-soft sm:p-4">
        <div className="relative aspect-[32/25] w-full overflow-hidden rounded-[1.25rem]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 50vw, 640px"
            className="object-cover"
          />
        </div>
      </div>
      {(image.caption || image.credit) && (
        <figcaption className="mt-3 text-center text-xs text-foreground/70">
          {image.caption}
          {image.credit && (
            <>
              {" "}Photo by{" "}
              <a
                href={image.credit.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2"
              >
                {image.credit.photographer} on {image.credit.platform}
              </a>
              .
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}

export default function Hero({ content }: HeroProps) {
  const sideImage = content.image?.src.trim() ? content.image : undefined;
  const backgroundImage = content.backgroundImage?.src.trim()
    ? content.backgroundImage
    : undefined;
  const locationBadgeClassName =
    "mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-surface px-4 py-2 text-sm font-medium text-primary";
  const locationBadgeContent = (
    <>
      <MapPin aria-hidden="true" className="size-4" focusable="false" />
      {content.location}
    </>
  );

  return (
    <section
      id="home"
      className={
        backgroundImage
          ? "section-padding relative isolate overflow-hidden"
          : "section-padding"
      }
      aria-labelledby="hero-heading"
    >
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage.src}
            alt={backgroundImage.alt}
            fill
            priority
            sizes="100vw"
            className="hero-background-image object-cover"
          />
          <div
            aria-hidden="true"
            className="hero-background-overlay absolute inset-0 -z-[1]"
          />
        </>
      )}
      <div
        className={
          backgroundImage
            ? "site-container site-container--hero relative z-10 grid min-h-[min(42rem,calc(100svh-5rem))] grid-cols-1 items-center"
            : sideImage
            ? "site-container site-container--hero grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-16"
            : "site-container site-container--hero grid grid-cols-1 items-center gap-10"
        }
      >
        <div className="min-w-0">
          {content.eyebrow && (
            <p className="hero-eyebrow mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              {content.eyebrow}
            </p>
          )}
          {content.locationHref ? (
            <a
              className={locationBadgeClassName}
              href={content.locationHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open Google Maps search for ${content.location} (opens in a new tab)`}
              title="Open in Google Maps"
            >
              {locationBadgeContent}
            </a>
          ) : (
            <p className={locationBadgeClassName}>{locationBadgeContent}</p>
          )}
          <h1
            id="hero-heading"
            className="w-full max-w-[18ch] text-display font-semibold tracking-tight text-foreground"
          >
            {content.heading.primary}{" "}
            <span className="block text-primary">
              {content.heading.accent}
            </span>
          </h1>
          <p className="mt-6 w-full max-w-none text-body text-foreground/80 lg:max-w-[48ch]">
            {content.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="button button-primary w-full sm:w-auto"
              href={content.primaryCta.href}
            >
              {content.primaryCta.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4"
                focusable="false"
              />
            </Link>
            <Link
              className="button button-secondary w-full sm:w-auto"
              href={content.secondaryCta.href}
            >
              {content.secondaryCta.label}
            </Link>
          </div>
        </div>
        {sideImage && !backgroundImage && <SolarPhoto image={sideImage} />}
      </div>
    </section>
  );
}
