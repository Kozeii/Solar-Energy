import Link from "next/link";
import { PanelsTopLeft, Sun, Zap } from "lucide-react";
import type { SiteConfig } from "@/types/site";

type SolarPackagesProps = {
  content: NonNullable<SiteConfig["solarPackages"]>;
};

export default function SolarPackages({ content }: SolarPackagesProps) {
  return (
    <section
      id="solar-packages"
      className="section-padding bg-surface"
      aria-labelledby="solar-packages-heading"
    >
      <div className="site-container">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          {content.eyebrow}
        </p>
        <h2
          id="solar-packages-heading"
          className="text-heading font-semibold text-primary"
        >
          {content.heading}
        </h2>
        <p className="mt-4 max-w-reading text-body text-foreground/80">
          {content.introduction}
        </p>

        <p
          className="mt-6 rounded-xl border border-accent/60 bg-white px-5 py-4 text-sm text-primary"
          role="note"
        >
          {content.technicalNotice}
        </p>

        <ul className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <li
              className="h-full"
              key={item.systemSize}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-secondary/25 bg-white shadow-theme-soft transition-shadow duration-200 hover:shadow-lg">
                <header className="flex min-h-28 items-center gap-4 bg-primary px-5 py-5 text-white sm:px-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <Sun
                      aria-hidden="true"
                      className="size-5"
                      focusable="false"
                      strokeWidth={2}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-accent">
                      {content.packageLabels.systemSize}
                    </p>
                    <h3 className="mt-1 text-title font-semibold tracking-tight text-white">
                      {item.systemSize}
                    </h3>
                  </div>
                </header>
                <dl className="grid flex-1 grid-rows-2 divide-y divide-secondary/15 px-5 sm:px-6">
                  <div className="flex items-center justify-between gap-3 py-4">
                    <dt className="flex items-center gap-3 text-sm font-medium text-foreground">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                        <PanelsTopLeft
                          aria-hidden="true"
                          className="size-5"
                          focusable="false"
                          strokeWidth={1.8}
                        />
                      </span>
                      {content.packageLabels.panelCount}
                    </dt>
                    <dd className="shrink-0 text-base font-semibold text-primary sm:text-lg">
                      {item.panelCount} Units
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-4">
                    <dt className="flex items-center gap-3 text-sm font-medium text-foreground">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                        <Zap
                          aria-hidden="true"
                          className="size-5"
                          focusable="false"
                          strokeWidth={1.8}
                        />
                      </span>
                      {content.packageLabels.pvCapacity}
                    </dt>
                    <dd className="shrink-0 text-base font-semibold text-primary sm:text-lg">
                      {item.pvCapacity.replace(/ PV$/, "")}
                    </dd>
                  </div>
                </dl>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl border border-secondary/25 bg-secondary/5 p-6 sm:p-8">
          <h3 className="text-title font-semibold text-primary">
            {content.inclusionHeading}
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.inclusions.map((inclusion) => (
              <li
                className="flex items-start gap-3 text-body text-primary"
                key={inclusion}
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.65em] size-2 shrink-0 rounded-full bg-accent"
                />
                {inclusion}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex justify-center">
          <Link className="button button-primary" href={content.cta.href}>
            {content.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
