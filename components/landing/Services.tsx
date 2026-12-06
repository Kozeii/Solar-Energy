import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Blocks,
  ChartNoAxesColumnIncreasing,
  HardHat,
  Map,
  PanelsTopLeft,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SiteConfig, SiteService } from "@/types/site";

const serviceIcons: Record<SiteService["icon"], LucideIcon> = {
  Activity,
  Blocks,
  ChartNoAxesColumnIncreasing,
  HardHat,
  Map,
  PanelsTopLeft,
  Wrench,
};

type ServicesProps = {
  content: SiteConfig["services"];
};

export default function Services({ content }: ServicesProps) {
  return (
    <section
      id="services"
      className="section-padding bg-background"
      aria-labelledby="services-heading"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-12">
          <h2
            id="services-heading"
            className="text-heading font-semibold text-foreground"
          >
            {content.heading}
          </h2>
          <p className="w-full min-w-0 text-body text-foreground/80">
            {content.introduction}
          </p>
        </div>

        {content.items.length > 0 ? (
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {content.items.map(({ title, description, icon }) => {
              const Icon = serviceIcons[icon];

              return (
                <li
                  className="group h-full rounded-2xl border border-primary/10 bg-surface p-6 text-foreground shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-md motion-reduce:transition-none"
                  key={title}
                >
                  <span className="mb-5 flex size-11 items-center justify-center rounded-full bg-accent/15 text-primary transition-colors group-hover:bg-accent/25 motion-reduce:transition-none">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      focusable="false"
                      strokeWidth={1.75}
                    />
                  </span>
                  <h3 className="text-title font-semibold text-foreground">
                    {title}
                  </h3>
                  {description && (
                    <p className="mt-3 text-body text-foreground/75">
                      {description}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          content.emptyMessage && (
            <p
              className="mt-10 rounded-2xl border border-secondary/25 bg-surface p-6 text-body text-foreground/80"
              role="note"
            >
              {content.emptyMessage}
            </p>
          )
        )}

        <div className="mt-10 flex justify-center">
          <Link className="button button-primary" href={content.cta.href}>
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
