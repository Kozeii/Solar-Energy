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

const services: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Solar Engineering and Design",
    description: "Engineering and design considerations for solar energy systems.",
    icon: PanelsTopLeft,
  },
  {
    title: "Installation Supervision",
    description: "Supervision support during solar energy system installation.",
    icon: HardHat,
  },
  {
    title: "Drone Mapping and Site Modeling",
    description: "Drone-based mapping and site modeling for solar projects.",
    icon: Map,
  },
  {
    title: "Maintenance and Technical Support",
    description: "Maintenance and technical support for solar energy systems.",
    icon: Wrench,
  },
  {
    title: "Performance Diagnostics",
    description: "Diagnostic review of solar system performance.",
    icon: Activity,
  },
  {
    title: "System Integration",
    description: "Integration of solar energy system components.",
    icon: Blocks,
  },
  {
    title: "Energy Assessment",
    description: "Assessment of energy needs in relation to solar projects.",
    icon: ChartNoAxesColumnIncreasing,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding bg-off-white"
      aria-labelledby="services-heading"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-12">
          <h2
            id="services-heading"
            className="text-heading font-semibold text-charcoal"
          >
            Solar solutions, thoughtfully engineered.
          </h2>
          <p className="w-full min-w-0 text-body text-charcoal/80">
            Based in Santa Maria, Bulacan, Bella Energy Solar offers
            engineering, design, installation supervision, and technical
            support services for solar energy projects.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map(({ title, description, icon: Icon }) => (
            <li
              className="group h-full rounded-2xl border border-forest-green/10 bg-white p-6 text-charcoal shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-forest-green/30 hover:shadow-md motion-reduce:transition-none"
              key={title}
            >
              <span className="mb-5 flex size-11 items-center justify-center rounded-full bg-solar-gold/15 text-forest-green transition-colors group-hover:bg-solar-gold/25 motion-reduce:transition-none">
                <Icon
                  aria-hidden="true"
                  className="size-5"
                  focusable="false"
                  strokeWidth={1.75}
                />
              </span>
              <h3 className="text-title font-semibold text-charcoal">{title}</h3>
              <p className="mt-3 text-body text-charcoal/75">{description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link className="button button-primary" href="#contact">
            Discuss Your Solar Project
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
