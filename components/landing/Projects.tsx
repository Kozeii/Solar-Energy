import Image from "next/image";

const projectExamples = [
  {
    title: "Residential Solar Installation",
    description:
      "Rooftop panels on a suburban home, shown as an example of a residential solar installation.",
    image: "/images/residential-solar-example-pexels.jpg",
    alt: "Solar panels on the tiled roof of a suburban home with a neighborhood in the background",
    photographer: "Robert So",
    source:
      "https://www.pexels.com/photo/a-house-with-solar-panel-on-the-roof-12243093/",
  },
  {
    title: "Commercial Solar Installation",
    description:
      "An aerial view of solar panels arranged across a commercial rooftop.",
    image: "/images/commercial-solar-example-pexels.jpg",
    alt: "Aerial view of solar panels covering the roof of a commercial building",
    photographer: "Kindel Media",
    source: "https://www.pexels.com/photo/solar-panels-on-a-rooftop-9799994/",
  },
  {
    title: "Solar Site Assessment",
    description:
      "A technician checks solar panels and reviews site conditions in an illustrative assessment scene.",
    image: "/images/solar-site-assessment-example-pexels.jpg",
    alt: "Solar technician in safety gear inspecting a panel while holding site documents",
    photographer: "Gustavo Fring",
    source:
      "https://www.pexels.com/photo/solar-technician-inspecting-solar-panel-4254171/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding bg-white"
      aria-labelledby="projects-heading"
    >
      <div className="site-container">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-forest-green">
          Project Gallery
        </p>
        <h2
          id="projects-heading"
          className="text-heading font-semibold text-charcoal"
        >
          Solar Project Examples
        </h2>
        <p className="mt-4 max-w-reading text-body text-charcoal/80">
          Explore illustrative residential, commercial, and site-assessment
          imagery.
        </p>
        <p
          role="note"
          className="mt-6 rounded-xl border border-solar-gold/50 bg-off-white px-5 py-4 text-sm font-medium text-charcoal"
        >
          Illustrative examples only. These are not actual Bella Energy Solar
          projects.
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectExamples.map((project) => (
            <li key={project.title}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-forest-green/10 bg-white">
                <figure className="relative aspect-[4/3] overflow-hidden bg-off-white">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                  />
                </figure>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-charcoal">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-charcoal/80">
                    {project.description}
                  </p>
                  <p className="mt-5 border-t border-forest-green/10 pt-4 text-xs text-charcoal/70">
                    Photo by{" "}
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2"
                    >
                      {project.photographer} on Pexels
                    </a>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
