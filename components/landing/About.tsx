import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SiteConfig, SiteImage } from "@/types/site";

type AboutProps = {
  content: SiteConfig["about"];
};

function SolarEngineeringPhoto({
  image,
}: {
  image: SiteImage;
}) {
  return (
    <figure className="mx-auto w-full min-w-0">
      <div className="relative aspect-[26/21] w-full overflow-hidden rounded-3xl border border-forest-green/10 bg-off-white">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      {(image.caption || image.credit) && (
        <figcaption className="mt-3 text-center text-xs text-charcoal/70">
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

export default function About({ content }: AboutProps) {
  const image = content.image?.src.trim() ? content.image : undefined;

  return (
    <section
      id="about"
      className="section-padding bg-surface"
      aria-labelledby="about-heading"
    >
      <div
        className={
          image
            ? "site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
            : "site-container grid items-center gap-12"
        }
      >
        <div className="min-w-0">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-forest-green">
            {content.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="max-w-[18ch] text-heading font-semibold text-charcoal"
          >
            {content.heading}
          </h2>
          <p className="mt-5 max-w-prose text-body text-charcoal/80">
            {content.description}
          </p>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-charcoal">
              {content.focusHeading}
            </h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {content.focusAreas.map((area) => (
                <li className="flex items-start gap-3 text-body text-charcoal" key={area}>
                  <span
                    aria-hidden="true"
                    className="mt-[0.65em] size-2 shrink-0 rounded-full bg-solar-gold"
                  />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <Link
            className="button button-primary mt-8"
            href={content.cta.href}
          >
            {content.cta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4"
              focusable="false"
            />
          </Link>
        </div>

        {image && <SolarEngineeringPhoto image={image} />}
      </div>
    </section>
  );
}
