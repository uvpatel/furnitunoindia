import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/projects/data";
import {
  buildGalleryRows,
  getProjectLightboxData,
} from "@/lib/projects/utils";
import { ProjectGallery } from "../components/project-gallery";
import { ProjectHero } from "../components/project-hero";
import { ProjectLightboxProvider } from "../components/project-lightbox-context";
import { ProjectNavigation } from "../components/project-navigation";
import { ProjectOverview } from "../components/project-overview";
import { RelatedProjects } from "../components/related-projects";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Furnituno India",
      description:
        "The requested interior or architectural project could not be found.",
    };
  }

  const locationLabel = project.location ? ` (${project.location})` : "";
  const title = `${project.title}${locationLabel} — Our Projects | Furnituno India`;

  return {
    title,
    description: project.shortDescription,
    alternates: {
      canonical: `/our-projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Furnituno India`,
      description: project.shortDescription,
      images: [
        {
          url: project.heroImage.src,
          width: project.heroImage.width,
          height: project.heroImage.height,
          alt: project.heroImage.alt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project, 3);
  const { previous, next } = getAdjacentProjects(project.slug);
  const { lightboxImages, galleryEntries, heroLightboxIndex } =
    getProjectLightboxData(project);
  const galleryRows = buildGalleryRows(galleryEntries);

  return (
    <article className="relative isolate overflow-hidden bg-white dark:bg-[#151311] pb-12">
      <PagePatternLayer page="subpage" />
      <ProjectLightboxProvider
        projectTitle={project.title}
        images={lightboxImages}
      >
        <ProjectHero project={project} heroLightboxIndex={heroLightboxIndex} />
        <ProjectOverview
          project={project}
          totalPhotos={lightboxImages.length}
        />
        <ProjectGallery
          rows={galleryRows}
          totalCount={galleryEntries.length}
        />
      </ProjectLightboxProvider>

      <RelatedProjects projects={relatedProjects} />
      <ProjectNavigation previous={previous} next={next} />
    </article>
  );
}
