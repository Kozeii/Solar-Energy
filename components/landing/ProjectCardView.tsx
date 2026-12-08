import Image from "next/image";
import type { ProjectCard } from "@/types/site";

export default function ProjectCardView({
  project,
}: {
  project: ProjectCard;
}) {
  const image = project.image?.src.trim() ? project.image : undefined;
  const galleryImages = project.images?.filter(({ src }) => src.trim());
  const categories = project.categories ?? [];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-primary/10 bg-surface">
      {galleryImages && galleryImages.length > 0 ? (
        <figure className="grid grid-cols-2 gap-1 overflow-hidden bg-background">
          {galleryImages.map((galleryImage) => (
            <div
              className="relative aspect-[4/3] overflow-hidden"
              key={galleryImage.src}
            >
              <Image
                src={galleryImage.src}
                alt={galleryImage.alt}
                fill
                sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </figure>
      ) : image ? (
        <figure className="relative aspect-[4/3] overflow-hidden bg-background">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover"
          />
        </figure>
      ) : null}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {categories.length > 0 && (
          <ul
            className="mb-3 flex flex-wrap gap-2"
            aria-label="Project categories"
          >
            {categories.map((category) => (
              <li
                className="rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-semibold text-foreground"
                key={category}
              >
                {category}
              </li>
            ))}
          </ul>
        )}
        {project.status === "proposal" && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-secondary">
            Proposed design — not a completed project
          </p>
        )}
        <h3 className="text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        {project.description && (
          <p className="mt-3 text-sm leading-6 text-foreground/80">
            {project.description}
          </p>
        )}
        {image?.credit && (
          <p className="mt-5 border-t border-primary/10 pt-4 text-xs text-foreground/70">
            Photo by{" "}
            <a
              href={image.credit.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              {image.credit.photographer} on {image.credit.platform}
            </a>
          </p>
        )}
        {galleryImages?.flatMap((galleryImage) =>
          galleryImage.credit
            ? [
                <p
                  className="mt-5 border-t border-primary/10 pt-4 text-xs text-foreground/70"
                  key={galleryImage.src}
                >
                  Photo by{" "}
                  <a
                    href={galleryImage.credit.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    {galleryImage.credit.photographer} on{" "}
                    {galleryImage.credit.platform}
                  </a>
                </p>,
              ]
            : [],
        )}
      </div>
    </article>
  );
}
