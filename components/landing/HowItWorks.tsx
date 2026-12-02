import Link from "next/link";
import {
  ArrowRight,
  MapPinned,
  MessageCircle,
  PanelsTopLeft,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const steps: {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Discuss Your Requirements",
    description:
      "Understand the customer's property, energy needs, and project goals.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Assess the Site",
    description:
      "Consider site conditions and energy requirements through assessment and site modeling.",
    icon: MapPinned,
  },
  {
    number: "03",
    title: "Engineer and Design",
    description:
      "Develop the solar engineering and design approach for the proposed project.",
    icon: PanelsTopLeft,
  },
  {
    number: "04",
    title: "Project Support",
    description:
      "Provide installation supervision and technical support.",
    icon: Wrench,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-padding bg-off-white"
      aria-labelledby="how-it-works-heading"
    >
      <div className="site-container">
        <header className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-forest-green">
              Proposed customer journey
            </p>
            <h2
              id="how-it-works-heading"
              className="max-w-[20ch] text-heading font-semibold text-charcoal"
            >
              A clearer path to your solar project.
            </h2>
          </div>
          <p className="w-full max-w-none text-body text-charcoal/80 lg:max-w-[55ch] lg:justify-self-end">
            From understanding your requirements to engineering, design, and
            project support, explore the proposed journey toward your solar
            project.
          </p>
        </header>

        <div className="relative mt-12">
          <span
            aria-hidden="true"
            className="absolute left-[11.5%] right-[11.5%] top-7 hidden h-px bg-forest-green/20 xl:block"
          />
          <ol className="grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-10 md:gap-y-12 xl:grid-cols-4 xl:gap-8">
            {steps.map(({ number, title, description, icon: Icon }, index) => (
              <li
                className="relative min-w-0 pl-16 text-charcoal md:pl-0 xl:text-center"
                key={number}
              >
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-3.5rem] left-6 top-6 w-px bg-forest-green/20 md:hidden"
                  />
                )}
                <span className="absolute left-0 top-0 z-10 flex size-12 items-center justify-center rounded-full border border-forest-green/15 bg-white text-forest-green md:static md:mb-5 md:size-14 xl:mx-auto">
                  <Icon
                    aria-hidden="true"
                    className="size-5"
                    focusable="false"
                    strokeWidth={1.75}
                  />
                </span>
                <div className="mt-1 flex items-baseline gap-3 md:mt-0 xl:justify-center">
                  <span className="font-mono text-4xl font-semibold leading-none text-forest-green">
                    {number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-green">
                    Step
                  </span>
                </div>
                <h3 className="mt-3 text-title font-semibold text-charcoal">
                  {title}
                </h3>
                <p className="mt-3 max-w-prose text-body text-charcoal/75 xl:mx-auto xl:max-w-[28ch]">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            className="button button-primary motion-reduce:transition-none"
            href="#contact"
          >
            Start Your Solar Project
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
