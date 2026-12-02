import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

function SolarIllustration() {
  return (
    <figure className="mx-auto w-full min-w-0">
      <div className="overflow-hidden rounded-[1.75rem] border border-forest-green/10 bg-white p-2 shadow-[0_24px_70px_-48px_rgba(32,41,35,0.55)] sm:p-4">
        <svg
          aria-hidden="true"
          className="block h-auto w-full max-w-full"
          viewBox="0 0 640 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="1"
            y="1"
            width="638"
            height="498"
            rx="24"
            fill="var(--off-white)"
          />
          <circle cx="500" cy="112" r="44" fill="var(--solar-gold)" />
          <path
            d="M456 112h-17m122 0h-17m-44-44V51m0 122v-17m-31-75-12-12m86 86-12-12m0-62 12-12m-86 86 12-12"
            stroke="var(--solar-gold)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M1 300c82-27 145-18 222 2 102 26 188 11 416-33v230H1V300Z"
            fill="var(--forest-green)"
            fillOpacity=".06"
          />
          <path
            d="M1 364c108-24 194-22 285 2 104 27 192 22 353-16v149H1V364Z"
            fill="var(--forest-green)"
            fillOpacity=".1"
          />
          <path
            d="m205 369-13 57m286-79 20 78"
            stroke="var(--forest-green)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M163 430h372"
            stroke="var(--forest-green)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="m126 218 350-24 69 151-350 27-69-154Z"
            fill="var(--forest-green)"
            stroke="var(--forest-green)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="m145 255 350-25m-332 62 350-25m-331 62 350-26m-317-141 67 151m21-157 67 151m21-158 67 152"
            stroke="var(--off-white)"
            strokeOpacity=".78"
            strokeWidth="3"
          />
          <path
            d="M93 461h455"
            stroke="var(--forest-green)"
            strokeOpacity=".25"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <figcaption className="mt-3 text-center text-xs text-charcoal/70">
        Conceptual illustration — not a Bella Energy Solar installation.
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
        <SolarIllustration />
      </div>
    </section>
  );
}
