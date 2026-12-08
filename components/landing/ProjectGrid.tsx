import type { ProjectCard } from "@/types/site";
import ProjectCardView from "@/components/landing/ProjectCardView";

export default function ProjectGrid({ items }: { items: ProjectCard[] }) {
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((project, index) => (
        <li key={`${project.title}-${index}`}>
          <ProjectCardView project={project} />
        </li>
      ))}
    </ul>
  );
}
