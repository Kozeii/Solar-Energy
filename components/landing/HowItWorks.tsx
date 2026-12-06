import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";
import type { CSSProperties } from "react";
import type { SiteConfig } from "@/types/site";

type HowItWorksProps = {
  content: SiteConfig["customerJourney"];
};

export default function HowItWorks({ content }: HowItWorksProps) {
  const journeyStyle = {
    "--journey-columns": content.steps.length,
  } as CSSProperties;

  return (
    <section
      id="how-it-works"
      className="section-padding bg-background"
      aria-labelledby="how-it-works-heading"
    >
      <div className="site-container">
        <header className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              {content.label}
            </p>
            <h2
              id="how-it-works-heading"
              className="max-w-[20ch] text-heading font-semibold text-foreground"
            >
              {content.heading}
            </h2>
          </div>
          <p className="w-full max-w-none text-body text-foreground/80 lg:max-w-[55ch] lg:justify-self-end">
            {content.introduction}
          </p>
        </header>

        <div className="mt-12">
          <ol
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[repeat(var(--journey-columns),minmax(0,1fr))]"
            style={journeyStyle}
          >
            {content.steps.map((step) => {
              return (
                <li
                  className="min-w-0 text-foreground"
                  key={step.number}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-semibold leading-none text-primary">
                      {step.number}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                      {content.stepLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 text-title font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-prose text-body text-foreground/75 xl:mx-auto xl:max-w-[28ch]">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            className="button button-primary motion-reduce:transition-none"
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
      </div>
    </section>
  );
}
