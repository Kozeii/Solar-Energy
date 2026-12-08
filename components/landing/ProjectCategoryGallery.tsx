"use client";

import { useState } from "react";
import ProjectGrid from "@/components/landing/ProjectGrid";
import type { ProjectCard, ProjectCategory } from "@/types/site";

type ProjectCategoryGalleryProps = {
  items: ProjectCard[];
  categories: ProjectCategory[];
};

export default function ProjectCategoryGallery({
  items,
  categories,
}: ProjectCategoryGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory | null>(null);
  const visibleItems = selectedCategory
    ? items.filter((item) => item.categories?.includes(selectedCategory))
    : items;

  return (
    <>
      <div
        className="project-category-filter mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        <button
          className={`button ${
            selectedCategory === null ? "button-primary" : "button-secondary"
          }`}
          type="button"
          aria-pressed={selectedCategory === null}
          onClick={() => setSelectedCategory(null)}
        >
          All Projects
        </button>
        {categories.map((category) => {
          const count = items.filter((item) =>
            item.categories?.includes(category),
          ).length;

          return (
            <button
              className={`button ${
                selectedCategory === category
                  ? "button-primary"
                  : "button-secondary"
              } disabled:cursor-not-allowed disabled:opacity-50`}
              type="button"
              key={category}
              aria-pressed={selectedCategory === category}
              disabled={count === 0}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {selectedCategory
          ? `Showing portfolio entries in ${selectedCategory}.`
          : "Showing all portfolio entries."}
      </p>
      <ProjectGrid items={visibleItems} />
    </>
  );
}
