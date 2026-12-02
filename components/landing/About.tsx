import Link from "next/link";
import { ArrowRight } from "lucide-react";

const focusAreas = [
  "Solar engineering and design",
  "Drone mapping and site modeling",
  "Installation supervision",
  "Maintenance and technical support",
];

function SolarEngineeringVisual() {
  return (
    <figure className="mx-auto w-full min-w-0">
      <div className="relative aspect-[26/21] w-full overflow-hidden rounded-3xl border border-forest-green/10 bg-off-white">
        <svg
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full"
          viewBox="60 40 520 420"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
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
          <path
            d="M68 137c50-39 99-39 148 0s98 39 147 0 98-39 148 0 49 39 98 0M51 172c55-43 110-43 165 0s110 43 165 0 110-43 165 0 55 43 110 0M70 364c46-36 92-36 138 0s92 36 138 0 92-36 138 0 92 36 138 0"
            stroke="var(--forest-green)"
            strokeOpacity=".12"
            strokeWidth="2"
          />
          <path
            d="m78 164 447-43 40 278-454 46-33-281Z"
            fill="var(--white)"
            stroke="var(--forest-green)"
            strokeOpacity=".3"
            strokeWidth="2"
            strokeDasharray="7 8"
          />
          <g transform="rotate(-7 320 255)">
            <rect
              x="154"
              y="145"
              width="332"
              height="220"
              rx="8"
              fill="var(--forest-green)"
            />
            <path
              d="M237 145v220m83-220v220m83-220v220m-249-147h332m-332 73h332"
              stroke="var(--off-white)"
              strokeOpacity=".72"
              strokeWidth="3"
            />
            <rect
              x="154"
              y="145"
              width="332"
              height="220"
              rx="8"
              stroke="var(--forest-green)"
              strokeWidth="4"
            />
          </g>
          <circle cx="515" cy="86" r="26" fill="var(--solar-gold)" />
          <path
            d="M515 47V38m0 96v-9m39-39h9m-96 0h9m67-27 7-7m-68 68 7-7m54 0 7 7m-68-68 7 7"
            stroke="var(--solar-gold)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="m153 387 31-3m282-29 31-3"
            stroke="var(--forest-green)"
            strokeOpacity=".45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="119" cy="202" r="6" fill="var(--solar-gold)" />
          <circle cx="527" cy="346" r="6" fill="var(--solar-gold)" />
        </svg>
      </div>
      <figcaption className="mt-3 text-center text-xs text-charcoal/70">
        Conceptual site-planning illustration, not a company project image.
      </figcaption>
    </figure>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="section-padding bg-white"
      aria-labelledby="about-heading"
    >
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-forest-green">
            About Bella Energy Solar
          </p>
          <h2
            id="about-heading"
            className="max-w-[18ch] text-heading font-semibold text-charcoal"
          >
            Engineering solar solutions with purpose.
          </h2>
          <p className="mt-5 max-w-prose text-body text-charcoal/80">
            Bella Energy Solar is a solar engineering and energy solutions
            business based in Santa Maria, Bulacan, Philippines. Its advertised
            services include engineering and design, site modeling, installation
            supervision, and technical support.
          </p>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-charcoal">
              Business focus
            </h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {focusAreas.map((area) => (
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

          <Link className="button button-primary mt-8" href="#services">
            Explore Our Services
            <ArrowRight
              aria-hidden="true"
              className="size-4"
              focusable="false"
            />
          </Link>
        </div>

        <SolarEngineeringVisual />
      </div>
    </section>
  );
}
