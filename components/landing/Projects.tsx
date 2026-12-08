import Link from "next/link";
import ProjectCategoryGallery from "@/components/landing/ProjectCategoryGallery";
import ProjectGrid from "@/components/landing/ProjectGrid";
import type { SiteConfig } from "@/types/site";

type ProjectsProps = {
  content: SiteConfig["projects"];
  showAll?: boolean;
  interactiveFilters?: boolean;
};

export default function Projects({
  content,
  showAll = false,
  interactiveFilters = false,
}: ProjectsProps) {
  if (!content) {
    return null;
  }

  const projects = showAll ? content.items : content.items.slice(0, 6);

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

        {interactiveFilters ? (
          <ProjectCategoryGallery
            items={projects}
            categories={content.categories ?? []}
          />
        ) : (
          <ProjectGrid items={projects} />
        )}
        {!showAll && content.listingPath && content.items.length > 6 && (
          <div className="mt-10 flex justify-center">
            <Link className="button button-primary" href={content.listingPath}>
              View All Projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
