import type { Metadata } from "next";
import { getAllProjects, PROJECT_CATEGORIES } from "@/lib/projects/data";
import { ProjectsHero } from "./components/projects-hero";
import { ProjectsGrid } from "./components/projects-grid";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

export const metadata: Metadata = {
  title: "Our Projects — Architectural & Interior Portfolio | Furnituno India",
  description:
    "Explore our collection of thoughtfully designed residential, commercial, hospitality, and exhibition spaces crafted across Ahmedabad and Anand.",
  alternates: {
    canonical: "/our-projects",
  },
  openGraph: {
    title: "Our Projects | Furnituno India",
    description:
      "Spaces Designed to Inspire — residential, commercial, hospitality, and exhibition interiors by Furnituno India.",
    images: [
      {
        url: "/images/projects/courtyard-villa/hero.webp",
        width: 1600,
        height: 1067,
        alt: "Furnituno India — Our Projects Portfolio",
      },
    ],
  },
};

export default function OurProjectsPage() {
  const projects = getAllProjects();

  return (
    <section className="relative isolate overflow-hidden bg-white dark:bg-[#151311]">
      <PagePatternLayer page="ourProjects" />
      <div className="bp-container pt-10 pb-24 md:pt-14 md:pb-32">
        <ProjectsHero totalProjects={projects.length} />
        <ProjectsGrid projects={projects} categories={PROJECT_CATEGORIES} />
      </div>
    </section>
  );
}
