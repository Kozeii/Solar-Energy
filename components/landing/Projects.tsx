import Image from "next/image";
import type { SiteConfig } from "@/types/site";

type ProjectsProps = {
  content: SiteConfig["projects"];
};

export default function Projects({ content }: ProjectsProps) {
  if (!content) {
    return null;
  }

  return (
    <section
      id="projects"
      className="section-padding bg-surface"
      aria-labelledby="projects-heading"
    >
      <div className="site-container">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          {content.eyebrow}
        </p>
        <h2
          id="projects-heading"
          className="text-heading font-semibold text-foreground"
        >
          {content.heading}
        </h2>
        <p className="mt-4 max-w-reading text-body text-foreground/80">
          {content.introduction}
        </p>
        {content.disclaimer && (
          <p
            role="note"
            className="mt-6 rounded-xl border border-accent/50 bg-background px-5 py-4 text-sm font-medium text-foreground"
          >
            {content.disclaimer}
          </p>
        )}

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((project) => {
            const image = project.image?.src.trim()
              ? project.image
              : undefined;

            return (
              <li key={project.title}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-primary/10 bg-surface">
                  {image && (
                    <figure className="relative aspect-[4/3] overflow-hidden bg-background">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </figure>
                  )}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-foreground/80">
                      {project.description}
                    </p>
                    {image?.credit && (
                      <p className="mt-5 border-t border-primary/10 pt-4 text-xs text-foreground/70">
                        Photo by{" "}
                        <a
                          href={image.credit.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="underline underline-offset-2"
                        >
                          {image.credit.photographer} on{" "}
                          {image.credit.platform}
                        </a>
                      </p>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
