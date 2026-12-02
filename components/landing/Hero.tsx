import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

function SolarPhoto() {
  return (
    <figure className="mx-auto w-full min-w-0">
      <div className="overflow-hidden rounded-[1.75rem] border border-forest-green/10 bg-white p-2 shadow-[0_24px_70px_-48px_rgba(32,41,35,0.55)] sm:p-4">
        <div className="relative aspect-[32/25] w-full overflow-hidden rounded-[1.25rem]">
          <Image
            src="/images/rooftop-solar-panels-pexels.jpg"
            alt="Rows of rooftop solar panels on a tiled residential roof"
            fill
            preload
            sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 50vw, 640px"
            className="object-cover"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-charcoal/70">
        Illustrative rooftop solar image—not a Bella Energy Solar installation.
        {" "}Photo by{" "}
        <a
          href="https://www.pexels.com/photo/solar-panels-on-tiled-roofs-in-residential-area-38021376/"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          Lena Netkach on Pexels
        </a>
        .
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="section-padding"
      aria-labelledby="hero-heading"
    >
      <div className="site-container grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-forest-green/15 bg-white px-4 py-2 text-sm font-medium text-forest-green">
            <MapPin aria-hidden="true" className="size-4" focusable="false" />
            Santa Maria, Bulacan
          </p>
          <h1
            id="hero-heading"
            className="w-full max-w-[18ch] text-display font-semibold tracking-tight text-charcoal"
          >
            Solar energy,
            <span className="block text-forest-green">
              engineered for your site.
            </span>
          </h1>
          <p className="mt-6 w-full max-w-none text-body text-charcoal/80 lg:max-w-[48ch]">
            Bella Energy Solar offers engineering and design, site modeling,
            installation supervision, and technical support for solar energy
            projects.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="button button-primary w-full sm:w-auto"
              href="#contact"
            >
              Get a Consultation
              <ArrowRight
                aria-hidden="true"
                className="size-4"
                focusable="false"
              />
            </Link>
            <Link
              className="button button-secondary w-full sm:w-auto"
              href="#services"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
        <SolarPhoto />
      </div>
    </section>
  );
}
