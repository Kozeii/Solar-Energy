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
      <div className="relative aspect-[26/21] w-full overflow-hidden rounded-3xl border border-primary/10 bg-background">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover"
        />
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

export default function About({ content }: AboutProps) {
  const image = content.image?.src.trim() ? content.image : undefined;
  const isBackgroundImage =
    image !== undefined && content.imagePresentation === "background";

  return (
    <section
      id="about"
      className={
        isBackgroundImage
          ? "about-section--background section-padding relative isolate overflow-hidden bg-primary"
          : "section-padding bg-surface"
      }
      aria-labelledby="about-heading"
    >
      {isBackgroundImage && image && (
        <div
          aria-hidden="true"
          className="about-background pointer-events-none absolute inset-0 z-0"
        >
          <Image
            src={image.src}
            alt=""
            fill
            sizes="100vw"
            className="about-background-image object-cover"
          />
        </div>
      )}
      <div
        className={
          image && !isBackgroundImage
            ? "site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
            : isBackgroundImage
              ? "site-container relative z-10 grid items-center"
              : "site-container grid items-center gap-12"
        }
      >
        <div className="min-w-0">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            {content.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="max-w-[18ch] text-heading font-semibold text-foreground"
          >
            {content.heading}
          </h2>
          <p className="mt-5 max-w-prose text-body text-foreground/80">
            {content.description}
          </p>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-foreground">
              {content.focusHeading}
            </h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {content.focusAreas.map((area) => (
                <li className="flex items-start gap-3 text-body text-foreground" key={area}>
                  <span
                    aria-hidden="true"
                    className="mt-[0.65em] size-2 shrink-0 rounded-full bg-accent"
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

        {image && !isBackgroundImage && <SolarEngineeringPhoto image={image} />}
      </div>
    </section>
  );
}
