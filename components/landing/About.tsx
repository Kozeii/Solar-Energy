import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const focusAreas = [
  "Solar engineering and design",
  "Drone mapping and site modeling",
  "Installation supervision",
  "Maintenance and technical support",
];

function SolarEngineeringPhoto() {
  return (
    <figure className="mx-auto w-full min-w-0">
      <div className="relative aspect-[26/21] w-full overflow-hidden rounded-3xl border border-forest-green/10 bg-off-white">
        <Image
          src="/images/solar-engineers-site-assessment-pexels.jpg"
          alt="Two site professionals in hard hats reviewing plans beside solar panels"
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-3 text-center text-xs text-charcoal/70">
        Illustrative site-assessment photo—not a Bella Energy Solar project.
        {" "}Photo by{" "}
        <a
          href="https://www.pexels.com/photo/electricians-inspecting-the-solar-panels-4254169/"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          Gustavo Fring on Pexels
        </a>
        .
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

        <SolarEngineeringPhoto />
      </div>
    </section>
  );
}
